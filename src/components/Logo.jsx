import { asset } from '../lib/asset'

export default function Logo({ className, large = false, eager = true }) {
  return (
    <picture>
      <source type="image/webp" srcSet={large ? asset('logo-720.webp') : `${asset('logo-320.webp')} 1x, ${asset('logo-720.webp')} 2x`} />
      <img
        className={className}
        src={asset('logo.png')}
        alt="JO SQUAD SOLUTIONS: Paint, Civil, Maintenance"
        width="720"
        height="402"
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
      />
    </picture>
  )
}
