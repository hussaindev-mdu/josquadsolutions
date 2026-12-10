import { useRef } from 'react'
import PageHero from '../components/PageHero'
import ProcessSteps from '../components/ProcessSteps'
import CtaBand from '../components/CtaBand'
import Eyebrow from '../components/Eyebrow'
import { pages, safety, whyUs } from '../data/content'
import { Rich } from '../lib/text'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Process() {
  usePageMeta('process')
  const ref = useRef(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow={pages.process.eyebrow} title={pages.process.title} intro={pages.process.intro} />
      <ProcessSteps eyebrow={<Eyebrow n={1}>Steps</Eyebrow>} />

      <section className="section ivory why" aria-labelledby="why-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Eyebrow n={2}>Why us</Eyebrow>
            <h2 id="why-title" className="h-section" data-reveal="words">
              <Rich text="Why work *with* us" split />
            </h2>
          </div>
          <ol className="nlist">
            {whyUs.map((w, i) => (
              <li key={w} className="nlist__row" data-reveal="fade">
                <span className="nlist__num">({String(i + 1).padStart(2, '0')})</span>
                <p className="nlist__text">{w}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section grain safety" aria-labelledby="safety-title">
        <div className="wrap">
          <div className="safety__panel" data-reveal="clip">
            <Eyebrow n={3}>Safety</Eyebrow>
            <h2 id="safety-title" className="safety__title">
              <Rich text={safety.title} />
            </h2>
            <p className="safety__text">{safety.text}</p>
            <ul className="tags" aria-label="Covered before work begins">
              {safety.tags.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
