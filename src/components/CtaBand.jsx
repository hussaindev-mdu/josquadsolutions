import { cta } from '../data/content'
import { Rich } from '../lib/text'
import { Pill } from './Button'

/** Ivory closing band used on inner pages. */
export default function CtaBand({ text = cta.band }) {
  return (
    <section className="ctaband ivory" aria-label="Get a quote">
      <div className="wrap ctaband__inner">
        <p className="ctaband__title" data-reveal="words">
          <Rich text={text} split />
        </p>
        <div data-reveal="fade" data-delay="0.2">
          <Pill to="/contact" magnetic>
            {cta.button}
          </Pill>
        </div>
      </div>
    </section>
  )
}
