import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'

// Single shared instance so the menu, transitions and anchors can control it.
let instance = null
export const getLenis = () => instance

/** Lenis smooth scroll, driven by GSAP's ticker and synced to ScrollTrigger. Off under reduced motion. */
export function useLenis(enabled) {
  useEffect(() => {
    if (!enabled) return
    const lenis = new Lenis({ autoRaf: false, lerp: 0.1, smoothWheel: true })
    instance = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      instance = null
    }
  }, [enabled])
}

export function scrollToTop() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}

export function lockScroll(locked) {
  if (instance) locked ? instance.stop() : instance.start()
  document.documentElement.classList.toggle('is-locked', locked)
}
