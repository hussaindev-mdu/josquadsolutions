/**
 * Draws `img` into a canvas of size (cw, ch) device pixels using CSS
 * "object-fit: cover" maths. `focusX`/`focusY` (0..1) pick the crop anchor.
 */
export function drawCover(ctx, img, cw, ch, focusX = 0.5, focusY = 0.5) {
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  if (!iw || !ih) return
  const scale = Math.max(cw / iw, ch / ih)
  const dw = iw * scale
  const dh = ih * scale
  const dx = (cw - dw) * focusX
  const dy = (ch - dh) * focusY
  ctx.drawImage(img, dx, dy, dw, dh)
}

const BASE = '#0A0A0A'

/**
 * Zoom-limited fit: scales the image like "cover" but never beyond
 * `maxZoom` × the "contain" scale, so the whole subject stays in view.
 * Uncovered canvas is filled with the page colour and the image edges are
 * feathered into it, so there are no hard bars.
 *
 *  maxZoom 1    → contain (nothing cropped)
 *  maxZoom < 1  → inset, with a dark margin all round
 *  anchorY      → vertical placement of the image within the free space (0 top … 1 bottom)
 */
export function drawFit(ctx, img, cw, ch, { maxZoom = 1, anchorY = 0.5, feather = 0.12 } = {}) {
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  if (!iw || !ih) return
  const contain = Math.min(cw / iw, ch / ih)
  const cover = Math.max(cw / iw, ch / ih)
  const scale = Math.min(cover, contain * maxZoom)
  const dw = iw * scale
  const dh = ih * scale
  const dx = (cw - dw) / 2
  const dy = (ch - dh) * anchorY

  ctx.fillStyle = BASE
  ctx.fillRect(0, 0, cw, ch)
  ctx.drawImage(img, dx, dy, dw, dh)

  // Feather any edge that sits inside the canvas.
  const f = Math.round(Math.min(dw, dh) * feather)
  const band = (x0, y0, x1, y1, rx, ry, rw, rh) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1)
    g.addColorStop(0, BASE)
    g.addColorStop(1, 'rgba(10,10,10,0)')
    ctx.fillStyle = g
    ctx.fillRect(rx, ry, rw, rh)
  }
  if (dy > 0.5) band(0, dy, 0, dy + f, 0, dy, cw, f)
  if (dy + dh < ch - 0.5) band(0, dy + dh, 0, dy + dh - f, 0, dy + dh - f, cw, f)
  if (dx > 0.5) {
    band(dx, 0, dx + f, 0, dx, 0, f, ch)
    band(dx + dw, 0, dx + dw - f, 0, dx + dw - f, 0, f, ch)
  }
}
