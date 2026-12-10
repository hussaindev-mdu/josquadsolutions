import { useMediaQuery } from './useMediaQuery'

export const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
export const prefersReduced = () => window.matchMedia(REDUCED_QUERY).matches
export function useReducedMotion() {
  return useMediaQuery(REDUCED_QUERY)
}
