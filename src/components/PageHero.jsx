import { Rich } from '../lib/text'
import Eyebrow from './Eyebrow'

/** Inner-page hero: eyebrow, huge title with one italic accent word, optional intro and image. */
export default function PageHero({ eyebrow, n, title, intro, image, children }) {
  return (
    <section className={`phero grain${image ? ' phero--image' : ''}`}>
      {image && (
        <div className="phero__media" aria-hidden="true">
          <img src={image} alt="" decoding="async" fetchPriority="high" />
        </div>
      )}
      <div className="wrap phero__inner">
        <div data-reveal="fade">
          <Eyebrow n={n} dot>
            {eyebrow}
          </Eyebrow>
        </div>
        <h1 className="phero__title" data-reveal="words">
          <Rich text={title} split />
        </h1>
        {intro && (
          <p className="phero__intro" data-reveal="fade" data-delay="0.25">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
