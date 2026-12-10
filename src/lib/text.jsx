import { Fragment } from 'react'

/**
 * Renders a heading string where *word* becomes the Instrument Serif accent.
 * With `split`, every word is wrapped in a mask for line/word reveals.
 */
export function Rich({ text, split = false }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
  const out = []
  parts.forEach((part, pi) => {
    const accent = part.startsWith('*') && part.endsWith('*')
    const clean = accent ? part.slice(1, -1) : part
    if (!split) {
      out.push(accent ? <em key={pi} className="accent">{clean}</em> : <Fragment key={pi}>{clean}</Fragment>)
      return
    }
    const words = clean.split(/(\s+)/)
    words.forEach((w, wi) => {
      if (!w) return
      if (/^\s+$/.test(w)) {
        out.push(' ')
        return
      }
      out.push(
        <span key={`${pi}-${wi}`} className="w">
          <span className={`wi${accent ? ' accent' : ''}`}>{w}</span>
        </span>,
      )
    })
  })
  return out
}

export const plain = (text) => text.replace(/\*/g, '')
