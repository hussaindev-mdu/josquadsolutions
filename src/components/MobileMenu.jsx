import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { company, nav } from '../data/content'
import { lockScroll } from '../hooks/useLenis'
import { WhatsApp } from './Icons'

/** Full-screen menu: large stacked links that rise in, contact details at the bottom. */
export default function MobileMenu({ open, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const first = ref.current?.querySelector('a')
    const t = setTimeout(() => first?.focus({ preventScroll: true }), 50)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && ref.current) {
        const items = [...ref.current.querySelectorAll('a, button')]
        const f = items[0]
        const l = items[items.length - 1]
        if (e.shiftKey && document.activeElement === f) {
          e.preventDefault()
          l.focus()
        } else if (!e.shiftKey && document.activeElement === l) {
          e.preventDefault()
          f.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <div id="mobile-menu" ref={ref} className={`menu${open ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
      <nav className="menu__nav wrap" aria-label="Mobile">
        <ul>
          {nav.map((n, i) => (
            <li key={n.to} style={{ '--i': i }}>
              <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `menu__link${isActive ? ' is-active' : ''}`} onClick={onClose}>
                <span>{n.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="menu__foot wrap">
        <a className="menu__detail" href={company.phoneHref}>
          {company.phoneDisplay}
        </a>
        <a className="menu__detail" href={`mailto:${company.email}`}>
          {company.email}
        </a>
        <a className="menu__wa" href={company.whatsappFloatHref} target="_blank" rel="noopener noreferrer">
          <WhatsApp size={18} /> WhatsApp us
        </a>
      </div>
    </div>
  )
}
