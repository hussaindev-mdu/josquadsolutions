import { Link } from 'react-router-dom'
import { company, footer, nav, services } from '../data/content'
import { Rich } from '../lib/text'
import { Pill } from './Button'

export default function Footer() {
  return (
    <footer className="footer grain">
      <div className="wrap">
        <div className="footer__top">
          <p className="footer__title">
            <Rich text={footer.title} />
          </p>
          <Pill to="/contact">{footer.button}</Pill>
        </div>

        <div className="footer__cols">
          <nav aria-label="Footer pages">
            <h2 className="footer__h">Pages</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.to}>
                  <Link className="footer__a" to={n.to}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="footer__h">Services</h2>
            <ul>
              {services.slice(0, 4).map((s) => (
                <li key={s.slug}>
                  <Link className="footer__a" to={`/services#${s.slug}`}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer__h">Contact</h2>
            <ul>
              <li>
                <a className="footer__a" href={company.phoneHref}>
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a className="footer__a footer__email" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </li>
              <li className="footer__muted">{company.location}</li>
            </ul>
          </div>
        </div>

        <svg className="footer__mark" viewBox="0 0 1000 168" role="img" aria-label="JO SQUAD">
          <text x="0" y="150" textLength="1000" lengthAdjust="spacingAndGlyphs">
            JO SQUAD
          </text>
        </svg>

        <div className="footer__bottom">
          <p>© {company.year} {company.name}. All rights reserved.</p>
          <p>{company.values.join(' • ')}</p>
        </div>
      </div>
    </footer>
  )
}
