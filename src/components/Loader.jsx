import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from '../lib/gsap'
import { heroFirstFrame, loaderDone } from '../lib/ready'
import { prefersReduced } from '../hooks/useReducedMotion'
import Logo from './Logo'

/** First-load screen: logo + thin gold progress line, then slides away. */
export default function Loader() {
  const { pathname } = useLocation()
  const [isHome] = useState(() => pathname === '/')
  const [gone, setGone] = useState(false)
  const root = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    let alive = true
    const tasks = [document.fonts ? document.fonts.ready : Promise.resolve()]
    if (isHome) tasks.push(heroFirstFrame.promise)
    let finished = 0
    const total = tasks.length
    const setP = (p) => bar.current && gsap.to(bar.current, { scaleX: p, duration: 0.5, ease: 'power2.out' })
    setP(0.2)
    tasks.forEach((t) => t.then(() => setP(0.2 + (0.8 * ++finished) / total)))
    const timeout = new Promise((r) => setTimeout(r, 3500))

    Promise.race([Promise.all(tasks), timeout]).then(() => {
      if (!alive) return
      const reduced = prefersReduced()
      const tl = gsap.timeline({
        onComplete: () => {
          setGone(true)
          loaderDone.resolve()
        },
      })
      tl.to(bar.current, { scaleX: 1, duration: 0.3, ease: 'power2.out' })
      if (reduced) tl.to(root.current, { autoAlpha: 0, duration: 0.3 })
      else
        tl.to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '+=0.1').add(
          () => loaderDone.resolve(),
          '-=0.45',
        )
    })
    return () => {
      alive = false
    }
  }, [isHome])

  if (gone) return null
  return (
    <div className="loader" ref={root} role="status" aria-label="Loading JO SQUAD SOLUTIONS">
      <div className="loader__inner">
        <Logo className="loader__logo" large />
        <span className="loader__track" aria-hidden="true">
          <span className="loader__bar" ref={bar} />
        </span>
      </div>
    </div>
  )
}
