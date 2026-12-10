import { useEffect, useId, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { services } from '../data/content'
import { Arrow, Plus } from './Icons'
import { useFinePointer } from '../hooks/useIsMobile'

/**
 * Large interactive service list.
 *  variant="preview": rows link to /services; hover sweeps a gold line and reveals the description.
 *  variant="full":    rows are accordions (hover-expands on desktop) with an Enquire link.
 */
export default function ServiceList({ items = services, variant = 'full', start = 1 }) {
  const fine = useFinePointer()
  const { hash } = useLocation()
  const [open, setOpen] = useState(() => (hash ? hash.slice(1) : null))
  const uid = useId()

  // Footer links land on /services#slug: open and scroll to that row.
  useEffect(() => {
    if (variant !== 'full' || !hash) return
    const slug = hash.slice(1)
    setOpen(slug)
    const t = setTimeout(() => document.getElementById(`svc-${slug}`)?.scrollIntoView({ block: 'center' }), 700)
    return () => clearTimeout(t)
  }, [hash, variant])

  return (
    <ol className={`slist slist--${variant}`}>
      {items.map((s, i) => {
        const num = `(${String(i + start).padStart(2, '0')})`
        if (variant === 'preview') {
          return (
            <li key={s.slug} className="slist__row" data-reveal="fade">
              <Link to={`/services#${s.slug}`} className="slist__head">
                <span className="slist__num">{num}</span>
                <span className="slist__title">{s.title}</span>
                <Arrow className="slist__arrow" size={22} />
              </Link>
              <p className="slist__desc slist__desc--preview">{s.text}</p>
              <span className="slist__sweep" aria-hidden="true" />
            </li>
          )
        }
        const isOpen = open === s.slug
        const bodyId = `${uid}-${s.slug}`
        return (
          <li
            key={s.slug}
            id={`svc-${s.slug}`}
            className={`slist__row${isOpen ? ' is-open' : ''}`}
            data-reveal="fade"
            onMouseEnter={fine ? () => setOpen(s.slug) : undefined}
          >
            <h3 className="slist__h">
              <button
                type="button"
                className="slist__head"
                aria-expanded={isOpen}
                aria-controls={bodyId}
                onClick={() => setOpen(isOpen && !fine ? null : s.slug)}
              >
                <span className="slist__num">{num}</span>
                <span className="slist__title">{s.title}</span>
                <span className="slist__toggle" aria-hidden="true">
                  <Plus />
                </span>
              </button>
            </h3>
            <div className="slist__body" id={bodyId} role="region" aria-label={s.title}>
              <div className="slist__body-inner">
                <p className="slist__desc">{s.text}</p>
                <Link className="tlink" to={`/contact?service=${s.slug}`} tabIndex={isOpen ? 0 : -1}>
                  <span className="tlink__label">Enquire</span>
                  <Arrow className="tlink__icon" />
                </Link>
              </div>
            </div>
            <span className="slist__sweep" aria-hidden="true" />
          </li>
        )
      })}
    </ol>
  )
}
