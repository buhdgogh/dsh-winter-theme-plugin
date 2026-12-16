window.__ModuleLoader__.load({
  id: 'dsh-winter-theme-plugin',
  factory() {
    const name = 'dsh-winter-theme-plugin'
    const inject = ['theme']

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

    function apply(ctx) {
      ctx.effect(() => ctx.theme.overrideTokens(name, overrides), 'winter theme palette')
    }

    return { name, inject, apply }
  },
})
