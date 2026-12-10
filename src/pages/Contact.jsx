import { useRef } from 'react'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import Eyebrow from '../components/Eyebrow'
import { company, pages } from '../data/content'
import { WhatsApp } from '../components/Icons'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'

const details = [
  { label: 'Contact person', value: company.contactPerson },
  { label: 'Mobile', value: company.phoneDisplay, href: company.phoneHref },
  { label: 'Email', value: company.email, href: `mailto:${company.email}` },
  { label: 'Location', value: company.location },
  { label: 'GSTIN', value: company.gstin },
]

export default function Contact() {
  usePageMeta('contact')
  const ref = useRef(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow={pages.contact.eyebrow} title={pages.contact.title} intro={pages.contact.intro} />
      <section className="section grain contact" aria-label="Contact details and quote form">
        <div className="wrap contact__grid">
          <div className="contact__details">
            <Eyebrow n={1}>Details</Eyebrow>
            <dl className="dlist">
              {details.map((d) => (
                <div key={d.label} className="dlist__row" data-reveal="fade">
                  <dt>{d.label}</dt>
                  <dd>
                    {d.href ? (
                      <a className="ulink" href={d.href}>
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a className="wabtn" href={company.whatsappFloatHref} target="_blank" rel="noopener noreferrer">
              <WhatsApp size={20} />
              Chat on WhatsApp
            </a>
          </div>
          <div className="contact__form">
            <Eyebrow n={2}>Quote request</Eyebrow>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
