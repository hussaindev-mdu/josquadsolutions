import { gsap, ScrollTrigger, useGSAP, EASE } from '../lib/gsap'
import { prefersReduced } from './useReducedMotion'

/**
 * Scroll reveals inside `scope`:
 *  [data-reveal="words"] → masked words slide up (line-mask reveal)
 *  [data-reveal="clip"]  → clip-path inset reveal
 *  [data-reveal="fade"]  → short rise + fade
 * Everything is visible by default; nothing runs under reduced motion.
 */
export function useReveal(scope, deps = []) {
  useGSAP(
    () => {
      if (prefersReduced()) return
      const root = scope.current
      if (!root) return
      root.querySelectorAll('[data-reveal="words"]').forEach((el) => {
        gsap.from(el.querySelectorAll('.wi'), {
          yPercent: 110,
          duration: 1.1,
          ease: EASE,
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
      root.querySelectorAll('[data-reveal="clip"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: EASE,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            clearProps: 'clipPath',
          },
        )
      })
      root.querySelectorAll('[data-reveal="fade"]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          autoAlpha: 0,
          duration: 1,
          ease: EASE,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
      ScrollTrigger.refresh()
    },
    { scope, dependencies: deps },
  )
}
