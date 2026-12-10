import { useMediaQuery } from './useMediaQuery'

// Hero frame set: the portrait/mobile set below 768px or in portrait orientation.
export const MOBILE_FRAMES_QUERY = '(max-width: 767px), (orientation: portrait)'
export const useMobileFrames = () => useMediaQuery(MOBILE_FRAMES_QUERY)

// Fine pointer = mouse/trackpad (hover effects, magnetic buttons).
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')

export function useIsMobile() {
  return useMediaQuery('(max-width: 767px)')
}
