import { spawn } from 'node:child_process'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'
import { registerDesktopAudio } from './audio-route.js'

const executable = fileURLToPath(new URL('./bin/WinterDesktopPets.exe', import.meta.url))
const desktopWebServers = new Set(['dsh-desktop-next/webserver', 'dsh-plugin-desktop-beta/webserver'])
const stopGraceMs = 750
const stopDeadlineMs = 2000

export function mountDesktopPets(ctx, config) {
  if (process.platform !== 'win32') return

  // The older Electron host provides desktopProfiles. Next and Beta boot a
  // regular Harness profile with their own WebServer loader entry.
  if (ctx.get('desktopProfiles')) {
    ctx.inject(['desktopProfiles'], scope => watchSelection(ctx, scope, config))
  } else {
    ctx.inject(['loader', 'webServer'], scope => {
      for (const entry of scope.loader.entries()) {
        if (!entry.options.disabled && desktopWebServers.has(entry.options.name)) {
          watchSelection(ctx, scope, config)
          break
        }
      }
    })
  }
}

function watchSelection(owner, ctx, config) {
  const directory = join(process.env.LOCALAPPDATA || join(homedir(), 'AppData', 'Local'), 'WinterDesktopPets', 'ClickSounds')
  let selected = null
  let active = null
  let pending = Promise.resolve()

  function sendPreferences() {
    active?.send(`settings ${Number(config.desktopPetWalking.get())} ${Number(config.desktopPetMuted.get())}`)
  }

  function select(next) {
    if (next === selected) {
      sendPreferences()
      return pending
    }
    selected = next
    pending = pending.then(async () => {
      if (next !== selected) return
      if (active && !await active.stop()) return
      active = null
      if (next && next === selected) {
        active = startPet(ctx, next, directory)
        sendPreferences()
      }
    })
    return pending
  }

  function refresh() {
    return select(config.desktopPetEnabled.get() ? config.desktopPet.get() : null)
  }

  ctx.effect(() => {
    // The Loader sends each volatile update only to the owning plugin fiber.
    const unlisten = owner.on('loader/volatile-update', refresh)
    void refresh()
    return () => {
      unlisten()
      return select(null)
    }
  }, 'Windows desktop pet')

  ctx.inject(['webServer', 'connection'], scope => {
    scope.effect(() => registerDesktopAudio(scope, directory, {
      status: () => !selected ? 'off' : active?.slug === selected ? active.status() : 'loading',
      send: command => active?.slug === selected ? active.send(command) : false,
      clearAudio: () => active?.clearAudio() ?? false,
    }), 'Windows desktop pet audio controls')
  })
}

function startPet(ctx, slug, directory) {
  const child = spawn(executable, ['--dsh-parent', String(process.pid), '--pet', slug, '--audio-dir', directory], {
    stdio: ['pipe', 'pipe', 'ignore'],
  })
  let finished = false
  let status = 'loading'
  let settleClear = null
  const messages = createInterface({ input: child.stdout })
  messages.on('line', line => {
    if (line === 'ready' || line === 'missing' || line === 'loading') status = line
    if (line === 'audio-cleared' || line === 'audio-clear-failed') settleClear?.(line === 'audio-cleared')
  })
  const exited = new Promise(resolve => {
    const finish = () => {
      if (finished) return
      finished = true
      status = 'off'
      messages.close()
      settleClear?.(false)
      resolve(true)
    }
    // The executable is released on process exit. A failed spawn only emits close.
    child.once('exit', finish)
    child.once('close', finish)
  })
  child.on('error', error => ctx.logger?.warn?.(`Windows desktop pet process: ${error.message}`))
  child.stdin.on('error', () => { /* The helper can close before the pipe. */ })

  function send(command) {
    if (finished || !child.stdin.writable) return false
    child.stdin.write(`${command}\n`)
    if (command === 'retry') status = 'loading'
    return true
  }

  async function clearAudio() {
    if (!send('clear-audio')) return false
    const ok = await new Promise(resolve => {
      const timer = setTimeout(() => settleClear?.(false), 2500)
      settleClear = result => {
        clearTimeout(timer)
        settleClear = null
        resolve(result)
      }
    })
    if (!ok) throw new Error('Windows desktop pet could not clear its audio library')
    return true
  }

  async function stop() {
    if (finished) return true
    child.stdin.end()
    const fallback = setTimeout(() => child.kill(), stopGraceMs)
    let deadline
    const expired = new Promise(resolve => { deadline = setTimeout(() => resolve(false), stopDeadlineMs) })
    try {
      const stopped = await Promise.race([exited, expired])
      if (!stopped) ctx.logger?.warn?.('Windows desktop pet did not exit before the shutdown deadline.')
      return stopped
    } finally {
      clearTimeout(fallback)
      clearTimeout(deadline)
    }
  }

  return { slug, send, stop, clearAudio, status: () => status }
}
