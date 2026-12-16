window.__ModuleLoader__.load({
  id: 'dsh-winter-theme-plugin',
  factory(require) {
    const { createElement, useSyncExternalStore } = require('react')
    const name = 'dsh-winter-theme-plugin'
    const inject = ['theme', 'slots', 'locale']
    const storageKey = `${name}:snow-mode`
    const settingsSlot = 'settings.general.item'
    const messages = {
      zh: { title: '雪花效果', static: '静态雪花', animated: '动态飘雪' },
      en: { title: 'Snow effects', static: 'Static snow', animated: 'Falling snow' },
    }

    // Each pair follows the color scheme resolved by DSH.
    const palette = {
      'alias-bg-base': ['#f5faff', '#101d2b'],
      'alias-bg-layer-1': ['#fbfdff', '#152638'],
      'alias-bg-layer-2': ['#ffffff', '#1a3045'],
      'alias-bg-layer-3': ['#eaf4fd', '#203b52'],
      'alias-bg-module-platform': ['#eaf5ff', '#14273a'],
      'alias-border-l1': ['#d5e4f1', '#2a435a'],
      'alias-border-l2': ['#c3d9eb', '#36566e'],
      'alias-border-l3': ['#a7c5db', '#486980'],
      'alias-label-primary': ['#132c46', '#edf8ff'],
      'alias-label-primary-bluish': ['#1a3c58', '#d5efff'],
      'alias-label-primary-dimmed': ['#2b4861', '#d3e6f4'],
      'alias-label-secondary': ['#39556f', '#b7cfe1'],
      'alias-label-tertiary': ['#526d85', '#9ab7ce'],
      'alias-interactive-bg-hover': ['#daeaf7', '#233b51'],
      'alias-interactive-bg-active': ['#d1e7fa', '#29485f'],
      'alias-state-business-primary': ['#176498', '#73cafa'],
      'alias-state-business-tertiary': ['#d7edff', '#244863'],
      'specific-sidebar-fill': ['#e7f2fc', '#0d1927'],
      'specific-sidebar-nav-item-hover': ['#d9eaf8', '#192c40'],
      'specific-sidebar-nav-item-active': ['#d0e6f8', '#213d55'],
      'specific-sidebar-nav-item-active-accent': ['#286f9f', '#80d0ff'],
      'specific-input-major': ['#ffffff', '#192d41'],
      'specific-bubble': ['#e0effc', '#203b52'],
    }
    const overrides = Object.fromEntries(
      Object.entries(palette).map(([token, [light, dark]]) => [
        `--dsw-${token}`, { light, dark },
      ]),
    )

    const crystals = ['❄︎', '❅', '❆']
    // The large crystals frame the edges, outside the main reading area.
    const cornerFlakes = [
      [4, 12, 24], [7, 8, 14], [2, 22, 12], [10, 17, 9],
      [94, 11, 46], [89, 7, 22], [98, 19, 26], [91, 24, 14], [96, 28, 9],
      [3, 76, 15], [7, 88, 36], [2, 94, 22], [11, 95, 12],
      [93, 86, 20], [96, 92, 34], [89, 94, 12], [98, 80, 13],
    ]

    const styles = `
      #dsh-winter-snow {
        position: fixed;
        inset: 0;
        z-index: 2;
        overflow: hidden;
        pointer-events: none;
        user-select: none;
        color: #4386b6;
      }
      body[data-ds-dark-theme] #dsh-winter-snow {
        color: #b3e9ff;
      }
      #dsh-winter-snow > span {
        position: absolute;
        display: block;
        font-family: "Segoe UI Symbol", "Apple Symbols", sans-serif;
        line-height: 1;
      }
      #dsh-winter-snow .winter-corner-flake {
        opacity: .23;
        transform: translate(-50%, -50%) rotate(var(--winter-angle));
      }
      #dsh-winter-snow .winter-falling-flake {
        display: none;
        top: 0;
        opacity: .35;
      }
      @media (prefers-reduced-motion: no-preference) {
        #dsh-winter-snow[data-mode="animated"] .winter-falling-flake {
          display: block;
          animation: dsh-winter-fall var(--winter-duration) linear var(--winter-delay) infinite;
        }
      }
      @media (max-width: 640px) {
        #dsh-winter-snow .winter-corner-flake { scale: .68; }
      }
      @keyframes dsh-winter-fall {
        from { transform: translate3d(0, -2rem, 0) rotate(0deg); }
        to { transform: translate3d(var(--winter-drift), 105vh, 0) rotate(var(--winter-angle)); }
      }
      .dsh-winter-snow-setting {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px 16px;
        padding: 10px 0;
        color: var(--dsw-alias-label-primary);
      }
      .dsh-winter-snow-setting select {
        appearance: auto;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 8px;
        padding: 6px 10px;
        background: var(--dsw-alias-bg-layer-2);
        color: inherit;
        font: inherit;
      }
    `

    function createSnowLayer(mode) {
      const layer = document.createElement('div')
      layer.id = 'dsh-winter-snow'
      layer.setAttribute('aria-hidden', 'true')
      layer.dataset.mode = mode

      cornerFlakes.forEach(([left, top, size], index) => {
        const flake = document.createElement('span')
        flake.className = 'winter-corner-flake'
        flake.textContent = crystals[index % crystals.length]
        flake.style.left = `${left}%`
        flake.style.top = `${top}%`
        flake.style.fontSize = `${size}px`
        flake.style.setProperty('--winter-angle', `${(index * 29) % 120}deg`)
        layer.append(flake)
      })

      for (let index = 0; index < 20; index++) {
        const flake = document.createElement('span')
        // Spread the particles across both edges and start them at different heights.
        const offset = (index * 17) % 31
        flake.className = 'winter-falling-flake'
        flake.textContent = crystals[index % crystals.length]
        flake.style.left = `${index % 2 === 0 ? 2 + offset : 97 - offset}%`
        flake.style.fontSize = `${9 + (index * 7) % 12}px`
        flake.style.setProperty('--winter-duration', `${13 + (index * 3) % 15}s`)
        flake.style.setProperty('--winter-delay', `-${1 + (index * 11) % 23}s`)
        flake.style.setProperty('--winter-drift', index % 2 === 0 ? '6vw' : '-6vw')
        flake.style.setProperty('--winter-angle', index % 2 === 0 ? '140deg' : '-140deg')
        layer.append(flake)
      }

      return layer
    }

    function readMode() {
      try {
        return window.localStorage.getItem(storageKey) === 'animated' ? 'animated' : 'static'
      } catch {
        return 'static'
      }
    }

    function apply(ctx) {
      ctx.effect(() => ctx.theme.overrideTokens(name, overrides), 'winter theme palette')
      if (typeof document === 'undefined') return

      let mode = readMode()
      const subscribers = new Set()
      const layer = createSnowLayer(mode)
      const sheet = document.createElement('style')
      sheet.textContent = styles

      ctx.effect(() => {
        document.head.append(sheet)
        document.body.append(layer)
        return () => {
          layer.remove()
          sheet.remove()
        }
      }, 'winter snow decoration')

      function subscribe(listener) {
        subscribers.add(listener)
        return () => subscribers.delete(listener)
      }

      function setMode(value) {
        if ((value !== 'static' && value !== 'animated') || value === mode) return
        mode = value
        layer.dataset.mode = value
        try {
          window.localStorage.setItem(storageKey, value)
        } catch {
          // The current view can still change modes when storage is unavailable.
        }
        for (const listener of subscribers) listener()
      }

      function SnowSetting({ t }) {
        const activeMode = useSyncExternalStore(subscribe, () => mode)
        return createElement('label', { className: 'dsh-winter-snow-setting' },
          createElement('span', null, t('title')),
          createElement('select', {
            value: activeMode,
            onChange: (event) => setMode(event.currentTarget.value),
          },
          createElement('option', { value: 'static' }, t('static')),
          createElement('option', { value: 'animated' }, t('animated'))),
        )
      }

      ctx.effect(() => ctx.locale.register(name, messages), 'winter settings translations')
      ctx.slots.inject(settingsSlot, () => ctx.slots.register({
        name: settingsSlot,
        id: 'winter-snow-mode',
        order: 12,
        locale: name,
      }, SnowSetting))
    }

    return { name, inject, apply }
  },
})
