window.__ModuleLoader__.load({
  id: 'dsh-winter-theme-plugin',
  factory(require) {
    const { createElement, useEffect, useMemo, useRef, useState, useSyncExternalStore } = require('react')
    const name = 'dsh-winter-theme-plugin'
    const inject = ['theme', 'slots', 'locale']
    const storageKey = `${name}:snow-mode`
    const snowQualityKey = `${name}:snow-quality`
    const rangeKey = `${name}:snow-range-paused`
    const photoKey = `${name}:background`
    const hintKey = `${name}:snowman-hinted`
    const hatStorageKey = `${name}:snowman-hat`
    const scarfStorageKey = `${name}:snowman-scarf`
    const eggWelcomeKey = `${name}:egg-welcomed`
    const settingsSlot = 'settings.general.item'
    const projectTab = 'winter-project-overview'
    const projectSlot = 'sidebar.right.pane.tab'
    const projectEntrySlot = 'conversation.session.header.actions'
    const snowModes = ['static', 'animated', 'off']
    const messages = {
      zh: {
        project: '项目概览',
        runtime: '运行观测',
        runtimeView: '会话面板视图',
        traffic: '会话 Token 流量',
        usageAndBilling: '用量与计费',
        trafficEmpty: '等待模型上报用量。',
        totalTokens: '会话总用量',
        billing: '费用估算',
        billingRates: '设置单价',
        billingGuide: '按当前会话总用量和填写的单价估算。混用模型时，请填写适用的统一或加权单价。实付金额以服务商账单为准。',
        billingUnit: '每百万 Token 单价',
        billingCurrency: '币种',
        billingMissing: '请为有用量的类别填写单价。免费项填 0。',
        billingUnavailable: '暂无用量可供估算。',
        privacyLocal: '单价仅保存在当前浏览器的会话配置中。',
        uncached: '未缓存输入',
        cacheRead: '缓存读取',
        cacheWrite: '缓存写入',
        output: '模型输出',
        cacheRate: '缓存命中率',
        contextLoad: '上下文占用估计',
        contextCold: '低占用',
        contextWarm: '正在升温',
        contextHot: '高占用',
        perf: '运行耗时',
        modelTime: '模型累计耗时',
        toolTime: '工具累计耗时',
        firstToken: '平均首 Token 延迟',
        decodeRate: '平均输出速度',
        trace: 'Agent 运行链路',
        traceScope: '仅统计已加载的事件。条形的起点和长度表示开始时间与持续时间。',
        traceOlder: '显示更多事件',
        traceOldest: '最早优先',
        traceNewest: '最新优先',
        traceIssues: '异常',
        traceStart: '开始时间',
        traceEnd: '结束时间',
        traceTurn: '回合',
        traceStep: '步骤',
        traceParent: '父级工具',
        traceNoMatch: '没有符合筛选条件的事件。',
        runSummary: '会话速览',
        runActive: '正在执行',
        runSlowest: '耗时最长',
        runMostOutput: '输出最多',
        runLatestIssue: '异常事件',
        runShowTrace: '查看完整链路',
        traceEmpty: '此会话暂无可显示的运行事件。',
        traceUnavailable: '当前 Harness 没有提供所选会话的运行链路。',
        traceAll: '全部',
        traceModel: '模型请求',
        traceTool: '工具调用',
        traceSignal: '状态事件',
        traceCompaction: '上下文压缩',
        traceRetry: '模型重试',
        traceError: '回合异常',
        tracePreparing: '准备中',
        traceRunning: '运行中',
        traceDone: '已完成',
        traceFailed: '失败',
        traceStopped: '已中断',
        traceChild: '子调用',
        projectTypes: '文件类型',
        projectEntries: '目录内容',
        projectFolders: '文件夹',
        projectFiles: '文件',
        projectLoading: '正在读取当前目录…',
        projectError: '无法读取当前目录。请检查工作区是否可访问。',
        projectPreviewError: 'DSH 暂时无法打开这个文件的预览。',
        projectNoWorkspace: '此会话没有可用的工作目录。',
        projectEmpty: '这个目录是空的。',
        projectTruncated: '目录达到 DSH 的列表上限，统计基于已返回的条目。',
        projectUp: '上一级',
        projectRefresh: '刷新',
        projectShowMore: '显示更多',
        projectClear: '全部类型',
        projectNoExtension: '无扩展名',
        studio: '冬日工作台',
        title: '雪花效果',
        static: '静态雪花',
        animated: '动态飘雪',
        snowQuality: '性能档位',
        snowSmooth: '流畅',
        snowBalanced: '平衡',
        snowDetailed: '画质优先',
        snowFrameLimit: '最高',
        off: '关闭雪花',
        preview: '雪景预览',
        hatNone: '无帽',
        hatBeanie: '红白针织帽',
        hatEarmuffs: '红耳罩',
        colorRed: '红色',
        colorMoss: '松绿',
        colorBlue: '冰蓝',
        range: '雪球靶场',
        rangeToggle: '打靶',
        rangeOn: '已开启',
        rangeOff: '已暂停',
        totalHits: '累计命中',
        bestStreak: '最高连击',
        nextMilestone: '下一次里程碑进度',
        background: '背景图片',
        choosePhoto: '选择图片',
        replacePhoto: '换一张',
        clearPhoto: '还原默认背景',
        photoReading: '正在读取…',
        photoFailed: '这张图片读不出来，换 JPG、PNG 或 WebP 试试。',
        photoTooLarge: '这张图片太大了，换一张小一点的呢。',
        photoUnsaved: '图片换好了，只是浏览器不让保存，下次打开会回到默认背景。',
        photoReady: '换好背景啦，下雪也照旧。',
        hint: '拖动雪人、点空白雪地打靶，长按雪人还能摸摸头。',
        hello: '拖我到处走，点雪地打靶！',
        dragTip: '拖动我，点雪地打靶',
        snowmanLabel: '和雪人打雪仗',
        wardrobe: '雪人换装',
        changeHat: '换个帽子',
        changeScarf: '换个围巾',
        reset: '回位',
        resetHome: '回到老地方啦。',
        pet: '嘿嘿，好暖和～',
        hit1: '正中靶心！',
        hit2: '又中了！',
        hit3: '手气真好！',
        miss: '偏了一点点～',
        milestone: '已经十次啦，神射手！',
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
        pets: '桌面宠物',
        petHint: '小家伙们沿着雪地散步。点一下摸摸头，按住还能把它们拎到别处。',
        petCall: '叫它们一声',
        petPuppy: '线条小狗',
        petUsagi: '乌萨其',
        petShiba: '这狗',
        petDragTip: '拎起来放到雪地别处',
        petPuppy1: '汪！',
        petPuppy2: '一起玩雪吧！',
        petPuppy3: '尾巴都要摇断啦～',
        petUsagi1: '呜……',
        petUsagi2: '耳朵有点冷。',
        petUsagi3: '蹦、蹦、蹦！',
        petShiba1: '嗷呜——',
        petShiba2: '有吃的吗？',
        petShiba3: '我很乖的。',
      },
      en: {
        project: 'Project overview',
        runtime: 'Run monitor',
        runtimeView: 'Session panel view',
        traffic: 'Session token traffic',
        usageAndBilling: 'Usage and billing',
        trafficEmpty: 'Waiting for the model to report usage.',
        totalTokens: 'Total session usage',
        billing: 'Estimated cost',
        billingRates: 'Set unit rates',
        billingGuide: 'Estimate from session totals and your rates. For mixed models, use a shared or weighted rate. The provider invoice determines the actual charge.',
        billingUnit: 'Price per million tokens',
        billingCurrency: 'Currency',
        billingMissing: 'Enter a rate for each bucket with usage. Use 0 for free usage.',
        billingUnavailable: 'No usage to estimate yet.',
        privacyLocal: 'Rates are saved for this session in your browser.',
        uncached: 'Uncached input',
        cacheRead: 'Cache reads',
        cacheWrite: 'Cache writes',
        output: 'Model output',
        cacheRate: 'Cache hit rate',
        contextLoad: 'Estimated context usage',
        contextCold: 'Low usage',
        contextWarm: 'Warming up',
        contextHot: 'High usage',
        perf: 'Run timing',
        modelTime: 'Cumulative model time',
        toolTime: 'Cumulative tool time',
        firstToken: 'Average time to first token',
        decodeRate: 'Average output rate',
        trace: 'Agent execution trace',
        traceScope: 'Loaded events only. Bars share a time axis and show when each event started and how long it ran.',
        traceOlder: 'Show more events',
        traceOldest: 'Oldest first',
        traceNewest: 'Newest first',
        traceIssues: 'Issues',
        traceStart: 'Started',
        traceEnd: 'Ended',
        traceTurn: 'Turn',
        traceStep: 'Step',
        traceParent: 'Parent tool',
        traceNoMatch: 'No events match this filter.',
        runSummary: 'Run at a glance',
        runActive: 'In progress',
        runSlowest: 'Longest completed step',
        runMostOutput: 'Most output',
        runLatestIssue: 'Issues',
        runShowTrace: 'Show full trace',
        traceEmpty: 'This session has no execution events to show yet.',
        traceUnavailable: 'This Harness does not expose a trace for the selected session.',
        traceAll: 'All',
        traceModel: 'Model requests',
        traceTool: 'Tool calls',
        traceSignal: 'State events',
        traceCompaction: 'Context compaction',
        traceRetry: 'Model retry',
        traceError: 'Turn error',
        tracePreparing: 'Preparing',
        traceRunning: 'Running',
        traceDone: 'Complete',
        traceFailed: 'Failed',
        traceStopped: 'Interrupted',
        traceChild: 'Nested call',
        projectTypes: 'File types',
        projectEntries: 'Directory contents',
        projectFolders: 'Folders',
        projectFiles: 'Files',
        projectLoading: 'Reading this directory…',
        projectError: 'Unable to read this directory. Check workspace access.',
        projectPreviewError: 'DSH could not open a preview for this file.',
        projectNoWorkspace: 'This session has no available working directory.',
        projectEmpty: 'This directory is empty.',
        projectTruncated: 'Directory listing limit reached. Counts reflect the entries returned by DSH.',
        projectUp: 'Parent folder',
        projectRefresh: 'Refresh',
        projectShowMore: 'Show more',
        projectClear: 'All types',
        projectNoExtension: 'No extension',
        studio: 'Winter studio',
        title: 'Snow effects',
        static: 'Static snow',
        animated: 'Falling snow',
        snowQuality: 'Performance preset',
        snowSmooth: 'Smooth',
        snowBalanced: 'Balanced',
        snowDetailed: 'High quality',
        snowFrameLimit: 'Up to',
        off: 'Snow off',
        preview: 'Scene preview',
        hatNone: 'No hat',
        hatBeanie: 'Red and white beanie',
        hatEarmuffs: 'Red earmuffs',
        colorRed: 'Red',
        colorMoss: 'Moss',
        colorBlue: 'Ice blue',
        range: 'Snowball range',
        rangeToggle: 'Target practice',
        rangeOn: 'On',
        rangeOff: 'Paused',
        totalHits: 'Total hits',
        bestStreak: 'Best streak',
        nextMilestone: 'Progress to next milestone',
        background: 'Background image',
        choosePhoto: 'Choose image',
        replacePhoto: 'Replace',
        clearPhoto: 'Use the default scene',
        photoReading: 'Reading…',
        photoFailed: 'That image could not be read. Try JPG, PNG, or WebP.',
        photoTooLarge: 'That image is too large. Try a smaller one.',
        photoUnsaved: 'The picture is applied, but this browser will not keep it after a reload.',
        photoReady: 'Background updated, and the snow still falls.',
        hint: 'Drag the snowman, click the open snow to aim, or hold him for a pat.',
        hello: 'Drag me around, then click the snow to aim!',
        dragTip: 'Drag me, then click the snow to aim',
        snowmanLabel: 'Play snowballs with the snowman',
        wardrobe: 'Snowman wardrobe',
        changeHat: 'Change the hat',
        changeScarf: 'Change the scarf',
        reset: 'Reset',
        resetHome: 'Back to my corner.',
        pet: 'Hehe, so warm!',
        hit1: 'Bullseye!',
        hit2: 'Hit it again!',
        hit3: 'You are on fire!',
        miss: 'Just a little off~',
        milestone: 'Ten hits, what a sharpshooter!',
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
        pets: 'Desk pets',
        petHint: 'The little ones wander the snow. Click for a pat, or pick one up and drop it somewhere else.',
        petCall: 'Say hello',
        petPuppy: 'Line puppy',
        petUsagi: 'Usagi',
        petShiba: 'Shiba',
        petDragTip: 'Pick up and drop anywhere on the snow',
        petPuppy1: 'Woof!',
        petPuppy2: 'Let us play in the snow!',
        petPuppy3: 'My tail cannot wag any faster!',
        petUsagi1: 'Mmm…',
        petUsagi2: 'My ears are a bit cold.',
        petUsagi3: 'Hop, hop, hop!',
        petShiba1: 'Awoo—',
        petShiba2: 'Got any snacks?',
        petShiba3: 'I am a good dog.',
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

    // The snow line under the figure is shared by the painted scene and a photo.
    const snowLine = [
      pineGrove,
      `radial-gradient(ellipse 24% 18px at 86% calc(100% - var(--winter-ground, 0px) - 25px),
        var(--winter-snowcap), transparent)`,
      `radial-gradient(ellipse 92% 16% at 90% 108%,
        var(--winter-snowbank) 96%, transparent 100%)`,
      `radial-gradient(ellipse 62% 11% at 7% 104%,
        var(--winter-snowcap) 96%, transparent 100%)`,
    ].join(',')
    // Two painted ridges only belong to the drawn sky, so a photo drops them.
    const ridges = [
      `conic-gradient(from 132deg at 60% 0%,
        var(--winter-snowcap) 0 38deg, var(--winter-snowbank) 38deg 96deg, transparent 97deg)
        right 0 bottom clamp(84px, 20vh, 191px) / 56% clamp(24px, 5vh, 44px) no-repeat`,
      `conic-gradient(from 132deg at 60% 0%,
        var(--winter-mountain) 0 38deg, var(--winter-mountain-shade) 38deg 96deg, transparent 97deg)
        right bottom / 56% clamp(108px, 25vh, 235px) no-repeat`,
      `conic-gradient(from 130deg at 38% 0%,
        var(--winter-snowcap) 0 54deg, var(--winter-mountain) 54deg 100deg, transparent 101deg)
        left bottom / 52% clamp(76px, 17vh, 168px) no-repeat`,
    ].join(',')
    const skyWash = [
      'radial-gradient(ellipse at 92% 3%, var(--winter-sky), transparent 57%)',
      'radial-gradient(ellipse at 7% 58%, var(--winter-violet-sky), transparent 58%)',
    ].join(',')
    const landscape = `${snowLine},${ridges},${skyWash}`
    // A chosen picture becomes the wallpaper of the whole window: one continuous
    // sheet behind both columns, with a light veil so labels stay readable. The
    // snow line keeps running under the snowman, on top of that sheet.
    const photoScene = [
      'var(--winter-photo-veil)',
      'var(--winter-photo, linear-gradient(transparent, transparent)) center / cover no-repeat',
    ].join(',')
    // The frame that holds both columns: painting it covers the whole window
    // without repeating the picture once per column.
    const photoFrame = 'body[data-winter-photo] :has(> [class$="_sidebarCol"]):has(> [class$="_centerCol"])'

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
        --winter-ice-light: #eefbff;
        --winter-ice-face: #9cd8f6;
        --winter-ice-shadow: #468ebf;
        --winter-ice-edge: #9dcce5;
        --winter-ice-ink: #245f86;
        --winter-ice-wash: #e2f4fc;
        --winter-ice-facet: conic-gradient(from 22deg at 51% 43%,
          var(--winter-ice-light) 0 58deg, var(--winter-ice-face) 58deg 148deg,
          var(--winter-ice-shadow) 148deg 215deg, var(--winter-ice-face) 215deg 293deg,
          var(--winter-ice-light) 293deg);
        --winter-small-crystal: polygon(50% 0, 94% 29%, 94% 71%, 50% 100%, 6% 71%, 6% 29%);
        --winter-component-frost: linear-gradient(140deg,
          color-mix(in srgb, var(--winter-ice-face) 23%, transparent), transparent 74%);
        --winter-code-heading: #d9effb;
        --winter-switch-track: #bdd4e3;
        --winter-switch-on: #2675ad;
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
        --winter-ice-light: #b1edff;
        --winter-ice-face: #4f9fc9;
        --winter-ice-shadow: #255177;
        --winter-ice-edge: #3c7192;
        --winter-ice-ink: #b1e7ff;
        --winter-ice-wash: #162e46;
        --winter-code-heading: #1d415a;
        --winter-switch-track: #435f74;
        --winter-switch-on: #328abf;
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
      /* A photo background reuses the theme's snow line, softened so the picture
         still shows through it, with a veil for label contrast. */
      body[data-winter-photo] {
        --winter-photo-veil: linear-gradient(180deg,
          rgb(246 249 253 / .1), rgb(246 249 253 / .34) 72%, rgb(246 249 253 / .46));
        --winter-sidebar-frost: linear-gradient(180deg,
          rgb(246 249 253 / .5), rgb(246 249 253 / .42) 52%, rgb(246 249 253 / .34));
        --winter-sidebar-edge: rgb(255 255 255 / .62);
        --winter-snowcap: rgb(242 248 253 / .95);
        --winter-snowbank: rgb(232 243 251 / .9);
        --winter-pine: rgb(131 175 169 / .92);
        --winter-pine-snow: rgb(189 217 215 / .9);
      }
      body[data-ds-dark-theme][data-winter-photo] {
        --winter-photo-veil: linear-gradient(180deg,
          rgb(9 14 26 / .32), rgb(9 14 26 / .56) 72%, rgb(9 14 26 / .64));
        --winter-sidebar-frost: linear-gradient(180deg,
          rgb(9 14 26 / .42), rgb(9 14 26 / .34) 52%, rgb(9 14 26 / .26));
        --winter-sidebar-edge: rgb(180 224 255 / .22);
        --winter-snowcap: rgb(42 75 101 / .95);
        --winter-snowbank: rgb(23 42 66 / .9);
        --winter-pine: rgb(59 107 112 / .92);
        --winter-pine-snow: rgb(87 133 142 / .9);
      }
      /* The host fades the composer seat into a flat colour; over a picture that
         reads as an opaque band, so it fades into a soft bed instead. */
      body[data-winter-photo] [class$="_centerCol"] [class$="_composerSeat"] {
        background-image: linear-gradient(180deg,
          rgb(246 249 253 / 0), rgb(246 249 253 / .55) 40%, rgb(246 249 253 / .86));
      }
      body[data-ds-dark-theme][data-winter-photo] [class$="_centerCol"] [class$="_composerSeat"] {
        background-image: linear-gradient(180deg,
          rgb(9 14 26 / 0), rgb(9 14 26 / .58) 40%, rgb(9 14 26 / .88));
      }

      /* Use DSH's layout marker and CSS module names without their build hashes. */
      body :has(> [data-shell-overlay]) > [class$="_centerCol"],
      body [class$="_centerCol"] [class$="_root"][data-phase]:has([data-composer-card]) {
        --winter-landscape: ${landscape};
        background: var(--winter-landscape) var(--dsw-alias-bg-base);
      }
      /* The picture is the wallpaper of the whole window: the frame around both
         columns carries one continuous sheet, and the columns go see-through so
         the sidebar and the conversation share the same view. */
      ${photoFrame} {
        background: ${photoScene} var(--dsw-alias-bg-base);
      }
      ${photoFrame} > [class$="_centerCol"],
      body[data-winter-photo] [class$="_centerCol"] [class$="_root"][data-phase]:has([data-composer-card]) {
        --winter-landscape: ${snowLine};
        background: var(--winter-landscape) transparent;
      }
      /* The sidebar floats over the picture on a pane of frost, so its labels
         keep their contrast while the scene still reads through. */
      ${photoFrame} > [class$="_sidebarCol"] {
        background: var(--winter-sidebar-frost);
        border-inline-end-color: var(--winter-sidebar-edge);
      }
      ${photoFrame} > [class$="_sidebarCol"] > [data-plugin] > [class*="_root"] {
        background: transparent;
      }
      ${photoFrame} > [class$="_sidebarCol"] [class$="_scrollFade"] {
        background-image: none;
      }
      body [class$="_centerCol"] [class$="_root"][data-phase="active"]:has([data-composer-card]) {
        --winter-ground: 105px;
      }

      /* A pane of frozen glass instead of a solid card: the landscape shows
         through the blur, and slow liquid pools drift across the surface. */
      body [data-composer-card] {
        background-color: var(--winter-glass-fill);
        background-image:
          conic-gradient(from 13deg at 0 0, transparent 0 129deg,
            color-mix(in srgb, var(--winter-ice-face) 48%, transparent) 129deg 149deg,
            color-mix(in srgb, var(--winter-ice-light) 75%, transparent) 149deg 166deg,
            transparent 166deg),
          radial-gradient(ellipse 96% 76% at 50% -18%, var(--winter-glass-sheen), transparent 64%),
          radial-gradient(ellipse 58% 122% at 0% 122%, var(--winter-glass-pool), transparent 72%),
          radial-gradient(ellipse 62% 130% at 104% 116%, var(--winter-glass-aurora), transparent 74%),
          linear-gradient(170deg, transparent 40%, var(--winter-glass-liquid));
        background-size: 35px 26px, auto, auto, auto, auto;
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
      body:where(:has(> #dsh-winter-snow[data-mode="animated"])) [data-composer-card] {
        --winter-glass-blur: 11px;
      }
      body:where(:has(> #dsh-winter-snow[data-mode="animated"])) [data-composer-card]::after {
        animation-timing-function: steps(184);
      }
      /* The backdrop changes on every scroll frame; shorten the blur and freeze its sheen. */
      body[data-winter-scroll] [data-composer-card] {
        --winter-glass-blur: 7px;
      }
      body[data-winter-scroll] [data-composer-card]::after {
        animation-play-state: paused;
      }
      body[data-winter-scroll]:where(:has(> #dsh-winter-snow[data-mode="animated"])) [data-composer-card] {
        /* Use a tinted surface while the transcript moves under the live canvas. */
        background-color: color-mix(in srgb, var(--winter-glass-fill) 56%, var(--dsw-specific-input-major));
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
      }
      body[data-winter-scroll]:where(:has(> #dsh-winter-snow[data-mode="animated"])) [data-composer-card]::after {
        mix-blend-mode: normal;
        opacity: .55;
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
        background-image: var(--winter-component-frost);
        border: 1px solid var(--winter-glass-chip-edge);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--winter-ice-light) 55%, transparent);
        box-shadow: inset 0 1px 0 var(--winter-glass-rim);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
      }
      body[data-winter-scroll]:where(:has(> #dsh-winter-snow[data-mode="animated"])) [data-composer-card] button[class$="_add"] {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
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
      body [data-composer-card] [data-composer-chip] {
        background-image: var(--winter-component-frost);
        box-shadow: inset 0 0 0 1px var(--winter-ice-edge);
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

      /* Restyle the host readings in place, including its native occupancy arc. */
      body [data-composer-dock] {
        gap: clamp(4px, 1vw, 8px);
        --winter-stat-glass: #f3faff;
        --winter-stat-warm: #fff4f5;
        --winter-stat-ice: #216681;
        --winter-stat-aurora: #544b9a;
        --winter-stat-accent: var(--winter-stat-aurora);
        --winter-stat-surface: var(--winter-stat-glass);
      }
      body[data-ds-dark-theme] [data-composer-dock] {
        --winter-stat-glass: #173044;
        --winter-stat-warm: #392437;
        --winter-stat-ice: #a4e4fa;
        --winter-stat-aurora: #d2c8ff;
      }
      body [data-composer-dock] :is(
        [data-composer-stat] [class$="_pill"],
        button[class$="_trigger"]:has(circle[stroke-dasharray])
      ) {
        box-sizing: border-box;
        gap: 5px;
        padding: 1px clamp(4px, 1vw, 9px);
        border-radius: 999px;
        corner-shape: round;
        color: var(--winter-stat-accent);
        background: var(--winter-stat-surface);
        background-image: linear-gradient(155deg, var(--winter-glass-inner), transparent 72%);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 24%, transparent);
      }
      body [data-composer-dock] [data-composer-stat="activity"] [class$="_pill"] {
        --winter-stat-accent: var(--winter-red-focus);
        --winter-stat-surface: var(--winter-stat-warm);
      }
      body [data-composer-dock] [data-composer-stat="usage"] [class$="_pill"] {
        --winter-stat-accent: var(--winter-stat-ice);
      }
      body [data-composer-dock] :is(
        [data-composer-stat] button[class$="_pill"],
        button[class$="_trigger"]:has(circle[stroke-dasharray])
      ):is(:hover, :focus-visible, [aria-expanded="true"]) {
        background-color: color-mix(in srgb, currentColor 14%, var(--winter-stat-surface));
        box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 52%, transparent);
      }
      body [data-composer-dock] :is([data-composer-stat="activity"], [data-composer-stat="usage"])
        [class$="_pill"] > svg[aria-hidden] {
        display: none;
      }
      body [data-composer-dock] :is([data-composer-stat="activity"], [data-composer-stat="usage"])
        [class$="_pill"]::before {
        content: "";
        pointer-events: none;
        width: 14px;
        height: 14px;
        flex: none;
      }
      body [data-composer-dock] [data-composer-stat="activity"] [class$="_pill"]::before {
        background:
          repeating-linear-gradient(125deg, currentColor 0 3px, #fff4f1 3px 5px) 2px 3px / 10px 2px,
          linear-gradient(currentColor, currentColor) 0 6px / 14px 2px,
          linear-gradient(currentColor, currentColor) 4px 9px / 7px 2px;
        background-repeat: no-repeat;
        transform: skewX(-17deg);
      }
      body [data-composer-dock] [data-composer-stat="usage"] [class$="_pill"]::before {
        background: conic-gradient(from 31deg, #66c8e2, #2d88b5 25%, #abd9ef 25% 49%,
          #5a9fcb 49% 68%, #9ee4f1 68% 82%, #f2fcff 82%);
        clip-path: polygon(50% 0, 96% 28%, 92% 72%, 50% 100%, 8% 72%, 4% 28%);
        scale: .92;
      }
      body [data-composer-dock] button[class$="_trigger"]:has(circle[stroke-dasharray]) > svg {
        border-radius: 50%;
        background:
          conic-gradient(from 146deg at 50% 39%, var(--winter-snowcap) 0 68deg, transparent 68deg),
          linear-gradient(var(--winter-stat-glass) 54%, var(--winter-mountain) 55%);
      }
      body [data-composer-dock] button[class$="_trigger"] circle[class$="_track"] {
        stroke: color-mix(in srgb, currentColor 22%, transparent);
      }
      body [data-composer-dock] button[class$="_trigger"] circle[class$="_fill"] {
        stroke: currentColor;
      }
      [data-winter-context] {
        --winter-context-ink: #175d7e;
        --winter-context-surface: #e8f7ff;
        --winter-context-fill: linear-gradient(90deg, #46a8d5, #7184ec);
        --winter-context-spark: #8ed6f4;
      }
      [data-winter-context="warm"] {
        --winter-context-ink: #894208;
        --winter-context-surface: #fff2df;
        --winter-context-fill: linear-gradient(90deg, #efad48, #db671f);
        --winter-context-spark: #ffc478;
      }
      [data-winter-context="hot"] {
        --winter-context-ink: #a02b16;
        --winter-context-surface: #fff0e8;
        --winter-context-fill: linear-gradient(90deg, #ffae47, #ec6532 48%, #bb2528);
        --winter-context-spark: #ff9564;
      }
      body[data-ds-dark-theme] [data-winter-context] {
        --winter-context-ink: #b6eaff;
        --winter-context-surface: #16364a;
      }
      body[data-ds-dark-theme] [data-winter-context="warm"] {
        --winter-context-ink: #ffd38d;
        --winter-context-surface: #402c1e;
      }
      body[data-ds-dark-theme] [data-winter-context="hot"] {
        --winter-context-ink: #ffc0a7;
        --winter-context-surface: #4b241f;
      }
      body [data-composer-dock] button[class$="_trigger"][data-winter-context] {
        --winter-stat-accent: var(--winter-context-ink);
        --winter-stat-surface: var(--winter-context-surface);
      }
      body [data-composer-dock] button[class$="_trigger"][data-winter-context]:has(circle[stroke-dasharray]) > svg {
        background:
          conic-gradient(from 146deg at 50% 35%, var(--winter-context-spark) 0 68deg, transparent 68deg),
          var(--winter-context-surface);
      }
      body [data-composer-dock] button[class$="_trigger"][data-winter-context="hot"]:has(circle[stroke-dasharray]) > svg {
        background: radial-gradient(ellipse at 55% 84%, #fff0ae 0 15%, #ff9b4e 18% 33%, transparent 42%),
          conic-gradient(from 149deg at 44% 28%, #ef6336 0 67deg, transparent 67deg), var(--winter-context-surface);
      }
      @media (prefers-reduced-motion: no-preference) {
        body [data-composer-dock] [data-composer-stat="activity"] [class$="_pill"]::before,
        body [data-composer-dock] [data-composer-stat="usage"] [class$="_pill"]::before {
          transition: transform 180ms ease-out;
        }
        body [data-composer-dock] [data-composer-stat="activity"] [class$="_pill"]:is(:hover, :focus-visible)::before {
          transform: translateX(2px) skewX(-22deg);
        }
        body [data-composer-dock] [data-composer-stat="usage"] [class$="_pill"]:is(:hover, :focus-visible)::before {
          transform: rotate(22deg);
        }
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
        background: var(--winter-hat);
        background-repeat: no-repeat;
        transform: rotate(-16deg);
      }
      body [class$="_userStack"] > :is([class$="_bubble"], [data-message-bubble]) {
        position: relative;
        background-color: #982039;
        background-image:
          radial-gradient(ellipse 35px 14px at 12px 0, rgb(222 247 255 / .5), transparent 95%),
          linear-gradient(154deg, #b52d46, #831b33 85%);
        color: #fff6f7;
        box-shadow: inset 0 1px 0 rgb(255 220 225 / .54);
      }
      body [class$="_userStack"] > :is([class$="_bubble"], [data-message-bubble])::after {
        content: "";
        position: absolute;
        inset-inline-end: 5px;
        inset-block-start: -4px;
        width: 11px;
        height: 11px;
        pointer-events: none;
        clip-path: var(--winter-small-crystal);
        background: var(--winter-ice-facet);
      }
      body :is([data-chat-flow-kind="assistant-step"], [data-chat-flow-kind="assistant"]):not([data-chat-group-part="reasoning"]) {
        border-radius: 10px;
        background: var(--winter-component-frost) left top / 118px 38px no-repeat;
        box-shadow: inset 2px 0 color-mix(in srgb, var(--winter-ice-edge) 48%, transparent);
        padding-inline-start: 11px;
      }
      @media (forced-colors: none) {
        body :is([data-chat-flow-kind], [data-chat-call-id]) :is([data-inspect-scope][data-tool], [data-program-call]) {
          --winter-tool-edge: var(--winter-ice-edge);
          border-radius: 8px;
          background-image:
            linear-gradient(142deg, var(--winter-ice-light), transparent 78%),
            linear-gradient(318deg, var(--winter-ice-face), transparent 76%),
            var(--winter-component-frost);
          background-position: left top, right bottom, center;
          background-size: 21px 9px, 16px 8px, 100% 100%;
          background-repeat: no-repeat;
          box-shadow: inset 0 0 0 1px var(--winter-tool-edge);
        }
        body :is([data-chat-flow-kind], [data-chat-call-id]) :is([data-inspect-scope][data-tool], [data-program-call])[data-state="running"] {
          --winter-tool-edge: var(--winter-ice-ink);
        }
        body :is([data-chat-flow-kind], [data-chat-call-id]) :is([data-inspect-scope][data-tool], [data-program-call]):is([data-state="error"], [data-state="failed"]) {
          --winter-tool-edge: var(--dsw-alias-state-error-primary, var(--winter-red-bright));
        }
        body :is([data-chat-flow-kind], [data-chat-call-id]) [data-code-block-banner] {
          background-color: var(--winter-code-heading);
          background-image: radial-gradient(ellipse at 0 0, color-mix(in srgb, var(--winter-ice-light) 55%, transparent), transparent 70%);
          background-repeat: no-repeat;
          box-shadow: inset 0 -1px 0 var(--winter-ice-edge);
        }
        body [data-shortcut-modal="settings"] button[role="switch"][aria-checked] {
          background-color: var(--winter-switch-track);
          background-image:
            radial-gradient(circle at 28% 27%, rgb(240 252 255 / .65) 0 1px, transparent 1.8px),
            radial-gradient(circle at 73% 69%, rgb(240 252 255 / .58) 0 1px, transparent 1.8px),
            linear-gradient(155deg, rgb(225 247 255 / .24), transparent 64%);
          box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--winter-ice-ink) 28%, transparent);
        }
        body [data-shortcut-modal="settings"] button[role="switch"][aria-checked="true"] {
          background-color: var(--winter-switch-on);
        }
        body [data-shortcut-modal="settings"] button[role="switch"] > span:only-child {
          background-image: radial-gradient(circle at 34% 26%, #fff 0 25%, #edf8ff 56%, #b9e0f7);
          box-shadow: 0 1px 2px rgb(14 44 65 / .34);
        }
      }

      body [data-row-key^="workspace:"][role="treeitem"] > :first-child[class*="_folder"] {
        color: var(--winter-ice-ink);
        border-radius: 5px;
        background: var(--winter-component-frost);
      }
      body [data-row-key^="workspace:"][role="treeitem"][aria-expanded="true"] {
        background-image: linear-gradient(90deg, color-mix(in srgb, var(--winter-ice-face) 16%, transparent), transparent 85%);
      }
      body [data-row-key^="session:"][role="treeitem"][aria-selected="true"] {
        background-image: linear-gradient(105deg, var(--winter-ice-wash), transparent 85%);
        box-shadow: inset 2px 0 0 var(--winter-ice-face);
      }
      body [data-row-key^="session:"][role="treeitem"] > [class$="_slot"]:first-child:empty::before {
        content: "";
        display: block;
        width: 8px;
        height: 11px;
        pointer-events: none;
        clip-path: var(--winter-small-crystal);
        background: var(--winter-ice-facet);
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
      body [class$="_root"][data-phase] > [class$="_header"] {
        background-image: var(--winter-candy-stripe), var(--winter-red-glow);
        background-position: left 20px bottom, center;
        background-size: 72px 3px, 100% 100%;
        background-repeat: no-repeat;
      }
      body [data-plugin-panel] {
        --winter-plugin-surface: linear-gradient(to bottom,
          color-mix(in srgb, var(--winter-ice-wash) 72%, var(--dsw-alias-bg-base)),
          var(--dsw-alias-bg-base) 210px);
        background-color: var(--dsw-alias-bg-base);
        background-image:
          radial-gradient(circle at 34% 32%, #fff7ee 0 1px, transparent 2px),
          radial-gradient(circle, #db425a 0 6px, #a7223d 7px, transparent 8px),
          radial-gradient(circle, #fff5dc 0 4px, #d69b5e 5px, transparent 6px),
          var(--winter-plugin-surface);
        background-position: right 24px bottom 24px, right 24px bottom 24px,
          right 45px bottom 31px, top;
        background-size: 16px 16px, 16px 16px, 12px 12px, 100% 100%;
        background-repeat: no-repeat;
      }
      /* The newer sticky bar paints over scrolling content. Match its surface
         to the page above the list so the edges stay flush at every bar height. */
      body [data-plugin-panel] [data-plugin-bar][data-natural]::before {
        background: var(--winter-plugin-surface);
      }
      body [data-plugin-panel] :is([data-plugin-page-header], [class$="_pageHead"],
        [class$="_detailTop"], [class$="_moreHead"])[data-window-drag] {
        background: transparent;
      }
      body [data-plugin-panel] :is([class$="_cardIcon"], [class$="_rowIcon"]) {
        background-image: var(--winter-component-frost);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--winter-ice-edge) 55%, transparent);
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
      #dsh-winter-snow[data-mode="off"] { display: none; }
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
      .winter-ice-corners {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 1;
        overflow: hidden;
        pointer-events: none;
      }
      body:has([data-composer-card]) .winter-ice-corners { display: block; }
      .winter-ice-corner {
        position: absolute;
        width: clamp(48px, 9vw, 126px);
        height: clamp(44px, 7vw, 92px);
        opacity: .64;
      }
      .winter-ice-corner::before,
      .winter-ice-corner::after {
        content: "";
        position: absolute;
      }
      .winter-ice-corner[data-corner="top-left"] {
        inset: 0 auto auto 0;
        height: clamp(20px, 2.4vw, 34px);
      }
      .winter-ice-corner[data-corner="top-left"]::before {
        inset: 0 12% 0 0;
        clip-path: polygon(0 0, 100% 0, 87% 28%, 78% 11%, 67% 66%, 54% 24%,
          43% 83%, 32% 37%, 23% 62%, 13% 28%, 0 49%);
        background: linear-gradient(165deg, var(--winter-ice-light), var(--winter-ice-face) 45%, var(--winter-ice-shadow));
      }
      .winter-ice-corner[data-corner="top-left"]::after {
        inset: 15% 47% 8% 11%;
        clip-path: polygon(0 0, 90% 0, 75% 25%, 54% 97%, 43% 34%, 29% 68%, 19% 30%);
        background: linear-gradient(120deg, transparent, var(--winter-ice-light));
      }
      .winter-ice-corner[data-corner="top-right"] { inset: 0 0 auto auto; }
      .winter-ice-corner[data-corner="top-right"]::before {
        inset: 36% -5% 0 15%;
        background: var(--winter-ice-facet);
        clip-path: polygon(47% 0, 100% 2%, 100% 72%, 74% 100%, 62% 56%, 29% 70%, 38% 30%, 4% 21%);
      }
      .winter-ice-corner[data-corner="top-right"]::after {
        inset: 55% 42% 5% 6%;
        background: var(--winter-ice-facet);
        clip-path: polygon(46% 6%, 89% 30%, 92% 63%, 55% 96%, 15% 63%, 14% 36%);
        transform: rotate(-16deg);
      }
      .winter-ice-corner[data-corner="bottom-left"] { inset: auto auto 0 0; }
      .winter-ice-corner[data-corner="bottom-left"]::before {
        inset: 31% -16% 0 46%;
        clip-path: polygon(0 33%, 22% 12%, 52% 10%, 91% 35%, 100% 61%, 89% 79%, 68% 100%, 0 100%);
        background: radial-gradient(ellipse at 25% 31%, var(--winter-ice-light), var(--winter-ice-face) 66%, var(--winter-ice-shadow));
      }
      .winter-ice-corner[data-corner="bottom-left"]::after {
        inset: 40% -8% 3% 46%;
        clip-path: polygon(0 43%, 18% 31%, 42% 40%, 62% 16%, 82% 26%, 63% 20%, 46% 43%,
          58% 63%, 86% 53%, 59% 67%, 68% 88%, 54% 68%, 37% 78%, 51% 65%, 41% 45%, 18% 36%, 0 49%);
        background: var(--winter-ice-light);
      }
      .winter-ice-corner[data-corner="bottom-right"] { inset: auto 0 0 auto; }
      .winter-ice-corner[data-corner="bottom-right"]::before {
        inset: 0 0 0 2%;
        background: var(--winter-ice-facet);
        clip-path: polygon(0 100%, 13% 54%, 28% 49%, 37% 68%, 40% 31%, 57% 11%, 72% 30%,
          78% 56%, 87% 31%, 100% 45%, 100% 100%);
      }
      .winter-ice-corner[data-corner="bottom-right"]::after {
        inset: 32% 0 -10% 42%;
        background: linear-gradient(130deg, var(--winter-ice-light), var(--winter-ice-face) 63%, var(--winter-ice-shadow) 64%);
        clip-path: polygon(0 100%, 15% 47%, 34% 35%, 47% 65%, 67% 9%, 100% 28%, 100% 100%);
      }
      @media (max-width: 640px) {
        .winter-ice-corner { opacity: .45; }
      }
      #dsh-winter-snow .winter-storm {
        display: none;
        inset: 0;
        width: 100%;
        height: 100%;
        transform: translateZ(0);
      }
      /* No CSS filter here on purpose: the canvas is repainted every frame, and a
         filter would be re-run for all of them (and again for every scroll
         frame), which cost most of the frame budget on integrated graphics. The
         light theme's tint is baked into the colours in createSnowstorm. */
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
        body:has([data-composer-card]) .winter-ice-corners { display: none; }
        body [class$="_userStack"] > :is([class$="_bubble"], [data-message-bubble])::after { display: none; }
        #dsh-winter-snowman-layer { display: none; }
        #dsh-winter-pet-layer { display: none; }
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
        /* Above the composer seat (z 9) so the snowman survives a running
           conversation, but below the host menus and dialogs. */
        z-index: 10;
        overflow: hidden;
        pointer-events: none;
        contain: layout style;
      }
      #dsh-winter-snowman-layer[hidden] { display: none; }
      .winter-snowman-stage {
        position: absolute;
        width: 32px;
        height: 48px;
        z-index: 5;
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
        cursor: grab;
        pointer-events: auto;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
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
      /* Picked up: the figure lifts off the snow and leans with the drag. */
      .winter-snowman-stage[data-dragging] .winter-snowman {
        cursor: grabbing;
        transform: scale(calc(var(--winter-snowman-scale) * 1.14))
          translateY(-4px) rotate(var(--winter-drag-tilt, 0deg));
        filter: drop-shadow(0 10px 9px rgb(22 52 80 / .26))
          drop-shadow(0 0 9px rgb(210 242 255 / .95));
        transition: filter .18s ease-out;
      }
      body[data-ds-dark-theme] .winter-snowman-stage[data-dragging] .winter-snowman {
        filter: drop-shadow(0 10px 10px rgb(0 0 0 / .5))
          drop-shadow(0 0 10px rgb(126 208 255 / .6));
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
        bottom: 2px;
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
      /* Near the right edge the wardrobe opens towards the snow instead. */
      .winter-snowman-stage[data-flip] .winter-snowman-wardrobe {
        left: auto;
        right: calc(100% + 7px);
      }
      /* A dragged figure keeps the wardrobe out of the way, whatever else opens it. */
      #dsh-winter-snowman-layer .winter-snowman-stage[data-dragging] .winter-snowman-wardrobe {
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
        z-index: 6;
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
        z-index: 3;
        border-radius: 50%;
        background: radial-gradient(circle at 34% 28%, #fff, #e2f1fb 52%, #9fc4dd 96%);
        box-shadow: 0 1px 4px rgb(18 48 76 / .4), 0 0 0 1px rgb(148 188 214 / .5);
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .winter-dust {
        position: absolute;
        z-index: 3;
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
        z-index: 3;
        transform: translate(-50%, -50%);
        filter: blur(.2px);
        pointer-events: none;
      }
      /* The open snow doubles as a range: a bullseye target is planted in the
         snowbank, snowballs fly at the click point, and the figure keeps score. */
      .winter-target {
        position: absolute;
        z-index: 2;
        width: 38px;
        height: 36px;
        transform: translate(-50%, -50%);
        transform-origin: 50% 92%;
        pointer-events: none;
        filter: drop-shadow(0 2px 2px rgb(24 56 84 / .18));
        --winter-target-red: #c22a41;
      }
      body[data-ds-dark-theme] .winter-target {
        --winter-target-red: #ef5d72;
        filter: drop-shadow(0 2px 3px rgb(0 0 0 / .4)) drop-shadow(0 0 5px rgb(150 210 245 / .28));
      }
      .winter-target::before {
        content: "";
        position: absolute;
        left: 1px;
        right: 1px;
        bottom: 0;
        height: 13px;
        border-radius: 50% 50% 44% 44% / 72% 72% 40% 40%;
        background: radial-gradient(ellipse at 40% 18%, #fff, var(--winter-snowman) 62%,
          var(--winter-snowman-edge) 100%);
        box-shadow: 0 1px 2px rgb(24 56 84 / .16);
      }
      .winter-target::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 5px;
        width: 2px;
        height: 14px;
        margin-left: -1px;
        border-radius: 1px;
        background: linear-gradient(180deg, #c1915f, #8a6144);
      }
      .winter-target-face {
        position: absolute;
        z-index: 2;
        left: 50%;
        top: 0;
        width: 22px;
        height: 22px;
        margin-left: -11px;
        border-radius: 50%;
        background:
          radial-gradient(circle at 50% 50%,
            var(--winter-target-red) 0 3.6px, #fbfdff 3.8px 6.7px,
            var(--winter-target-red) 6.9px 9.1px, #fbfdff 9.3px 10.6px);
        box-shadow: inset 0 0 0 1px rgb(116 150 178 / .45), 0 1px 2px rgb(28 58 88 / .22);
      }
      .winter-burst {
        position: absolute;
        z-index: 3;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        border: 2px solid rgb(240 250 255 / .9);
        box-shadow: 0 0 10px rgb(170 220 250 / .8);
        pointer-events: none;
      }
      .winter-score-pop {
        position: absolute;
        z-index: 4;
        transform: translate(-50%, -50%);
        padding: 1px 7px;
        border-radius: 999px;
        background: var(--winter-red);
        color: #fff6f7;
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        line-height: 1.6;
        white-space: nowrap;
        box-shadow: 0 4px 10px rgb(60 20 30 / .3), inset 0 1px 0 rgb(255 255 255 / .35);
        pointer-events: none;
      }
      .winter-heart {
        position: absolute;
        z-index: 4;
        transform: translate(-50%, -50%);
        color: #ef8ba8;
        font-size: 11px;
        line-height: 1;
        text-shadow: 0 0 5px rgb(255 196 214 / .9);
        pointer-events: none;
      }
      body[data-ds-dark-theme] .winter-heart {
        color: #ff9fb8;
        text-shadow: 0 0 6px rgb(255 140 170 / .7);
      }
      .winter-dent {
        position: absolute;
        z-index: 1;
        width: 34px;
        height: 9px;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        background: radial-gradient(ellipse, rgb(120 160 190 / .38), rgb(120 160 190 / 0) 72%);
        box-shadow: inset 0 2px 3px rgb(80 120 155 / .28);
        pointer-events: none;
      }
      body[data-ds-dark-theme] .winter-dent {
        background: radial-gradient(ellipse, rgb(180 220 250 / .22), rgb(180 220 250 / 0) 72%);
        box-shadow: inset 0 2px 3px rgb(10 30 50 / .4);
      }
      .winter-icon-reset {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 11px;
        height: 11px;
        color: var(--dsw-alias-label-tertiary);
        font-size: 12px;
        line-height: 1;
      }
      body[data-ds-dark-theme] .winter-dust {
        background: #e4f5ff;
        box-shadow: 0 0 4px rgb(160 220 255 / .7);
      }
      @media (max-width: 640px) {
        .winter-snowman { --winter-snowman-scale: 1.02; }
        .winter-bubble { font-size: 12px; }
        .winter-target { scale: .92; }
      }
      @media (hover: none) {
        .winter-snowman-wardrobe { gap: 2px; padding: 4px; }
        .winter-wardrobe-button { height: 32px; gap: 7px; font-size: 12px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .winter-snowman { transition: none; }
        .winter-snowman-wardrobe { transition: none; }
      .winter-snowman-stage[data-dragging] .winter-snowman { transition: none; }
      }
      /* The desk pets are inline SVG figures in one fixed layer. They walk the
         snowbank under the conversation, rest, blink, and can be picked up. */
      #dsh-winter-pet-layer {
        position: fixed;
        inset: 0;
        /* Same shelf as the snowman: above the composer seat, below host menus. */
        z-index: 10;
        overflow: hidden;
        pointer-events: none;
        contain: layout style;
      }
      #dsh-winter-pet-layer[hidden] { display: none; }
      .winter-pet {
        --winter-pet-ink: #33566f;
        --winter-pet-paper: #fffdfa;
        --winter-pet-cream: #fff5e6;
        --winter-pet-cheek: #ee9aa6;
        --winter-pet-scarf: #c3263d;
        position: absolute;
        left: 0;
        top: 0;
        width: var(--winter-pet-w, 56px);
        height: var(--winter-pet-h, 49px);
        transform: translate3d(var(--winter-pet-x, 0px), var(--winter-pet-y, 0px), 0);
        transform-origin: 50% 100%;
        pointer-events: none;
        touch-action: none;
        will-change: transform;
      }
      .winter-pet[data-pet="usagi"] {
        --winter-pet-paper: #fff8e9;
        --winter-pet-cream: #fffdf5;
        --winter-pet-scarf: #4f8f7b;
      }
      .winter-pet[data-pet="shiba"] {
        --winter-pet-paper: #f4cda2;
        --winter-pet-cream: #fff1dd;
        --winter-pet-cheek: #e08f7f;
        --winter-pet-scarf: #5787b8;
      }
      body[data-ds-dark-theme] .winter-pet { --winter-pet-ink: #d7edfb; }
      body[data-ds-dark-theme] .winter-pet[data-pet="puppy"] {
        --winter-pet-paper: #e7f4ff;
        --winter-pet-cream: #f4fbff;
      }
      body[data-ds-dark-theme] .winter-pet[data-pet="usagi"] {
        --winter-pet-paper: #f2e7d5;
        --winter-pet-cream: #fbf3e6;
      }
      body[data-ds-dark-theme] .winter-pet[data-pet="shiba"] {
        --winter-pet-paper: #c99a6d;
        --winter-pet-cream: #edd8bf;
        --winter-pet-cheek: #d98876;
      }
      .winter-pet-sprite {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .winter-pet[data-dir="left"] .winter-pet-sprite { transform: scaleX(-1); }
      .winter-pet-sprite svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
        pointer-events: none;
        cursor: grab;
        filter: drop-shadow(0 2px 2px rgb(22 52 80 / .16));
      }
      .winter-pet-sprite svg .wp-hit { pointer-events: all; }
      .winter-pet[data-drag] .winter-pet-sprite svg {
        cursor: grabbing;
        filter: drop-shadow(0 7px 7px rgb(22 52 80 / .26));
      }
      .winter-pet:hover .winter-pet-sprite svg {
        filter: drop-shadow(0 3px 4px rgb(22 52 80 / .22))
          drop-shadow(0 0 4px rgb(198 232 255 / .8));
      }
      body[data-ds-dark-theme] .winter-pet-sprite svg {
        filter: drop-shadow(0 2px 3px rgb(0 0 0 / .45));
      }
      body[data-ds-dark-theme] .winter-pet:hover .winter-pet-sprite svg {
        filter: drop-shadow(0 3px 4px rgb(0 0 0 / .5))
          drop-shadow(0 0 5px rgb(126 208 255 / .5));
      }
      .winter-pet:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 3px;
        border-radius: 14px;
      }
      .winter-pet-shadow {
        position: absolute;
        left: 50%;
        bottom: -1px;
        width: calc(var(--winter-pet-w, 56px) * .66);
        height: calc(var(--winter-pet-h, 49px) * .12);
        margin-left: calc(var(--winter-pet-w, 56px) * -.33);
        border-radius: 50%;
        background: radial-gradient(ellipse, rgb(88 128 160 / .3), transparent 72%);
        opacity: 1;
        transition: opacity .16s ease-out;
      }
      body[data-ds-dark-theme] .winter-pet-shadow {
        background: radial-gradient(ellipse, rgb(0 0 0 / .4), transparent 72%);
      }
      .winter-pet[data-drag] .winter-pet-shadow { opacity: 0; }
      .winter-pet-bubble {
        position: absolute;
        z-index: 2;
        left: 50%;
        bottom: calc(100% + 5px);
        padding: 4px 8px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px 9px 9px 3px;
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
        font-size: 11.5px;
        line-height: 1.4;
        white-space: nowrap;
        box-shadow: 0 6px 14px rgb(12 32 56 / .16);
        opacity: 0;
        visibility: hidden;
        transform: translateX(-50%) translateY(4px) scale(.9);
        transform-origin: 50% 100%;
        transition: opacity .16s ease-out, transform .16s cubic-bezier(.2,.9,.3,1.2);
        pointer-events: none;
      }
      .winter-pet-bubble[data-edge="start"] {
        left: -6px;
        transform: translateY(4px) scale(.9);
        transform-origin: 18px 100%;
      }
      .winter-pet-bubble[data-edge="end"] {
        left: auto;
        right: -6px;
        transform: translateY(4px) scale(.9);
        transform-origin: calc(100% - 18px) 100%;
      }
      .winter-pet-bubble[data-visible] {
        opacity: 1;
        visibility: visible;
        transform: translateX(-50%) translateY(0) scale(1);
      }
      .winter-pet-bubble[data-edge="start"][data-visible],
      .winter-pet-bubble[data-edge="end"][data-visible] {
        transform: translateY(0) scale(1);
      }
      body[data-ds-dark-theme] .winter-pet-bubble {
        border-color: var(--dsw-alias-border-l2);
        box-shadow: 0 8px 18px rgb(0 0 0 / .5);
      }
      .winter-pet-heart {
        position: absolute;
        z-index: 3;
        transform: translate(-50%, -50%);
        color: #ef8ba8;
        font-size: 10px;
        line-height: 1;
        text-shadow: 0 0 5px rgb(255 196 214 / .9);
        pointer-events: none;
      }
      body[data-ds-dark-theme] .winter-pet-heart {
        color: #ff9fb8;
        text-shadow: 0 0 6px rgb(255 140 170 / .7);
      }
      .winter-pet-puff {
        position: absolute;
        z-index: 1;
        width: 5px;
        height: 5px;
        margin: -2.5px 0 0 -2.5px;
        border-radius: 50%;
        background: #e2f4ff;
        box-shadow: 0 0 4px rgb(170 215 245 / .8);
        transform: translate(-50%, -50%) scale(.6);
        animation: winter-pet-puff .78s ease-out forwards;
        pointer-events: none;
      }
      body[data-ds-dark-theme] .winter-pet-puff {
        background: #cfeafd;
        box-shadow: 0 0 4px rgb(120 190 240 / .6);
      }
      @keyframes winter-pet-puff {
        0% { opacity: .9; transform: translate(-50%, -50%) scale(.6); }
        100% { opacity: 0; transform: translate(-50%, -50%) translateY(-7px) scale(1.4); }
      }
      .winter-pet .wp-leg,
      .winter-pet .wp-tail,
      .winter-pet .wp-ear,
      .winter-pet .wp-eye {
        transform-box: fill-box;
      }
      .winter-pet .wp-leg { transform-origin: 50% 0%; }
      .winter-pet .wp-tail { transform-origin: 10% 55%; }
      .winter-pet .wp-ear { transform-origin: 50% 92%; }
      .winter-pet .wp-eye { transform-origin: 50% 50%; }
      .winter-pet .wp-eye { animation: winter-pet-blink 6.4s ease-in-out infinite; }
      .winter-pet[data-pet="usagi"] .wp-eye { animation-delay: -1.4s; }
      .winter-pet[data-pet="shiba"] .wp-eye { animation-delay: -3.1s; }
      .winter-pet[data-walking] .wp-leg-b { animation: winter-pet-step .58s ease-in-out infinite; }
      .winter-pet[data-walking] .wp-leg-f { animation: winter-pet-step .58s ease-in-out infinite -.29s; }
      .winter-pet[data-walking] .wp-tail { animation: winter-pet-wag .92s ease-in-out infinite; }
      .winter-pet[data-pet="usagi"] .wp-ear { animation: winter-pet-ear 3.4s ease-in-out infinite; }
      .winter-pet[data-pet="usagi"] .wp-ear-f { animation-delay: -.9s; }
      .winter-pet[data-pet="usagi"][data-walking] .winter-pet-sprite {
        animation: winter-pet-hop .9s cubic-bezier(.32,.7,.4,1) infinite;
      }
      .winter-pet[data-idle] .winter-pet-sprite {
        animation: winter-pet-breathe 3.8s ease-in-out infinite;
      }
      @keyframes winter-pet-step {
        0%, 100% { transform: rotate(17deg); }
        50% { transform: rotate(-15deg); }
      }
      @keyframes winter-pet-wag {
        0%, 100% { transform: rotate(-7deg); }
        50% { transform: rotate(9deg); }
      }
      @keyframes winter-pet-ear {
        0%, 100% { transform: rotate(-3deg); }
        50% { transform: rotate(4deg); }
      }
      @keyframes winter-pet-blink {
        0%, 91%, 100% { transform: scaleY(1); }
        94%, 96.5% { transform: scaleY(.15); }
      }
      @keyframes winter-pet-hop {
        0%, 100% { translate: 0 0; }
        26% { translate: 0 -2px; }
        52% { translate: 0 -8px; }
        76% { translate: 0 0; }
      }
      @keyframes winter-pet-breathe {
        0%, 100% { translate: 0 0; }
        50% { translate: 0 -1px; }
      }
      .winter-studio-pets { grid-column: 1 / -1; }
      .winter-pet-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        width: 100%;
      }
      .winter-pet-pick {
        display: grid;
        justify-items: center;
        gap: 3px;
        min-width: 0;
        padding: 7px 4px 6px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background:
          linear-gradient(180deg, transparent calc(100% - 12px),
            var(--winter-snowcap) calc(100% - 12px)),
          var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: .82em;
        cursor: pointer;
        transition: border-color .16s ease, transform .16s ease;
      }
      .winter-pet-pick:hover { transform: translateY(-1px); }
      .winter-pet-pick[data-on] {
        border-color: var(--dsw-alias-state-business-primary);
        background-color: var(--dsw-alias-state-business-tertiary);
        color: var(--dsw-alias-label-primary);
      }
      .winter-pet-thumb {
        --winter-pet-ink: #33566f;
        --winter-pet-paper: #fffdfa;
        --winter-pet-cream: #fff5e6;
        --winter-pet-cheek: #ee9aa6;
        --winter-pet-scarf: #c3263d;
        display: block;
        width: 100%;
        height: 46px;
        pointer-events: none;
      }
      .winter-pet-thumb[data-pet="usagi"] {
        --winter-pet-paper: #fff8e9;
        --winter-pet-cream: #fffdf5;
        --winter-pet-scarf: #4f8f7b;
      }
      .winter-pet-thumb[data-pet="shiba"] {
        --winter-pet-paper: #f4cda2;
        --winter-pet-cream: #fff1dd;
        --winter-pet-cheek: #e08f7f;
        --winter-pet-scarf: #5787b8;
      }
      body[data-ds-dark-theme] .winter-pet-thumb { --winter-pet-ink: #d7edfb; }
      body[data-ds-dark-theme] .winter-pet-thumb[data-pet="puppy"] {
        --winter-pet-paper: #e7f4ff;
        --winter-pet-cream: #f4fbff;
      }
      body[data-ds-dark-theme] .winter-pet-thumb[data-pet="usagi"] {
        --winter-pet-paper: #f2e7d5;
        --winter-pet-cream: #fbf3e6;
      }
      body[data-ds-dark-theme] .winter-pet-thumb[data-pet="shiba"] {
        --winter-pet-paper: #c99a6d;
        --winter-pet-cream: #edd8bf;
      }
      .winter-pet-thumb svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .winter-pet-pick:not([data-on]) .winter-pet-thumb {
        opacity: .5;
        filter: saturate(.45);
      }
      .winter-pet-pick:not([data-on]) .winter-pet-thumb svg {
        transform: translateY(2px) scale(.94);
      }
      .winter-pet-name { white-space: nowrap; }
      .winter-pet-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        width: 100%;
        flex-wrap: wrap;
      }
      @media (prefers-reduced-motion: no-preference) {
        .winter-pet-thumb .wp-tail { animation: winter-pet-wag 1.5s ease-in-out infinite; }
        .winter-pet-thumb .wp-eye { animation: winter-pet-blink 6.4s ease-in-out infinite; }
        .winter-pet-pick:hover .winter-pet-thumb svg {
          animation: winter-pet-hop .9s ease-in-out infinite;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .winter-pet,
        .winter-pet-sprite,
        .winter-pet .wp-leg,
        .winter-pet .wp-tail,
        .winter-pet .wp-ear,
        .winter-pet .wp-eye,
        .winter-pet-thumb *,
        .winter-pet-bubble,
        .winter-pet-shadow {
          animation: none !important;
          transition: none !important;
        }
      }
      .dsh-winter-snow-setting {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
        gap: 10px;
        min-width: 0;
        width: 100%;
        box-sizing: border-box;
        padding: 12px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 14px;
        background: var(--winter-candy-stripe) top / 100% 3px no-repeat,
          var(--dsw-alias-bg-module-platform);
        color: var(--dsw-alias-label-primary);
      }
      .winter-studio-title {
        grid-column: 1 / -1;
        margin: 2px 0 0;
        font-size: 1.08em;
      }
      .winter-studio-card {
        display: grid;
        align-content: start;
        justify-items: start;
        gap: 8px;
        min-width: 0;
        padding: 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 11px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .winter-studio-card h3 {
        margin: 0;
        font-size: .95em;
      }
      .winter-studio-preview {
        position: relative;
        align-self: start;
        width: 100%;
        height: 92px;
        overflow: hidden;
        border-radius: 8px;
        background:
          var(--winter-photo, linear-gradient(transparent, transparent)) center / cover,
          conic-gradient(from 142deg at 28% 22%, var(--winter-snowcap) 0 36deg,
            var(--winter-mountain) 36deg 77deg, transparent 77deg),
          conic-gradient(from 137deg at 68% 36%, var(--winter-snowcap) 0 44deg,
            var(--winter-mountain-shade) 44deg 84deg, transparent 84deg),
          radial-gradient(ellipse at 62% 0%, var(--winter-glass-pool), transparent 70%),
          var(--winter-sky);
      }
      .winter-studio-preview::after {
        content: "";
        position: absolute;
        inset: 71% -4% -15%;
        border-radius: 50% 52% 0 0;
        background: var(--winter-snowcap);
      }
      .winter-studio-preview .winter-snowman {
        inset: auto 16% 15px auto;
        width: 32px;
        height: 48px;
        z-index: 1;
        pointer-events: none;
      }
      .winter-studio-preview::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 2;
        background-image: radial-gradient(circle, #fff 0 1px, transparent 1.6px),
          radial-gradient(circle, #fff9 0 1px, transparent 1.5px);
        background-size: 31px 29px, 47px 37px;
        pointer-events: none;
      }
      .winter-studio-preview[data-mode="off"]::before { display: none; }
      .winter-studio-quality {
        display: grid;
        justify-items: start;
        gap: 5px;
        width: 100%;
      }
      @media (prefers-reduced-motion: no-preference) {
        .winter-studio-preview[data-mode="animated"]::before {
          animation: winter-preview-snow 3.6s linear infinite;
        }
      }
      @keyframes winter-preview-snow {
        to { background-position: 31px 29px, 47px 37px; }
      }
      .winter-studio-range { grid-column: 1 / -1; }
      .winter-range-heading,
      .winter-range-label {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 4px 10px;
        width: 100%;
      }
      .winter-range-stats {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
        width: 100%;
        margin: 0;
      }
      .winter-range-stats div {
        padding: 5px 9px;
        border-radius: 8px;
        background: var(--dsw-alias-bg-module-platform);
      }
      .winter-range-stats dt,
      .winter-range-label {
        color: var(--dsw-alias-label-secondary);
        font-size: .85em;
      }
      .winter-range-stats dd {
        margin: 0;
        color: var(--winter-red-focus);
        font-size: 1.35em;
        font-weight: 650;
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }
      .winter-range-progress {
        width: 100%;
        height: 8px;
        appearance: none;
        border: 0;
        border-radius: 999px;
        overflow: hidden;
        background: var(--dsw-alias-bg-module-platform);
        accent-color: var(--winter-red-bright);
      }
      .winter-range-progress::-webkit-progress-bar {
        background: var(--dsw-alias-bg-module-platform);
      }
      .winter-range-progress::-webkit-progress-value {
        background: linear-gradient(90deg, var(--winter-red-bright), var(--winter-red-focus));
      }
      .winter-range-progress::-moz-progress-bar {
        background: linear-gradient(90deg, var(--winter-red-bright), var(--winter-red-focus));
      }
      @media (forced-colors: active) {
        .winter-range-progress { appearance: auto; }
      }
      .dsh-winter-snow-hint {
        margin: 0;
        color: var(--dsw-alias-label-tertiary);
        font-size: .85em;
        font-weight: 400;
      }
      .dsh-winter-snow-options {
        display: inline-flex;
        flex-wrap: wrap;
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
        padding: 5px 7px;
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
      /* Background image controls: one hidden file input behind a plain button. */
      .dsh-winter-bg-row {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 8px;
      }
      .dsh-winter-bg-label {
        color: var(--dsw-alias-label-secondary);
        font-size: .85em;
        font-weight: 500;
      }
      .dsh-winter-bg-actions {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 2px;
        padding: 2px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px;
        background: var(--dsw-alias-bg-module-platform);
      }
      .dsh-winter-bg-actions button {
        border: 1px solid transparent;
        border-radius: 7px;
        padding: 4px 9px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: .88em;
        cursor: pointer;
      }
      .dsh-winter-bg-actions button:hover {
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .dsh-winter-bg-actions button:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 2px;
      }
      .dsh-winter-bg-actions button[disabled] {
        opacity: .55;
        cursor: default;
      }
      .dsh-winter-bg-input { display: none; }
      .dsh-winter-bg-note {
        flex-basis: 100%;
        color: var(--dsw-alias-label-tertiary);
        font-size: .82em;
      }
      .dsh-winter-bg-note[data-tone="error"] {
        color: var(--winter-red-bright);
      }
      .winter-project-launch {
        flex: none;
        padding: 1px 8px;
        border: 1px solid var(--winter-ice-edge);
        border-radius: 999px;
        background: var(--winter-ice-wash);
        color: var(--winter-ice-ink);
        font: inherit;
        font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
        white-space: nowrap;
        cursor: pointer;
      }
      .winter-project {
        box-sizing: border-box;
        height: 100%;
        min-height: 0;
        overflow: auto;
        padding: 12px;
        color: var(--dsw-alias-label-primary);
        background: var(--dsw-alias-bg-base);
      }
      .winter-project h2, .winter-project h3, .winter-project p { margin: 0; }
      .winter-project h2 { font-size: 1.08em; overflow-wrap: anywhere; }
      .winter-project h3 { font-size: .95em; }
      .winter-project-header, .winter-project-section {
        display: grid;
        gap: 8px;
        margin-block-end: 10px;
        padding: 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .winter-project-header {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        padding-inline-end: 54px;
        border-color: var(--winter-ice-edge);
        background: radial-gradient(ellipse at 100% 0%, var(--winter-ice-wash), transparent 75%),
          var(--dsw-alias-bg-layer-1);
        box-shadow: inset 0 1px 0 color-mix(in srgb, var(--winter-ice-light) 55%, transparent);
      }
      .winter-project-header::after {
        content: "";
        position: absolute;
        z-index: -1;
        inset: -7px -4px auto auto;
        width: 72px;
        height: 72px;
        pointer-events: none;
        background: var(--winter-ice-facet);
        clip-path: polygon(37% 0, 100% 0, 100% 59%, 72% 92%, 42% 69%, 42% 51%, 15% 38%, 18% 15%);
        opacity: .68;
      }
      .winter-project-header .winter-range-stats dd { color: var(--winter-ice-ink); }
      .winter-project-path, .winter-project p {
        color: var(--dsw-alias-label-secondary);
        font-size: .85em;
        overflow-wrap: anywhere;
      }
      .winter-project-actions { display: flex; flex-wrap: wrap; gap: 5px; }
      .winter-project button {
        min-width: 0;
        padding: 4px 7px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 7px;
        background: var(--dsw-alias-bg-layer-2);
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .winter-project-launch:hover, .winter-project button:hover,
      .winter-project button[aria-pressed="true"] {
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .winter-project-launch:focus-visible, .winter-project button:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 2px;
      }
      .winter-project dl, .winter-project ul {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .winter-project ul { display: grid; gap: 4px; }
      .winter-project li button { width: 100%; text-align: start; }
      .winter-project-type {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 4px 8px;
        align-items: center;
        overflow-wrap: anywhere;
      }
      .winter-type-track {
        grid-column: 1 / -1;
        height: 5px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--dsw-alias-bg-module-platform);
      }
      .winter-type-track > span {
        display: block;
        height: 100%;
        min-width: 2px;
        background: linear-gradient(90deg, var(--winter-ice-shadow), var(--winter-ice-face));
      }
      .winter-project-entry {
        display: flex;
        align-items: start;
        gap: 8px;
        overflow-wrap: anywhere;
      }
      .winter-project-entry-icon {
        flex: none;
        width: 13px;
        height: 14px;
        margin-block-start: .15em;
        background: var(--winter-ice-facet);
        clip-path: var(--winter-small-crystal);
      }
      .winter-project-entry[data-entry-kind="directory"] .winter-project-entry-icon {
        background: linear-gradient(155deg, var(--winter-ice-light), var(--winter-ice-face) 52%, var(--winter-ice-shadow));
        clip-path: polygon(0 19%, 43% 19%, 54% 33%, 100% 33%, 94% 90%, 5% 90%);
      }
      .winter-project-entry[data-entry-kind="file"] .winter-project-entry-icon {
        clip-path: polygon(18% 2%, 62% 2%, 87% 25%, 87% 98%, 18% 98%);
      }
      .winter-project button.winter-project-entry:hover,
      .winter-project button.winter-project-entry:focus-visible {
        background-image: var(--winter-component-frost);
      }
      .winter-panel {
        display: flex;
        flex-direction: column;
        min-height: 0;
        height: 100%;
        background: var(--dsw-alias-bg-base);
      }
      .winter-panel .winter-project { flex: 1; height: auto; }
      .winter-panel-switch {
        margin: 8px 12px 0;
        align-self: start;
        border-color: var(--winter-ice-edge);
        background: var(--winter-ice-wash);
      }
      .winter-panel-switch button[aria-pressed="true"] {
        border-color: var(--winter-ice-edge);
        color: var(--winter-ice-ink);
      }
      .winter-runtime .winter-range-stats dd { font-size: 1.1em; }
      .winter-runtime .winter-project-section { margin-block-end: 12px; }
      .winter-runtime-nav {
        position: sticky;
        top: 0;
        z-index: 1;
        margin-bottom: 10px;
        padding: 5px;
        border-radius: 9px;
        background: var(--dsw-alias-bg-base);
      }
      .winter-runtime-section { scroll-margin-top: 54px; }
      .winter-run-summary {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
      }
      .winter-run-summary button {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-content: start;
        gap: 3px 8px;
        min-width: 0;
        padding: 8px 9px;
        text-align: start;
        border-block-start: 2px solid var(--run-card-accent);
        background: linear-gradient(150deg, color-mix(in srgb, var(--run-card-accent) 12%, transparent), transparent 72%),
          var(--dsw-alias-bg-layer-2);
        --run-card-accent: var(--dsw-alias-state-business-primary);
      }
      .winter-run-summary button[data-summary="slowest"] { --run-card-accent: #b57940; }
      .winter-run-summary button[data-summary="output"] { --run-card-accent: #8871c9; }
      .winter-run-summary button[data-summary="issue"] { --run-card-accent: var(--winter-red-bright); }
      .winter-run-card-title, .winter-run-card-detail {
        min-width: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: .88em;
        overflow-wrap: anywhere;
      }
      .winter-run-card-figure, .winter-run-card-detail { grid-column: 1 / -1; }
      .winter-run-card-figure { font-size: 1.2em; font-variant-numeric: tabular-nums; }
      .winter-run-card-arrow { color: var(--dsw-alias-label-secondary); }
      .winter-runtime-hero {
        display: grid;
        gap: 2px;
        padding: 9px 11px;
        border-radius: 8px;
        background: linear-gradient(125deg, var(--winter-sky), var(--dsw-alias-bg-module-platform));
        font-variant-numeric: tabular-nums;
      }
      .winter-runtime-hero strong { font-size: 1.4em; overflow-wrap: anywhere; }
      .winter-billing summary, .winter-trace-row summary { cursor: pointer; }
      .winter-billing-fields {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 135px), 1fr));
        gap: 7px;
        margin: 7px 0;
      }
      .winter-billing-fields label { display: grid; gap: 3px; min-width: 0; }
      .winter-billing-fields :is(input, select), .winter-trace-sort {
        box-sizing: border-box;
        width: 100%;
        min-width: 0;
        padding: 4px 6px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 6px;
        background: var(--dsw-alias-bg-layer-2);
        color: inherit;
        font: inherit;
      }
      .winter-trace-sort { width: auto; }
      .winter-traffic-strip {
        display: flex;
        width: 100%;
        height: 9px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--dsw-alias-bg-module-platform);
      }
      .winter-runtime [data-bucket="uncached"] { --winter-bucket: #599fcb; }
      .winter-runtime [data-bucket="cacheRead"] { --winter-bucket: #3c9a95; }
      .winter-runtime [data-bucket="cacheWrite"] { --winter-bucket: #8b79cc; }
      .winter-runtime [data-bucket="output"] { --winter-bucket: var(--winter-red-bright); }
      .winter-traffic-strip > span { background: var(--winter-bucket); }
      .winter-traffic-key dt::before {
        content: "";
        display: inline-block;
        width: 8px;
        height: 8px;
        margin-inline-end: 5px;
        border-radius: 2px;
        background: var(--winter-bucket);
      }
      .winter-runtime .winter-range-progress { margin: 0; }
      .winter-context-usage {
        display: grid;
        gap: 7px;
        padding: 9px 10px;
        border: 1px solid color-mix(in srgb, var(--winter-context-ink) 25%, transparent);
        border-radius: 8px;
        color: var(--winter-context-ink);
        background: radial-gradient(ellipse at 100% 100%, color-mix(in srgb, var(--winter-context-spark) 46%, transparent), transparent 65%),
          var(--winter-context-surface);
      }
      .winter-context-usage .winter-range-label { color: inherit; }
      .winter-context-usage .winter-range-label strong { font-variant-numeric: tabular-nums; }
      .winter-context-usage .winter-range-progress { accent-color: var(--winter-context-ink); }
      .winter-context-usage .winter-range-progress::-webkit-progress-value { background: var(--winter-context-fill); }
      .winter-context-usage .winter-range-progress::-moz-progress-bar { background: var(--winter-context-fill); }
      .winter-trace-list {
        display: grid;
        gap: 7px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .winter-trace-row {
        display: grid;
        gap: 4px;
        padding: 5px 7px 6px 10px;
        border-inline-start: 3px solid var(--dsw-alias-border-l3);
        border-radius: 5px;
        background: var(--dsw-alias-bg-module-platform);
      }
      .winter-trace-row[data-event="model"] { border-inline-start-color: var(--dsw-alias-state-business-primary); }
      .winter-trace-row[data-event="tool"] { border-inline-start-color: #3c9a95; }
      .winter-trace-row[data-state="failed"] { border-inline-start-color: var(--winter-red-bright); }
      .winter-trace-row strong { overflow-wrap: anywhere; font-size: .92em; }
      .winter-trace-row[data-state="failed"] .winter-trace-detail { color: var(--winter-red-focus); }
      .winter-trace-axis {
        display: grid;
        grid-template-columns: 1fr 1fr;
        color: var(--dsw-alias-label-secondary);
        font-size: .8em;
      }
      .winter-trace-axis span:last-child { justify-self: end; }
      .winter-trace-meter {
        display: block;
        height: 5px;
        margin-top: 5px;
        background: var(--dsw-alias-bg-layer-2);
        border-radius: 999px;
      }
      .winter-trace-meter > span {
        display: block;
        height: 100%;
        margin-inline-start: var(--trace-offset);
        width: var(--trace-span);
        min-width: 2px;
        border-radius: 999px;
        background: var(--dsw-alias-state-business-primary);
      }
      .winter-trace-row[data-event="tool"] .winter-trace-meter > span { background: #3c9a95; }
      .winter-trace-row[data-state="failed"] .winter-trace-meter > span { background: var(--winter-red-bright); }
      .winter-trace-row[data-state="running"] .winter-trace-meter > span { opacity: .62; }
      .winter-runtime dl.winter-trace-details {
        display: grid;
        grid-template-columns: minmax(0, auto) minmax(0, 1fr);
        gap: 4px 9px;
        margin-top: 6px;
        padding-top: 6px;
        border-top: 1px solid var(--dsw-alias-border-l1);
        font-size: .85em;
      }
      .winter-trace-details dt { color: var(--dsw-alias-label-secondary); }
      .winter-trace-details dd { margin: 0; overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
    `

    // The light theme tints the falling snow to a muted blue grey. It used to do
    // that with a CSS filter on the whole canvas, but a filtered layer has to be
    // re-filtered for every painted frame, which is what made a long conversation
    // stutter while it scrolled. The tint is baked into the colours instead:
    // these are the sRGB numbers the old `brightness(.48) saturate(2)` produced.
    function stormInk([r, g, b], dark) {
      if (dark) return [r, g, b]
      const sr = r * 0.48
      const sg = g * 0.48
      const sb = b * 0.48
      return [
        1.787 * sr - 0.715 * sg - 0.072 * sb,
        -0.213 * sr + 1.285 * sg - 0.072 * sb,
        -0.213 * sr - 0.715 * sg + 1.928 * sb,
      ].map(value => clamp(Math.round(value), 0, 255))
    }

    const crystalBranches = [[13, 8], [23, 10], [34, 5]]

    function drawCrystal(canvas, size, angle, lineWidth = 0.88, ink = '#e2f6ff') {
      canvas.width = canvas.height = size * 2
      const brush = canvas.getContext('2d')
      if (!brush) return
      brush.translate(size, size)
      brush.scale(size / 50, size / 50)
      brush.rotate(angle * Math.PI / 180)
      brush.strokeStyle = ink
      brush.lineWidth = lineWidth
      brush.lineCap = 'round'
      brush.lineJoin = 'round'
      brush.beginPath()
      for (let arm = 0; arm < 6; arm++) {
        brush.rotate(Math.PI / 3)
        brush.moveTo(0, -7)
        brush.lineTo(0, -45)
        brush.moveTo(-3, -39)
        brush.lineTo(0, -45)
        brush.lineTo(3, -39)
        brush.moveTo(-6, -4)
        brush.lineTo(0, -7)
        brush.lineTo(6, -4)
        for (const [stem, width] of crystalBranches) {
          brush.moveTo(-width, -stem - width)
          brush.lineTo(0, -stem)
          brush.lineTo(width, -stem - width)
        }
      }
      brush.stroke()
    }

    const snowDepths = [
      { count: 106, minSize: 0.8, maxSize: 2.7, fall: 46, wind: 0.68, opacity: 0.38 },
      { count: 36, minSize: 4, maxSize: 24, fall: 86, wind: 1.05, opacity: 0.62 },
      { count: 12, minSize: 25, maxSize: 88, fall: 160, wind: 1.55, opacity: 0.55 },
    ]
    const snowTrailWidths = [0.55, 0.87, 1.25]
    const snowCrystalOpacity = [0.94, 1.0, 1.06]
    const snowSpriteSize = 96
    // A snow crystal repeats every 60 degrees.
    const snowSpriteAngles = 12
    const snowSpriteRate = snowSpriteAngles * 3 / Math.PI
    const snowPresets = {
      smooth: { label: 'snowSmooth', fps: 20, pixels: 650_000, ratio: .75, density: .65 },
      balanced: { label: 'snowBalanced', fps: 30, pixels: 1_250_000, ratio: 1, density: 1 },
      detailed: { label: 'snowDetailed', fps: 45, pixels: 2_400_000, ratio: 1.35, density: 1.3 },
    }
    const defaultSnowPreset = 'balanced'

    function createSnowstorm(canvas, initialPreset = snowPresets[defaultSnowPreset]) {
      const brush = canvas.getContext('2d')
      const inactive = { setMode() {}, setPreset() {}, dispose() {} }
      if (!brush) return inactive

      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      const crystal = document.createElement('canvas')
      const atlas = document.createElement('canvas')
      const haze = document.createElement('canvas')
      const atlasBrush = atlas.getContext('2d')
      const hazeBrush = haze.getContext('2d')
      if (!atlasBrush || !hazeBrush) return inactive
      atlas.width = snowSpriteSize * snowSpriteAngles
      atlas.height = haze.width = haze.height = snowSpriteSize

      let mode = 'static'
      let preset = initialPreset
      let drawnPreset = null
      let frame = null
      let previousTime = null
      let nextPaint = 0
      let cadence = 0
      let elapsed = 2.5
      let width = 0
      let height = 0
      let needsResize = true
      let trails = []
      let crystalBands = []
      let dark = null
      let lineInk = ''

      function updateSprites() {
        const next = document.body.hasAttribute('data-ds-dark-theme')
        if (next === dark) return
        dark = next
        const rgb = (color, alpha = 1) => `rgb(${stormInk(color, dark).join(' ')} / ${alpha})`
        lineInk = rgb([220, 245, 255])
        const crystalInk = rgb([226, 246, 255])
        atlasBrush.clearRect(0, 0, atlas.width, atlas.height)
        for (let index = 0; index < snowSpriteAngles; index++) {
          drawCrystal(crystal, snowSpriteSize / 2, index * 60 / snowSpriteAngles, 1.8, crystalInk)
          atlasBrush.drawImage(crystal, index * snowSpriteSize, 0)
        }
        const center = snowSpriteSize / 2
        const glow = hazeBrush.createRadialGradient(center, center, 2, center, center, center)
        glow.addColorStop(0, rgb([227, 249, 255], .7))
        glow.addColorStop(.28, rgb([214, 243, 255], .26))
        glow.addColorStop(1, rgb([206, 238, 255], 0))
        hazeBrush.clearRect(0, 0, snowSpriteSize, snowSpriteSize)
        hazeBrush.fillStyle = glow
        hazeBrush.fillRect(0, 0, snowSpriteSize, snowSpriteSize)
      }

      function flagResize() {
        needsResize = true
      }

      function resize() {
        const nextWidth = canvas.clientWidth
        const nextHeight = canvas.clientHeight
        if (!nextWidth || !nextHeight) return false
        needsResize = false
        const ratio = Math.min(window.devicePixelRatio || 1, preset.ratio, Math.sqrt(preset.pixels / (nextWidth * nextHeight)))
        const pixelWidth = Math.max(1, Math.floor(nextWidth * ratio))
        const pixelHeight = Math.max(1, Math.floor(nextHeight * ratio))
        if (drawnPreset === preset && width === nextWidth && height === nextHeight
          && canvas.width === pixelWidth && canvas.height === pixelHeight) return true

        drawnPreset = preset
        width = nextWidth
        height = nextHeight
        canvas.width = pixelWidth
        canvas.height = pixelHeight
        brush.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0)
        brush.lineCap = 'round'

        const density = clamp(width * height / 840_000, .45, 1.35) * preset.density
        trails = snowTrailWidths.map(() => [])
        crystalBands = snowDepths.slice(1).flatMap(depth => snowCrystalOpacity.map(alpha => ({
          alpha: depth.opacity * alpha,
          flakes: [],
        })))
        for (const [layer, depth] of snowDepths.entries()) {
          const count = Math.round(depth.count * density)
          for (let index = 0; index < count; index++) {
            const phase = Math.random() * Math.PI * 2
            const speed = .72 + Math.random() * .68
            const flake = {
              x: Math.random() * width,
              y: Math.random() * height,
              size: depth.minSize + Math.random() ** 1.2 * (depth.maxSize - depth.minSize),
              fall: depth.fall * speed,
              wind: depth.wind * speed,
              swaySin: Math.sin(phase) * (8 + layer * 12),
              swayCos: Math.cos(phase) * (8 + layer * 12),
              rotation: phase * snowSpriteRate,
              spin: (Math.random() - .5) * 1.5 * snowSpriteRate,
              diffuse: layer === 2 && index % 3 === 0,
            }
            if (layer === 0) trails[index % trails.length].push(flake)
            else {
              const bands = snowCrystalOpacity.length
              const speedBand = Math.min(bands - 1, Math.floor((speed - .72) / .68 * bands))
              crystalBands[(layer - 1) * bands + speedBand].flakes.push(flake)
            }
          }
        }
        return true
      }

      function move(flake, horizontal, vertical, delta) {
        flake.x += horizontal * delta
        flake.y += vertical * delta
        if (flake.x > width + flake.size) flake.x = -flake.size
        if (flake.y > height + flake.size) {
          flake.y = -flake.size
          flake.x = Math.random() * width
        }
      }

      function drawFrame(time) {
        frame = window.requestAnimationFrame(drawFrame)
        const interval = 1000 / preset.fps
        if (interval !== cadence) {
          cadence = interval
          nextPaint = time
        }
        if (time + 0.9 < nextPaint) return
        nextPaint = Math.max(nextPaint + interval, time + interval / 2)
        if (needsResize && !resize()) return

        updateSprites()
        const delta = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, .12)
        previousTime = time
        elapsed += delta
        const gust = (0.5 - 0.5 * Math.cos(elapsed * .72)) ** 2
        const wind = 46 + gust * 160 + Math.sin(elapsed * .39) * 22
        const fall = 1 + gust * .35
        const swaySin = Math.sin(elapsed * 1.45)
        const swayCos = Math.cos(elapsed * 1.45)
        const trail = .012 + gust * .023
        brush.clearRect(0, 0, width, height)
        brush.strokeStyle = lineInk

        // Keep the distant screen-wide layer to three strokes per paint.
        for (let index = 0; index < trails.length; index++) {
          brush.lineWidth = snowTrailWidths[index]
          brush.globalAlpha = .27 + index * .045
          brush.beginPath()
          for (const flake of trails[index]) {
            const horizontal = wind * flake.wind + swaySin * flake.swayCos + swayCos * flake.swaySin
            const vertical = flake.fall * fall
            move(flake, horizontal, vertical, delta)
            brush.moveTo(flake.x - horizontal * trail, flake.y - vertical * trail)
            brush.lineTo(flake.x, flake.y)
          }
          brush.stroke()
        }
        for (const band of crystalBands) {
          brush.globalAlpha = band.alpha
          for (const flake of band.flakes) {
            const horizontal = wind * flake.wind + swaySin * flake.swayCos + swayCos * flake.swaySin
            move(flake, horizontal, flake.fall * fall, delta)
            const { size, x, y } = flake
            const left = x - size / 2
            const top = y - size / 2
            if (flake.diffuse) {
              brush.drawImage(haze, left, top, size, size)
            } else {
              const angle = Math.floor(flake.rotation + flake.spin * elapsed) % snowSpriteAngles
              const sprite = (angle + snowSpriteAngles) % snowSpriteAngles
              brush.drawImage(atlas, sprite * snowSpriteSize, 0, snowSpriteSize, snowSpriteSize, left, top, size, size)
            }
          }
        }
      }

      function syncPlayback() {
        if (mode === 'animated' && !motion.matches && !document.hidden) {
          if (frame !== null) return
          flagResize()
          frame = window.requestAnimationFrame(drawFrame)
        } else if (frame !== null) {
          window.cancelAnimationFrame(frame)
          frame = null
          previousTime = null
          cadence = 0
          brush.clearRect(0, 0, width, height)
        }
      }

      motion.addEventListener('change', syncPlayback)
      document.addEventListener('visibilitychange', syncPlayback)
      window.addEventListener('resize', flagResize)

      return {
        setMode(value) {
          mode = value
          syncPlayback()
        },
        setPreset(value) {
          if (value === preset) return
          preset = value
          flagResize()
        },
        dispose() {
          mode = 'static'
          syncPlayback()
          motion.removeEventListener('change', syncPlayback)
          document.removeEventListener('visibilitychange', syncPlayback)
          window.removeEventListener('resize', flagResize)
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

    function createIceCorners() {
      const layer = document.createElement('div')
      layer.className = 'winter-ice-corners'
      layer.setAttribute('aria-hidden', 'true')
      for (const position of ['top-left', 'top-right', 'bottom-left', 'bottom-right']) {
        const corner = document.createElement('span')
        corner.className = 'winter-ice-corner'
        corner.dataset.corner = position
        layer.append(corner)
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
    const hatLabels = { none: 'hatNone', beanie: 'hatBeanie', earmuffs: 'hatEarmuffs' }
    const scarfLabels = { red: 'colorRed', moss: 'colorMoss', blue: 'colorBlue' }
    const hitLines = ['hit1', 'hit2', 'hit3']
    const restHeight = 17
    const homeDock = { fx: 0.07, fy: restHeight }
    const dockKey = `${name}:snowman-dock`
    const hitsKey = `${name}:snowman-hits`
    const bestStreakKey = `${name}:snowman-best-streak`
    const targetRadius = 27

    // The desk pets are inline SVG figures: every limb keeps its own little
    // animation, and the strokes follow the palette instead of a bitmap.
    const petIds = ['puppy', 'usagi', 'shiba']
    const petNames = { puppy: 'petPuppy', usagi: 'petUsagi', shiba: 'petShiba' }
    const petLines = {
      puppy: ['petPuppy1', 'petPuppy2', 'petPuppy3'],
      usagi: ['petUsagi1', 'petUsagi2', 'petUsagi3'],
      shiba: ['petShiba1', 'petShiba2', 'petShiba3'],
    }
    const petSpeeds = { puppy: 46, usagi: 38, shiba: 33 }
    const petStorageKey = `${name}:pets`
    const petArt = {
      puppy: `<svg viewBox="0 0 64 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect class="wp-hit" x="2" y="0" width="60" height="56" fill="transparent"/>
        <g class="wp-tail"><path d="M45 35c5.5-.6 8.5-4.5 7-8.5" fill="none" stroke="var(--winter-pet-ink)" stroke-width="2.6" stroke-linecap="round"/></g>
        <g class="wp-leg wp-leg-b"><path d="M42 43v12" fill="none" stroke="var(--winter-pet-ink)" stroke-width="3.4" stroke-linecap="round"/></g>
        <ellipse cx="35" cy="39" rx="12.5" ry="8.5" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2"/>
        <g class="wp-leg wp-leg-f"><path d="M31 44v11" fill="none" stroke="var(--winter-pet-ink)" stroke-width="3.4" stroke-linecap="round"/></g>
        <g class="wp-head">
          <path class="wp-ear" d="M16 17c-5-1.5-8 3-7.2 8.6.6 4 4.3 5.4 7 2.6" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2" stroke-linejoin="round"/>
          <path class="wp-ear" d="M35 16c4.4-1.4 7 1.4 6.6 5.6-.3 3.4-3.2 5-5.8 3.6" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="26" cy="27" r="13" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2"/>
          <g class="wp-eye"><circle cx="21.5" cy="25.4" r="1.6" fill="var(--winter-pet-ink)"/></g>
          <g class="wp-eye"><circle cx="30.5" cy="25.4" r="1.6" fill="var(--winter-pet-ink)"/></g>
          <ellipse cx="26" cy="30.6" rx="2.2" ry="1.5" fill="var(--winter-pet-ink)"/>
          <path d="M22.4 33c1.7 1.7 4.3 1.7 6 0" fill="none" stroke="var(--winter-pet-ink)" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="16.8" cy="31" r="2.2" fill="var(--winter-pet-cheek)" opacity=".6"/>
          <circle cx="35.2" cy="30.4" r="1.9" fill="var(--winter-pet-cheek)" opacity=".52"/>
        </g>
        <g class="wp-scarf"><rect x="18" y="34.8" width="22" height="5" rx="2.5" fill="var(--winter-pet-scarf)"/><path d="M35.6 39.2l1.8 4.6" fill="none" stroke="var(--winter-pet-scarf)" stroke-width="3.2" stroke-linecap="round"/></g>
      </svg>`,
      usagi: `<svg viewBox="0 0 64 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect class="wp-hit" x="2" y="0" width="60" height="56" fill="transparent"/>
        <g class="wp-ear wp-ear-b">
          <rect x="33" y="1" width="7.5" height="22" rx="3.75" transform="rotate(12 37 12)" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2"/>
          <rect x="35.5" y="4.5" width="2.6" height="14" rx="1.3" transform="rotate(12 37 12)" fill="var(--winter-pet-cheek)" opacity=".4"/>
        </g>
        <ellipse cx="31" cy="42" rx="12.5" ry="10" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2"/>
        <circle class="wp-tail" cx="44" cy="45" r="3.4" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="1.8"/>
        <ellipse class="wp-foot" cx="27" cy="51.4" rx="4.2" ry="2.4" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="1.8"/>
        <ellipse class="wp-foot" cx="36.5" cy="51.4" rx="4.2" ry="2.4" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="1.8"/>
        <ellipse class="wp-arm" cx="19" cy="39" rx="3.2" ry="5" transform="rotate(-20 19 39)" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="1.8"/>
        <g class="wp-head">
          <g class="wp-ear wp-ear-f">
            <rect x="23" y="0.5" width="7.5" height="22" rx="3.75" transform="rotate(-10 26.5 11.5)" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2"/>
            <rect x="25.6" y="4" width="2.6" height="14" rx="1.3" transform="rotate(-10 26.5 11.5)" fill="var(--winter-pet-cheek)" opacity=".4"/>
          </g>
          <circle cx="32" cy="26" r="12" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2"/>
          <g class="wp-eye"><ellipse cx="27" cy="25.4" rx="1.5" ry="1.9" fill="var(--winter-pet-ink)"/></g>
          <g class="wp-eye"><ellipse cx="37" cy="25.4" rx="1.5" ry="1.9" fill="var(--winter-pet-ink)"/></g>
          <circle cx="32" cy="29" r=".95" fill="var(--winter-pet-ink)"/>
          <path d="M29.6 31.2q1.2 1.5 2.4 0q1.2 1.5 2.4 0" fill="none" stroke="var(--winter-pet-ink)" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="23.6" cy="30.2" r="2.5" fill="var(--winter-pet-cheek)" opacity=".45"/>
          <circle cx="40.4" cy="30.2" r="2.5" fill="var(--winter-pet-cheek)" opacity=".45"/>
        </g>
        <g class="wp-scarf"><rect x="22.5" y="35.2" width="19" height="4.8" rx="2.4" fill="var(--winter-pet-scarf)"/><path d="M40 38.6l2.2 6.4" fill="none" stroke="var(--winter-pet-scarf)" stroke-width="3.2" stroke-linecap="round"/></g>
      </svg>`,
      shiba: `<svg viewBox="0 0 64 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect class="wp-hit" x="2" y="0" width="60" height="56" fill="transparent"/>
        <g class="wp-tail"><path d="M47 33c5.5.4 8.4-2.6 7.2-5.8-.9-2.4-4-2.2-3.9.3" fill="none" stroke="var(--winter-pet-ink)" stroke-width="2.8" stroke-linecap="round"/></g>
        <g class="wp-leg wp-leg-b"><rect x="37" y="44" width="5" height="11.5" rx="2.5" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2"/></g>
        <ellipse cx="33" cy="39" rx="16.5" ry="9.5" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2"/>
        <ellipse cx="33" cy="43" rx="8.5" ry="4.6" fill="var(--winter-pet-cream)" opacity=".8"/>
        <g class="wp-leg wp-leg-f"><rect x="23" y="45" width="5" height="10.5" rx="2.5" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2"/></g>
        <g class="wp-head">
          <path class="wp-ear" d="M15 18.5l-2.6-8 7.8 4.6z" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2" stroke-linejoin="round"/>
          <path class="wp-ear" d="M31 18l3.6-7.4 3.2 7.6z" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="24" cy="26" r="11.5" fill="var(--winter-pet-paper)" stroke="var(--winter-pet-ink)" stroke-width="2.2"/>
          <ellipse cx="18.5" cy="31.5" rx="4.6" ry="3.4" fill="var(--winter-pet-cream)" stroke="var(--winter-pet-ink)" stroke-width="1.3"/>
          <ellipse cx="17.6" cy="30.4" rx="1.7" ry="1.2" fill="var(--winter-pet-ink)"/>
          <g class="wp-eye"><circle cx="20" cy="23.6" r="1.5" fill="var(--winter-pet-ink)"/></g>
          <g class="wp-eye"><circle cx="29" cy="23.6" r="1.5" fill="var(--winter-pet-ink)"/></g>
          <path d="M15.8 33.6c1.2 1.3 3.1 1.3 4.3 0" fill="none" stroke="var(--winter-pet-ink)" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="12.8" cy="28.8" r="1.9" fill="var(--winter-pet-cheek)" opacity=".5"/>
          <circle cx="31.2" cy="28.4" r="1.7" fill="var(--winter-pet-cheek)" opacity=".45"/>
        </g>
        <g class="wp-scarf"><rect x="13.5" y="37" width="21" height="4.8" rx="2.4" fill="var(--winter-pet-scarf)"/><path d="M32 40.4l2.4 6.6" fill="none" stroke="var(--winter-pet-scarf)" stroke-width="3.2" stroke-linecap="round"/></g>
      </svg>`,
    }

    function clamp(value, min, max) {
      return value < min ? min : value > max ? max : value
    }

    function readOutfit(key, length) {
      try {
        const value = Number.parseInt(window.localStorage.getItem(key) ?? '', 10)
        return value >= 0 && value < length ? value : 0
      } catch {
        return 0
      }
    }

    // The snowman remembers where it was dropped, as a share of the surface.
    function readDock() {
      try {
        const raw = JSON.parse(window.localStorage.getItem(dockKey) ?? 'null')
        if (raw && Number.isFinite(raw.fx) && Number.isFinite(raw.fy)) {
          return { fx: raw.fx, fy: raw.fy }
        }
      } catch {
        // A fresh corner is fine when storage is blocked.
      }
      return { ...homeDock }
    }

    function readScore(key) {
      try {
        const value = Number.parseInt(window.localStorage.getItem(key) ?? '', 10)
        return Number.isSafeInteger(value) && value > 0 ? value : 0
      } catch {
        return 0
      }
    }

    // Every pet is on by default; an empty list means the user sent them home.
    function readPets() {
      try {
        const raw = window.localStorage.getItem(petStorageKey)
        if (raw === null) return [...petIds]
        const value = JSON.parse(raw)
        return Array.isArray(value) ? petIds.filter(id => value.includes(id)) : [...petIds]
      } catch {
        return [...petIds]
      }
    }

    /*
     * The snowman is a small neighbour on the conversation surface. It can be
     * picked up and dropped anywhere, petted with a long press, dressed with
     * hats and scarves, and it runs a tiny snowball range: a bullseye is planted
     * in the snowbank, a click on the open snow lobs a snowball at that point,
     * and hits are counted while the figure cheers. Everything lives in one
     * fixed layer positioned from the conversation surface, so the host layout
     * is never touched.
     */
    function createSnowmanPlay(translate, notify) {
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
      const resetButton = document.createElement('button')
      resetButton.type = 'button'
      resetButton.className = 'winter-wardrobe-button'
      const resetIcon = icon('winter-icon-reset')
      resetIcon.textContent = '⟲'
      const resetText = document.createElement('span')
      resetText.className = 'winter-wardrobe-text'
      resetButton.append(resetIcon, resetText)
      wardrobe.append(hatButton, scarfButton, resetButton)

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
      let surface = null
      let stageView = null
      let scheduled = false
      let bubbleTimer = 0
      let bubbleAnimation = null
      let hintTimer = 0
      let hintShown = false
      let wardrobeTimer = 0
      let pokeCombo = 0
      let lastPoke = 0
      let quip = Math.floor(Math.random() * quips.length)
      let knownStage = null
      let lastEggAt = Number.NEGATIVE_INFINITY
      let welcomeChecked = false
      let dock = readDock()
      let hits = readScore(hitsKey)
      let bestStreak = readScore(bestStreakKey)
      let rangeEnabled = readRangeEnabled()
      let streak = 0
      let lastHitAt = Number.NEGATIVE_INFINITY
      let lastMissLine = Number.NEGATIVE_INFINITY
      let target = null
      let targetPending = false
      let drag = null
      let longPressTimer = 0
      let lastTrail = 0
      let suppressClick = 0
      let suppressAim = 0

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
        const tip = translate('dragTip')
        if (figure.getAttribute('title') !== tip) figure.setAttribute('title', tip)
        const group = translate('wardrobe')
        if (wardrobe.getAttribute('aria-label') !== group) wardrobe.setAttribute('aria-label', group)
        const hatLabel = translate('changeHat')
        if (hatButton.getAttribute('aria-label') !== hatLabel) hatButton.setAttribute('aria-label', hatLabel)
        const scarfLabel = translate('changeScarf')
        if (scarfButton.getAttribute('aria-label') !== scarfLabel) scarfButton.setAttribute('aria-label', scarfLabel)
        const resetLabel = translate('reset')
        if (resetButton.getAttribute('aria-label') !== resetLabel) resetButton.setAttribute('aria-label', resetLabel)
        const hatWord = translate('hat')
        if (hatText.textContent !== hatWord) hatText.textContent = hatWord
        const scarfWord = translate('scarf')
        if (scarfText.textContent !== scarfWord) scarfText.textContent = scarfWord
        if (resetText.textContent !== resetLabel) resetText.textContent = resetLabel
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
        selectHat((hatIndex + 1) % hats.length)
        if (event?.detail > 0) event.currentTarget.blur()
      }

      function selectHat(index) {
        if (hatIndex === index) return
        hatIndex = index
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
        notify()
      }

      function dressScarf(event) {
        selectScarf((scarfIndex + 1) % scarves.length)
        if (event?.detail > 0) event.currentTarget.blur()
      }

      function selectScarf(index) {
        if (scarfIndex === index) return
        scarfIndex = index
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
        notify()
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

      // The stage bottom sits on the snow line; fy counts pixels above it.
      function maxRise(rect, ground) {
        return Math.max(8, rect.height - ground - 88)
      }

      function paint() {
        if (!surface) return null
        const { rect, ground } = surface
        const left = rect.left + rect.width * dock.fx
        const bottom = rect.bottom - ground - dock.fy
        stageEl.style.left = `${left}px`
        stageEl.style.top = `${bottom - 48}px`
        const flip = left + 39 + wardrobe.offsetWidth > window.innerWidth - 8
        if (flip !== stageEl.hasAttribute('data-flip')) {
          if (flip) stageEl.dataset.flip = ''
          else delete stageEl.dataset.flip
        }
        return { left, bottom }
      }

      // Keep the whole figure on the surface; fy is measured above the snow line.
      function placeDock(fx, fy, rect = surface?.rect, ground = surface?.ground ?? 0) {
        if (!rect) return
        const left = clamp(rect.left + rect.width * fx, rect.left + 6, rect.right - 44)
        dock.fx = (left - rect.left) / rect.width
        dock.fy = clamp(fy, 4, maxRise(rect, ground))
      }

      function applyDock(fx, fy) {
        if (!surface) return
        placeDock(fx, fy)
        paint()
        placeBubble()
      }

      function saveDock() {
        try {
          window.localStorage.setItem(dockKey, JSON.stringify({
            fx: Math.round(dock.fx * 10000) / 10000,
            fy: Math.round(dock.fy),
          }))
        } catch {
          // The drop still holds for this view when storage is unavailable.
        }
      }

      // The clickable figure centre and its feet, in viewport coordinates.
      function figurePoint() {
        if (!surface) return null
        const { rect, ground } = surface
        return {
          x: rect.left + rect.width * dock.fx + 16,
          feetX: rect.left + rect.width * dock.fx + 16,
          feetY: rect.bottom - ground - dock.fy,
          y: rect.bottom - ground - dock.fy - 26,
        }
      }

      function layout() {
        const scene = findStage()
        if (!scene) {
          layer.hidden = true
          stage = null
          surface = null
          clearTarget()
          clearEggs()
          return null
        }
        stage = scene.host
        surface = scene
        noteStage(stage)
        placeDock(dock.fx, dock.fy, scene.rect, scene.ground)
        const painted = paint()
        layer.hidden = false
        syncTarget(scene)
        if (!target && !targetPending && targetRoom(scene.rect)) scheduleTarget(900)
        placeBubble()
        scheduleHint()
        return { ...scene, left: painted.left, bottom: painted.bottom }
      }

      function targetRoom(rect) {
        const card = document.querySelector('[data-composer-card]')?.getBoundingClientRect()
        const pad = 36
        const leftSpan = (card ? card.left : rect.right) - pad - (rect.left + pad)
        const rightSpan = rect.right - pad - ((card ? card.right : rect.left) + pad)
        return leftSpan > 44 || rightSpan > 44
      }

      function sideRanges(rect) {
        const card = document.querySelector('[data-composer-card]')?.getBoundingClientRect()
        const pad = 36
        const ranges = []
        const leftMin = rect.left + pad
        const leftMax = (card ? card.left : rect.right) - pad
        if (leftMax - leftMin > 44) ranges.push({ side: 'left', min: leftMin, max: leftMax })
        const rightMin = (card ? card.right : rect.left) + pad
        const rightMax = rect.right - pad
        if (rightMax - rightMin > 44) ranges.push({ side: 'right', min: rightMin, max: rightMax })
        return ranges
      }

      function pickTargetSpot(scene, prefer) {
        const ranges = sideRanges(scene.rect)
        if (!ranges.length) return null
        const y = scene.rect.bottom - scene.ground - 30
        if (y < scene.rect.top + 70) return null
        const point = figurePoint()
        // Plant the bullseye opposite the snowman when both banks are free.
        const away = dock.fx < 0.5 ? 'right' : 'left'
        const range = ranges.find(entry => entry.side === prefer)
          ?? ranges.find(entry => entry.side === away)
          ?? ranges[0]
        let spot = null
        let bestGap = -1
        for (let attempt = 0; attempt < 6; attempt++) {
          const x = range.min + Math.random() * (range.max - range.min)
          const gap = point ? Math.abs(x - point.x) : Number.POSITIVE_INFINITY
          if (gap > bestGap) {
            bestGap = gap
            spot = { x, y, side: range.side }
          }
        }
        return spot
      }

      // Keep a target where it is while the surface resizes; only move it when
      // its side of the snowbank disappears.
      function syncTarget(scene) {
        if (!target) return
        const ranges = sideRanges(scene.rect)
        const range = ranges.find(entry => entry.side === target.side) ?? ranges[0]
        if (!range) {
          clearTarget()
          return
        }
        const y = scene.rect.bottom - scene.ground - 30
        const x = clamp(target.x, range.min, range.max)
        if (x === target.x && y === target.y && range.side === target.side) return
        target.x = x
        target.y = y
        target.side = range.side
        target.node.style.left = `${x}px`
        target.node.style.top = `${y}px`
      }

      function ensureTarget() {
        targetPending = false
        if (!rangeEnabled || target || !surface || layer.hidden) return
        if (document.visibilityState !== 'visible') return
        const spot = pickTargetSpot(surface)
        if (!spot) return
        const node = transient('winter-target', { left: `${spot.x}px`, top: `${spot.y}px` })
        node.setAttribute('aria-hidden', 'true')
        const face = document.createElement('span')
        face.className = 'winter-target-face'
        node.append(face)
        target = { node, x: spot.x, y: spot.y, side: spot.side }
        if (!motion.matches) {
          play(node.animate([
            { opacity: 0, translate: '0 10px', scale: '.35' },
            { opacity: 1, translate: '0 0', scale: '1.12', offset: 0.62 },
            { opacity: 1, translate: '0 0', scale: '1' },
          ], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1.3)' }))
        }
      }

      function scheduleTarget(delay = 900) {
        if (!rangeEnabled || targetPending) return
        targetPending = true
        later(() => {
          targetPending = false
          ensureTarget()
        }, delay)
      }

      function clearTarget() {
        if (!target) return
        const node = target.node
        target = null
        node.getAnimations().forEach(animation => animation.cancel())
        node.remove()
      }

      function toggleRange() {
        rangeEnabled = !rangeEnabled
        if (rangeEnabled) {
          scheduleTarget(150)
        } else {
          streak = 0
          lastHitAt = Number.NEGATIVE_INFINITY
          clearTarget()
        }
        try {
          if (rangeEnabled) window.localStorage.removeItem(rangeKey)
          else window.localStorage.setItem(rangeKey, '1')
        } catch {
          // Apply the preference for this view even if storage is unavailable.
        }
        notify()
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
        // The wardrobe card stands taller than the figure, so the bubble clears it
        // whether the card is showing, hovered open, or still hidden.
        const anchor = Math.min(top, wardrobe.getBoundingClientRect().top)
        bubble.style.bottom = `${clamp(window.innerHeight - anchor + 8, 72, window.innerHeight - 56)}px`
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

      function burst(x, y) {
        for (let ring = 0; ring < 2; ring++) {
          const node = transient('winter-burst', {
            left: `${x}px`,
            top: `${y}px`,
            width: `${24 + ring * 16}px`,
            height: `${24 + ring * 16}px`,
          })
          const animation = play(node.animate([
            { opacity: 0, scale: '.3' },
            { opacity: 0.85, scale: '1.15', offset: 0.25 },
            { opacity: 0, scale: '1.9' },
          ], { duration: 460 + ring * 160, delay: ring * 70, easing: 'ease-out' }))
          animation.addEventListener('finish', () => node.remove())
          animation.addEventListener('cancel', () => node.remove())
        }
        dust(x, y, 12, 40)
      }

      function floatScore(x, y) {
        const node = transient('winter-score-pop', { left: `${x}px`, top: `${y - 34}px` })
        node.textContent = streak >= 2 ? `+1  ×${streak}` : '+1'
        if (motion.matches) {
          later(() => node.remove(), 1100)
          return
        }
        const animation = play(node.animate([
          { opacity: 0, translate: '0 8px', scale: '.7' },
          { opacity: 1, translate: '0 -2px', scale: '1.05', offset: 0.22 },
          { opacity: 1, translate: '0 -18px', scale: '1', offset: 0.72 },
          { opacity: 0, translate: '0 -40px', scale: '.92' },
        ], { duration: 1250, easing: 'cubic-bezier(.2,.8,.3,1)' }))
        animation.addEventListener('finish', () => node.remove())
        animation.addEventListener('cancel', () => node.remove())
      }

      function dent(x, y) {
        const node = transient('winter-dent', { left: `${x}px`, top: `${y}px` })
        const animation = play(node.animate([
          { opacity: 0, scale: '.4' },
          { opacity: 1, scale: '1', offset: 0.18 },
          { opacity: 1, scale: '1.02', offset: 0.62 },
          { opacity: 0, scale: '1.06' },
        ], { duration: 2600, easing: 'ease-out' }))
        animation.addEventListener('finish', () => node.remove())
        animation.addEventListener('cancel', () => node.remove())
      }

      function heartBurst(x, y) {
        for (let index = 0; index < 3; index++) {
          const node = transient('winter-heart', {
            left: `${x + (Math.random() - 0.5) * 18}px`,
            top: `${y - 30}px`,
          })
          node.textContent = '♥'
          const animation = play(node.animate([
            { opacity: 0, translate: '0 6px', scale: '.5' },
            { opacity: 1, translate: `0 ${-10 - index * 4}px`, scale: '1.05', offset: 0.3 },
            { opacity: 0, translate: `${(Math.random() - 0.5) * 18}px -46px`, scale: '.9' },
          ], { duration: 900 + index * 140, delay: index * 90, easing: 'cubic-bezier(.2,.7,.3,1)' }))
          animation.addEventListener('finish', () => node.remove())
          animation.addEventListener('cancel', () => node.remove())
        }
      }

      // Keep random throws off the composer card so they land on open snow.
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

      function launch(point, onLand) {
        const scene = layout()
        if (!scene) return
        const startX = scene.left + 19
        const startY = scene.bottom - 30
        const [endX, endY] = point ?? pickTarget(scene)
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
          onLand?.(endX, endY)
        })
        flight.addEventListener('cancel', () => node.remove())
      }

      function aimAt(x, y) {
        const scene = layout()
        if (!scene) return
        if (motion.matches) {
          // Calm mode keeps the game, but the hit feedback arrives at once.
          if (target && Math.hypot(target.x - x, target.y - y) <= targetRadius) hitTarget()
          else missShot()
          return
        }
        launch([x, y], (endX, endY) => {
          if (!rangeEnabled) return
          if (target && Math.hypot(target.x - endX, target.y - endY) <= targetRadius) {
            hitTarget()
          } else {
            missShot()
          }
        })
      }

      function hitTarget() {
        if (!target) return false
        const spot = { x: target.x, y: target.y }
        const node = target.node
        target = null
        hits += 1
        const now = performance.now()
        streak = now - lastHitAt < 3000 ? streak + 1 : 1
        const newRecord = streak > bestStreak
        if (newRecord) bestStreak = streak
        lastHitAt = now
        later(() => {
          if (performance.now() - lastHitAt > 3000) streak = 0
        }, 3100)
        try {
          window.localStorage.setItem(hitsKey, String(hits))
          if (newRecord) window.localStorage.setItem(bestStreakKey, String(bestStreak))
        } catch {
          // The count lasts for this view when storage is unavailable.
        }
        const calm = motion.matches
        if (calm) {
          node.remove()
        } else {
          play(node.animate([
            { rotate: '0deg', translate: '0 0', opacity: 1 },
            { rotate: '-10deg', translate: '0 -2px', opacity: 1, offset: 0.28 },
            { rotate: '62deg', translate: '0 6px', opacity: 0.85 },
          ], { duration: 520, easing: 'cubic-bezier(.3,.1,.6,1)' }))
          later(() => node.remove(), 560)
        }
        if (!calm) burst(spot.x, spot.y)
        floatScore(spot.x, spot.y)
        const milestone = hits % 10 === 0
        const line = milestone ? 'milestone' : hitLines[Math.min(hitLines.length - 1, streak - 1)]
        speak(line, 2400)
        scheduleTarget(1000 + Math.random() * 800)
        notify()
        return true
      }

      function missShot() {
        streak = 0
        const now = performance.now()
        if (now - lastMissLine < 4200) return
        lastMissLine = now
        if (Math.random() < 0.6) speak('miss', 1900)
      }

      function settleSnowman() {
        const point = figurePoint()
        saveDock()
        const calm = motion.matches
        if (point && !calm) {
          dust(point.feetX, point.feetY, 6, 26)
          dent(point.feetX, point.feetY)
          play(figure.animate([
            { translate: '0 -2px', scale: '1 1.02' },
            { translate: '0 1px', scale: '1.04 .96', offset: 0.5 },
            { translate: '0 0', scale: '1 1' },
          ], { duration: 420, easing: 'ease-out' }))
        }
        if (target && point && Math.hypot(target.x - point.x, target.y - point.y) < 48) {
          hitTarget()
        }
      }

      function glide(state) {
        const ground = surface?.ground ?? 0
        const fall = Math.max(0, dock.fy - restHeight)
        if (motion.matches) {
          // Calm mode drops the figure without an animation.
          placeDock(dock.fx, restHeight, state.rect, ground)
          paint()
          placeBubble()
          settleSnowman()
          return
        }
        const glideX = clamp(state.vx * 72, -100, 100)
        if (Math.hypot(glideX, fall) < 14) {
          settleSnowman()
          return
        }
        const targetFx = dock.fx + glideX / state.rect.width
        const dropping = fall > 20
        // A drop falls back onto the snow; a slide just coasts to a stop.
        const duration = dropping ? Math.min(520, 210 + fall * 0.7) : 280
        let finished = false
        const finish = () => {
          if (finished) return
          finished = true
          placeDock(targetFx, restHeight, state.rect, ground)
          paint()
          placeBubble()
          settleSnowman()
        }
        const animation = play(stageEl.animate([
          { translate: '0 0' },
          { translate: `${glideX}px ${fall}px` },
        ], {
          duration,
          easing: dropping ? 'cubic-bezier(.45,0,.8,1)' : 'cubic-bezier(.16,.7,.3,1)',
        }))
        animation.addEventListener('finish', finish)
        animation.addEventListener('cancel', finish)
      }

      function pet() {
        const point = figurePoint()
        speak('pet', 2400)
        if (!point || motion.matches) return
        play(figure.animate([
          { rotate: '0deg' },
          { rotate: '-3deg', offset: 0.25 },
          { rotate: '3deg', offset: 0.55 },
          { rotate: '-2deg', offset: 0.8 },
          { rotate: '0deg' },
        ], { duration: 760, easing: 'ease-in-out' }))
        heartBurst(point.x, point.y)
      }

      function resetHome(event) {
        dock = { ...homeDock }
        placeDock(dock.fx, dock.fy)
        paint()
        placeBubble()
        saveDock()
        holdWardrobe()
        speak('resetHome', 2200)
        const point = figurePoint()
        if (point && !motion.matches) {
          dust(point.feetX, point.feetY, 7, 26)
          dent(point.feetX, point.feetY)
          play(figure.animate([
            { translate: '0 -8px', opacity: 0.4 },
            { translate: '0 0', opacity: 1 },
          ], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.2)' }))
        }
        if (event?.detail > 0) event.currentTarget.blur()
      }

      function onPointerDown(event) {
        if (event.pointerType === 'mouse' && event.button !== 0) return
        if (event.target instanceof Element && event.target.closest('.winter-wardrobe-button')) return
        const scene = layout()
        if (!scene) return
        drag = {
          id: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          origin: { fx: dock.fx, fy: dock.fy },
          rect: scene.rect,
          moved: false,
          petted: false,
          lastX: event.clientX,
          lastY: event.clientY,
          lastTime: performance.now(),
          vx: 0,
          vy: 0,
        }
        try {
          figure.setPointerCapture(event.pointerId)
        } catch {
          // Capture is an optimisation; the pointerup listener still ends the drop.
        }
        clearTimeout(longPressTimer)
        longPressTimer = window.setTimeout(() => {
          longPressTimer = 0
          if (!drag || drag.moved) return
          drag.petted = true
          suppressClick = performance.now() + 400
          pet()
        }, 620)
      }

      function onPointerMove(event) {
        if (!drag || event.pointerId !== drag.id) return
        const dx = event.clientX - drag.startX
        const dy = event.clientY - drag.startY
        if (!drag.moved) {
          const threshold = event.pointerType === 'touch' ? 9 : 4
          if (Math.hypot(dx, dy) < threshold) return
          drag.moved = true
          clearTimeout(longPressTimer)
          longPressTimer = 0
          if (drag.petted) return
          stageEl.dataset.dragging = ''
          figure.dataset.dragging = ''
        }
        if (drag.petted) return
        if (event.cancelable) event.preventDefault()
        const now = performance.now()
        const elapsed = Math.max(8, now - drag.lastTime)
        drag.vx = (event.clientX - drag.lastX) / elapsed
        drag.vy = (event.clientY - drag.lastY) / elapsed
        drag.lastX = event.clientX
        drag.lastY = event.clientY
        drag.lastTime = now
        applyDock(drag.origin.fx + dx / drag.rect.width, drag.origin.fy - dy)
        figure.style.setProperty('--winter-drag-tilt', `${clamp(drag.vx * 22, -8, 8)}deg`)
        if (!motion.matches && now - lastTrail > 60) {
          lastTrail = now
          const point = figurePoint()
          if (point) dust(point.feetX, point.feetY, 2, 18)
        }
      }

      function onPointerUp(event) {
        if (!drag || event.pointerId !== drag.id) return
        clearTimeout(longPressTimer)
        longPressTimer = 0
        const state = drag
        drag = null
        try {
          figure.releasePointerCapture(event.pointerId)
        } catch {
          // The capture is already gone when the pointer left the window.
        }
        delete stageEl.dataset.dragging
        delete figure.dataset.dragging
        figure.style.removeProperty('--winter-drag-tilt')
        if (state.petted) {
          // A pat owns the gesture: release it without a follow-up poke or throw.
          suppressClick = performance.now() + 400
          suppressAim = performance.now() + 320
          saveDock()
          return
        }
        if (!state.moved) return
        suppressClick = performance.now() + 400
        suppressAim = performance.now() + 320
        glide(state)
      }

      function onKeyDown(event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          poke()
          return
        }
        if (event.key === 'Home') {
          event.preventDefault()
          resetHome()
          return
        }
        const moves = {
          ArrowLeft: [-1, 0],
          ArrowRight: [1, 0],
          ArrowUp: [0, 1],
          ArrowDown: [0, -1],
        }
        const move = moves[event.key]
        if (!move || !surface || layer.hidden) return
        event.preventDefault()
        const step = event.shiftKey ? 30 : 10
        applyDock(dock.fx + (move[0] * step) / surface.rect.width, dock.fy + move[1] * step)
        saveDock()
      }

      // A click on open snow is an aimed throw. Text, controls, popups and the
      // composer keep their own behaviour, and the host click is never consumed.
      function onSnowClick(event) {
        if (!rangeEnabled) return
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
        if (!surface || layer.hidden) return
        if (performance.now() < suppressAim) return
        const element = event.target
        if (!(element instanceof Element)) return
        if (element.closest([
          'button', 'a', 'input', 'textarea', 'select', 'label', 'summary',
          '[contenteditable]:not([contenteditable="false"])',
          '[role="menuitem"]', '[role="menu"]', '[role="listbox"]',
          '[role="dialog"]', '[role="alertdialog"]',
          '[class$="_mask"]', '[class*="_dialog"]',
          '[data-composer-card]', '.winter-snowman-stage', '.winter-bubble',
          '.winter-pet', '.dsh-winter-snow-setting',
        ].join(','))) return
        const selection = window.getSelection?.()
        if (selection && selection.type === 'Range' && selection.toString().trim()) return
        const rect = surface.rect
        if (event.clientX < rect.left || event.clientX > rect.right) return
        if (event.clientY < rect.top + 48 || event.clientY > rect.bottom) return
        // Leave the scrollbar gutter to the host.
        if (event.clientX > rect.right - 16) return
        const card = document.querySelector('[data-composer-card]')?.getBoundingClientRect()
        if (card) {
          const beside = event.clientX < card.left - 8 || event.clientX > card.right + 8
          const below = event.clientY > card.bottom + 6
          if (!beside && !below) return
        }
        aimAt(event.clientX, event.clientY)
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
        const surfaceY = scene.rect.bottom - scene.ground - 10
        const hole = eggNode('winter-penguin-hole', {
          left: `${x}px`,
          top: `${surfaceY - 30}px`,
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
        dust(x + 11, surfaceY, 5, 18)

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
          dust(x + 11, surfaceY, 4, 16)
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
        if (performance.now() < suppressClick) return
        const scene = layout()
        if (!scene) return
        holdWardrobe()
        const now = performance.now()
        pokeCombo = now - lastPoke < 1300 ? pokeCombo + 1 : 1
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
        if (pokeCombo >= 4) {
          pokeCombo = 0
          speak('sneeze')
          if (calm) return
          dust(scene.left + 16, scene.bottom, 12, 46)
          launch()
          later(() => launch(), 90)
          later(() => launch(), 190)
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
        if (!scene) {
          layer.hidden = true
          surface = null
          clearTarget()
          clearEggs()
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
        if (!target) scheduleTarget(1200)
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

      function onTouchPointerDown(event) {
        if (event.pointerType === 'touch') openWardrobe()
      }

      // Any scroller in the page (the transcript, a panel, the sidebar) marks the
      // body while it moves, so the glass and the snow can take the cheaper path
      // for those frames and go back to full quality as soon as it rests.
      let scrollingTimer = 0
      function onScroll() {
        if (!document.body.hasAttribute('data-winter-scroll')) {
          document.body.setAttribute('data-winter-scroll', '')
        }
        clearTimeout(scrollingTimer)
        scrollingTimer = setTimeout(() => {
          document.body.removeAttribute('data-winter-scroll')
        }, 180)
      }

      figure.addEventListener('click', poke)
      figure.addEventListener('pointerdown', onPointerDown)
      figure.addEventListener('pointermove', onPointerMove)
      figure.addEventListener('pointerup', onPointerUp)
      figure.addEventListener('pointercancel', onPointerUp)
      figure.addEventListener('keydown', onKeyDown)
      hatButton.addEventListener('click', dressHat)
      scarfButton.addEventListener('click', dressScarf)
      resetButton.addEventListener('click', resetHome)
      hatButton.addEventListener('pointerdown', onTouchPointerDown)
      scarfButton.addEventListener('pointerdown', onTouchPointerDown)
      resetButton.addEventListener('pointerdown', onTouchPointerDown)
      document.addEventListener('click', onSnowClick, true)
      document.addEventListener('scroll', onScroll, { capture: true, passive: true })
      window.addEventListener('resize', scheduleLayout)
      document.addEventListener('visibilitychange', onVisibility)
      connect()

      return {
        getStatus: () => ({ hatIndex, scarfIndex, hits, bestStreak, rangeEnabled }),
        selectHat,
        selectScarf,
        resetHome,
        toggleRange,
        dispose() {
          clearTimeout(bubbleTimer)
          clearTimeout(hintTimer)
          clearTimeout(wardrobeTimer)
          clearTimeout(longPressTimer)
          clearEggs()
          clearTarget()
          for (const timer of timers) clearTimeout(timer)
          timers.clear()
          for (const animation of [...animations]) animation.cancel()
          animations.clear()
          watcher.disconnect()
          stageView?.disconnect()
          clearTimeout(scrollingTimer)
          document.body.removeAttribute('data-winter-scroll')
          document.removeEventListener('scroll', onScroll, { capture: true })
          window.removeEventListener('resize', scheduleLayout)
          document.removeEventListener('visibilitychange', onVisibility)
          document.removeEventListener('click', onSnowClick, true)
          figure.removeEventListener('click', poke)
          figure.removeEventListener('pointerdown', onPointerDown)
          figure.removeEventListener('pointermove', onPointerMove)
          figure.removeEventListener('pointerup', onPointerUp)
          figure.removeEventListener('pointercancel', onPointerUp)
          figure.removeEventListener('keydown', onKeyDown)
          hatButton.removeEventListener('pointerdown', onTouchPointerDown)
          scarfButton.removeEventListener('pointerdown', onTouchPointerDown)
          resetButton.removeEventListener('pointerdown', onTouchPointerDown)
          hatButton.removeEventListener('click', dressHat)
          scarfButton.removeEventListener('click', dressScarf)
          resetButton.removeEventListener('click', resetHome)
          layer.remove()
        },
      }
    }

    /*
     * A little parade of line-art pets wanders the snowbank under the
     * conversation. They live in one fixed layer measured from the conversation
     * surface, so the host layout is never touched: they walk, rest, blink,
     * hop, and can be petted, picked up and dropped somewhere else on the snow.
     */
    function createPetParade(translate, notify) {
      const layer = document.createElement('div')
      layer.id = 'dsh-winter-pet-layer'
      layer.hidden = true
      // The pets walk behind the snowman layer, so a visitor never steals a
      // click meant for the neighbour (or his wardrobe).
      const snowmanLayer = document.querySelector('#dsh-winter-snowman-layer')
      if (snowmanLayer?.parentNode) snowmanLayer.before(layer)
      else document.body.append(layer)

      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      const entries = new Map()
      const petBase = { w: 56, h: 49 }
      let enabled = readPets()
      let stage = null
      let bounds = null
      let frame = 0
      let lastTick = 0
      let lastMeasure = 0
      let lastRequest = 0
      let connecting = false
      let scrollTimer = 0
      let drag = null
      let disposed = false

      function stageRect() {
        const host = document.querySelector(
          '[class$="_centerCol"] [class$="_root"][data-phase]:has([data-composer-card])',
        )
        if (!host) return null
        const rect = host.getBoundingClientRect()
        if (rect.width < 220 || rect.height < 240) return null
        return { host, rect }
      }

      function petSize() {
        return bounds ?? { ...petBase }
      }

      function refreshLabels(entry) {
        const label = translate(petNames[entry.id])
        if (entry.node.getAttribute('aria-label') !== label) entry.node.setAttribute('aria-label', label)
        const tip = translate('petDragTip')
        if (entry.node.getAttribute('title') !== tip) entry.node.setAttribute('title', tip)
      }

      // entry.x is the centre of the figure, entry.y is the sole of its feet.
      function paint(entry) {
        const { w, h } = petSize()
        entry.node.style.setProperty('--winter-pet-x', `${Math.round(entry.x - w / 2)}px`)
        entry.node.style.setProperty('--winter-pet-y', `${Math.round(entry.y - h)}px`)
        const direction = entry.dir < 0 ? 'left' : 'right'
        if (entry.node.dataset.dir !== direction) entry.node.dataset.dir = direction
        const edge = entry.x < 96 ? 'start' : entry.x > window.innerWidth - 96 ? 'end' : 'center'
        if (entry.bubble.dataset.edge !== edge) entry.bubble.dataset.edge = edge
      }

      function measure() {
        const scene = stageRect()
        if (!scene) {
          stage = null
          bounds = null
          stop()
          if (!layer.hidden) layer.hidden = true
          return false
        }
        const rect = scene.rect
        const card = document.querySelector('[data-composer-card]')?.getBoundingClientRect()
        // The pets shrink to fit the snow that is left under the composer card.
        const room = (card ? window.innerHeight - card.bottom : window.innerHeight - rect.top)
        const scale = clamp((room - 8) / petBase.h, 0.64, 0.92)
        const width = petBase.w * scale
        const height = petBase.h * scale
        stage = scene.host
        bounds = {
          min: rect.left + width / 2 + 6,
          max: rect.right - width / 2 - 6,
          ground: Math.min(rect.bottom, window.innerHeight) - 4,
          w: width,
          h: height,
        }
        layer.style.setProperty('--winter-pet-w', `${width.toFixed(1)}px`)
        layer.style.setProperty('--winter-pet-h', `${height.toFixed(1)}px`)
        if (layer.hidden) layer.hidden = false
        let index = 0
        for (const entry of entries.values()) {
          if (!entry.placed && !entry.dragging) {
            entry.x = bounds.min + (index + 0.8) / (entries.size + 0.6) * (bounds.max - bounds.min)
            entry.placed = true
          }
          if (!entry.dragging) {
            entry.x = clamp(entry.x, bounds.min, bounds.max)
            entry.y = bounds.ground
          }
          if (motion.matches) {
            entry.node.removeAttribute('data-walking')
            entry.node.dataset.idle = ''
          }
          paint(entry)
          refreshLabels(entry)
          index += 1
        }
        return true
      }

      function start() {
        if (frame || disposed || motion.matches) return
        lastTick = 0
        frame = window.requestAnimationFrame(tick)
      }

      function stop() {
        if (!frame) return
        window.cancelAnimationFrame(frame)
        frame = 0
      }

      function requestMeasure() {
        const now = performance.now()
        if (connecting || now - lastRequest < 240) return
        lastRequest = now
        connecting = true
        window.requestAnimationFrame(() => {
          connecting = false
          if (disposed) return
          if (measure()) start()
        })
      }

      function footprint(entry) {
        const { w } = petSize()
        const puff = document.createElement('span')
        puff.className = 'winter-pet-puff'
        puff.style.left = `${Math.round(entry.x + entry.dir * w * 0.22)}px`
        puff.style.top = `${Math.round(entry.y - 3)}px`
        layer.append(puff)
        puff.addEventListener('animationend', () => puff.remove())
      }

      function hop(entry, strength = 1) {
        if (motion.matches || !entry.art) return
        const { h } = petSize()
        entry.art.animate([
          { translate: '0 0' },
          { translate: `0 ${-Math.max(5, Math.round(h * 0.2)) * strength}px`, offset: 0.38 },
          { translate: '0 0' },
        ], { duration: 470, easing: 'cubic-bezier(.3,.7,.4,1)' })
      }

      function say(entry, line, duration = 1900) {
        entry.bubble.textContent = translate(line)
        entry.bubble.dataset.visible = ''
        window.clearTimeout(entry.bubbleTimer)
        entry.bubbleTimer = window.setTimeout(() => {
          delete entry.bubble.dataset.visible
        }, duration)
      }

      function hearts(entry) {
        if (motion.matches) return
        const { w, h } = petSize()
        for (let index = 0; index < 3; index++) {
          const node = document.createElement('span')
          node.className = 'winter-pet-heart'
          node.textContent = '♥'
          node.style.left = `${Math.round(entry.x + (Math.random() - 0.5) * w * 0.5)}px`
          node.style.top = `${Math.round(entry.y - h * 0.36)}px`
          layer.append(node)
          const animation = node.animate([
            { opacity: 0, translate: '0 6px', scale: '.5' },
            { opacity: 1, translate: `0 ${-6 - index * 3}px`, scale: '1.05', offset: 0.3 },
            { opacity: 0, translate: `${(Math.random() - 0.5) * 16}px -22px`, scale: '.9' },
          ], { duration: 900 + index * 140, delay: index * 90, easing: 'cubic-bezier(.2,.7,.3,1)' })
          animation.addEventListener('finish', () => node.remove())
          animation.addEventListener('cancel', () => node.remove())
        }
      }

      function pat(entry) {
        const lines = petLines[entry.id]
        say(entry, lines[entry.line % lines.length])
        entry.line += 1
        hop(entry)
        hearts(entry)
        if (entry.phase === 'walk') {
          entry.phase = 'rest'
          entry.phaseEnd = performance.now() + 1500
          entry.node.removeAttribute('data-walking')
          entry.node.dataset.idle = ''
        }
      }

      function build(id) {
        const node = document.createElement('div')
        node.className = 'winter-pet'
        node.dataset.pet = id
        node.setAttribute('role', 'button')
        node.tabIndex = 0
        const shadow = document.createElement('span')
        shadow.className = 'winter-pet-shadow'
        const sprite = document.createElement('span')
        sprite.className = 'winter-pet-sprite'
        sprite.innerHTML = petArt[id]
        const bubble = document.createElement('span')
        bubble.className = 'winter-pet-bubble'
        bubble.setAttribute('aria-hidden', 'true')
        node.append(shadow, sprite, bubble)
        layer.append(node)

        const entry = {
          id,
          node,
          sprite,
          art: sprite.firstElementChild,
          bubble,
          x: 0,
          y: 0,
          dir: Math.random() < 0.5 ? -1 : 1,
          speed: petSpeeds[id] ?? 38,
          phase: 'walk',
          phaseEnd: performance.now() + 2400 + Math.random() * 3200,
          hopAt: performance.now() + 4200 + Math.random() * 6000,
          stepAt: 0,
          turnAt: Number.NEGATIVE_INFINITY,
          line: Math.floor(Math.random() * 3),
          bubbleTimer: 0,
          dragging: false,
          placed: false,
        }
        refreshLabels(entry)
        node.dataset.walking = ''
        node.addEventListener('pointerdown', event => beginDrag(entry, event))
        node.addEventListener('pointermove', event => moveDrag(entry, event))
        node.addEventListener('pointerup', event => endDrag(entry, event))
        node.addEventListener('pointercancel', event => endDrag(entry, event))
        node.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            pat(entry)
          }
        })
        return entry
      }

      function pop(entry) {
        if (motion.matches || !entry.art) return
        entry.art.animate([
          { opacity: 0, translate: '0 6px' },
          { opacity: 1, translate: '0 0' },
        ], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1.2)' })
      }

      function beginDrag(entry, event) {
        if (event.pointerType === 'mouse' && event.button !== 0) return
        if (!stage || !bounds) return
        drag = {
          entry,
          id: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          originX: entry.x,
          originY: entry.y,
          moved: false,
        }
        entry.dragging = true
        entry.node.dataset.drag = ''
        entry.node.removeAttribute('data-walking')
        entry.phase = 'rest'
        entry.phaseEnd = Number.POSITIVE_INFINITY
        try {
          entry.node.setPointerCapture(event.pointerId)
        } catch {
          // Capture is an optimisation; pointerup still ends the drop.
        }
        if (event.cancelable) event.preventDefault()
      }

      function moveDrag(entry, event) {
        if (!drag || drag.entry !== entry || event.pointerId !== drag.id) return
        if (!bounds) return
        const dx = event.clientX - drag.startX
        const dy = event.clientY - drag.startY
        if (!drag.moved) {
          if (Math.hypot(dx, dy) < 4) return
          drag.moved = true
        }
        if (event.cancelable) event.preventDefault()
        entry.x = clamp(drag.originX + dx, bounds.min, bounds.max)
        entry.y = clamp(drag.originY + dy, bounds.ground - 150, bounds.ground)
        paint(entry)
      }

      function endDrag(entry, event) {
        if (!drag || drag.entry !== entry || event.pointerId !== drag.id) return
        const moved = drag.moved
        drag = null
        entry.dragging = false
        delete entry.node.dataset.drag
        try {
          entry.node.releasePointerCapture(event.pointerId)
        } catch {
          // The capture is already gone when the pointer left the window.
        }
        const fall = bounds ? Math.min(0, entry.y - bounds.ground) : 0
        if (moved && fall < -3 && !motion.matches) {
          entry.node.animate([
            { translate: `0 ${-fall}px` },
            { translate: '0 0' },
          ], { duration: 240 + Math.abs(fall) * 0.5, easing: 'cubic-bezier(.4,0,.8,1)' })
        }
        if (bounds) entry.y = bounds.ground
        entry.phase = 'walk'
        entry.phaseEnd = performance.now() + 2000 + Math.random() * 2600
        entry.node.dataset.walking = ''
        delete entry.node.dataset.idle
        if (moved) {
          footprint(entry)
          entry.turnAt = performance.now()
          hearts(entry)
        } else {
          pat(entry)
        }
        paint(entry)
      }

      // Two pets never walk through each other: they notice and turn apart.
      function separate(list, now) {
        for (let first = 0; first < list.length; first++) {
          for (let second = first + 1; second < list.length; second++) {
            const a = list[first]
            const b = list[second]
            if (a.dragging || b.dragging) continue
            if (Math.abs(a.x - b.x) > 48) continue
            if (now - a.turnAt < 900 || now - b.turnAt < 900) continue
            a.turnAt = now
            b.turnAt = now
            a.dir = a.x < b.x ? -1 : 1
            b.dir = b.x < a.x ? -1 : 1
          }
        }
      }

      function advance(now, dt) {
        const list = [...entries.values()]
        for (const entry of list) {
          if (entry.dragging) continue
          if (now >= entry.phaseEnd) {
            if (entry.phase === 'walk') {
              entry.phase = 'rest'
              entry.phaseEnd = now + 700 + Math.random() * 2400
              entry.node.removeAttribute('data-walking')
              entry.node.dataset.idle = ''
            } else {
              entry.phase = 'walk'
              entry.phaseEnd = now + 2400 + Math.random() * 5200
              if (Math.random() < 0.26) entry.dir = -entry.dir
              entry.node.dataset.walking = ''
              delete entry.node.dataset.idle
            }
          }
          if (entry.phase !== 'walk') continue
          entry.x += entry.dir * entry.speed * dt / 1000
          if (entry.x <= bounds.min) {
            entry.x = bounds.min
            entry.dir = 1
          } else if (entry.x >= bounds.max) {
            entry.x = bounds.max
            entry.dir = -1
          }
          if (now - entry.stepAt > 420) {
            entry.stepAt = now
            footprint(entry)
          }
          if (now >= entry.hopAt) {
            entry.hopAt = now + 5200 + Math.random() * 8600
            hop(entry)
          }
          paint(entry)
        }
        separate(list, now)
      }

      function tick(now) {
        frame = 0
        if (disposed) return
        if (document.visibilityState !== 'visible') {
          frame = window.requestAnimationFrame(tick)
          return
        }
        const dt = lastTick ? Math.min(64, now - lastTick) : 0
        lastTick = now
        if (now - lastMeasure > 1200) {
          lastMeasure = now
          if (!measure()) return
        }
        if (stage && bounds && entries.size) {
          advance(now, dt)
          frame = window.requestAnimationFrame(tick)
        }
      }

      function sync() {
        for (const [id, entry] of [...entries]) {
          if (enabled.includes(id)) continue
          window.clearTimeout(entry.bubbleTimer)
          entry.node.remove()
          entries.delete(id)
        }
        for (const id of enabled) {
          if (entries.has(id)) continue
          const entry = build(id)
          entries.set(id, entry)
          pop(entry)
        }
        if (!entries.size) {
          stop()
          if (!layer.hidden) layer.hidden = true
          return
        }
        if (measure()) start()
      }

      function toggle(id) {
        if (!petIds.includes(id)) return
        const next = new Set(enabled)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        enabled = petIds.filter(value => next.has(value))
        try {
          window.localStorage.setItem(petStorageKey, JSON.stringify(enabled))
        } catch {
          // The parade still changes for this view when storage is unavailable.
        }
        sync()
        notify()
      }

      function greet() {
        for (const entry of entries.values()) {
          if (entry.dragging) continue
          pat(entry)
        }
      }

      function onScroll() {
        if (scrollTimer) return
        scrollTimer = window.setTimeout(() => {
          scrollTimer = 0
          requestMeasure()
        }, 120)
      }

      // A window that loses focus never sees the pointerup, so the pet is let go.
      function onBlur() {
        if (!drag) return
        const entry = drag.entry
        drag = null
        entry.dragging = false
        delete entry.node.dataset.drag
        if (bounds) entry.y = bounds.ground
        entry.phase = 'walk'
        entry.phaseEnd = performance.now() + 1200
        entry.node.dataset.walking = ''
        paint(entry)
      }

      function onVisibility() {
        if (document.visibilityState !== 'visible') {
          stop()
          return
        }
        if (measure()) start()
      }

      function onMotion() {
        if (motion.matches) {
          stop()
          for (const entry of entries.values()) {
            entry.node.removeAttribute('data-walking')
            entry.node.dataset.idle = ''
          }
          return
        }
        if (measure()) start()
      }

      const watcher = new MutationObserver(() => {
        if (!stage || !stage.isConnected) requestMeasure()
      })
      watcher.observe(document.body, { childList: true, subtree: true })
      document.addEventListener('scroll', onScroll, { capture: true, passive: true })
      window.addEventListener('resize', requestMeasure)
      window.addEventListener('blur', onBlur)
      document.addEventListener('visibilitychange', onVisibility)
      if (motion.addEventListener) motion.addEventListener('change', onMotion)

      sync()
      requestMeasure()

      return {
        toggle,
        greet,
        getStatus: () => ({ enabled: [...enabled] }),
        dispose() {
          disposed = true
          stop()
          window.clearTimeout(scrollTimer)
          watcher.disconnect()
          window.removeEventListener('resize', requestMeasure)
          window.removeEventListener('blur', onBlur)
          document.removeEventListener('scroll', onScroll, { capture: true })
          document.removeEventListener('visibilitychange', onVisibility)
          if (motion.removeEventListener) motion.removeEventListener('change', onMotion)
          for (const entry of entries.values()) {
            window.clearTimeout(entry.bubbleTimer)
            entry.node.remove()
          }
          entries.clear()
          layer.remove()
        },
      }
    }

    function readMode() {
      try {
        const mode = window.localStorage.getItem(storageKey)
        return snowModes.includes(mode) ? mode : 'static'
      } catch {
        return 'static'
      }
    }

    function readSnowPreset() {
      try {
        const saved = window.localStorage.getItem(snowQualityKey)
        if (Object.hasOwn(snowPresets, saved)) return saved
      } catch {
        // The default also works when browser storage is unavailable.
      }
      return defaultSnowPreset
    }

    function readRangeEnabled() {
      try {
        return window.localStorage.getItem(rangeKey) !== '1'
      } catch {
        return true
      }
    }

    // The picture is stored as a downscaled data URL, so it survives reloads
    // without depending on a file the user might move later.
    const photoAttempts = [[1920, 0.86], [1600, 0.8], [1280, 0.74], [1024, 0.68], [820, 0.6]]
    const photoChars = 3200000

    function readPhoto() {
      try {
        return window.localStorage.getItem(photoKey) ?? ''
      } catch {
        return ''
      }
    }

    function writePhoto(value) {
      try {
        if (value) window.localStorage.setItem(photoKey, value)
        else window.localStorage.removeItem(photoKey)
        return true
      } catch {
        return false
      }
    }

    function drawPhoto(source, side, quality) {
      const scale = Math.min(1, side / Math.max(source.width, source.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(source.width * scale))
      canvas.height = Math.max(1, Math.round(source.height * scale))
      const brush = canvas.getContext('2d')
      if (!brush) return ''
      brush.imageSmoothingEnabled = true
      brush.imageSmoothingQuality = 'high'
      brush.drawImage(source, 0, 0, canvas.width, canvas.height)
      // WebP keeps a photo small enough for storage; JPEG is the fallback.
      const webp = canvas.toDataURL('image/webp', quality)
      return webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/jpeg', quality)
    }

    function decodePhoto(file) {
      if (typeof createImageBitmap === 'function') return createImageBitmap(file)
      return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file)
        const image = new Image()
        image.onload = () => {
          URL.revokeObjectURL(url)
          resolve(image)
        }
        image.onerror = () => {
          URL.revokeObjectURL(url)
          reject(Error('decode'))
        }
        image.src = url
      })
    }

    async function encodePhoto(file) {
      const source = await decodePhoto(file)
      let smallest = ''
      try {
        for (const [side, quality] of photoAttempts) {
          const data = drawPhoto(source, side, quality)
          if (!data) throw Error('encode')
          smallest = data
          if (data.length <= photoChars) return data
        }
      } finally {
        if (typeof source.close === 'function') source.close()
      }
      if (!smallest || smallest.length > photoChars) throw Error('large')
      return smallest
    }

    function ChoiceGroup({ label, choices, value, onChange, className = 'dsh-winter-snow-options' }) {
      return createElement('div', { className, role: 'group', 'aria-label': label },
        choices.map(([key, title]) => createElement('button', {
          key, type: 'button', 'aria-pressed': value === key, onClick: () => onChange(key),
        }, title)))
    }

    function MetricList({ items, className = 'winter-range-stats' }) {
      return createElement('dl', { className }, items.filter(Boolean).map(([label, value, bucket]) =>
        createElement('div', { key: label, 'data-bucket': bucket },
          createElement('dt', null, label), createElement('dd', null, value))))
    }

    function projectFileType(name) {
      const dot = name.lastIndexOf('.')
      return dot > 0 && dot < name.length - 1 ? name.slice(dot).toLowerCase() : ''
    }

    function ProjectDirectory({ cwd, sessionId, tab, remote, t }) {
      const [path, setPath] = useState('')
      const [revision, setRevision] = useState(0)
      const [listing, setListing] = useState(null)
      const [selectedType, setSelectedType] = useState(null)
      const [limit, setLimit] = useState(20)
      const [previewError, setPreviewError] = useState(false)
      const directory = path ? `${cwd.replace(/[\\/]+$/, '')}/${path}` : cwd

      useEffect(() => {
        const request = new AbortController()
        async function load() {
          try {
            const result = await remote.workspaceFiles.list(sessionId, directory, request.signal)
            if (!request.signal.aborted) setListing(result.ok ? result.value : false)
          } catch {
            if (!request.signal.aborted) setListing(false)
          }
        }
        void load()
        return () => request.abort()
      }, [remote, sessionId, directory, revision])

      function changeDirectory(next) {
        setListing(null)
        setSelectedType(null)
        setPreviewError(false)
        setLimit(20)
        setPath(next)
      }

      function selectType(type) {
        setSelectedType(type === selectedType ? null : type)
        setLimit(20)
      }

      function openFile(name) {
        const absolute = `${directory.replace(/[\\/]+$/, '')}/${name}`.replace(/\\/g, '/')
        const encoded = absolute.split('/').map(part => encodeURIComponent(part).replace(/%3A/gi, ':')).join('/')
        try {
          tab.actions.openResource(`dsh-resource://file/session/${encodeURIComponent(sessionId)}/${encoded}`)
          setPreviewError(false)
        } catch {
          setPreviewError(true)
        }
      }

      const entries = listing?.entries ?? []
      const folders = entries.filter(item => item.type === 'directory')
      const files = entries.filter(item => item.type === 'file')
      const typeCounts = new Map()
      for (const file of files) {
        const type = projectFileType(file.name)
        typeCounts.set(type, (typeCounts.get(type) ?? 0) + 1)
      }
      const commonTypes = [...typeCounts].sort(([a, countA], [b, countB]) => countB - countA || a.localeCompare(b)).slice(0, 8)
      const shown = selectedType === null
        ? [...folders, ...files, ...entries.filter(item => item.type === 'other')]
        : files.filter(item => projectFileType(item.name) === selectedType)
      const rootName = cwd.split(/[\\/]/).filter(Boolean).at(-1) ?? cwd

      return createElement('div', { className: 'winter-project' },
        createElement('header', { className: 'winter-project-header' },
          createElement('h2', null, rootName),
          createElement('p', { className: 'winter-project-path', title: directory }, path || cwd),
          createElement('div', { className: 'winter-project-actions' },
            path && createElement('button', {
              type: 'button',
              onClick: () => changeDirectory(path.split('/').slice(0, -1).join('/')),
            }, t('projectUp')),
            createElement('button', {
              type: 'button',
              onClick: () => { setListing(null); setSelectedType(null); setRevision(value => value + 1) },
            }, t('projectRefresh'))),
          listing && createElement(MetricList, { items: [[t('projectFolders'), folders.length], [t('projectFiles'), files.length]] })),
        listing === null && createElement('p', { role: 'status' }, t('projectLoading')),
        listing === false && createElement('p', { role: 'status' }, t('projectError')),
        listing && entries.length === 0 && createElement('p', null, t('projectEmpty')),
        listing?.truncated && createElement('p', { role: 'status' }, t('projectTruncated')),
        files.length > 0 && createElement('section', { className: 'winter-project-section' },
          createElement('h3', null, t('projectTypes')),
          createElement('ul', null, commonTypes.map(([type, count]) => createElement('li', { key: type },
            createElement('button', {
              type: 'button', className: 'winter-project-type',
              'aria-pressed': selectedType === type, onClick: () => selectType(type),
            }, createElement('span', null, type || t('projectNoExtension')), createElement('span', null, count),
            createElement('span', { className: 'winter-type-track', 'aria-hidden': 'true' },
              createElement('span', { style: { width: `${count / files.length * 100}%` } }))))))),
        shown.length > 0 && createElement('section', { className: 'winter-project-section' },
          createElement('div', { className: 'winter-range-heading' },
            createElement('h3', null, t('projectEntries')),
            selectedType !== null && createElement('button', { type: 'button', onClick: () => selectType(null) }, t('projectClear'))),
          previewError && createElement('p', { role: 'status' }, t('projectPreviewError')),
          createElement('ul', null, shown.slice(0, limit).map(item => {
            const folder = item.type === 'directory'
            const label = [createElement('span', {
              key: 'icon', className: 'winter-project-entry-icon', 'aria-hidden': 'true',
            }), createElement('span', { key: 'name' }, item.name)]
            return createElement('li', { key: item.name }, item.type === 'other'
              ? createElement('span', { className: 'winter-project-entry', 'data-entry-kind': item.type }, label)
              : createElement('button', {
                type: 'button', className: 'winter-project-entry', 'data-entry-kind': item.type,
                onClick: () => folder ? changeDirectory(path ? `${path}/${item.name}` : item.name) : openFile(item.name),
              }, label))
          })),
          shown.length > limit && createElement('button', {
            type: 'button', onClick: () => setLimit(value => value + 20),
          }, t('projectShowMore'))))
    }

    function runTraceRows(nodes, requests, runningCalls) {
      const rows = []
      const requestedSteps = new Set()
      const compacted = new Set()
      for (const request of requests) {
        const isCompaction = request.purpose === 'compaction'
        if (isCompaction) compacted.add(request.replacementSeq ?? request.resultSeq)
        else requestedSteps.add(`${request.turn}:${request.step}`)
        const route = request.providerMetadata ?? request.requestConfig
        rows.push({
          key: `request:${request.startSeq}`, type: 'model', title: isCompaction ? 'traceCompaction' : 'traceModel',
          name: [route?.provider, route?.model].filter(Boolean).join(' / '),
          state: request.status === 'error' ? 'failed' : request.status === 'running' ? 'running' : 'done',
          start: request.startedAt, end: request.completedAt, usage: request.usage,
          turn: request.turn, step: request.step,
        })
      }

      const tools = [...runningCalls]
      for (const node of nodes) {
        if (node.kind === 'tool-result') {
          tools.push(node)
        } else if (node.kind === 'assistant' && !requestedSteps.has(`${node.turn}:${node.step}`)) {
          const route = node.providerMetadata ?? node.requestConfig
          rows.push({
            key: `assistant:${node.seq}`, type: 'model', title: 'traceModel',
            name: [route?.provider, route?.model].filter(Boolean).join(' / '),
            state: node.interrupted ? 'stopped' : 'done',
            start: node.timing?.stepStartTime, end: node.timing?.completedTime ?? node.time, usage: node.usage,
            turn: node.turn, step: node.step,
          })
        } else if (node.kind === 'model-retry' || node.kind === 'turn-error'
          || (node.kind === 'compaction' && !compacted.has(node.seq))) {
          rows.push({
            key: `event:${node.seq}`, type: 'signal',
            title: node.kind === 'model-retry' ? 'traceRetry' : node.kind === 'turn-error' ? 'traceError' : 'traceCompaction',
            state: node.code === 'INTERRUPTED' ? 'stopped' : node.kind === 'turn-error' ? 'failed' : null,
            end: node.time, turn: node.turn, step: node.step,
          })
        }
      }

      const calls = new Map()
      const visited = new Set()
      while (tools.length) {
        const tool = tools.pop()
        if (visited.has(tool)) continue
        visited.add(tool)
        if (tool.subCalls) tools.push(...tool.subCalls)
        const settled = tool.kind === 'tool-result'
        if (!settled && calls.has(tool.callId)) continue
        calls.set(tool.callId, {
          key: `tool:${tool.callId}`, type: 'tool', title: 'traceTool', name: tool.name,
          parentCallId: tool.parentCallId,
          state: settled ? (tool.isError ? 'failed' : 'done') : tool.phase === 'preparing' ? 'preparing' : 'running',
          start: settled ? tool.callTime : tool.time, end: settled ? tool.time : null, turn: tool.turn, step: tool.step,
        })
      }
      for (const call of calls.values()) call.parentName = calls.get(call.parentCallId)?.name
      return rows.concat([...calls.values()]).sort((a, b) => (b.start ?? b.end ?? 0) - (a.start ?? a.end ?? 0))
    }

    const runBuckets = ['uncached', 'cacheRead', 'cacheWrite', 'output']
    const rateCurrencies = ['CNY', 'USD', 'EUR']
    const turnUsageKeys = ['inputTokens', 'cacheReadTokens', 'cacheWriteTokens', 'outputTokens']
    const traceStates = {
      preparing: 'tracePreparing', running: 'traceRunning', done: 'traceDone', failed: 'traceFailed', stopped: 'traceStopped',
    }

    function durationText(ms) {
      if (ms < 1000) return `${Math.round(ms)} ms`
      if (ms < 60000) return `${(ms / 1000).toFixed(1)} s`
      return `${Math.floor(ms / 60000)}m ${Math.floor(ms / 1000) % 60}s`
    }

    function traceDuration(row, end = row.end) {
      return Number.isFinite(row.start) && Number.isFinite(end) ? Math.max(0, end - row.start) : null
    }

    function traceIssue(row) {
      return row.state === 'failed' || row.state === 'stopped' || row.title === 'traceRetry'
    }

    function RuntimeSummary({ rows, showEvent, t }) {
      const cards = useMemo(() => {
        const active = rows.filter(row => row.state === 'running' || row.state === 'preparing')
        const issues = rows.filter(traceIssue)
        let slowest
        let duration = 0
        let largest
        let output = 0
        for (const row of rows) {
          const elapsed = traceDuration(row)
          if (elapsed !== null && elapsed > duration) {
            slowest = row
            duration = elapsed
          }
          const tokens = row.usage?.outputTokens
          if (row.type === 'model' && Number.isFinite(tokens) && tokens > output) {
            largest = row
            output = tokens
          }
        }
        return [
          { kind: 'active', label: 'runActive', row: active[0], value: active.length.toLocaleString() },
          { kind: 'slowest', label: 'runSlowest', row: slowest, value: durationText(duration) },
          { kind: 'output', label: 'runMostOutput', row: largest, value: `${output.toLocaleString()} Token` },
          { kind: 'issue', label: 'runLatestIssue', row: issues[0], value: issues.length.toLocaleString() },
        ].filter(card => card.row)
      }, [rows])

      if (!cards.length) return null
      return createElement('section', { className: 'winter-project-section' },
        createElement('h3', null, t('runSummary')),
        createElement('div', { className: 'winter-run-summary' }, cards.map(card => createElement('button', {
          key: card.kind, type: 'button', 'data-summary': card.kind, onClick: () => showEvent(card.row.key),
        }, createElement('span', { className: 'winter-run-card-title' }, t(card.label)),
        createElement('span', { className: 'winter-run-card-arrow', 'aria-hidden': 'true' }, '↗'),
        createElement('strong', { className: 'winter-run-card-figure' }, card.value),
        createElement('span', { className: 'winter-run-card-detail' }, card.row.name || t(card.row.title))))))
    }

    function readBillingRates(key) {
      try {
        const saved = JSON.parse(window.localStorage.getItem(key) ?? 'null')
        return {
          currency: rateCurrencies.includes(saved?.currency) ? saved.currency : 'CNY',
          rates: runBuckets.map((_, index) => typeof saved?.rates?.[index] === 'string' ? saved.rates[index] : ''),
        }
      } catch {
        return { currency: 'CNY', rates: runBuckets.map(() => '') }
      }
    }

    function BillingEstimate({ counts, sessionId, t }) {
      const storage = `${name}:billing:${sessionId}`
      const [billing, setBilling] = useState(() => readBillingRates(storage))
      const costs = counts.map((count, index) => {
        if (count === 0) return 0
        const rate = Number(billing.rates[index])
        return billing.rates[index].trim() && Number.isFinite(rate) && rate >= 0 ? count / 1e6 * rate : NaN
      })
      const cost = costs.reduce((sum, value) => sum + value, 0)
      const hasUsage = counts.some(value => value > 0)
      const priceFormat = new Intl.NumberFormat(undefined, { style: 'currency', currency: billing.currency, maximumFractionDigits: 6 })
      const amount = value => value > 0 && value < 0.000001
        ? `< ${priceFormat.format(0.000001)}` : priceFormat.format(value)

      function update(next) {
        setBilling(next)
        try {
          window.localStorage.setItem(storage, JSON.stringify(next))
        } catch {
          // The estimate can still be used for this view when storage is unavailable.
        }
      }

      return createElement('div', { className: 'winter-billing' },
        createElement('div', { className: 'winter-runtime-hero' },
          createElement('h3', null, t('billing')),
          createElement('output', { 'aria-label': t('billing') }, hasUsage && Number.isFinite(cost)
            ? createElement('strong', null, amount(cost))
            : createElement('span', null, t(hasUsage ? 'billingMissing' : 'billingUnavailable')))),
        createElement('details', null,
          createElement('summary', null, t('billingRates')),
          createElement('p', null, t('billingGuide')),
          createElement('p', null, t('billingUnit')),
          createElement('div', { className: 'winter-billing-fields' },
            ...runBuckets.map((bucket, index) => createElement('label', { key: bucket },
              createElement('span', null, t(bucket)),
              createElement('input', {
                type: 'number', min: 0, step: 'any', inputMode: 'decimal', value: billing.rates[index],
                onChange: event => update({ ...billing, rates: billing.rates.map((rate, position) =>
                  position === index ? event.currentTarget.value : rate) }),
              }),
              hasUsage && counts[index] > 0 && Number.isFinite(costs[index]) && createElement('small', null, amount(costs[index])))),
            createElement('label', null, t('billingCurrency'), createElement('select', {
              value: billing.currency, onChange: event => update({ ...billing, currency: event.currentTarget.value }),
            }, rateCurrencies.map(currency => createElement('option', { key: currency, value: currency }, currency))))),
          createElement('p', null, t('privacyLocal'))))
    }

    function RuntimeTrace({ rows, available, sectionRef, selection, clearSelection, t }) {
      const [filter, setFilter] = useState('all')
      const [oldest, setOldest] = useState(false)
      const [limit, setLimit] = useState(20)
      const [now, setNow] = useState(() => Date.now())
      const selectedElement = useRef(null)
      const selected = selection && rows.find(row => row.key === selection.key)
      const groupCounts = { all: rows.length, model: 0, tool: 0, signal: 0, issues: 0 }
      for (const row of rows) {
        groupCounts[row.type] += 1
        if (traceIssue(row)) groupCounts.issues += 1
      }
      const filtered = rows.filter(row => filter === 'all' || row.type === filter || (filter === 'issues' && traceIssue(row)))
      if (oldest) filtered.reverse()
      const visible = selected ? [selected] : filtered.slice(0, limit)
      const running = visible.some(row => row.state === 'running' && Number.isFinite(row.start))
      useEffect(() => {
        if (!running) return
        setNow(Date.now())
        const timer = window.setInterval(() => setNow(Date.now()), 1000)
        return () => window.clearInterval(timer)
      }, [running])

      useEffect(() => {
        const element = selectedElement.current
        if (!selection || !element) return
        const details = element.querySelector('details')
        if (details) details.open = true
        const focusTarget = details?.querySelector('summary') ?? element
        focusTarget.focus({ preventScroll: true })
        sectionRef.current?.scrollIntoView({ block: 'start' })
      }, [selection, sectionRef])

      function showGroup(type) {
        clearSelection()
        setFilter(type)
        setLimit(20)
      }

      const stop = row => row.state === 'running' && Number.isFinite(row.start) ? Math.max(now, row.start) : row.end
      const intervals = visible.map(row => {
        const end = stop(row)
        const start = row.start ?? row.end
        return { start, end: end ?? start }
      })
      const timed = intervals.filter(interval => Number.isFinite(interval.start) && Number.isFinite(interval.end))
      const axisStart = timed.reduce((first, span) => Math.min(first, span.start), Infinity)
      const axisEnd = timed.reduce((last, span) => Math.max(last, span.end, span.start), axisStart)
      const scale = Math.max(1, axisEnd - axisStart)
      const clock = timestamp => new Date(timestamp).toLocaleTimeString()

      return createElement('section', { className: 'winter-project-section winter-runtime-section', ref: sectionRef },
        createElement('div', { className: 'winter-range-heading' },
          createElement('h3', null, t('trace')),
          selected ? createElement('button', { type: 'button', onClick: () => showGroup('all') }, t('runShowTrace'))
            : rows.length > 0 && createElement('select', {
            className: 'winter-trace-sort', 'aria-label': t('trace'), value: oldest ? 'oldest' : 'newest',
            onChange: event => { setOldest(event.currentTarget.value === 'oldest'); setLimit(20) },
          }, createElement('option', { value: 'newest' }, t('traceNewest')),
          createElement('option', { value: 'oldest' }, t('traceOldest')))),
        !selected && rows.length > 0 && createElement(ChoiceGroup, {
          className: 'winter-project-actions', label: t('trace'), value: filter, onChange: showGroup,
          choices: [['all', 'traceAll'], ['model', 'traceModel'], ['tool', 'traceTool'], ['signal', 'traceSignal'], ['issues', 'traceIssues']]
            .map(([type, label]) => [type, `${t(label)} ${groupCounts[type]}`]),
        }),
        !selected && visible.length > 0 && createElement('p', null, t('traceScope')),
        !selected && timed.length > 0 && createElement('div', { className: 'winter-trace-axis', 'aria-hidden': 'true' },
          createElement('span', null, clock(axisStart)), createElement('span', null, clock(axisEnd))),
        visible.length === 0 ? createElement('p', { role: 'status' }, t(!available ? 'traceUnavailable' : rows.length ? 'traceNoMatch' : 'traceEmpty'))
          : createElement('ol', { className: 'winter-trace-list' }, visible.map((row, index) => {
            const interval = intervals[index]
            const duration = traceDuration(row, stop(row))
            const detail = [row.state && t(traceStates[row.state]), row.parentCallId && t('traceChild'),
              duration !== null && durationText(duration), Number.isFinite(interval.start) && clock(interval.start)]
            const fields = [
              ['traceTurn', row.turn], ['traceStep', row.step], ['traceParent', row.parentName],
              ['traceStart', Number.isFinite(row.start) ? clock(row.start) : null],
              ['traceEnd', Number.isFinite(row.end) ? clock(row.end) : null],
              ...runBuckets.map((bucket, position) => {
                const value = row.usage?.[turnUsageKeys[position]]
                return [bucket, Number.isFinite(value) && value >= 0 ? `${value.toLocaleString()} Token` : null]
              }),
            ].filter(([, value]) => value !== undefined && value !== null && value !== '')
            const title = createElement('strong', null, row.name ? `${t(row.title)} · ${row.name}` : t(row.title))
            return createElement('li', {
              key: row.key, className: 'winter-trace-row', 'data-event': row.type, 'data-state': row.state,
              ref: selected ? selectedElement : undefined, tabIndex: selected ? -1 : undefined,
            }, fields.length ? createElement('details', null, createElement('summary', null, title),
              createElement('dl', { className: 'winter-trace-details' }, fields.flatMap(([label, value]) => [
                createElement('dt', { key: `${label}:label` }, t(label)), createElement('dd', { key: `${label}:value` }, value),
              ]))) : title,
            createElement('p', { className: 'winter-trace-detail' }, detail.filter(Boolean).join(' · ')),
            !selected && Number.isFinite(interval.start) && createElement('span', { className: 'winter-trace-meter', 'aria-hidden': 'true' },
              createElement('span', { style: {
                '--trace-offset': `${Math.min(99, (interval.start - axisStart) / scale * 100)}%`,
                '--trace-span': `${Math.max(0, interval.end - interval.start) / scale * 100}%`,
              } })))
          })),
        !selected && filtered.length > limit && createElement('div', { className: 'winter-project-actions' },
          createElement('button', { type: 'button', onClick: () => setLimit(value => value + 20) }, t('traceOlder'))))
    }

    function contextTemperature(used, capacity) {
      const percent = Math.min(100, Math.round(used / capacity * 100))
      return { percent, tone: percent >= 85 ? 'hot' : percent >= 70 ? 'warm' : 'cold' }
    }

    function decorateComposerContext() {
      const arcSelector = 'circle[stroke-dasharray]'
      const buttonSelector = '[data-composer-dock] button[class$="_trigger"]'

      function paint(button) {
        // The native ring encodes its displayed percentage as arc length / circumference.
        const dash = button.querySelector(arcSelector)?.getAttribute('stroke-dasharray') ?? ''
        const [used, capacity] = dash.trim().split(/[\s,]+/).map(Number)
        if (Number.isFinite(used) && used >= 0 && Number.isFinite(capacity) && capacity > 0) {
          const { tone } = contextTemperature(used, capacity)
          if (button.dataset.winterContext !== tone) button.dataset.winterContext = tone
        } else {
          delete button.dataset.winterContext
        }
      }

      const observer = new MutationObserver(records => {
        const buttons = new Set()
        for (const record of records) {
          const target = record.target instanceof Element ? record.target.closest(buttonSelector) : null
          if (target) buttons.add(target)
          for (const node of record.addedNodes) {
            if (!(node instanceof Element)) continue
            if (node.matches(buttonSelector)) buttons.add(node)
            for (const button of node.querySelectorAll(buttonSelector)) buttons.add(button)
          }
        }
        for (const button of buttons) paint(button)
      })
      document.querySelectorAll(buttonSelector).forEach(paint)
      observer.observe(document.body, { subtree: true, childList: true, attributeFilter: ['stroke-dasharray'] })
      return () => {
        observer.disconnect()
        document.querySelectorAll(`${buttonSelector}[data-winter-context]`).forEach(button => delete button.dataset.winterContext)
      }
    }

    function RuntimePanel({ sessionId, useProjection, useTrajectory, useChat, t }) {
      const usage = useProjection?.('tokenUsage')
      const pressure = useProjection?.('contextPressure')
      const stats = useProjection?.('sessionStats')
      const requests = useTrajectory?.(snapshot => snapshot.requests)
      const nodes = useChat?.(snapshot => snapshot.legacy?.nodes)
      const calls = useChat?.(snapshot => snapshot.legacy?.runningCalls)
      const trace = useMemo(() => runTraceRows(nodes ?? [], requests ?? [], calls ?? []), [nodes, requests, calls])
      const usageSection = useRef(null)
      const traceSection = useRef(null)
      const [traceSelection, setTraceSelection] = useState(null)

      const count = value => Number.isFinite(value) && value >= 0 ? value : 0
      const counts = [usage?.uncachedInputTokens, usage?.cacheReadTokens, usage?.cacheWriteTokens, usage?.outputTokens].map(count)
      const [uncached, read, written] = counts
      const promptTokens = uncached + read + written
      const total = counts.reduce((sum, value) => sum + value, 0)
      const used = pressure?.projectedTokens ?? pressure?.pressureTokens
      const capacity = pressure?.contextWindow
      const hasContext = Number.isFinite(used) && used >= 0 && Number.isFinite(capacity) && capacity > 0
      const context = hasContext ? contextTemperature(used, capacity) : null
      const contextLabels = { cold: 'contextCold', warm: 'contextWarm', hot: 'contextHot' }
      const hasTiming = stats && (stats.llmMs > 0 || stats.toolMs > 0 || stats.ttftSteps > 0 || stats.decodeMs > 0)

      return createElement('div', { className: 'winter-project winter-runtime' },
        createElement('div', { className: 'winter-project-actions winter-runtime-nav' },
          createElement('button', { type: 'button', onClick: () => usageSection.current?.scrollIntoView({ block: 'start' }) }, t('usageAndBilling')),
          createElement('button', { type: 'button', onClick: () => traceSection.current?.scrollIntoView({ block: 'start' }) }, t('trace'))),
        createElement(RuntimeSummary, { rows: trace, showEvent: key => setTraceSelection({ key }), t }),
        createElement('section', { className: 'winter-project-section winter-runtime-section', ref: usageSection },
          createElement('h3', null, t('traffic')),
          total === 0 ? createElement('p', { role: 'status' }, t('trafficEmpty')) : createElement('div', null,
            createElement('div', { className: 'winter-runtime-hero' },
              createElement('span', null, t('totalTokens')), createElement('strong', null, `${total.toLocaleString()} Token`)),
            createElement('div', { className: 'winter-traffic-strip', 'aria-hidden': 'true' },
              runBuckets.map((bucket, index) => createElement('span', {
                key: bucket, 'data-bucket': bucket, style: { width: `${counts[index] / total * 100}%` },
              }))),
            createElement(MetricList, { className: 'winter-range-stats winter-traffic-key', items: [
              ...runBuckets.map((bucket, index) => [t(bucket), counts[index].toLocaleString(), bucket]),
              promptTokens > 0 && [t('cacheRate'), `${(read / promptTokens * 100).toFixed(1)}%`],
            ] })),
          context && createElement('div', { className: 'winter-context-usage', 'data-winter-context': context.tone },
            createElement('div', { className: 'winter-range-label', 'aria-hidden': 'true' },
              createElement('span', null, t('contextLoad')),
              createElement('strong', null, `${t(contextLabels[context.tone])} · ${context.percent}%`)),
            createElement('progress', {
              className: 'winter-range-progress', value: Math.min(used, capacity), max: capacity,
              'aria-label': t('contextLoad'),
              'aria-valuetext': `${t(contextLabels[context.tone])} · ${context.percent}% · ~${used.toLocaleString()} / ${capacity.toLocaleString()} Token`,
            }),
            createElement('div', { className: 'winter-range-label', 'aria-hidden': 'true' },
              `~${used.toLocaleString()} / ${capacity.toLocaleString()} Token`)),
          createElement(BillingEstimate, { counts, sessionId, t })),
        hasTiming && createElement('section', { className: 'winter-project-section' },
          createElement('h3', null, t('perf')),
          createElement(MetricList, { items: [
            stats.llmMs > 0 && [t('modelTime'), durationText(stats.llmMs)],
            stats.toolMs > 0 && [t('toolTime'), durationText(stats.toolMs)],
            stats.ttftSteps > 0 && [t('firstToken'), durationText(stats.ttftMs / stats.ttftSteps)],
            stats.decodeMs > 0 && [t('decodeRate'), `${(stats.decodeTokens * 1000 / stats.decodeMs).toFixed(1)} tok/s`],
          ] })),
        createElement(RuntimeTrace, {
          rows: trace, available: Boolean(useChat || useTrajectory), sectionRef: traceSection,
          selection: traceSelection, clearSelection: () => setTraceSelection(null), t,
        }))
    }

    function registerProjectPanel(ctx) {
      ctx.inject(['slots', 'locale', 'sidebarRight', 'sidebarRightTabs', 'remote', 'remote.workspaceFiles'], scope => {
        const title = () => scope.locale.bind(name)('project')
        scope.effect(() => scope.sidebarRightTabs.register({
          id: projectTab, kind: projectTab, title,
          guide: [{ id: projectTab, order: 15, title }],
        }), 'winter project tab')
        scope.effect(() => scope.slots.inject(projectSlot, () => scope.slots.register({
          name: projectSlot, key: projectTab, locale: name,
        }, function ProjectTab({ sessionId, useTabInfo, useSessions, useProjection, useTrajectory, useChat, t }) {
          const { tab } = useTabInfo()
          const [view, setView] = useState('project')
          const cwd = useSessions(state => state.projectionsBySession?.[sessionId]?.values?.workingDirectory
            ?? state.byId?.[sessionId]?.projectionValues?.workingDirectory
            ?? state.byId?.[sessionId]?.cwd)
          return createElement('div', { className: 'winter-panel' },
            createElement(ChoiceGroup, {
              className: 'dsh-winter-snow-options winter-panel-switch', label: t('runtimeView'),
              choices: [['project', t('project')], ['runtime', t('runtime')]], value: view, onChange: setView,
            }),
            view === 'runtime'
              ? createElement(RuntimePanel, { key: sessionId, sessionId, useProjection, useTrajectory, useChat, t })
              : typeof cwd === 'string' && cwd
                ? createElement(ProjectDirectory, { key: `${sessionId}:${cwd}`, cwd, sessionId, tab, remote: scope.remote, t })
                : createElement('div', { className: 'winter-project' }, createElement('p', null, t('projectNoWorkspace'))))
        })), 'winter project panel')
        scope.effect(() => scope.slots.inject(projectEntrySlot, () => scope.slots.register({
          name: projectEntrySlot, id: projectTab, order: 80, locale: name,
        }, function ProjectButton({ sessionId, t }) {
          return createElement('button', {
            type: 'button', className: 'winter-project-launch',
            onClick: () => {
              if (scope.sidebarRight.mounted.getSnapshot() === sessionId) scope.sidebarRight.openTab(projectTab)
            },
          }, t('project'))
        })), 'winter project button')
      })
    }

    function apply(ctx) {
      ctx.effect(() => ctx.theme.overrideTokens(name, overrides), 'winter theme palette')
      ctx.effect(() => ctx.locale.register(name, messages), 'winter theme translations')
      if (typeof document === 'undefined') return
      registerProjectPanel(ctx)
      ctx.effect(decorateComposerContext, 'winter context temperature')

      let mode = readMode()
      let snowPreset = readSnowPreset()
      let photo = readPhoto()
      let photoBusy = false
      let photoNote = ''
      let revision = 0
      const subscribers = new Set()
      const layer = createSnowLayer(mode)
      const corners = createIceCorners()
      const sheet = document.createElement('style')
      sheet.textContent = styles
      const canvas = document.createElement('canvas')
      canvas.className = 'winter-storm'
      layer.prepend(canvas)
      let storm
      let playground
      let parade

      ctx.effect(() => {
        document.head.append(sheet)
        document.body.append(corners, layer)
        paintPhoto()
        storm = createSnowstorm(canvas, snowPresets[snowPreset])
        storm.setMode(mode)
        playground = createSnowmanPlay(key => ctx.locale.bind(name)(key), notify)
        parade = createPetParade(key => ctx.locale.bind(name)(key), notify)
        return () => {
          parade?.dispose()
          playground.dispose()
          storm.dispose()
          corners.remove()
          layer.remove()
          sheet.remove()
          delete document.body?.dataset.winterPhoto
          document.body?.style.removeProperty('--winter-photo')
        }
      }, 'winter snow decoration')

      function subscribe(listener) {
        subscribers.add(listener)
        return () => subscribers.delete(listener)
      }

      function notify() {
        revision += 1
        for (const listener of subscribers) listener()
      }

      // The scene reads the picture from a custom property on the body.
      function paintPhoto() {
        const root = document.body
        if (!root) return
        if (photo) {
          root.dataset.winterPhoto = ''
          root.style.setProperty('--winter-photo', `url("${photo}")`)
        } else {
          delete root.dataset.winterPhoto
          root.style.removeProperty('--winter-photo')
        }
      }

      async function choosePhoto(file) {
        if (!file || photoBusy) return
        photoBusy = true
        photoNote = ''
        notify()
        try {
          if (file.type && !file.type.startsWith('image/')) throw Error('type')
          const data = await encodePhoto(file)
          photo = data
          if (!writePhoto(data)) photoNote = 'photoUnsaved'
        } catch (error) {
          photoNote = error.message === 'large' ? 'photoTooLarge' : 'photoFailed'
        } finally {
          photoBusy = false
          paintPhoto()
          notify()
        }
      }

      function clearPhoto() {
        photo = ''
        photoNote = ''
        writePhoto('')
        paintPhoto()
        notify()
      }

      function setMode(value) {
        if (!snowModes.includes(value) || value === mode) return
        mode = value
        layer.dataset.mode = value
        storm.setMode(value)
        try {
          window.localStorage.setItem(storageKey, value)
        } catch {
          // The current view can still change modes when storage is unavailable.
        }
        notify()
      }

      function setSnowPreset(value) {
        if (!Object.hasOwn(snowPresets, value) || value === snowPreset) return
        snowPreset = value
        storm.setPreset(snowPresets[value])
        try {
          window.localStorage.setItem(snowQualityKey, value)
        } catch {
          // The preset still applies for this view when storage is unavailable.
        }
        notify()
      }

      function SnowSetting({ t }) {
        useSyncExternalStore(subscribe, () => revision)
        const fileInput = useRef(null)
        if (!playground || !parade) return null
        const { hatIndex, scarfIndex, hits, bestStreak, rangeEnabled } = playground.getStatus()
        const { enabled: activePets } = parade.getStatus()
        const progress = hits % 10
        const preset = snowPresets[snowPreset]
        const note = photoBusy ? t('photoReading') : photoNote ? t(photoNote) : ''

        return createElement('section', { className: 'dsh-winter-snow-setting', 'aria-label': t('studio') },
          createElement('h2', { className: 'winter-studio-title' }, t('studio')),
          createElement('section', { className: 'winter-studio-card' },
            createElement('h3', null, t('preview')),
            createElement('div', { className: 'winter-studio-preview', 'data-mode': mode, 'aria-hidden': 'true' },
              createElement('div', {
                className: 'winter-snowman',
                'data-hat': hats[hatIndex],
                'data-scarf': scarves[scarfIndex],
              },
              createElement('div', { className: 'winter-snowman-scarf' }),
              createElement('div', { className: 'winter-snowman-beanie' }),
              createElement('div', { className: 'winter-snowman-earmuffs' }))),
            createElement(ChoiceGroup, { label: t('title'), choices: snowModes.map(option => [option, t(option)]), value: mode, onChange: setMode }),
            mode === 'animated' && createElement('div', { className: 'winter-studio-quality' },
              createElement('span', { className: 'dsh-winter-bg-label' }, t('snowQuality')),
              createElement(ChoiceGroup, {
                label: t('snowQuality'), choices: Object.entries(snowPresets).map(([key, option]) => [key, t(option.label)]),
                value: snowPreset, onChange: setSnowPreset,
              }),
              createElement('p', { className: 'dsh-winter-snow-hint' },
                `${t('snowFrameLimit')} ${preset.fps} FPS`)),
            createElement('div', { className: 'dsh-winter-bg-row' },
              createElement('span', { className: 'dsh-winter-bg-label' }, t('background')),
              createElement('div', { className: 'dsh-winter-bg-actions' },
                createElement('button', {
                  type: 'button',
                  disabled: photoBusy,
                  onClick: () => fileInput.current?.click(),
                }, t(photo ? 'replacePhoto' : 'choosePhoto')),
                photo && createElement('button', {
                  type: 'button',
                  disabled: photoBusy,
                  onClick: clearPhoto,
                }, t('clearPhoto'))),
              createElement('input', {
                ref: fileInput,
                type: 'file',
                accept: 'image/*',
                className: 'dsh-winter-bg-input',
                tabIndex: -1,
                'aria-hidden': 'true',
                onChange: event => {
                  const file = event.currentTarget.files?.[0]
                  event.currentTarget.value = ''
                  void choosePhoto(file)
                },
              }),
              note && createElement('span', {
                className: 'dsh-winter-bg-note',
                'data-tone': photoBusy || photoNote === 'photoUnsaved' ? 'info' : 'error',
                role: 'status',
              }, note))),
          createElement('section', { className: 'winter-studio-card' },
            createElement('h3', null, t('wardrobe')),
            createElement('span', { className: 'dsh-winter-bg-label' }, t('hat')),
            createElement(ChoiceGroup, {
              label: t('hat'), choices: hats.map((hat, index) => [index, t(hatLabels[hat])]),
              value: hatIndex, onChange: playground.selectHat,
            }),
            createElement('span', { className: 'dsh-winter-bg-label' }, t('scarf')),
            createElement(ChoiceGroup, {
              label: t('scarf'), choices: scarves.map((scarf, index) => [index, t(scarfLabels[scarf])]),
              value: scarfIndex, onChange: playground.selectScarf,
            }),
            createElement('div', { className: 'dsh-winter-bg-actions' },
              createElement('button', { type: 'button', onClick: () => playground.resetHome() }, t('reset')))),
          createElement('section', { className: 'winter-studio-card winter-studio-pets' },
            createElement('h3', null, t('pets')),
            createElement('div', { className: 'winter-pet-grid' },
              petIds.map(id => createElement('button', {
                key: id,
                type: 'button',
                className: 'winter-pet-pick',
                'data-pet': id,
                'data-on': activePets.includes(id) ? '' : undefined,
                'aria-pressed': activePets.includes(id),
                onClick: () => parade.toggle(id),
              },
                createElement('span', {
                  className: 'winter-pet-thumb',
                  'data-pet': id,
                  'aria-hidden': 'true',
                  dangerouslySetInnerHTML: { __html: petArt[id] },
                }),
                createElement('span', { className: 'winter-pet-name' }, t(petNames[id]))))),
            createElement('div', { className: 'winter-pet-actions' },
              createElement('button', { type: 'button', onClick: () => parade.greet() }, t('petCall')),
              createElement('span', { className: 'dsh-winter-snow-hint' },
                `${activePets.length} / ${petIds.length}`)),
            createElement('p', { className: 'dsh-winter-snow-hint' }, t('petHint'))),
          createElement('section', { className: 'winter-studio-card winter-studio-range' },
            createElement('div', { className: 'winter-range-heading' },
              createElement('h3', null, t('range')),
              createElement('div', { className: 'dsh-winter-snow-options' },
                createElement('button', {
                  type: 'button',
                  'aria-label': t('rangeToggle'),
                  'aria-pressed': rangeEnabled,
                  onClick: playground.toggleRange,
                }, t('rangeToggle'), createElement('span', {
                  'aria-hidden': 'true',
                }, t(rangeEnabled ? 'rangeOn' : 'rangeOff'))))),
            createElement(MetricList, { items: [[t('totalHits'), hits], [t('bestStreak'), bestStreak]] }),
            createElement('div', { className: 'winter-range-label', 'aria-hidden': 'true' },
              createElement('span', null, t('nextMilestone')),
              createElement('span', null, `${progress} / 10`)),
            createElement('progress', {
              className: 'winter-range-progress',
              value: progress,
              max: 10,
              'aria-label': t('nextMilestone'),
            }),
            rangeEnabled && createElement('p', { className: 'dsh-winter-snow-hint' }, t('hint'))))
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
