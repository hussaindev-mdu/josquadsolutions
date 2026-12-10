import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '../lib/gsap'
import { useFinePointer } from '../hooks/useIsMobile'
import { prefersReduced } from '../hooks/useReducedMotion'
import { Arrow } from './Icons'

/**
 * Primary gold pill (52px). Rolling label on hover; magnetic on fine pointers.
 * Renders a router <Link> for `to`, an <a> for `href`, else a <button>.
 */
export function Pill({ to, href, children, magnetic = false, icon = 'arrow', className = '', size, ...rest }) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const isMagnetic = magnetic && fine

  const onMove = (e) => {
    if (!isMagnetic || prefersReduced()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    gsap.to(el, { x: x * 0.25, y: y * 0.35, duration: 0.5, ease: 'power3.out' })
  }
  const onLeave = () => {
    if (!isMagnetic) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' })
  }

  const cls = `pill${size === 'sm' ? ' pill--sm' : ''} ${className}`
  const inner = (
    <>
      <span className="pill__label" data-text={typeof children === 'string' ? children : undefined}>
        <span>{children}</span>
      </span>
      {icon === 'arrow' && <Arrow className="pill__icon" />}
      {icon && icon !== 'arrow' && icon}
    </>
  )
  const props = { ref, className: cls, onPointerMove: onMove, onPointerLeave: onLeave, ...rest }
  if (to) return <Link to={to} {...props}>{inner}</Link>
  if (href) return <a href={href} {...props}>{inner}</a>
  return <button {...props}>{inner}</button>
}

/** Secondary: text + arrow, underline draws on hover. */
export function TextLink({ to, href, children, className = '', ...rest }) {
  const inner = (
    <>
      <span className="tlink__label">{children}</span>
      <Arrow className="tlink__icon" />
    </>
  )
  if (to) return <Link to={to} className={`tlink ${className}`} {...rest}>{inner}</Link>
  return <a href={href} className={`tlink ${className}`} {...rest}>{inner}</a>
}
