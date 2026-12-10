import { useRef } from 'react'
import ScrollSequence from '../hero/ScrollSequence'
import Marquee from '../components/Marquee'
import ServiceList from '../components/ServiceList'
import Eyebrow from '../components/Eyebrow'
import { Pill, TextLink } from '../components/Button'
import { capacity, cta, intro, services, steps } from '../data/content'
import { Rich } from '../lib/text'
import { gsap, useGSAP } from '../lib/gsap'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'
import { prefersReduced } from '../hooks/useReducedMotion'

function Statement() {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (prefersReduced()) return
      gsap.fromTo(
        ref.current.querySelectorAll('.statement .wi'),
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current.querySelector('.statement'), start: 'top 78%', end: 'bottom 52%', scrub: true },
        },
      )
    },
    { scope: ref },
  )
  return (
    <section ref={ref} className="section ivory intro" aria-labelledby="intro-title">
      <div className="wrap intro__grid">
        <Eyebrow n={1}>{intro.eyebrow}</Eyebrow>
        <h2 id="intro-title" className="statement">
          <Rich text={intro.statement} split />
        </h2>
        <TextLink to="/about" className="intro__link">
          {intro.link}
        </TextLink>
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta('home')
  const ref = useRef(null)
  useReveal(ref)

  return (
    <div ref={ref}>
      <ScrollSequence />
      <Marquee />
      <Statement />

      <section className="section grain svc-preview" aria-labelledby="svc-title">
        <div className="wrap">
          <div className="sec-head">
            <Eyebrow n={2}>Services</Eyebrow>
            <h2 id="svc-title" className="h-section" data-reveal="words">
              <Rich text="What we *paint*" split />
            </h2>
          </div>
          <ServiceList items={services.slice(0, 4)} variant="preview" />
          <div className="sec-foot">
            <TextLink to="/services">All services</TextLink>
          </div>
        </div>
      </section>

      <section className="section grain bento-sec" aria-labelledby="cap-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Eyebrow n={3}>{capacity.eyebrow}</Eyebrow>
            <h2 id="cap-title" className="h-section" data-reveal="words">
              <Rich text={capacity.title} split />
            </h2>
          </div>
          <ul className="bento">
            {capacity.tiles.map((t, i) => (
              <li key={t.label} className={`bento__tile${i === 0 ? ' bento__tile--gold' : ''}`} data-reveal="clip">
                {t.note && <span className="bento__note">{t.note}</span>}
                <span className="bento__num">{t.value}</span>
                <span className="bento__label">{t.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section grain steps-preview" aria-labelledby="proc-title">
        <div className="wrap">
          <div className="sec-head">
            <Eyebrow n={4}>Process</Eyebrow>
            <h2 id="proc-title" className="h-section" data-reveal="words">
              <Rich text="Four steps, no *surprises*." split />
            </h2>
          </div>
          <ol className="srow">
            {steps.map((s, i) => (
              <li key={s.title} className="srow__item" data-reveal="fade" data-delay={i * 0.08}>
                <span className="srow__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="srow__title">{s.title}</h3>
                <p className="srow__text">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="sec-foot">
            <TextLink to="/process">See our process</TextLink>
          </div>
        </div>
      </section>

      <section className="section grain bigcta" aria-labelledby="cta-title">
        <div className="wrap">
          <h2 id="cta-title" className="bigcta__title" data-reveal="words">
            <Rich text={cta.home} split />
          </h2>
          <div className="bigcta__action" data-reveal="fade" data-delay="0.2">
            <Pill to="/contact" magnetic>
              {cta.button}
            </Pill>
          </div>
        </div>
      </section>
    </div>
  )
}
