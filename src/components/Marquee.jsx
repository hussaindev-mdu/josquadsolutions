import { marquee } from '../data/content'

/** Slow infinite strip of outlined words. The duplicate half is hidden from assistive tech. */
export default function Marquee() {
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {marquee.map((w) => (
        <li key={w}>
          <span className="marquee__word">{w}</span>
          <span className="marquee__star" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="marquee" aria-label="What we paint">
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
