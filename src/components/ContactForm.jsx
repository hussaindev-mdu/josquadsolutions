import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { company, form, services } from '../data/content'
import { Pill } from './Button'
import { WhatsApp } from './Icons'

const empty = { name: '', phone: '', email: '', property: '', service: '', message: '' }

/** Normalises Indian mobile input: strips spaces/dashes and an optional +91 / 0 prefix. */
export function normalisePhone(raw) {
  let d = raw.replace(/\D/g, '')
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2)
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  return d
}

export function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  const p = normalisePhone(v.phone)
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.'
  else if (p.length !== 10) e.phone = 'Enter a 10-digit mobile number, e.g. 98765 43210.'
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'That email address looks incomplete.'
  return e
}

export function buildMessage(v) {
  const p = normalisePhone(v.phone)
  const lines = [
    `*New quote request: ${company.name}*`,
    '',
    `*Name:* ${v.name.trim()}`,
    `*Phone:* ${p.slice(0, 5)} ${p.slice(5)}`,
  ]
  if (v.email.trim()) lines.push(`*Email:* ${v.email.trim()}`)
  if (v.property) lines.push(`*Property type:* ${v.property}`)
  if (v.service) lines.push(`*Service:* ${v.service}`)
  if (v.message.trim()) lines.push('', '*Message:*', v.message.trim())
  return lines.join('\n')
}

export default function ContactForm() {
  const [params] = useSearchParams()
  const preset = services.find((s) => s.slug === params.get('service'))
  const [values, setValues] = useState(() => ({ ...empty, service: preset ? preset.title : '' }))
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const successRef = useRef(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    const url = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(buildMessage(values))}`
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
    setSent(true)
    requestAnimationFrame(() => successRef.current?.focus())
  }

  const reset = () => {
    setValues({ ...empty })
    setErrors({})
    setSent(false)
  }

  const field = (name) => ({
    id: `cf-${name}`,
    name,
    value: values[name],
    onChange,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `cf-${name}-err` : undefined,
  })
  const err = (name) =>
    errors[name] && (
      <p className="field__err" id={`cf-${name}-err`}>
        {errors[name]}
      </p>
    )

  if (sent) {
    return (
      <div className="cform cform--sent" ref={successRef} tabIndex={-1} role="status" aria-live="polite">
        <span className="cform__check" aria-hidden="true">
          <WhatsApp size={22} />
        </span>
        <p className="cform__sent-title">{form.success.title}</p>
        <p className="cform__sent-text">{form.success.text}</p>
        <button type="button" className="tlink" onClick={reset}>
          <span className="tlink__label">{form.success.again}</span>
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="cform" onSubmit={onSubmit} noValidate aria-label="Quote request">
      <div className="cform__grid">
        <div className="field">
          <label htmlFor="cf-name">
            Name <span className="req">*</span>
          </label>
          <input type="text" autoComplete="name" required aria-required="true" {...field('name')} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor="cf-phone">
            Phone <span className="req">*</span>
          </label>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required aria-required="true" {...field('phone')} />
          {err('phone')}
        </div>
        <div className="field field--full">
          <label htmlFor="cf-email">Email</label>
          <input type="email" autoComplete="email" {...field('email')} />
          {err('email')}
        </div>
        <div className="field">
          <label htmlFor="cf-property">Property type</label>
          <div className="select">
            <select {...field('property')}>
              <option value="">Select type</option>
              {form.propertyTypes.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="cf-service">Service</label>
          <div className="select">
            <select {...field('service')}>
              <option value="">Select service</option>
              {services.map((s) => (
                <option key={s.slug}>{s.title}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="field field--full">
          <label htmlFor="cf-message">Message</label>
          <textarea rows={4} placeholder="Site location, approximate area, timeline" {...field('message')} />
        </div>
      </div>
      <div className="cform__foot">
        <Pill type="submit" icon={<WhatsApp size={18} />}>
          {form.submit}
        </Pill>
        <p className="cform__note">
          <span className="req">*</span> Required. Opens WhatsApp with your details filled in.
        </p>
      </div>
    </form>
  )
}
