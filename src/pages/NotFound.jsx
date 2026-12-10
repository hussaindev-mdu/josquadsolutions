import { useRef } from 'react'
import { notFound } from '../data/content'
import { Pill } from '../components/Button'
import { Rich } from '../lib/text'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('notFound')
  const ref = useRef(null)
  useReveal(ref)
  return (
    <section ref={ref} className="nf grain" aria-labelledby="nf-title">
      <div className="wrap nf__inner">
        <p className="nf__code" aria-hidden="true">
          404
        </p>
        <h1 id="nf-title" className="nf__title" data-reveal="words">
          <Rich text={notFound.title} split />
        </h1>
        <p className="nf__text" data-reveal="fade">
          {notFound.text}
        </p>
        <div data-reveal="fade" data-delay="0.15">
          <Pill to="/">{notFound.button}</Pill>
        </div>
      </div>
    </section>
  )
}
