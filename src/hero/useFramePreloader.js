import { useEffect, useRef } from 'react'

/**
 * Loads an image sequence in priority order:
 *   1. the first frame (already preloaded by index.html),
 *   2. every 4th frame (so scrubbing is coarse-but-complete quickly),
 *   3. everything else.
 * Returns a ref to an array of HTMLImageElements (null until decoded).
 * `onFrame(index)` fires as each frame becomes drawable; `onFirst(ok)` once
 * for the first frame.
 */
export function useFramePreloader(urls, { onFrame, onFirst, concurrency = 6 } = {}) {
  const images = useRef([])
  const cb = useRef({ onFrame, onFirst })
  cb.current = { onFrame, onFirst }

  useEffect(() => {
    if (!urls.length) return
    let cancelled = false
    const list = new Array(urls.length).fill(null)
    images.current = list

    const order = [0]
    for (let i = 4; i < urls.length; i += 4) order.push(i)
    if (!order.includes(urls.length - 1)) order.push(urls.length - 1)
    for (let i = 1; i < urls.length; i++) if (!order.includes(i)) order.push(i)

    const load = (i) =>
      new Promise((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        if (i === 0) img.fetchPriority = 'high'
        img.src = urls[i]
        const done = (ok) => {
          if (cancelled) return resolve()
          if (ok) {
            list[i] = img
            cb.current.onFrame?.(i)
          }
          if (i === 0) cb.current.onFirst?.(ok)
          resolve()
        }
        img.onload = () => (img.decode ? img.decode().then(() => done(true), () => done(true)) : done(true))
        img.onerror = () => done(false)
      })

    // First frame alone, then a small worker pool for the rest.
    load(0).then(() => {
      if (cancelled) return
      let next = 1
      const worker = async () => {
        while (!cancelled && next < order.length) {
          const i = order[next++]
          await load(i)
        }
      }
      for (let w = 0; w < concurrency; w++) worker()
    })

    return () => {
      cancelled = true
    }
  }, [urls, concurrency])

  return images
}

/** Nearest decoded frame to `target` (searches outward). */
export function nearestLoaded(images, target) {
  if (images[target]) return target
  for (let d = 1; d < images.length; d++) {
    if (images[target - d]) return target - d
    if (images[target + d]) return target + d
  }
  return -1
}
