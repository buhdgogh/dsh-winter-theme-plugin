import Schema from '@deepseek-ai/schemastery'
import { mountDesktopPets } from './desktop-pets/index.js'

export const name = 'dsh-winter-theme-plugin'
export const Config = Schema.object({
  desktopPetEnabled: Schema.boolean().default(false).volatile(),
  desktopPet: Schema.union(['lulu-capybara-2', 'usagi', 'oiiai', 'nailong-7']).default('lulu-capybara-2').volatile(),
  desktopPetMuted: Schema.boolean().default(false).volatile(),
  desktopPetWalking: Schema.boolean().default(false).volatile(),
})

export function apply(ctx, config) {
  ctx.inject(['settings'], scope => {
    scope.effect(() => scope.settings.configure({ auto: false }, ctx.fiber))
  })
  mountDesktopPets(ctx, config)
}
