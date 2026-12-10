import { useRef } from 'react'
import PageHero from '../components/PageHero'
import ServiceList from '../components/ServiceList'
import CtaBand from '../components/CtaBand'
import Eyebrow from '../components/Eyebrow'
import { pages, sectors } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Services() {
  usePageMeta('services')
  const ref = useRef(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow={pages.services.eyebrow} title={pages.services.title} intro={pages.services.intro} />
      <section className="section grain svc-full" aria-label="All services">
        <div className="wrap">
          <ServiceList variant="full" />
        </div>
      </section>
      <section className="strip grain" aria-labelledby="strip-title">
        <div className="wrap strip__inner">
          <Eyebrow n={2}>
            <span id="strip-title">Sectors served</span>
          </Eyebrow>
          <ul className="strip__list">
            {sectors.map((s) => (
              <li key={s.title} data-reveal="fade">
                {s.title}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </div>
  )
}
