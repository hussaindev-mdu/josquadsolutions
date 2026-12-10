import { useRef } from 'react'
import { steps } from '../data/content'
import { gsap, useGSAP } from '../lib/gsap'
import { prefersReduced } from '../hooks/useReducedMotion'
import { Rich } from '../lib/text'

/** Process page: heading pinned left (CSS sticky), steps scroll on the right with a gold progress line. */
export default function ProcessSteps({ title = 'Four steps, every *project*.', eyebrow }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      const line = ref.current.querySelector('.psteps__fill')
      if (prefersReduced()) {
        gsap.set(line, { scaleY: 1 })
        return
      }
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current.querySelector('.psteps__list'), start: 'top 65%', end: 'bottom 65%', scrub: true },
        },
      )
      ref.current.querySelectorAll('.pstep').forEach((el) => {
        gsap.fromTo(
          el,
          { '--on': 0 },
          { '--on': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 66%', end: 'top 64%', scrub: true } },
        )
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="section psteps grain" aria-labelledby="psteps-title">
      <div className="wrap psteps__grid">
        <div className="psteps__aside">
          {eyebrow}
          <h2 id="psteps-title" className="h-section">
            <Rich text={title} />
          </h2>
        </div>
        <div className="psteps__track">
          <span className="psteps__rail" aria-hidden="true">
            <span className="psteps__fill" />
          </span>
          <ol className="psteps__list">
            {steps.map((s, i) => (
              <li key={s.title} className="pstep">
                <span className="pstep__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="pstep__title">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="pstep__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
