import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, EASE } from '../lib/gsap'
import frames from '../data/frames.json'
import { hero, company } from '../data/content'
import { asset } from '../lib/asset'
import { Rich } from '../lib/text'
import { heroFirstFrame, loaderDone } from '../lib/ready'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMobileFrames } from '../hooks/useIsMobile'
import { useFramePreloader, nearestLoaded } from './useFramePreloader'
import { drawFit } from './drawCover'

// Framing: desktop shows the whole frame slightly inset; phones fit the 4:5 frame
// to the screen width in the upper part of the hero, fading into the text area.
const FIT = {
  desktop: { maxZoom: 0.94, anchorY: 0.4, feather: 0.1 },
  mobile: { maxZoom: 1, anchorY: 0.28, feather: 0.16 },
}
import { Pill } from '../components/Button'
import { Arrow, ArrowDown } from '../components/Icons'

const pad = (n) => String(n).padStart(frames.pad || 4, '0')
const frameUrl = (set, i) => asset(`frames/${set}/frame_${pad(i + 1)}.webp`)

/**
 * Home hero: a pinned, scroll-scrubbed image sequence of the building being
 * repainted, with text choreographed to scroll progress. Falls back to a static
 * poster (all text visible) under reduced motion or if frames fail to load.
 */
export default function ScrollSequence() {
  const reduced = useReducedMotion()
  const mobileSet = useMobileFrames()
  const set = mobileSet ? 'mobile' : 'desktop'
  const [failed, setFailed] = useState(false)
  const staticMode = reduced || failed

  const section = useRef(null)
  const canvas = useRef(null)
  const ctx = useRef(null)
  const playhead = useRef({ frame: 0, drawn: -1 })
  const setRef = useRef(set)
  setRef.current = set

  const urls = useMemo(
    () => (staticMode ? [] : Array.from({ length: frames.count }, (_, i) => frameUrl(set, i))),
    [set, staticMode],
  )

  const render = useCallback((force = false) => {
    const c = canvas.current
    const g = ctx.current
    const imgs = images.current
    if (!c || !g || !imgs.length) return
    const target = Math.min(imgs.length - 1, Math.max(0, Math.round(playhead.current.frame)))
    const idx = nearestLoaded(imgs, target)
    if (idx < 0 || (!force && idx === playhead.current.drawn)) return
    drawFit(g, imgs[idx], c.width, c.height, FIT[setRef.current])
    playhead.current.drawn = idx
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const images = useFramePreloader(urls, {
    onFrame: (i) => {
      // Redraw if this frame is closer to the playhead than what is on screen.
      const target = Math.round(playhead.current.frame)
      const drawn = playhead.current.drawn
      if (drawn < 0 || Math.abs(i - target) < Math.abs(drawn - target)) render(true)
    },
    onFirst: (ok) => {
      heroFirstFrame.resolve()
      if (!ok) setFailed(true)
    },
  })

  // Static mode has nothing to wait for.
  useEffect(() => {
    if (staticMode) heroFirstFrame.resolve()
  }, [staticMode])

  // Canvas size follows its box; DPR capped (2 desktop / 1.5 mobile).
  useEffect(() => {
    if (staticMode) return
    const c = canvas.current
    if (!c) return
    ctx.current = c.getContext('2d', { alpha: false })
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, mobileSet ? 1.5 : 2)
      const w = Math.round(c.clientWidth * dpr)
      const h = Math.round(c.clientHeight * dpr)
      if (c.width !== w || c.height !== h) {
        c.width = w
        c.height = h
        ctx.current.imageSmoothingQuality = 'high'
        render(true)
      }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(c)
    return () => ro.disconnect()
  }, [staticMode, mobileSet, render])

  useGSAP(
    () => {
      const q = gsap.utils.selector(section)
      const intro = [q('.hero__eyebrow'), q('.hero__l1 .wi'), q('.hero__word-mask')]

      // Entrance once the loader has left (or straight away on later visits).
      const enter = () =>
        gsap.from(intro, { yPercent: 110, autoAlpha: 0, duration: 1.2, ease: EASE, stagger: 0.07 })

      if (staticMode) {
        if (!reduced) loaderDone.promise.then(enter)
        return
      }

      gsap.set(intro, { yPercent: 110, autoAlpha: 0 })
      let started = false
      loaderDone.promise.then(() => {
        if (started) return
        started = true
        gsap.to(intro, { yPercent: 0, autoAlpha: 1, duration: 1.2, ease: EASE, stagger: 0.07 })
      })

      const bar = q('.hero__progress span')[0]
      const hint = q('.hero__hint')[0]
      const last = frames.count - 1
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * (mobileSet ? 1.5 : 2)}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress })
            if (hint) hint.classList.toggle('is-gone', self.progress > 0.01)
          },
        },
      })

      tl.to(playhead.current, { frame: last, duration: 1, onUpdate: () => render() }, 0)
        // 0–25%: eyebrow + "From worn out" (already on screen)
        // 25–60%: "to wow." + subline
        .fromTo(q('.hero__l2 .wi'), { yPercent: 110 }, { yPercent: 0, duration: 0.08, stagger: 0.015, ease: 'power3.out' }, 0.25)
        .fromTo(q('.hero__sub'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.34)
        // 60–100%: actions
        .fromTo(q('.hero__actions'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.6)
        // Giant Before → After word: rolls up through its mask at the midpoint.
        .fromTo(q('.hero__word-before'), { yPercent: 0 }, { yPercent: -105, duration: 0.12, ease: 'power3.inOut' }, 0.44)
        .fromTo(q('.hero__word-after'), { yPercent: 105, visibility: 'visible' }, { yPercent: 0, duration: 0.12, ease: 'power3.inOut' }, 0.44)
        .to({}, { duration: 0 }, 1)

      ScrollTrigger.refresh()
    },
    { scope: section, dependencies: [staticMode, mobileSet], revertOnUpdate: true },
  )

  return (
    <section ref={section} className={`hero${staticMode ? ' hero--static' : ''}`} aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        {staticMode ? (
          <img className="hero__img" src={asset('frames/poster.webp')} alt="" decoding="async" fetchPriority="high" />
        ) : (
          <>
            <img className={`hero__img hero__img--${set}`} src={frameUrl(set, 0)} alt="" decoding="async" fetchPriority="high" />
            <canvas ref={canvas} className="hero__canvas" />
          </>
        )}
        <div className="hero__shade" />
      </div>

      <div className="hero__word" aria-hidden="true">
        <span className="hero__word-mask">
          <span className="hero__word-before">{hero.before}</span>
          <span className="hero__word-after">{hero.after}</span>
        </span>
      </div>

      <div className="wrap hero__content">
        <p className="hero__eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          {hero.eyebrow}
        </p>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__l1">
            <Rich text={hero.line1} split />
          </span>{' '}
          <span className="hero__l2">
            <Rich text={hero.line2} split />
          </span>
        </h1>
        <p className="hero__sub">{hero.sub}</p>
        <div className="hero__actions">
          <Pill to="/contact" magnetic>
            {hero.primary}
          </Pill>
          <a className="tlink tlink--light" href={company.phoneHref}>
            <span className="tlink__label">{hero.call}</span>
            <Arrow className="tlink__icon" />
          </a>
        </div>
      </div>

      {!staticMode && (
        <>
          <p className="hero__hint" aria-hidden="true">
            {hero.hint} <ArrowDown />
          </p>
          <div className="hero__progress" aria-hidden="true">
            <span />
          </div>
        </>
      )}
    </section>
  )
}
