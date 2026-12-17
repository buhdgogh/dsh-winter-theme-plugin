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
      'alias-bg-base': ['#f6f9fd', '#0c1221'],
      'alias-bg-layer-1': ['#fbfdff', '#111b2d'],
      'alias-bg-layer-2': ['#ffffff', '#172338'],
      'alias-bg-layer-3': ['#ecf3fa', '#1d2d45'],
      'alias-bg-module-platform': ['#eaf3fc', '#132036'],
      'alias-border-l1': ['#d6e2ef', '#293a55'],
      'alias-border-l2': ['#c1d3e5', '#354b67'],
      'alias-border-l3': ['#9fbad4', '#4b6685'],
      'alias-label-primary': ['#142941', '#edf7ff'],
      'alias-label-primary-bluish': ['#234567', '#d8edff'],
      'alias-label-primary-dimmed': ['#344f6a', '#cfe1f2'],
      'alias-label-secondary': ['#405b75', '#b5cbe2'],
      'alias-label-tertiary': ['#526c85', '#98b4d2'],
      'alias-interactive-bg-hover': ['#dceaf7', '#243852'],
      'alias-interactive-bg-active': ['#d2e4f5', '#294463'],
      'alias-state-business-primary': ['#255f96', '#83d8f4'],
      'alias-state-business-tertiary': ['#dcecfb', '#21425e'],
      'specific-sidebar-fill': ['#e8f0f9', '#0e1728'],
      'specific-sidebar-nav-item-hover': ['#dbe8f5', '#182940'],
      'specific-sidebar-nav-item-active': ['#d7e7f7', '#203b56'],
      'specific-sidebar-nav-item-active-accent': ['#3675ac', '#84daf1'],
      'specific-input-major': ['#fcfdff', '#152238'],
      'specific-bubble': ['#e2eef9', '#1d3552'],
    }
    const overrides = Object.fromEntries(
      Object.entries(palette).map(([token, [light, dark]]) => [
        `--dsw-${token}`, { light, dark },
      ]),
    )

    const crystalPositions = [
      [98, 10, 194, 14], [90, 20, 61, -13], [94, 34, 29, 22],
      [1, 93, 148, 16], [8, 85, 46, -9], [13, 93, 22, 7],
    ]
    const frostPositions = [
      [84, 9, 2], [88, 13, 4], [93, 6, 3], [91, 29, 2], [98, 27, 5],
      [96, 43, 2], [85, 24, 2], [98, 49, 3], [4, 77, 2], [10, 79, 3],
      [6, 91, 3], [4, 99, 2], [16, 87, 2], [17, 96, 4], [91, 91, 2],
    ]

    // Stack the branches from the crown down so the lighter snow stays on top.
    const pineGrove = [
      [5, 24, 1], [9, 30, 1.35], [14, 24, 0.8],
    ].flatMap(([right, bottom, scale]) => [
      [15, 19, 28], [25, 24, 15], [34, 29, 4],
    ].map(([width, height, rise]) => `
      conic-gradient(from 153deg at 50% 0%,
        var(--winter-pine) 0 27deg, var(--winter-pine-snow) 27deg 54deg, transparent 55deg)
        right ${right}% bottom calc(var(--winter-ground, 0px) + ${bottom + rise * scale}px)
        / ${width * scale}px ${height * scale}px no-repeat
    `)).join(',')
    const snowman = [
      'circle at 41% 25%, var(--winter-coal) 1px, transparent 1.5px',
      'circle at 59% 25%, var(--winter-coal) 1px, transparent 1.5px',
      'ellipse 12% 4% at 57% 34%, #e17b53 75%, transparent',
      'ellipse 32% 7% at 50% 46%, var(--winter-red) 86%, transparent',
      'circle at 50% 67%, var(--winter-coal) 1px, transparent 1.5px',
      'circle at 50% 78%, var(--winter-coal) 1px, transparent 1.5px',
      'circle at 50% 28%, var(--winter-snowman) 8px, var(--winter-snowman-edge) 10px, transparent 10.5px',
      'circle at 50% 71%, var(--winter-snowman) 12px, var(--winter-snowman-edge) 14px, transparent 14.5px',
    ].map(gradient => `
      radial-gradient(${gradient}) left 7% bottom calc(var(--winter-ground, 0px) + 17px)
      / 32px 48px no-repeat
    `).join(',')

    const styles = `
      body {
        --winter-sky: #e5f2fa;
        --winter-violet-sky: #eef0fb;
        --winter-mountain: #d3e5f2;
        --winter-mountain-shade: #c3dbea;
        --winter-snowcap: #f2f8fd;
        --winter-snowbank: #e8f3fb;
        --winter-pine: #83afa9;
        --winter-pine-snow: #bdd9d7;
        --winter-snowman: #fcfdff;
        --winter-snowman-edge: #b8cfdf;
        --winter-coal: #374e63;
        --winter-red: #b82136;
        --winter-red-bright: #d54355;
        --winter-red-focus: #9c1731;
        --winter-red-panel: #fff2f3;
        --winter-red-wash: #ffdce2;
        --winter-knit-stripe: #fff4f1;
        --winter-candy-stripe: repeating-linear-gradient(135deg,
          var(--winter-red) 0 5px, var(--winter-knit-stripe) 5px 10px);
        --winter-red-glow: linear-gradient(115deg,
          var(--winter-red-wash), transparent 74%);
        --winter-hat:
          radial-gradient(circle closest-side, #fff 61%, #c9d1de 86%, transparent) 50% 4% / 29% 29%,
          radial-gradient(ellipse 50% 48% at center, #fff 66%, #c9d1de 88%, transparent) 50% 91% / 96% 27%,
          radial-gradient(ellipse 49% 94% at 50% 100%, #df3b4a 50%, #b82136 94%, transparent) 50% 53% / 83% 67%;
      }
      body[data-ds-dark-theme] {
        --winter-sky: #12283f;
        --winter-violet-sky: #1c2240;
        --winter-mountain: #1b3550;
        --winter-mountain-shade: #162c46;
        --winter-snowcap: #2a4b65;
        --winter-snowbank: #172a42;
        --winter-pine: #3b6b70;
        --winter-pine-snow: #57858e;
        --winter-snowman: #dcebf5;
        --winter-snowman-edge: #7695ac;
        --winter-coal: #172c42;
        --winter-red-bright: #fb8798;
        --winter-red-focus: #ffacb8;
        --winter-red-panel: #371e2c;
        --winter-red-wash: #57273a;
      }

      /* Use DSH's layout marker and CSS module names without their build hashes. */
      body :has(> [data-shell-overlay]) > [class$="_centerCol"],
      body [class$="_centerCol"] [class$="_root"][data-phase]:has([data-composer-card]) {
        --winter-landscape:
          ${pineGrove},
          radial-gradient(ellipse 24% 18px at 86% calc(100% - var(--winter-ground, 0px) - 25px),
            var(--winter-snowcap), transparent),
          radial-gradient(ellipse 92% 16% at 90% 108%, var(--winter-snowbank) 96%, transparent 100%),
          radial-gradient(ellipse 62% 11% at 7% 104%, var(--winter-snowcap) 96%, transparent 100%),
          conic-gradient(from 132deg at 60% 0%,
            var(--winter-snowcap) 0 38deg, var(--winter-snowbank) 38deg 96deg, transparent 97deg)
            right 0 bottom clamp(84px, 20vh, 191px) / 56% clamp(24px, 5vh, 44px) no-repeat,
          conic-gradient(from 132deg at 60% 0%,
            var(--winter-mountain) 0 38deg, var(--winter-mountain-shade) 38deg 96deg, transparent 97deg)
            right bottom / 56% clamp(108px, 25vh, 235px) no-repeat,
          conic-gradient(from 130deg at 38% 0%,
            var(--winter-snowcap) 0 54deg, var(--winter-mountain) 54deg 100deg, transparent 101deg)
            left bottom / 52% clamp(76px, 17vh, 168px) no-repeat,
          radial-gradient(ellipse at 92% 3%, var(--winter-sky), transparent 57%),
          radial-gradient(ellipse at 7% 58%, var(--winter-violet-sky), transparent 58%);
        background: ${snowman}, var(--winter-landscape) var(--dsw-alias-bg-base);
      }
      body [class$="_centerCol"] [class$="_root"][data-phase="active"]:has([data-composer-card]) {
        --winter-ground: 105px;
      }

      body [data-composer-card] {
        background-color: var(--winter-red-panel);
        background-image: linear-gradient(156deg, var(--winter-red-wash), transparent 55%);
        border: 1px solid var(--winter-red-bright);
        border-block-start-width: 3px;
      }
      body [data-composer-card]:focus-within {
        border-color: var(--winter-red-focus);
      }
      body [data-composer-card] button[class$="_primary"]:not(:disabled) {
        background-color: var(--winter-red);
      }
      body [data-composer-card] button[class$="_primary"]:not(:disabled):hover {
        background-color: #92172d;
      }
      body [data-composer-card]::before {
        content: "";
        position: absolute;
        inset-block-start: -10px;
        inset-inline-end: 14px;
        width: 63px;
        height: 23px;
        pointer-events: none;
        transform: rotate(-5deg);
        clip-path: polygon(0 18%, 5% 5%, 80% 5%, 89% 13%, 95% 50%,
          100% 85%, 96% 91%, 94% 85%, 90% 95%, 87% 88%, 83% 98%,
          77% 53%, 74% 59%, 72% 91%, 68% 87%, 65% 94%, 60% 88%,
          65% 50%, 6% 51%, 0 38%);
        background:
          repeating-linear-gradient(112deg, rgb(255 255 255 / .12) 0 1px, transparent 1px 3px),
          repeating-linear-gradient(90deg, transparent 0 12px,
            var(--winter-knit-stripe) 12px 14px, transparent 14px 16px,
            var(--winter-knit-stripe) 16px 17px, transparent 17px 23px),
          linear-gradient(#e64557, #a51d35);
      }

      body :has(> [data-shell-overlay]):not([data-sidebar-collapsed])
        > [class$="_sidebarCol"] button[class$="_newSession"]::before,
      .dsh-winter-snow-options .winter-hat {
        background: var(--winter-hat);
        background-repeat: no-repeat;
        transform: rotate(-16deg);
      }
      body :has(> [data-shell-overlay]):not([data-sidebar-collapsed])
        > [class$="_sidebarCol"] button[class$="_newSession"]::before {
        content: "";
        position: absolute;
        inset-inline-start: 8px;
        inset-block-start: 5px;
        width: 23px;
        height: 24px;
        pointer-events: none;
      }
      .dsh-winter-snow-options .winter-hat {
        width: 15px;
        height: 15px;
      }
      body [class$="_userStack"] > :is([class$="_bubble"], [data-message-bubble]) {
        background-color: #982039;
        background-image: linear-gradient(154deg, #b52d46, #831b33 85%);
        color: #fff6f7;
        box-shadow: inset 0 1px 0 rgb(255 220 225 / .54);
      }

      /* Each decoration is painted on the host surface so it follows its page. */
      body :has(> [data-shell-overlay]):not([data-sidebar-collapsed])
        > [class$="_sidebarCol"] > :is([class$="_root"], [class*="_root "]):has(> [data-window-drag]) {
        background-image:
          var(--winter-candy-stripe),
          linear-gradient(to top, var(--winter-red-wash), transparent);
        background-position: center bottom, center bottom;
        background-size: calc(100% - 24px) 3px, 100% 96px;
        background-repeat: no-repeat;
      }
      body [class$="_root"][data-phase] > [class$="_header"],
      body [data-plugin-page-header],
      body [data-plugin-panel] :is([class$="_pageHead"], [class$="_detailTop"])[data-window-drag] {
        background-image: var(--winter-candy-stripe), var(--winter-red-glow);
        background-position: left 20px bottom, center;
        background-size: 72px 3px, 100% 100%;
        background-repeat: no-repeat;
      }
      body [data-plugin-panel] {
        background-image:
          radial-gradient(circle at 34% 32%, #fff7ee 0 1px, transparent 2px),
          radial-gradient(circle, #db425a 0 6px, #a7223d 7px, transparent 8px),
          radial-gradient(circle, #fff5dc 0 4px, #d69b5e 5px, transparent 6px),
          radial-gradient(ellipse at 100% 100%, var(--winter-red-wash), transparent 45%),
          radial-gradient(ellipse at 100% 10%, var(--winter-sky), transparent 58%);
        background-position: right 24px bottom 24px, right 24px bottom 24px,
          right 45px bottom 31px, center, center;
        background-size: 16px 16px, 16px 16px, 12px 12px, auto, auto;
        background-repeat: no-repeat;
      }

      #dsh-winter-snow {
        --winter-crystal-opacity: .30;
        --winter-air: #5e8fbd;
        --winter-light: rgb(118 181 239 / .24);
        --winter-reflection: rgb(161 203 215 / .17);
        --winter-violet: rgb(157 166 235 / .12);
        position: fixed;
        inset: 0;
        z-index: 2;
        overflow: hidden;
        pointer-events: none;
        user-select: none;
        color: var(--winter-air);
        background:
          radial-gradient(ellipse at 100% 0%, var(--winter-light), transparent 38%),
          radial-gradient(ellipse at 99% 28%, var(--winter-violet), transparent 27%),
          radial-gradient(ellipse at 0% 100%, var(--winter-reflection), transparent 34%);
      }
      body[data-ds-dark-theme] #dsh-winter-snow {
        --winter-crystal-opacity: .26;
        --winter-air: #bfeeff;
        --winter-light: rgb(44 160 212 / .24);
        --winter-reflection: rgb(68 133 196 / .17);
        --winter-violet: rgb(119 100 220 / .13);
      }
      #dsh-winter-snow::before {
        content: "";
        position: absolute;
        inset: -25% -12% auto auto;
        width: min(66vw, 940px);
        height: 48%;
        border-radius: 50%;
        transform: rotate(-26deg);
        background: radial-gradient(ellipse,
          transparent 48%,
          var(--winter-reflection) 58%,
          var(--winter-light) 61%,
          var(--winter-violet) 67%,
          transparent 73%);
        mask-image: linear-gradient(90deg, transparent, #000 44%, #000 88%, transparent);
      }
      #dsh-winter-snow > * { position: absolute; }
      #dsh-winter-snow .winter-crystal {
        width: var(--winter-size);
        height: var(--winter-size);
        opacity: var(--winter-crystal-opacity);
        transform: translate(-50%, -50%);
      }
      body:not([data-ds-dark-theme]) #dsh-winter-snow .winter-crystal {
        filter: brightness(.34) saturate(2.4);
      }
      #dsh-winter-snow .winter-spark {
        width: var(--winter-size);
        height: var(--winter-size);
        background: currentColor;
        border-radius: 50%;
        opacity: .34;
        box-shadow: 0 0 5px currentColor;
      }
      #dsh-winter-snow .winter-spark:nth-child(3n) {
        border-radius: 0;
        transform: rotate(45deg);
      }
      #dsh-winter-snow .winter-storm {
        display: none;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      body:not([data-ds-dark-theme]) #dsh-winter-snow .winter-storm {
        filter: brightness(.48) saturate(2);
      }
      @media (prefers-reduced-motion: no-preference) {
        #dsh-winter-snow[data-mode="animated"] .winter-storm {
          display: block;
        }
      }
      @media (max-width: 640px) {
        #dsh-winter-snow .winter-crystal { scale: .64; }
        body [data-composer-card]::before { scale: .8; transform-origin: top right; }
        body :has(> [data-shell-overlay]) > [class$="_centerCol"],
        body [class$="_centerCol"] [class$="_root"][data-phase]:has([data-composer-card]) {
          background: var(--winter-landscape) var(--dsw-alias-bg-base);
        }
      }
      @media (forced-colors: active) {
        #dsh-winter-snow { display: none; }
        body [data-composer-card]::before { display: none; }
      }
      .dsh-winter-snow-setting {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px 16px;
        padding: 10px 12px;
        border-inline-start: 3px solid var(--winter-red-bright);
        border-radius: 8px;
        background: var(--winter-red-glow);
        font-weight: 500;
        color: var(--dsw-alias-label-primary);
      }
      .dsh-winter-snow-options {
        display: inline-flex;
        gap: 2px;
        padding: 3px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 11px;
        background:
          repeating-linear-gradient(135deg, var(--winter-red) 0 3px,
            var(--winter-snowman) 3px 6px) center bottom / calc(100% - 20px) 2px no-repeat,
          var(--dsw-alias-bg-module-platform);
      }
      .dsh-winter-snow-options button {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        border: 1px solid transparent;
        border-radius: 8px;
        padding: 5px 10px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: .9em;
        cursor: pointer;
      }
      .dsh-winter-snow-options button:hover {
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .dsh-winter-snow-options button[aria-pressed="true"] {
        border-color: var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
        box-shadow: 0 1px 3px rgb(10 27 48 / .14);
      }
      .dsh-winter-snow-options button:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 2px;
      }
      .dsh-winter-snow-options button span {
        color: var(--dsw-alias-state-business-primary);
      }
    `

    function drawCrystal(canvas, size, angle, lineWidth = 0.88) {
      canvas.width = canvas.height = size * 2
      const brush = canvas.getContext('2d')
      if (!brush) return
      brush.translate(size, size)
      brush.scale(size / 50, size / 50)
      brush.rotate(angle * Math.PI / 180)
      brush.strokeStyle = '#e2f6ff'
      brush.lineWidth = lineWidth
      brush.lineCap = 'round'
      brush.lineJoin = 'round'
      for (let arm = 0; arm < 6; arm++) {
        brush.rotate(Math.PI / 3)
        brush.beginPath()
        brush.moveTo(0, -7)
        brush.lineTo(0, -45)
        brush.moveTo(-3, -39)
        brush.lineTo(0, -45)
        brush.lineTo(3, -39)
        brush.moveTo(-6, -4)
        brush.lineTo(0, -7)
        brush.lineTo(6, -4)
        for (const [stem, width] of [[13, 8], [23, 10], [34, 5]]) {
          brush.moveTo(-width, -stem - width)
          brush.lineTo(0, -stem)
          brush.lineTo(width, -stem - width)
        }
        brush.stroke()
      }
    }

    const snowDepths = [
      { count: 155, minSize: 0.8, maxSize: 2.7, fall: 46, wind: 0.68, opacity: 0.38 },
      { count: 48, minSize: 4, maxSize: 24, fall: 86, wind: 1.05, opacity: 0.62 },
      { count: 15, minSize: 25, maxSize: 88, fall: 160, wind: 1.55, opacity: 0.55 },
    ]

    function createSnowstorm(canvas) {
      const brush = canvas.getContext('2d')
      if (!brush) return { setMode() {}, dispose() {} }

      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      const crystal = document.createElement('canvas')
      const haze = document.createElement('canvas')
      crystal.width = 0
      let mode = 'static'
      let frame = null
      let previousTime = null
      let elapsed = 2.5
      let width = 0
      let height = 0
      let flakes = []

      function resize() {
        if (frame === null) return
        width = canvas.clientWidth
        height = canvas.clientHeight
        if (!width || !height) return
        // Cap the backing store on large and high-DPI displays.
        const ratio = Math.min(window.devicePixelRatio || 1, 1.75, Math.sqrt(3_500_000 / (width * height)))
        canvas.width = Math.round(width * ratio)
        canvas.height = Math.round(height * ratio)
        brush.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)

        const density = Math.min(1.55, Math.max(0.48, width * height / 840_000))
        flakes = snowDepths.flatMap((depth, layer) => (
          Array.from({ length: Math.round(depth.count * density) }, (_, index) => ({
            layer,
            depth,
            x: Math.random() * width,
            y: Math.random() * height,
            size: depth.minSize + Math.random() ** 1.2 * (depth.maxSize - depth.minSize),
            speed: 0.72 + Math.random() * 0.68,
            phase: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 1.5,
            diffuse: layer === 2 && index % 3 === 0,
          }))
        ))
      }

      function drawFrame(time) {
        const delta = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, 0.05)
        previousTime = time
        elapsed += delta
        const gust = (0.5 - 0.5 * Math.cos(elapsed * 0.72)) ** 2
        const wind = 46 + gust * 160 + Math.sin(elapsed * 0.39) * 22
        brush.clearRect(0, 0, width, height)
        brush.fillStyle = '#dcf5ff'
        brush.strokeStyle = '#dcf5ff'

        for (const flake of flakes) {
          const { depth, size, speed, phase, layer } = flake
          const horizontal = wind * depth.wind * speed + Math.sin(elapsed * 1.45 + phase) * (8 + layer * 12)
          const vertical = depth.fall * speed * (1 + gust * 0.35)
          flake.x += horizontal * delta
          flake.y += vertical * delta

          if (flake.x > width + size) flake.x = -size
          if (flake.y > height + size) {
            flake.y = -size
            flake.x = Math.random() * width
          }

          brush.globalAlpha = depth.opacity * (0.72 + speed * 0.26)
          if (layer === 0) {
            const trail = 0.012 + gust * 0.023
            brush.lineWidth = size * 0.54
            brush.lineCap = 'round'
            brush.beginPath()
            brush.moveTo(flake.x - horizontal * trail, flake.y - vertical * trail)
            brush.lineTo(flake.x, flake.y)
            brush.stroke()
          } else {
            brush.save()
            brush.translate(flake.x, flake.y)
            brush.rotate(phase + elapsed * flake.spin)
            brush.drawImage(flake.diffuse ? haze : crystal, -size / 2, -size / 2, size, size)
            brush.restore()
          }
        }
        frame = window.requestAnimationFrame(drawFrame)
      }

      function syncPlayback() {
        if (mode === 'animated' && !motion.matches && !document.hidden) {
          if (frame !== null) return
          if (!crystal.width) {
            drawCrystal(crystal, 96, 0, 1.8)
            haze.width = haze.height = 96
            const glow = haze.getContext('2d')
            const gradient = glow.createRadialGradient(48, 48, 2, 48, 48, 48)
            gradient.addColorStop(0, 'rgb(227 249 255 / .7)')
            gradient.addColorStop(0.28, 'rgb(214 243 255 / .26)')
            gradient.addColorStop(1, 'rgb(206 238 255 / 0)')
            glow.fillStyle = gradient
            glow.fillRect(0, 0, 96, 96)
          }
          frame = window.requestAnimationFrame(drawFrame)
          resize()
        } else if (frame !== null) {
          window.cancelAnimationFrame(frame)
          frame = null
          previousTime = null
          brush.clearRect(0, 0, width, height)
        }
      }

      motion.addEventListener('change', syncPlayback)
      document.addEventListener('visibilitychange', syncPlayback)
      window.addEventListener('resize', resize)

      return {
        setMode(value) {
          mode = value
          syncPlayback()
        },
        dispose() {
          mode = 'static'
          syncPlayback()
          motion.removeEventListener('change', syncPlayback)
          document.removeEventListener('visibilitychange', syncPlayback)
          window.removeEventListener('resize', resize)
        },
      }
    }

    function createSnowLayer(mode) {
      const layer = document.createElement('div')
      layer.id = 'dsh-winter-snow'
      layer.setAttribute('aria-hidden', 'true')
      layer.dataset.mode = mode

      for (const [left, top, size, angle] of crystalPositions) {
        const crystal = document.createElement('canvas')
        crystal.className = 'winter-crystal'
        crystal.style.left = `${left}%`
        crystal.style.top = `${top}%`
        crystal.style.setProperty('--winter-size', `${size}px`)
        drawCrystal(crystal, size, angle)
        layer.append(crystal)
      }

      for (const [left, top, size] of frostPositions) {
        const spark = document.createElement('span')
        spark.className = 'winter-spark'
        spark.style.left = `${left}%`
        spark.style.top = `${top}%`
        spark.style.setProperty('--winter-size', `${size}px`)
        layer.append(spark)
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
      const canvas = document.createElement('canvas')
      canvas.className = 'winter-storm'
      layer.prepend(canvas)
      let storm

      ctx.effect(() => {
        document.head.append(sheet)
        document.body.append(layer)
        storm = createSnowstorm(canvas)
        storm.setMode(mode)
        return () => {
          storm.dispose()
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
        storm.setMode(value)
        try {
          window.localStorage.setItem(storageKey, value)
        } catch {
          // The current view can still change modes when storage is unavailable.
        }
        for (const listener of subscribers) listener()
      }

      function SnowSetting({ t }) {
        const activeMode = useSyncExternalStore(subscribe, () => mode)
        const options = ['static', 'animated']
        return createElement('div', { className: 'dsh-winter-snow-setting' },
          createElement('span', null, t('title')),
          createElement('div', {
            className: 'dsh-winter-snow-options',
            role: 'group',
            'aria-label': t('title'),
          }, options.map(value => createElement('button', {
            key: value,
            type: 'button',
            'aria-pressed': activeMode === value,
            onClick: () => setMode(value),
          }, value === 'static'
            ? createElement('span', { className: 'winter-hat', 'aria-hidden': 'true' })
            : createElement('span', { 'aria-hidden': 'true' }, '✧'), t(value)))),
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
