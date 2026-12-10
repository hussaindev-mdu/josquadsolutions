/** "(01) — Services" section label. */
export default function Eyebrow({ n, children, dot = false, className = '' }) {
  return (
    <p className={`eyebrow ${className}`}>
      {dot && <span className="eyebrow__dot" aria-hidden="true" />}
      {n != null && <span className="eyebrow__n">({String(n).padStart(2, '0')})</span>}
      {n != null && <span aria-hidden="true"> — </span>}
      <span>{children}</span>
    </p>
  )
}
