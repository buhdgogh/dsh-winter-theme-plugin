import { createWriteStream } from 'node:fs'
import { mkdir, readdir, rename, unlink } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'

const audioRoute = '/winter-theme/desktop-audio'
const maxAudioBytes = 32 * 1024 * 1024

async function soundFiles(directory) {
  try {
    const entries = await readdir(directory, { withFileTypes: true })
    return entries.filter(entry => entry.isFile() && /\.(wav|mp3)$/i.test(entry.name)).map(entry => entry.name)
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
}

async function importSound(request, directory, extension, signal) {
  await mkdir(directory, { recursive: true })
  // Match the Windows helper's existing timestamp ordering for imported clips.
  const ticks = BigInt(Date.now()) * 10000n + 621355968000000000n
  const name = `${String(ticks).padStart(19, '0')}-${randomUUID()}.${extension}`
  const target = join(directory, name)
  const temporary = `${target}.tmp`
  let size = 0
  const limit = new Transform({
    transform(chunk, encoding, callback) {
      size += chunk.length
      callback(size <= maxAudioBytes ? null : new Error('Audio upload exceeds the size limit'), chunk)
    },
  })
  try {
    await pipeline(request, limit, createWriteStream(temporary, { flags: 'wx' }), { signal })
    if (!size) throw new Error('Empty audio upload')
    signal.throwIfAborted()
    await rename(temporary, target)
  } finally {
    await unlink(temporary).catch(error => { if (error.code !== 'ENOENT') throw error })
  }
}

function json(response, status, body) {
  if (response.destroyed) return
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  response.end(JSON.stringify(body))
}

export function registerDesktopAudio(ctx, directory, pet) {
  const lifetime = new AbortController()
  let changing = false
  const remove = ctx.webServer.register({
    kind: 'exact',
    path: audioRoute,
    auth: 'required',
    async handler(request, response, admittedPeer) {
      // Older desktop hosts require the Connection check inside named routes.
      const peer = admittedPeer ?? ctx.connection.admit(request).peer
      if (peer?.principal?.kind !== 'owner' || request.headers['x-winter-desktop'] !== '1') {
        return json(response, 403, { error: 'forbidden' })
      }
      const method = request.method
      if (method === 'GET') {
        try {
          return json(response, 200, { count: (await soundFiles(directory)).length, pet: pet.status() })
        } catch {
          return json(response, 500, { error: 'audio' })
        }
      }
      if (method !== 'POST' && method !== 'DELETE') return json(response, 405, { error: 'method' })
      const action = request.headers['x-winter-action']
      if (method === 'POST' && (action === 'retry' || action === 'greet')) {
        return json(response, pet.send(action) ? 200 : 409, { pet: pet.status() })
      }
      if (changing) return json(response, 409, { error: 'busy' })
      const extension = request.headers['x-winter-audio-format']
      if (method === 'POST') {
        if (request.headers['content-type'] !== 'application/octet-stream' || (extension !== 'wav' && extension !== 'mp3')) {
          return json(response, 415, { error: 'format' })
        }
        if (Number(request.headers['content-length']) > maxAudioBytes) return json(response, 413, { error: 'size' })
      }
      changing = true
      try {
        if (method === 'POST') {
          await importSound(request, directory, extension, lifetime.signal)
          pet.send('reload-audio')
        } else if (!await pet.clearAudio()) {
          for (const file of await soundFiles(directory)) await unlink(join(directory, file))
          pet.send('reload-audio')
        }
        json(response, 200, { count: (await soundFiles(directory)).length, pet: pet.status() })
      } catch (error) {
        if (!lifetime.signal.aborted) ctx.logger?.warn?.(`Windows desktop pet audio: ${error.message}`)
        json(response, 500, { error: 'audio' })
      } finally {
        changing = false
      }
    },
  })
  return () => {
    lifetime.abort()
    remove()
  }
}
