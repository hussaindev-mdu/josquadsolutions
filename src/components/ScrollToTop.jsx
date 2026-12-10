import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTop } from '../hooks/useLenis'

/**
 * Resets scroll on navigation when no curtain transition runs
 * (reduced motion). With motion, PageTransition resets scroll under the curtain.
 */
export default function ScrollToTop({ enabled }) {
  const { pathname } = useLocation()
  useEffect(() => {
    if (enabled) scrollToTop()
  }, [pathname, enabled])
  return null
}
