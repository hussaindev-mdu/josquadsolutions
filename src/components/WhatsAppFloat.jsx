import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { company } from '../data/content'
import { WhatsApp } from './Icons'

/**
 * Fixed WhatsApp button. Steps aside (fades out) whenever a button or link
 * pill would sit underneath it, so it never covers a CTA or the form submit.
 */
export default function WhatsAppFloat() {
  const ref = useRef(null)
  const [covered, setCovered] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const me = ref.current
      if (!me) return
      const r = me.getBoundingClientRect()
      const pad = 10
      const hit = [...document.querySelectorAll('.pill, .tlink, button[type="submit"], .float-avoid')].some((el) => {
        if (el.closest('.menu') || el.closest('.nav')) return false
        const b = el.getBoundingClientRect()
        if (!b.width || !b.height) return false
        return b.left < r.right + pad && b.right > r.left - pad && b.top < r.bottom + pad && b.bottom > r.top - pad
      })
      setCovered(hit)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    const t = setTimeout(check, 900)
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      clearTimeout(t)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [pathname])

  return (
    <a
      ref={ref}
      className={`wa${covered ? ' is-covered' : ''}`}
      href={company.whatsappFloatHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with JO SQUAD SOLUTIONS on WhatsApp"
      tabIndex={covered ? -1 : 0}
    >
      <WhatsApp size={26} />
      <span className="wa__tip" aria-hidden="true">
        Chat on WhatsApp
      </span>
    </a>
  )
}
