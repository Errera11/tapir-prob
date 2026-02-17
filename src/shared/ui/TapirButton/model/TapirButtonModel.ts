import type { NuxtLinkProps } from 'nuxt/app'

export type TapirButtonVariant = 'bordered' | 'defualt' | 'warning'

export interface TapirButtonModel {
  href?: NuxtLinkProps['href']
  variant?: TapirButtonVariant
  onClick?: () => void
}
