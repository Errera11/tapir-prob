import { useMediaQuery } from '@vueuse/core'

export enum mediaBreakpoints {
  mobile = 360,
  tablet = 768,
  laptop = 1440
}

export function useMediaQueryStore() {
  const isLaptop = useMediaQuery(`(max-width: ${mediaBreakpoints.laptop}px)`)
  const isTablet = useMediaQuery(`(max-width: ${mediaBreakpoints.tablet}px)`)
  const isMobile = useMediaQuery(`(max-width: ${mediaBreakpoints.mobile}px)`)

  return {
    isLaptop,
    isTablet,
    isMobile
  }
}
