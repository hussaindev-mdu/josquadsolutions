import { useEffect } from 'react'
import { meta } from '../data/content'

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/)
    el.setAttribute(key, name)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

/** Per-page document.title + description + Open Graph title/description. */
export function usePageMeta(key) {
  useEffect(() => {
    const m = meta[key]
    if (!m) return
    document.title = m.title
    setMeta('meta[name="description"]', 'content', m.description)
    setMeta('meta[property="og:title"]', 'content', m.title)
    setMeta('meta[property="og:description"]', 'content', m.description)
    setMeta('meta[property="og:url"]', 'content', window.location.href)
  }, [key])
}
