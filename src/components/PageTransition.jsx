import { useEffect, useRef, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { scrollToTop } from '../hooks/useLenis'

// One paint colour per rolled stripe (left → right). Desktop uses 5, tablets 4, phones 3. Edit freely.
const PAINTS = ['#FFB800', '#C8643B', '#D8C4A0', '#2F6F6A', '#3E5C76']

// Sleeve spans x 12..252 of the 300-wide roller drawing.
const SLEEVE = { x0: 12, x1: 252, w: 300, cy: 40, h: 260 }

/** Paint roller: paint-loaded nap sleeve (currentColor), bent chrome frame, light wooden handle. */
function Roller() {
  return (
    <svg className="curtain__roller-svg" viewBox="0 0 300 260" focusable="false" aria-hidden="true">
      <defs>
        <pattern id="nap" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="rgba(0,0,0,0.16)" />
          <circle cx="4.5" cy="4" r="0.9" fill="rgba(255,255,255,0.16)" />
        </pattern>
        <linearGradient id="sleeveShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f3f4" />
          <stop offset="0.5" stopColor="#a9adb1" />
          <stop offset="1" stopColor="#e1e3e5" />
        </linearGradient>
      </defs>
      {/* frame: from the sleeve's right end, out, down, back left, down to the handle */}
      <path d="M252 40H278Q286 40 286 48V104Q286 112 278 112H160Q152 112 152 120V168" fill="none" stroke="url(#chrome)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {/* sleeve */}
      <rect x="12" y="14" width="240" height="52" rx="22" fill="currentColor" />
      <rect x="12" y="14" width="240" height="52" rx="22" fill="url(#nap)" />
      <rect x="12" y="14" width="240" height="52" rx="22" fill="url(#sleeveShade)" />
      <rect x="244" y="20" width="10" height="40" rx="5" fill="rgba(0,0,0,0.25)" />
      {/* handle */}
      <rect x="140" y="160" width="24" height="10" rx="3" fill="#b9bcbf" />
      <path d="M140 170h24l3 76q0 10-15 10t-15-10z" fill="#e8d3ad" />
      <path d="M146 176h6l-1 72q-4 0-6-3z" fill="#fff" opacity="0.35" />
    </svg>
  )
}

// Ragged, dry-roller edges down both sides of a stripe (used as a CSS mask).
function raggedMask(seed = 1) {
  let a = seed
  const rnd = () => ((a = (a * 16807) % 2147483647) / 2147483647)
  const left = []
  const right = []
  for (let y = 0; y <= 100; y += 1.25) {
    left.push(`${(rnd() * 2.2).toFixed(2)} ${y}`)
    right.push(`${(100 - rnd() * 2.2).toFixed(2)} ${100 - y}`)
  }
  const d = `M${left.join(' L')} L${right.join(' L')} Z`
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='${d}' fill='black'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}
const MASKS = PAINTS.map((_, i) => raggedMask(7 + i * 131))

/**
 * Page transition: a paint roller rolls stripes of colour up and down the
 * screen (alternating, like painting a wall). When the screen is painted the
 * roller rolls away, the route swaps underneath (scroll resets) and the paint
 * lifts off to reveal the new page. The previous page stays mounted until covered.
 */
export default function PageTransition({ reduced }) {
  const location = useLocation()
  const outlet = useOutlet()
  const [shownPath, setShownPath] = useState(location.pathname)
  const shownRef = useRef(location.pathname)
  const frozen = useRef(outlet)
  const curtain = useRef(null)

  const live = shownPath === location.pathname
  if (live) frozen.current = outlet

  useEffect(() => {
    const target = location.pathname
    if (target === shownRef.current) return
    const swap = () => {
      shownRef.current = target
      scrollToTop()
      setShownPath(target)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    if (reduced || !curtain.current) {
      swap()
      return
    }

    const el = curtain.current
    const allBands = [...el.querySelectorAll('.curtain__band')]
    const roller = el.querySelector('.curtain__roller')
    const W = window.innerWidth
    const H = window.innerHeight
    // Narrower stripes = smaller roller.
    const cols = W < 600 ? 3 : W < 1024 ? 4 : 5
    const bands = allBands.slice(0, cols)
    const colW = W / cols
    const overlap = Math.max(10, colW * 0.04)

    // Size the roller so its sleeve spans one stripe.
    const sleeveW = colW + overlap
    const rollerW = sleeveW * (SLEEVE.w / (SLEEVE.x1 - SLEEVE.x0))
    const scale = rollerW / SLEEVE.w
    const sleeveCY = SLEEVE.cy * scale // sleeve centre from the roller's top
    const rollerH = SLEEVE.h * scale
    // x/y place the roller's top-left; helper puts the sleeve centre on (cx, y).
    const at = (i, y) => ({ x: colW * i - overlap / 2 - SLEEVE.x0 * scale, y: y - sleeveCY })
    const STROKE = cols === 5 ? 0.17 : cols === 4 ? 0.19 : 0.22

    const tl = gsap.timeline()
    // Only the stripes this screen needs; each starts fully clipped on its starting side.
    gsap.set(allBands, { display: 'none' })
    bands.forEach((b, i) => {
      gsap.set(b, { display: 'block', left: colW * i - overlap / 2, width: colW + overlap, clipPath: i % 2 === 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' })
    })
    tl.set(el, { display: 'block' })
      .set(roller, { width: rollerW, height: rollerH, rotation: 0, autoAlpha: 1, color: PAINTS[0] })
      // roller enters from below the first stripe
      .set(roller, at(0, H + rollerH))

    bands.forEach((band, i) => {
      const up = i % 2 === 0 // stripes alternate: up, down, up
      const startY = up ? H + sleeveCY * 0.2 : -sleeveCY * 0.2
      const endY = up ? -sleeveCY * 0.2 : H + sleeveCY * 0.2
      // move into position for this stripe (short hop between stripes)
      tl.to(roller, { ...at(i, startY), color: PAINTS[i], duration: i === 0 ? 0.14 : 0.07, ease: 'power2.inOut' })
        // roll: stripe grows behind the sleeve
        .to(band, { clipPath: 'inset(0% 0% 0% 0%)', duration: STROKE, ease: 'power1.inOut' })
        .to(roller, { y: endY - sleeveCY, duration: STROKE, ease: 'power1.inOut' }, '<')
        .to(roller, { rotation: up ? -1.5 : 1.5, duration: STROKE / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<')
    })

    // roll off, swap the page, lift the paint
    tl.to(roller, { autoAlpha: 0, duration: 0.12 })
      .add(swap)
      .to(bands, { clipPath: (i) => (i % 2 === 0 ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)'), duration: 0.4, ease: 'power3.inOut', stagger: 0.035 }, '+=0.03')
      .set(el, { display: 'none' })

    return () => {
      // Interrupted by another navigation: make sure the page still swaps.
      if (shownRef.current !== target) swap()
      tl.kill()
      gsap.set(el, { display: 'none' })
    }
  }, [location.pathname, reduced])

  return (
    <>
      <div className="page" key={live ? location.pathname : shownPath}>
        {live ? outlet : frozen.current}
      </div>
      <div className="curtain" ref={curtain} aria-hidden="true">
        {PAINTS.map((paint, i) => (
          <div
            key={paint}
            className="curtain__band"
            style={{ '--paint': paint, WebkitMaskImage: MASKS[i], maskImage: MASKS[i] }}
          />
        ))}
        <div className="curtain__roller">
          <Roller />
        </div>
      </div>
    </>
  )
}
