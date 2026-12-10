import { useRef } from 'react'
import PageHero from '../components/PageHero'
import Eyebrow from '../components/Eyebrow'
import CtaBand from '../components/CtaBand'
import { about, company, sectors } from '../data/content'
import { asset } from '../lib/asset'
import { Rich } from '../lib/text'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'

export default function About() {
  usePageMeta('about')
  const ref = useRef(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow={about.eyebrow} title={about.title} image={asset('frames/poster.webp')} />

      <section className="section grain about-body" aria-label="Who we are">
        <div className="wrap about-body__grid">
          <Eyebrow n={1}>Who we are</Eyebrow>
          <p className="lead-xl" data-reveal="fade">
            {about.body}
          </p>
        </div>
      </section>

      <section className="section grain sectors-sec" aria-labelledby="sectors-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Eyebrow n={2}>Sectors</Eyebrow>
            <h2 id="sectors-title" className="h-section" data-reveal="words">
              <Rich text="Four sectors, one *standard*." split />
            </h2>
          </div>
          <ol className="elist">
            {sectors.map((s, i) => (
              <li key={s.title} className="elist__row" data-reveal="fade">
                <span className="elist__num">({String(i + 1).padStart(2, '0')})</span>
                <span className="elist__title">{s.title}</span>
                <span className="elist__text">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section grain workforce" aria-labelledby="wf-title">
        <div className="wrap workforce__grid">
          <div>
            <Eyebrow n={3}>Workforce</Eyebrow>
            <h2 id="wf-title" className="h-section" data-reveal="words">
              <Rich text={about.workforceTitle} split />
            </h2>
          </div>
          <div className="workforce__body">
            <p className="workforce__big" data-reveal="fade" aria-hidden="true">
              10–20
            </p>
            <p className="lead" data-reveal="fade">
              {about.workforce}
            </p>
          </div>
        </div>
      </section>

      <section className="section ivory mv" aria-label="Mission and vision">
        <div className="wrap mv__grid">
          <figure className="mv__item">
            <Eyebrow n={4}>Mission</Eyebrow>
            <blockquote className="quote" data-reveal="words">
              <Rich text={about.mission} split />
            </blockquote>
          </figure>
          <figure className="mv__item mv__item--right">
            <Eyebrow n={5}>Vision</Eyebrow>
            <blockquote className="quote" data-reveal="words">
              <Rich text={about.vision} split />
            </blockquote>
          </figure>
        </div>
      </section>

      <section className="values grain" aria-label="Our values">
        <div className="wrap">
          <ul className="values__row">
            {company.values.map((v, i) => (
              <li key={v} data-reveal="fade" data-delay={i * 0.1}>
                {i === 1 ? <em className="accent">{v}</em> : v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
