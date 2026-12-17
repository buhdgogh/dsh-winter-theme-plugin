window.__ModuleLoader__.load({
  id: 'dsh-winter-theme-plugin',
  factory(require) {
    const { createElement, useSyncExternalStore } = require('react')
    const name = 'dsh-winter-theme-plugin'
    const inject = ['theme', 'slots', 'locale']
    const storageKey = `${name}:snow-mode`
    const hintKey = `${name}:snowman-hinted`
    const hatStorageKey = `${name}:snowman-hat`
    const scarfStorageKey = `${name}:snowman-scarf`
    const eggWelcomeKey = `${name}:egg-welcomed`
    const settingsSlot = 'settings.general.item'
    const messages = {
      zh: {
        title: '雪花效果',
        static: '静态雪花',
        animated: '动态飘雪',
        hint: '点击对话区左下角的雪人可以打雪仗，也能给他换帽子围巾。',
        hello: '点我打雪仗！',
        snowmanLabel: '和雪人打雪仗',
        wardrobe: '雪人换装',
        changeHat: '换个帽子',
        changeScarf: '换个围巾',
        hat: '帽子',
        scarf: '围巾',
        hatOn: '新帽子，好看吗？',
        hatOff: '帽子收起来咯。',
        earmuffs: '耳朵不冷啦～',
        scarfRed: '红围巾最衬雪。',
        scarfMoss: '松绿色，很有冬天的味道。',
        scarfBlue: '冰蓝色，像雪一样。',
        welcome: '欢迎回来，先来场雪仗？',
        guest: '企鹅朋友来串门啦！',
        star: '快看，流星！',
        quip1: '别戳我，好痒～',
        quip2: '接住这个雪球！',
        quip3: '呼——好冷！',
        quip4: '帽子要掉啦！',
        quip5: '雪球存货还多着呢！',
        sneeze: '阿嚏——！',
      },
      en: {
        title: 'Snow effects',
        static: 'Static snow',
        animated: 'Falling snow',
        hint: 'Click the snowman for a snowball fight, a hat or a scarf.',
        hello: 'Poke me for a snowball fight!',
        snowmanLabel: 'Play snowballs with the snowman',
        wardrobe: 'Snowman wardrobe',
        changeHat: 'Change the hat',
        changeScarf: 'Change the scarf',
        hat: 'Hat',
        scarf: 'Scarf',
        hatOn: 'How is my new hat?',
        hatOff: 'Hat tucked away.',
        earmuffs: 'My ears are warm now!',
        scarfRed: 'Red suits the snow.',
        scarfMoss: 'Moss green smells like winter.',
        scarfBlue: 'Ice blue, just like the snow.',
        welcome: 'Welcome back. Snowball fight?',
        guest: 'A penguin friend dropped by!',
        star: 'Look, a shooting star!',
        quip1: 'Hey, that tickles!',
        quip2: 'Catch this one!',
        quip3: 'Brrr, so cold!',
        quip4: 'My hat is slipping!',
        quip5: 'Plenty more snowballs where that came from!',
        sneeze: 'Achoo!',
      },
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
    // The figure is a real element on top of the landscape, so pointer input can reach it.
    const snowmanArt = [
      'circle at 41% 25%, var(--winter-coal) 1px, transparent 1.5px',
      'circle at 59% 25%, var(--winter-coal) 1px, transparent 1.5px',
      'ellipse 12% 4% at 57% 34%, #e17b53 75%, transparent',
      'circle at 50% 67%, var(--winter-coal) 1px, transparent 1.5px',
      'circle at 50% 78%, var(--winter-coal) 1px, transparent 1.5px',
      'circle at 50% 28%, var(--winter-snowman) 8px, var(--winter-snowman-edge) 10px, transparent 10.5px',
      'circle at 50% 71%, var(--winter-snowman) 12px, var(--winter-snowman-edge) 14px, transparent 14.5px',
    ].map(gradient => `radial-gradient(${gradient})`).join(',')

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
        --winter-snowman-edge: #8fb3cc;
        --winter-splat: #9cc4e0;
        --winter-splat-soft: #f7fdff;
        --winter-star-trail: #a8d3ee;
        --winter-star-glow: rgb(120 180 220 / .85);
        --winter-coal: #374e63;
        --winter-red: #b82136;
        --winter-red-bright: #d54355;
        --winter-red-focus: #9c1731;
        --winter-red-wash: #ffdce2;
        --winter-glass-fill: rgb(200 230 249 / .5);
        --winter-glass-pool: rgb(138 186 234 / .5);
        --winter-glass-aurora: rgb(184 186 240 / .4);
        --winter-glass-sheen: rgb(255 255 255 / .82);
        --winter-glass-rim: rgb(255 255 255 / .95);
        --winter-glass-inner: rgb(255 255 255 / .45);
        --winter-glass-edge: rgb(255 255 255 / .78);
        --winter-glass-edge-focus: rgb(255 255 255 / .95);
        --winter-glass-liquid: rgb(188 221 248 / .38);
        --winter-glass-shade: rgb(42 92 138 / .55);
        --winter-glass-shadow: rgb(40 88 132 / .4);
        --winter-glass-glow: rgb(108 178 230 / .42);
        --winter-glass-chip: rgb(255 255 255 / .55);
        --winter-glass-chip-hover: rgb(255 255 255 / .85);
        --winter-glass-chip-edge: rgb(255 255 255 / .75);
        --winter-glass-blur: 20px;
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
        --winter-splat: #a9cfe8;
        --winter-splat-soft: #f2fbff;
        --winter-star-trail: #d8f2ff;
        --winter-star-glow: rgb(188 231 255 / .9);
        --winter-coal: #172c42;
        --winter-red-bright: #fb8798;
        --winter-red-focus: #ffacb8;
        --winter-red-wash: #57273a;
        --winter-glass-fill: rgb(10 20 36 / .46);
        --winter-glass-pool: rgb(56 132 194 / .4);
        --winter-glass-aurora: rgb(112 112 222 / .26);
        --winter-glass-sheen: rgb(184 230 255 / .3);
        --winter-glass-rim: rgb(206 240 255 / .3);
        --winter-glass-inner: rgb(150 210 245 / .16);
        --winter-glass-edge: rgb(138 196 238 / .38);
        --winter-glass-edge-focus: rgb(176 224 255 / .6);
        --winter-glass-liquid: rgb(58 128 190 / .3);
        --winter-glass-shade: rgb(0 0 0 / .55);
        --winter-glass-shadow: rgb(0 0 0 / .6);
        --winter-glass-glow: rgb(94 192 240 / .36);
        --winter-glass-chip: rgb(255 255 255 / .1);
        --winter-glass-chip-hover: rgb(255 255 255 / .18);
        --winter-glass-chip-edge: rgb(180 224 255 / .2);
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
        background: var(--winter-landscape) var(--dsw-alias-bg-base);
      }
      body [class$="_centerCol"] [class$="_root"][data-phase="active"]:has([data-composer-card]) {
        --winter-ground: 105px;
      }

      /* A pane of frozen glass instead of a solid card: the landscape shows
         through the blur, and slow liquid pools drift across the surface. */
      body [data-composer-card] {
        background-color: var(--winter-glass-fill);
        background-image:
          radial-gradient(ellipse 96% 76% at 50% -18%, var(--winter-glass-sheen), transparent 64%),
          radial-gradient(ellipse 58% 122% at 0% 122%, var(--winter-glass-pool), transparent 72%),
          radial-gradient(ellipse 62% 130% at 104% 116%, var(--winter-glass-aurora), transparent 74%),
          linear-gradient(170deg, transparent 40%, var(--winter-glass-liquid));
        background-repeat: no-repeat;
        border: 1px solid var(--winter-glass-edge);
        border-block-start: 3px solid var(--winter-red-bright);
        backdrop-filter: blur(var(--winter-glass-blur)) saturate(1.8) brightness(1.03);
        -webkit-backdrop-filter: blur(var(--winter-glass-blur)) saturate(1.8) brightness(1.03);
        box-shadow:
          inset 0 1px 0 var(--winter-glass-rim),
          inset 0 0 0 1px var(--winter-glass-inner),
          inset 0 -1px 0 var(--winter-glass-inner),
          inset 0 -30px 40px -30px var(--winter-glass-shade),
          0 22px 44px -26px var(--winter-glass-shadow);
      }
      /* The drifting light sits under the text, so it never washes out a word. */
      body [data-composer-card]::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        pointer-events: none;
        background-image:
          radial-gradient(ellipse 30% 170% at 50% 50%, var(--winter-glass-sheen), transparent 68%),
          radial-gradient(ellipse 26% 150% at 50% 50%, var(--winter-glass-pool), transparent 70%),
          radial-gradient(ellipse 24% 140% at 50% 50%, var(--winter-glass-aurora), transparent 72%),
          linear-gradient(106deg, transparent 49.2%,
            var(--winter-glass-sheen) 50%, transparent 50.8%),
          linear-gradient(104deg, transparent 40%,
            var(--winter-glass-sheen) 50%, transparent 60%);
        background-size: 200% 100%, 240% 100%, 280% 100%, 260% 100%, 340% 100%;
        background-repeat: no-repeat;
        opacity: .9;
        mix-blend-mode: soft-light;
        animation: winter-glass-flow 23s ease-in-out infinite;
      }
      @keyframes winter-glass-flow {
        0% { background-position: 4% 0, 96% 0, 8% 0, 130% 0, 150% 0; }
        50% { background-position: 96% 0, 4% 0, 88% 0, -30% 0, -50% 0; }
        100% { background-position: 4% 0, 96% 0, 8% 0, 130% 0, 150% 0; }
      }
      body [data-composer-card]:focus-within {
        border-color: var(--winter-glass-edge-focus);
        border-block-start-color: var(--winter-red-focus);
        box-shadow:
          inset 0 1px 0 var(--winter-glass-rim),
          inset 0 0 0 1px var(--winter-glass-inner),
          inset 0 -1px 0 var(--winter-glass-inner),
          inset 0 -30px 40px -30px var(--winter-glass-shade),
          inset 0 0 26px -12px var(--winter-glass-glow),
          0 22px 44px -26px var(--winter-glass-shadow),
          0 0 30px -10px var(--winter-glass-glow);
      }
      body [data-composer-card] [data-composer-placeholder] {
        color: var(--dsw-alias-label-tertiary);
      }
      body [data-composer-card] button[class$="_add"] {
        background-color: var(--winter-glass-chip);
        border: 1px solid var(--winter-glass-chip-edge);
        box-shadow: inset 0 1px 0 var(--winter-glass-rim);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
      }
      body [data-composer-card] button[class$="_add"]:hover {
        background-color: var(--winter-glass-chip-hover);
      }
      body [data-composer-card] button[class$="_primary"]:not(:disabled) {
        background-color: var(--winter-red);
        background-image: linear-gradient(158deg, rgb(255 255 255 / .3), transparent 56%);
        box-shadow: inset 0 1px 0 rgb(255 255 255 / .4), 0 3px 10px -4px rgb(58 18 28 / .4);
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
        body [data-composer-card] {
          --winter-glass-blur: 10px;
        }
        body [data-composer-card]::after { opacity: .72; }
        body :has(> [data-shell-overlay]) > [class$="_centerCol"],
        body [class$="_centerCol"] [class$="_root"][data-phase]:has([data-composer-card]) {
          background: var(--winter-landscape) var(--dsw-alias-bg-base);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        body [data-composer-card]::after {
          animation: none;
          background-position: 18% 0, 82% 0, 24% 0, 60% 0, 60% 0;
        }
      }
      @media (forced-colors: active) {
        #dsh-winter-snow { display: none; }
        #dsh-winter-snowman-layer { display: none; }
        body [data-composer-card]::before { display: none; }
        body [data-composer-card] {
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
        body [data-composer-card]::after { display: none; }
      }
      /* The snowman is a DOM figure so pointer input can reach it. */
      #dsh-winter-snowman-layer {
        position: fixed;
        inset: 0;
        z-index: 3;
        overflow: hidden;
        pointer-events: none;
        contain: layout style;
      }
      #dsh-winter-snowman-layer[hidden] { display: none; }
      .winter-snowman-stage {
        position: absolute;
        width: 32px;
        height: 48px;
      }
      .winter-snowman {
        --winter-snowman-scale: 1.2;
        --winter-scarf-a: #c3263d;
        --winter-scarf-b: #8f1730;
        position: absolute;
        inset: 0;
        background: ${snowmanArt};
        background-repeat: no-repeat;
        background-size: 100% 100%;
        transform: scale(var(--winter-snowman-scale));
        transform-origin: 50% 100%;
        filter: drop-shadow(0 2px 2px rgb(22 52 80 / .16));
        cursor: pointer;
        pointer-events: auto;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
        transition: transform .18s cubic-bezier(.2,.8,.3,1.2), filter .18s ease-out;
      }
      .winter-snowman:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 3px;
        border-radius: 8px;
      }
      .winter-snowman::before {
        content: "";
        position: absolute;
        inset: -14px -16px -8px -16px;
      }
      .winter-snowman[data-scarf="moss"] { --winter-scarf-a: #4f8f7b; --winter-scarf-b: #2e6656; }
      .winter-snowman[data-scarf="blue"] { --winter-scarf-a: #5787b8; --winter-scarf-b: #2f5a86; }
      .winter-snowman-stage:hover .winter-snowman,
      .winter-snowman-stage:focus-within .winter-snowman {
        transform: scale(calc(var(--winter-snowman-scale) * 1.07)) translateY(-1px);
        filter: drop-shadow(0 4px 5px rgb(22 52 80 / .2)) drop-shadow(0 0 5px rgb(198 232 255 / .9));
      }
      body[data-ds-dark-theme] .winter-snowman-stage:hover .winter-snowman,
      body[data-ds-dark-theme] .winter-snowman-stage:focus-within .winter-snowman {
        filter: drop-shadow(0 4px 6px rgb(0 0 0 / .45)) drop-shadow(0 0 6px rgb(126 208 255 / .5));
      }
      .winter-snowman-scarf {
        position: absolute;
        left: 50%;
        top: 45.5%;
        width: 21px;
        height: 7px;
        transform: translate(-50%, -50%) rotate(-3deg);
        border-radius: 4px;
        background:
          repeating-linear-gradient(90deg, transparent 0 3px, rgb(255 255 255 / .14) 3px 4px),
          linear-gradient(155deg, var(--winter-scarf-a), var(--winter-scarf-b));
        box-shadow: inset 0 1px 0 rgb(255 255 255 / .3), 0 1px 2px rgb(30 60 90 / .18);
      }
      .winter-snowman-scarf::after {
        content: "";
        position: absolute;
        right: -1px;
        top: 4px;
        width: 5px;
        height: 12px;
        border-radius: 0 2px 3px 3px;
        background: linear-gradient(180deg, var(--winter-scarf-a), var(--winter-scarf-b));
        transform: rotate(9deg);
        transform-origin: top right;
      }
      .winter-snowman-beanie,
      .winter-snowman-earmuffs {
        display: none;
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
      }
      .winter-snowman[data-hat="beanie"] .winter-snowman-beanie { display: block; }
      .winter-snowman[data-hat="earmuffs"] .winter-snowman-earmuffs { display: block; }
      .winter-snowman-beanie {
        top: 0;
        width: 20px;
        height: 10px;
        border-radius: 11px 11px 4px 4px;
        background:
          repeating-linear-gradient(90deg, transparent 0 3px, rgb(255 255 255 / .16) 3px 4px),
          linear-gradient(160deg, #e05263, #a91f36);
        box-shadow: 0 1px 2px rgb(30 60 90 / .28);
      }
      .winter-snowman-beanie::before {
        content: "";
        position: absolute;
        left: 50%;
        top: -3.5px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #fff, #dfeaf3 70%, #c4d4e2);
        transform: translateX(-50%);
        box-shadow: 0 0 2px rgb(30 60 90 / .25);
      }
      .winter-snowman-beanie::after {
        content: "";
        position: absolute;
        left: -1px;
        right: -1px;
        bottom: 0;
        height: 2.2px;
        border-radius: 2px;
        background: #fff4f0;
        box-shadow: inset 0 -1px 0 rgb(190 205 220 / .5);
      }
      .winter-snowman-earmuffs {
        top: 2px;
        width: 20px;
        height: 12px;
        background:
          radial-gradient(circle at 2px 9px, #c0394f 0 3.4px, transparent 4px),
          radial-gradient(circle at 18px 9px, #c0394f 0 3.4px, transparent 4px);
      }
      .winter-snowman-earmuffs::before {
        content: "";
        position: absolute;
        left: 1px;
        right: 1px;
        top: 0;
        height: 10px;
        border: 1.4px solid #c0394f;
        border-bottom: 0;
        border-radius: 10px 10px 0 0;
        clip-path: inset(0 0 44% 0);
      }
      .winter-snowman-wardrobe {
        position: absolute;
        left: calc(100% + 7px);
        top: 1px;
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding: 3px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px;
        background: var(--dsw-alias-bg-layer-2);
        box-shadow: 0 6px 16px rgb(12 32 56 / .2);
        opacity: 0;
        visibility: hidden;
        transform: translateY(2px);
        transition: opacity .16s ease-out, transform .16s ease-out;
        pointer-events: none;
      }
      .winter-snowman-stage:hover .winter-snowman-wardrobe,
      .winter-snowman-stage:focus-within .winter-snowman-wardrobe,
      .winter-snowman-stage[data-open] .winter-snowman-wardrobe {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
        pointer-events: auto;
      }
      .winter-snowman-stage[data-egg] .winter-snowman-wardrobe {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
      }
      .winter-wardrobe-button {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        height: 21px;
        padding: 0 6px 0 3px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 11px;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
      }
      .winter-wardrobe-button:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .winter-wardrobe-button:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 1px;
      }
      .winter-icon-hat {
        position: relative;
        width: 11px;
        height: 8px;
        border-radius: 6px 6px 2px 2px;
        background: linear-gradient(160deg, #e05061, #a91f36);
        box-shadow: inset 0 -2px 0 #fff4ee;
      }
      .winter-icon-hat::before {
        content: "";
        position: absolute;
        left: 50%;
        top: -3px;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #fff;
        transform: translateX(-50%);
        box-shadow: 0 0 0 1px #e6eff7;
      }
      .winter-icon-scarf {
        width: 11px;
        height: 9px;
        border-radius: 2px;
        background: repeating-linear-gradient(135deg,
          var(--winter-icon-scarf-a, #b82136) 0 2px, var(--winter-icon-scarf-b, #fff4f1) 2px 4px);
        transform: rotate(12deg);
      }
      .winter-penguin-hole {
        position: absolute;
        width: 22px;
        height: 30px;
        overflow: hidden;
        pointer-events: none;
      }
      .winter-penguin {
        position: absolute;
        left: 1px;
        bottom: 0;
        width: 20px;
        height: 28px;
        border-radius: 11px 11px 9px 9px;
        background: radial-gradient(ellipse at 45% 30%, #33465e, #131f30 72%);
        box-shadow: inset -2px -2px 3px rgb(0 0 0 / .25), 0 2px 4px rgb(10 30 50 / .25);
      }
      .winter-penguin::before {
        content: "";
        position: absolute;
        left: 3.5px;
        top: 7px;
        width: 13px;
        height: 19px;
        border-radius: 50% 50% 45% 45% / 55% 55% 45% 45%;
        background: linear-gradient(#f7fdff, #dcebf5);
      }
      .winter-penguin::after {
        content: "";
        position: absolute;
        left: 1.5px;
        top: 10px;
        width: 5px;
        height: 4px;
        background: #e8a13c;
        clip-path: polygon(0 0, 100% 50%, 0 100%);
      }
      .winter-penguin-eye {
        position: absolute;
        top: 9px;
        width: 2.2px;
        height: 2.2px;
        border-radius: 50%;
        background: #1d3149;
      }
      .winter-penguin-eye-left { left: 7px; }
      .winter-penguin-eye-right { left: 12px; }
      .winter-penguin-foot {
        position: absolute;
        bottom: -1px;
        width: 5px;
        height: 2px;
        border-radius: 50%;
        background: #e8a13c;
      }
      .winter-penguin-foot-left { left: 3px; }
      .winter-penguin-foot-right { left: 12px; }
      .winter-penguin-flipper {
        position: absolute;
        left: 15px;
        top: 12px;
        width: 3px;
        height: 7px;
        border-radius: 2px;
        background: #2b3f58;
        transform-origin: top center;
      }
      body[data-ds-dark-theme] .winter-penguin {
        background: radial-gradient(ellipse at 45% 30%, #3d5674, #1a2c44 72%);
        box-shadow: inset -2px -2px 3px rgb(0 0 0 / .2), 0 0 0 1px rgb(130 180 215 / .3),
          0 2px 4px rgb(10 30 50 / .3);
      }
      .winter-star {
        position: absolute;
        width: 110px;
        height: 2px;
        border-radius: 2px;
        background: linear-gradient(90deg, transparent, var(--winter-star-trail) 40%, #fff);
        transform: rotate(26deg);
        transform-origin: right center;
        filter: drop-shadow(0 0 5px var(--winter-star-glow));
        pointer-events: none;
      }
      .winter-star::after {
        content: "";
        position: absolute;
        right: -2px;
        top: -2px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 0 8px #cfefff;
      }
      .winter-bubble {
        position: absolute;
        --winter-bubble-border: var(--dsw-alias-border-l1);
        max-width: min(210px, calc(100vw - 24px));
        padding: 7px 11px;
        border: 1px solid var(--winter-bubble-border);
        border-radius: 12px 12px 12px 4px;
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
        font-size: 12.5px;
        line-height: 1.45;
        box-shadow: 0 8px 20px rgb(12 32 56 / .18);
        visibility: hidden;
        pointer-events: none;
        transform-origin: 12px 100%;
      }
      body[data-ds-dark-theme] .winter-bubble {
        --winter-bubble-border: var(--dsw-alias-border-l2);
        box-shadow: 0 10px 24px rgb(0 0 0 / .5);
      }
      .winter-bubble[data-visible] { visibility: visible; }
      .winter-bubble::after {
        content: "";
        position: absolute;
        inset-inline-start: 10px;
        inset-block-end: -5px;
        width: 9px;
        height: 9px;
        border-inline-end: 1px solid var(--winter-bubble-border);
        border-block-end: 1px solid var(--winter-bubble-border);
        background: var(--dsw-alias-bg-layer-2);
        transform: rotate(45deg);
      }
      .winter-snowball {
        position: absolute;
        border-radius: 50%;
        background: radial-gradient(circle at 34% 28%, #fff, #e2f1fb 52%, #9fc4dd 96%);
        box-shadow: 0 1px 4px rgb(18 48 76 / .4), 0 0 0 1px rgb(148 188 214 / .5);
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .winter-dust {
        position: absolute;
        width: var(--winter-dust-size, 5px);
        height: var(--winter-dust-size, 5px);
        border-radius: 50%;
        background: #d5ecfb;
        box-shadow: 0 0 5px rgb(160 210 240 / .9);
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .winter-splat {
        position: absolute;
        transform: translate(-50%, -50%);
        filter: blur(.2px);
        pointer-events: none;
      }
      body[data-ds-dark-theme] .winter-dust {
        background: #e4f5ff;
        box-shadow: 0 0 4px rgb(160 220 255 / .7);
      }
      @media (max-width: 640px) {
        .winter-snowman { --winter-snowman-scale: 1.02; }
        .winter-bubble { font-size: 12px; }
      }
      @media (hover: none) {
        .winter-snowman-wardrobe { gap: 2px; padding: 4px; }
        .winter-wardrobe-button { height: 32px; gap: 7px; font-size: 12px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .winter-snowman { transition: none; }
        .winter-snowman-wardrobe { transition: none; }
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
      .dsh-winter-snow-hint {
        flex-basis: 100%;
        margin-block-start: -2px;
        color: var(--dsw-alias-label-tertiary);
        font-size: .85em;
        font-weight: 400;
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

    const quips = ['quip1', 'quip2', 'quip3', 'quip4', 'quip5']
    const hats = ['none', 'beanie', 'earmuffs']
    const scarves = ['red', 'moss', 'blue']
    const scarfSwatches = {
      red: ['#b82136', '#fff4f1'],
      moss: ['#3f7d6a', '#e7f2ee'],
      blue: ['#3f6d9b', '#e6f0fa'],
    }
    const hatLines = { none: 'hatOff', beanie: 'hatOn', earmuffs: 'earmuffs' }
    const scarfLines = { red: 'scarfRed', moss: 'scarfMoss', blue: 'scarfBlue' }

    function readOutfit(key, length) {
      try {
        const value = Number.parseInt(window.localStorage.getItem(key) ?? '', 10)
        return value >= 0 && value < length ? value : 0
      } catch {
        return 0
      }
    }

    /*
     * The snowman reacts to pointer input: it hops, says a line, and lobs a
     * snowball that bursts on the landscape. A small wardrobe dresses it with
     * hats and scarves, and each fresh conversation gets a passing guest.
     * Everything lives in one fixed layer positioned from the conversation
     * surface, so the host layout is never touched.
     */
    function createSnowmanPlay(translate) {
      const layer = document.createElement('div')
      layer.id = 'dsh-winter-snowman-layer'
      layer.hidden = true
      const stageEl = document.createElement('div')
      stageEl.className = 'winter-snowman-stage'
      const figure = document.createElement('div')
      figure.className = 'winter-snowman'
      figure.setAttribute('role', 'button')
      figure.tabIndex = 0
      const scarfNode = document.createElement('div')
      scarfNode.className = 'winter-snowman-scarf'
      const beanie = document.createElement('div')
      beanie.className = 'winter-snowman-beanie'
      const earmuffs = document.createElement('div')
      earmuffs.className = 'winter-snowman-earmuffs'
      figure.append(scarfNode, beanie, earmuffs)

      function icon(className) {
        const node = document.createElement('span')
        node.className = className
        node.setAttribute('aria-hidden', 'true')
        return node
      }
      const wardrobe = document.createElement('div')
      wardrobe.className = 'winter-snowman-wardrobe'
      wardrobe.setAttribute('role', 'group')
      const hatButton = document.createElement('button')
      hatButton.type = 'button'
      hatButton.className = 'winter-wardrobe-button'
      const hatText = document.createElement('span')
      hatText.className = 'winter-wardrobe-text'
      hatButton.append(icon('winter-icon-hat'), hatText)
      const scarfButton = document.createElement('button')
      scarfButton.type = 'button'
      scarfButton.className = 'winter-wardrobe-button'
      const scarfText = document.createElement('span')
      scarfText.className = 'winter-wardrobe-text'
      scarfButton.append(icon('winter-icon-scarf'), scarfText)
      wardrobe.append(hatButton, scarfButton)

      const bubble = document.createElement('div')
      bubble.className = 'winter-bubble'
      bubble.setAttribute('aria-hidden', 'true')
      stageEl.append(figure, wardrobe)
      layer.append(stageEl, bubble)
      document.body.append(layer)

      let hatIndex = readOutfit(hatStorageKey, hats.length)
      let scarfIndex = readOutfit(scarfStorageKey, scarves.length)
      figure.dataset.hat = hats[hatIndex]
      figure.dataset.scarf = scarves[scarfIndex]
      paintScarfIcon()

      const animations = new Set()
      const timers = new Set()
      const eggNodes = new Set()
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      const coarsePointer = window.matchMedia('(hover: none)')
      let stage = null
      let stageView = null
      let scheduled = false
      let bubbleTimer = 0
      let bubbleAnimation = null
      let hintTimer = 0
      let hintShown = false
      let wardrobeTimer = 0
      let combo = 0
      let lastPoke = 0
      let quip = Math.floor(Math.random() * quips.length)
      let knownStage = null
      let lastEggAt = Number.NEGATIVE_INFINITY
      let welcomeChecked = false

      function play(animation) {
        animations.add(animation)
        const settle = () => animations.delete(animation)
        animation.addEventListener('finish', settle)
        animation.addEventListener('cancel', settle)
        return animation
      }

      function transient(className, style) {
        const node = document.createElement('span')
        node.className = className
        Object.assign(node.style, style)
        layer.append(node)
        return node
      }

      function later(callback, delay) {
        const timer = window.setTimeout(() => {
          timers.delete(timer)
          callback()
        }, delay)
        timers.add(timer)
      }

      function refreshLabel() {
        const label = translate('snowmanLabel')
        if (figure.getAttribute('aria-label') !== label) figure.setAttribute('aria-label', label)
        const group = translate('wardrobe')
        if (wardrobe.getAttribute('aria-label') !== group) wardrobe.setAttribute('aria-label', group)
        const hatLabel = translate('changeHat')
        if (hatButton.getAttribute('aria-label') !== hatLabel) hatButton.setAttribute('aria-label', hatLabel)
        const scarfLabel = translate('changeScarf')
        if (scarfButton.getAttribute('aria-label') !== scarfLabel) scarfButton.setAttribute('aria-label', scarfLabel)
        const hatWord = translate('hat')
        if (hatText.textContent !== hatWord) hatText.textContent = hatWord
        const scarfWord = translate('scarf')
        if (scarfText.textContent !== scarfWord) scarfText.textContent = scarfWord
      }

      function paintScarfIcon() {
        const [primary, secondary] = scarfSwatches[scarves[scarfIndex]]
        scarfButton.style.setProperty('--winter-icon-scarf-a', primary)
        scarfButton.style.setProperty('--winter-icon-scarf-b', secondary)
      }

      function pop(node) {
        if (!node || node.offsetParent === null) return
        play(node.animate([
          { scale: '.35', opacity: 0 },
          { scale: '1.1', opacity: 1, offset: 0.62 },
          { scale: '1', opacity: 1 },
        ], { duration: 340, easing: 'cubic-bezier(.2,.9,.3,1.3)' }))
      }

      function openWardrobe(duration = 3600) {
        stageEl.dataset.open = ''
        clearTimeout(wardrobeTimer)
        wardrobeTimer = window.setTimeout(() => {
          delete stageEl.dataset.open
        }, duration)
      }

      function holdWardrobe() {
        openWardrobe(coarsePointer.matches ? 6000 : 3600)
      }

      function dressHat(event) {
        hatIndex = (hatIndex + 1) % hats.length
        const hat = hats[hatIndex]
        figure.dataset.hat = hat
        try {
          window.localStorage.setItem(hatStorageKey, String(hatIndex))
        } catch {
          // The current view still wears the hat when storage is unavailable.
        }
        if (!motion.matches) {
          if (hat === 'beanie') pop(beanie)
          if (hat === 'earmuffs') pop(earmuffs)
          play(figure.animate([{ rotate: '0deg' }, { rotate: '-4deg' }, { rotate: '0deg' }], {
            duration: 320,
            easing: 'ease-in-out',
          }))
        }
        speak(hatLines[hat], 2400)
        holdWardrobe()
        if (event?.detail > 0) event.currentTarget.blur()
      }

      function dressScarf(event) {
        scarfIndex = (scarfIndex + 1) % scarves.length
        const scarf = scarves[scarfIndex]
        figure.dataset.scarf = scarf
        try {
          window.localStorage.setItem(scarfStorageKey, String(scarfIndex))
        } catch {
          // The current view still changes the scarf when storage is unavailable.
        }
        if (!motion.matches) {
          play(scarfNode.animate([
            { rotate: '-9deg' },
            { rotate: '8deg', offset: 0.55 },
            { rotate: '0deg' },
          ], { duration: 420, easing: 'ease-in-out' }))
        }
        paintScarfIcon()
        speak(scarfLines[scarf], 2400)
        holdWardrobe()
        if (event?.detail > 0) event.currentTarget.blur()
      }

      function findStage() {
        const host = document.querySelector(
          '[class$="_centerCol"] [class$="_root"][data-phase]:has([data-composer-card])',
        )
        if (!host) return null
        const rect = host.getBoundingClientRect()
        if (rect.width < 220 || rect.height < 240) return null
        return {
          host,
          rect,
          ground: Number.parseFloat(getComputedStyle(host).getPropertyValue('--winter-ground')) || 0,
        }
      }

      function layout() {
        const scene = findStage()
        if (!scene) {
          layer.hidden = true
          stage = null
          clearEggs()
          return null
        }
        stage = scene.host
        noteStage(stage)
        const left = scene.rect.left + scene.rect.width * 0.07
        const bottom = scene.rect.bottom - scene.ground - 17
        stageEl.style.left = `${left}px`
        stageEl.style.top = `${bottom - 48}px`
        layer.hidden = false
        placeBubble()
        scheduleHint()
        return { ...scene, left, bottom }
      }

      function scheduleHint() {
        if (hintShown || document.visibilityState !== 'visible') return
        hintShown = true
        try {
          if (window.localStorage.getItem(hintKey)) return
        } catch {
          return
        }
        hintTimer = window.setTimeout(showHint, 1800)
      }

      function showHint() {
        if (!stage) return
        if (layer.dataset.egg) {
          hintTimer = window.setTimeout(showHint, 2800)
          return
        }
        speak('hello', 5200)
        try {
          window.localStorage.setItem(hintKey, '1')
        } catch {
          // The hint still plays when storage is unavailable.
        }
      }

      function placeBubble() {
        if (!bubble.hasAttribute('data-visible') || !stage) return
        const left = Number.parseFloat(stageEl.style.left) || 0
        const top = Number.parseFloat(stageEl.style.top) || 0
        bubble.style.bottom = `${window.innerHeight - top + 8}px`
        const width = bubble.offsetWidth
        bubble.style.left = `${Math.max(12, Math.min(left + 6, window.innerWidth - width - 12))}px`
      }

      function speak(key, duration = 2800) {
        if (!stage) return
        refreshLabel()
        bubble.textContent = translate(key)
        bubble.dataset.line = key
        bubble.dataset.visible = ''
        bubbleAnimation?.cancel()
        const calm = motion.matches
        placeBubble()
        bubbleAnimation = bubble.animate(calm
          ? [{ opacity: 1 }]
          : [{ opacity: 0, scale: '.94' }, { opacity: 1, scale: '1' }],
        { duration: calm ? 1 : 180, easing: 'cubic-bezier(.2,.9,.3,1.15)' })

        clearTimeout(bubbleTimer)
        bubbleTimer = window.setTimeout(() => {
          const fade = bubble.animate([
            { opacity: 1, scale: '1' },
            { opacity: 0, scale: '.96' },
          ], { duration: calm ? 1 : 220, easing: 'ease-out', fill: 'forwards' })
          bubbleAnimation = fade
          fade.addEventListener('finish', () => {
            if (bubbleAnimation !== fade) return
            delete bubble.dataset.visible
            fade.cancel()
            bubbleAnimation = null
          })
        }, duration)
      }

      function dust(x, y, count, spread) {
        for (let index = 0; index < count; index++) {
          const node = transient('winter-dust', {
            left: `${x + (Math.random() - 0.5) * spread}px`,
            top: `${y - Math.random() * 6}px`,
          })
          node.style.setProperty('--winter-dust-size', `${3 + Math.random() * 4}px`)
          const drift = (Math.random() - 0.35) * spread * 1.6
          const rise = -8 - Math.random() * 24
          const animation = play(node.animate([
            { translate: '0 0', opacity: 0, scale: '.6' },
            { translate: `${drift * 0.35}px ${rise * 0.5}px`, opacity: 0.9, scale: '1', offset: 0.22 },
            { translate: `${drift}px ${rise}px`, opacity: 0, scale: '.55' },
          ], { duration: 560 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }))
          animation.addEventListener('finish', () => node.remove())
          animation.addEventListener('cancel', () => node.remove())
        }
      }

      function splat(x, y) {
        const size = 22 + Math.random() * 18
        const node = transient('winter-splat', {
          left: `${x}px`,
          top: `${y}px`,
          width: `${size}px`,
          height: `${size * 0.84}px`,
        })
        node.style.backgroundImage = [
          'radial-gradient(circle at 50% 52%, var(--winter-splat-soft) 0 30%, transparent 32%)',
          'radial-gradient(circle at 24% 40%, var(--winter-splat-soft) 0 17%, transparent 19%)',
          'radial-gradient(circle at 76% 36%, var(--winter-splat-soft) 0 14%, transparent 16%)',
          'radial-gradient(circle at 34% 76%, var(--winter-splat-soft) 0 13%, transparent 15%)',
          'radial-gradient(circle at 72% 74%, var(--winter-splat-soft) 0 11%, transparent 13%)',
          'radial-gradient(circle at 50% 52%, var(--winter-splat) 0 38%, transparent 40%)',
          'radial-gradient(circle at 24% 40%, var(--winter-splat) 0 22%, transparent 24%)',
          'radial-gradient(circle at 76% 36%, var(--winter-splat) 0 18%, transparent 20%)',
          'radial-gradient(circle at 34% 76%, var(--winter-splat) 0 17%, transparent 19%)',
          'radial-gradient(circle at 72% 74%, var(--winter-splat) 0 14%, transparent 16%)',
          'radial-gradient(circle at 88% 62%, var(--winter-splat) 0 8%, transparent 10%)',
        ].join(',')
        const animation = play(node.animate([
          { opacity: 0, scale: '.35' },
          { opacity: 0.88, scale: '1', offset: 0.12 },
          { opacity: 0.82, scale: '1', offset: 0.6 },
          { opacity: 0, scale: '1.05' },
        ], { duration: 1800, easing: 'ease-out' }))
        animation.addEventListener('finish', () => node.remove())
        animation.addEventListener('cancel', () => node.remove())
        dust(x, y, 7, size * 0.7)
      }

      function launch() {
        const scene = layout()
        if (!scene) return
        const startX = scene.left + 19
        const startY = scene.bottom - 30
        const [endX, endY] = pickTarget(scene)
        const lift = 50 + Math.random() * 80
        const node = transient('winter-snowball', { left: `${startX}px`, top: `${startY}px` })
        node.style.width = node.style.height = `${8 + Math.random() * 3}px`
        const steps = 10
        const distance = Math.hypot(endX - startX, endY - startY)
        const frames = Array.from({ length: steps + 1 }, (_, step) => {
          const progress = step / steps
          return {
            offset: progress,
            translate: `${(endX - startX) * progress}px ${(endY - startY) * progress
              - Math.sin(Math.PI * progress) * lift}px`,
            rotate: `${progress * 220}deg`,
            scale: `${1 + progress * 0.1}`,
          }
        })
        const flight = play(node.animate(frames, {
          duration: 520 + Math.min(280, distance * 0.55),
          easing: 'linear',
        }))
        flight.addEventListener('finish', () => {
          node.remove()
          splat(endX, endY)
        })
        flight.addEventListener('cancel', () => node.remove())
      }

      // Keep the splat off the composer card so it only lands on the landscape.
      function pickTarget(scene) {
        const card = document.querySelector('[data-composer-card]')?.getBoundingClientRect()
        const margin = 26
        for (let attempt = 0; attempt < 8; attempt++) {
          const x = scene.rect.left + scene.rect.width * (0.42 + Math.random() * 0.5)
          const y = scene.rect.bottom - scene.ground - (30 + Math.random() * 80)
          if (!card || x < card.left - margin || x > card.right + margin
            || y < card.top - margin || y > card.bottom + margin) return [x, y]
        }
        return [
          scene.rect.left + scene.rect.width * 0.72,
          scene.rect.bottom - scene.ground - 90,
        ]
      }

      function eggNode(className, style) {
        const node = transient(className, style)
        eggNodes.add(node)
        return node
      }

      function clearEggs() {
        for (const node of eggNodes) {
          node.getAnimations().forEach(animation => animation.cancel())
          for (const child of node.querySelectorAll('*')) {
            child.getAnimations().forEach(animation => animation.cancel())
          }
          node.remove()
        }
        eggNodes.clear()
        delete layer.dataset.egg
        delete stageEl.dataset.egg
      }

      // A fresh conversation gets a small guest: a penguin peeking over the
      // snowbank, or a shooting star across the aurora.
      function noteStage(host) {
        const phase = host.dataset.phase ?? ''
        if (host === knownStage) return
        const seen = knownStage !== null
        knownStage = host
        clearEggs()
        if (phase === 'hero') {
          if (seen) maybeEgg()
          noteWelcome()
        }
      }

      function maybeEgg() {
        if (document.visibilityState !== 'visible') return false
        if (document.querySelector('[class$="_mask"]')) return false
        const now = performance.now()
        if (now - lastEggAt < 18000) return false
        lastEggAt = now
        if (motion.matches) {
          speak('welcome', 4200)
          return true
        }
        if (Math.random() < 0.68) runPenguin()
        else runStar()
        return true
      }

      // Once per browser session, landing on a fresh conversation greets the user.
      function noteWelcome() {
        if (welcomeChecked || document.visibilityState !== 'visible') return
        if (document.querySelector('[class$="_mask"]')) return
        welcomeChecked = true
        try {
          if (window.sessionStorage.getItem(eggWelcomeKey) === '1') return
        } catch {
          return
        }
        if (!maybeEgg()) return
        try {
          window.sessionStorage.setItem(eggWelcomeKey, '1')
        } catch {
          // The greeting is still fine when storage is unavailable.
        }
      }

      function runPenguin() {
        const scene = findStage()
        if (!scene) return
        layer.dataset.egg = 'penguin'
        stageEl.dataset.egg = 'penguin'
        const x = scene.rect.left + scene.rect.width * 0.07 + 52
        const surface = scene.rect.bottom - scene.ground - 10
        const hole = eggNode('winter-penguin-hole', {
          left: `${x}px`,
          top: `${surface - 30}px`,
        })
        const penguin = document.createElement('span')
        penguin.className = 'winter-penguin'
        for (const part of [
          'winter-penguin-eye winter-penguin-eye-left',
          'winter-penguin-eye winter-penguin-eye-right',
          'winter-penguin-foot winter-penguin-foot-left',
          'winter-penguin-foot winter-penguin-foot-right',
          'winter-penguin-flipper',
        ]) {
          const node = document.createElement('span')
          node.className = part
          penguin.append(node)
        }
        hole.append(penguin)
        play(penguin.animate([
          { translate: '0 30px', opacity: 0 },
          { translate: '0 0px', opacity: 1 },
        ], { duration: 480, easing: 'cubic-bezier(.2,.9,.3,1.2)' }))
        dust(x + 11, surface, 5, 18)

        later(() => {
          if (!hole.isConnected) return
          play(penguin.animate([
            { rotate: '0deg' },
            { rotate: '-10deg', offset: 0.3 },
            { rotate: '8deg', offset: 0.65 },
            { rotate: '0deg' },
          ], { duration: 620, easing: 'ease-in-out', iterations: 2 }))
          const flipper = penguin.querySelector('.winter-penguin-flipper')
          if (flipper) {
            play(flipper.animate([
              { rotate: '0deg' },
              { rotate: '-32deg', offset: 0.4 },
              { rotate: '0deg' },
            ], { duration: 620, easing: 'ease-in-out', iterations: 2 }))
          }
          play(figure.animate([
            { translate: '0 0' },
            { translate: '0 -7px', offset: 0.4 },
            { translate: '0 0' },
          ], { duration: 520, easing: 'ease-out' }))
          speak('guest', 2200)
        }, 620)

        later(() => {
          if (!hole.isConnected) return
          const drop = play(penguin.animate([
            { translate: '0 0', opacity: 1 },
            { translate: '0 30px', opacity: 0 },
          ], { duration: 440, easing: 'cubic-bezier(.4,0,.7,.2)' }))
          drop.addEventListener('finish', () => {
            eggNodes.delete(hole)
            hole.remove()
            if (eggNodes.size === 0) {
              delete layer.dataset.egg
              delete stageEl.dataset.egg
            }
          })
          dust(x + 11, surface, 4, 16)
        }, 2260)
      }

      function runStar() {
        const scene = findStage()
        if (!scene) return
        layer.dataset.egg = 'star'
        stageEl.dataset.egg = 'star'
        const startX = scene.rect.left + scene.rect.width * (0.5 + Math.random() * 0.2)
        const startY = scene.rect.top + scene.rect.height * (0.08 + Math.random() * 0.06)
        const travelX = scene.rect.width * (0.3 + Math.random() * 0.12)
        const travelY = scene.rect.height * (0.2 + Math.random() * 0.08)
        const node = eggNode('winter-star', { left: `${startX}px`, top: `${startY}px` })
        const flight = play(node.animate([
          { translate: `${-travelX * 0.1}px ${-travelY * 0.1}px`, opacity: 0, scale: '.7' },
          { translate: '0 0', opacity: 1, offset: 0.15 },
          { translate: `${travelX}px ${travelY}px`, opacity: 0.9, offset: 0.8 },
          { translate: `${travelX * 1.12}px ${travelY * 1.12}px`, opacity: 0, scale: '.9' },
        ], { duration: 2300, easing: 'cubic-bezier(.35,.05,.55,.95)' }))
        flight.addEventListener('finish', () => {
          eggNodes.delete(node)
          node.remove()
          if (eggNodes.size === 0) {
            delete layer.dataset.egg
            delete stageEl.dataset.egg
          }
        })
        later(() => {
          if (!node.isConnected) return
          play(figure.animate([
            { rotate: '0deg' },
            { rotate: '-5deg', offset: 0.4 },
            { rotate: '0deg' },
          ], { duration: 1200, easing: 'ease-in-out' }))
          speak('star', 2800)
        }, 240)
      }

      function poke() {
        const scene = layout()
        if (!scene) return
        holdWardrobe()
        const now = performance.now()
        combo = now - lastPoke < 1300 ? combo + 1 : 1
        lastPoke = now
        const calm = motion.matches
        if (!calm) {
          play(figure.animate([
            { translate: '0 0', scale: '1 1', offset: 0 },
            { translate: '0 2px', scale: '1.07 .91', offset: 0.16 },
            { translate: '0 -11px', scale: '.94 1.08', offset: 0.44 },
            { translate: '0 0', scale: '1.04 .95', offset: 0.74 },
            { translate: '0 0', scale: '1 1', offset: 1 },
          ], { duration: 640, easing: 'ease-out' }))
          dust(scene.left + 16, scene.bottom, 6, 26)
        }
        if (combo >= 4) {
          combo = 0
          speak('sneeze')
          if (calm) return
          dust(scene.left + 16, scene.bottom, 12, 46)
          launch()
          later(launch, 90)
          later(launch, 190)
          return
        }
        speak(quips[quip])
        quip = (quip + 1 + Math.floor(Math.random() * (quips.length - 1))) % quips.length
        if (!calm) launch()
      }

      function scheduleLayout() {
        if (scheduled) return
        scheduled = true
        window.requestAnimationFrame(() => {
          scheduled = false
          layout()
        })
      }

      let reconnecting = false
      function requestConnect() {
        if (reconnecting) return
        reconnecting = true
        window.requestAnimationFrame(() => {
          reconnecting = false
          connect()
        })
      }

      function connect() {
        refreshLabel()
        const scene = findStage()
        stageView?.disconnect()
        stageView = null
        stage = scene?.host ?? null
        if (!stage) {
          layer.hidden = true
          return
        }
        stageView = new ResizeObserver(scheduleLayout)
        stageView.observe(stage)
        layout()
      }

      function onVisibility() {
        if (document.visibilityState !== 'visible') return
        scheduleLayout()
        scheduleHint()
        if (stage && stage.dataset.phase === 'hero') noteWelcome()
      }

      const watcher = new MutationObserver(records => {
        if (!stage || !stage.isConnected) requestConnect()
        else if (records.some(record => record.type === 'attributes')) scheduleLayout()
        if (!welcomeChecked && stage?.dataset.phase === 'hero') noteWelcome()
      })
      watcher.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-phase'],
      })

      figure.addEventListener('click', poke)
      hatButton.addEventListener('click', dressHat)
      scarfButton.addEventListener('click', dressScarf)
      function onTouchPointerDown(event) {
        if (event.pointerType === 'touch') openWardrobe()
      }
      figure.addEventListener('pointerdown', onTouchPointerDown)
      hatButton.addEventListener('pointerdown', onTouchPointerDown)
      scarfButton.addEventListener('pointerdown', onTouchPointerDown)
      function onKeyDown(event) {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        poke()
      }
      figure.addEventListener('keydown', onKeyDown)
      window.addEventListener('resize', scheduleLayout)
      document.addEventListener('visibilitychange', onVisibility)
      connect()

      return {
        dispose() {
          clearTimeout(bubbleTimer)
          clearTimeout(hintTimer)
          clearTimeout(wardrobeTimer)
          clearEggs()
          for (const timer of timers) clearTimeout(timer)
          timers.clear()
          for (const animation of [...animations]) animation.cancel()
          animations.clear()
          watcher.disconnect()
          stageView?.disconnect()
          window.removeEventListener('resize', scheduleLayout)
          document.removeEventListener('visibilitychange', onVisibility)
          figure.removeEventListener('click', poke)
          figure.removeEventListener('pointerdown', onTouchPointerDown)
          hatButton.removeEventListener('pointerdown', onTouchPointerDown)
          scarfButton.removeEventListener('pointerdown', onTouchPointerDown)
          figure.removeEventListener('keydown', onKeyDown)
          hatButton.removeEventListener('click', dressHat)
          scarfButton.removeEventListener('click', dressScarf)
          layer.remove()
        },
      }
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
      ctx.effect(() => ctx.locale.register(name, messages), 'winter theme translations')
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
      let playground

      ctx.effect(() => {
        document.head.append(sheet)
        document.body.append(layer)
        storm = createSnowstorm(canvas)
        storm.setMode(mode)
        playground = createSnowmanPlay(key => ctx.locale.bind(name)(key))
        return () => {
          playground.dispose()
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
          createElement('span', { className: 'dsh-winter-snow-hint' }, t('hint')),
        )
      }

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
