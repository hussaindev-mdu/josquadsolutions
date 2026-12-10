#!/usr/bin/env node
/**
 * Optimizes the hero image sequence.
 *
 *   node scripts/optimize-frames.mjs [sourceDir]
 *
 * sourceDir defaults to the first of: raw-frames/, a "*-frames" folder in the
 * project root, or public/frames/ (JPG/PNG files sorted by name).
 * Source files are never modified or deleted.
 *
 * Output:
 *   public/frames/desktop/frame_0001.webp …  (1920px wide, WebP q72)
 *   public/frames/mobile/frame_0001.webp …   (centre-cropped 4:5, ≤720px wide, WebP q68)
 *   public/frames/poster.webp  (last frame)   public/frames/first.webp (first frame)
 *   src/data/frames.json
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const OUT = path.join(ROOT, 'public', 'frames')
const LIMITS = { desktop: 12 * 1024 * 1024, mobile: 5 * 1024 * 1024 }
const START_Q = { desktop: 72, mobile: 68 }
// Below these, WebP blocking on foliage/plaster is visible; drop resolution instead.
const FLOOR_Q = { desktop: 58, mobile: 50 }
const DESKTOP_WIDTHS = [1920, 1600, 1440, 1280]
const MAX_FRAMES = 150

function findSource() {
  const arg = process.argv[2]
  if (arg) return path.resolve(arg)
  const candidates = [path.join(ROOT, 'raw-frames')]
  for (const d of fs.readdirSync(ROOT)) if (/-frames$/i.test(d)) candidates.push(path.join(ROOT, d))
  candidates.push(OUT)
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.readdirSync(c).some((f) => /\.(jpe?g|png)$/i.test(f))) return c
  }
  throw new Error('No source frames found. Pass a folder: node scripts/optimize-frames.mjs <dir>')
}

const fmt = (b) => `${(b / 1024 / 1024).toFixed(2)} MB`
const dirSize = (d) => fs.readdirSync(d).reduce((s, f) => s + fs.statSync(path.join(d, f)).size, 0)

async function run() {
  const src = findSource()
  const all = fs
    .readdirSync(src)
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  if (!all.length) throw new Error(`No JPG/PNG frames in ${src}`)

  // Keep every 2nd frame when there are too many, always keeping the final frame.
  const step = all.length > MAX_FRAMES ? 2 : 1
  const picked = all.filter((_, i) => i % step === 0)
  if (picked[picked.length - 1] !== all[all.length - 1]) picked.push(all[all.length - 1])

  const meta = await sharp(path.join(src, all[0])).metadata()
  const srcW = meta.width
  const srcH = meta.height
  console.log(`Source: ${path.relative(ROOT, src)}  ${all.length} frames @ ${srcW}x${srcH} → keeping ${picked.length} (step ${step})`)

  // Mobile crop geometry: centre 4:5 slice of the full height. Wider than 9:16 so
  // phones see most of the building; the hero fits it to the screen width.
  const MOBILE_ASPECT = 4 / 5
  const cropW = Math.min(srcW, Math.round(srcH * MOBILE_ASPECT))
  const cropLeft = Math.round((srcW - cropW) / 2)
  const mobileW = Math.min(640, cropW) // 640 covers a 390px phone at 1.5x DPR; never upscale
  const mobileH = Math.round(mobileW / MOBILE_ASPECT)
  let desktopW = Math.min(DESKTOP_WIDTHS[0], srcW)

  const sets = {
    desktop: (img, q) => img.resize({ width: desktopW }).webp({ quality: q, effort: 5, smartSubsample: true }),
    mobile: (img, q) =>
      img
        .extract({ left: cropLeft, top: 0, width: cropW, height: srcH })
        .resize({ width: mobileW, height: mobileH, fit: 'cover' })
        .webp({ quality: q, effort: 5 }),
  }

  const result = {}
  for (const [name, pipe] of Object.entries(sets)) {
    const dir = path.join(OUT, name)
    let q = START_Q[name]
    for (;;) {
      fs.rmSync(dir, { recursive: true, force: true })
      fs.mkdirSync(dir, { recursive: true })
      await Promise.all(
        picked.map((f, i) =>
          pipe(sharp(path.join(src, f)), q).toFile(path.join(dir, `frame_${String(i + 1).padStart(4, '0')}.webp`)),
        ),
      )
      const size = dirSize(dir)
      const w = name === 'desktop' ? desktopW : mobileW
      console.log(`  ${name.padEnd(7)} ${w}px q${q}: ${fmt(size)} (limit ${fmt(LIMITS[name])})`)
      if (size <= LIMITS[name]) {
        result[name] = { quality: q, bytes: size }
        break
      }
      if (q - 6 >= FLOOR_Q[name]) {
        q -= 6
        continue
      }
      // Quality floor reached: step the desktop resolution down and restart the quality ladder.
      const next = name === 'desktop' && DESKTOP_WIDTHS.find((dw) => dw < desktopW)
      if (next) {
        desktopW = next
        q = START_Q[name] - 6
        continue
      }
      result[name] = { quality: q, bytes: size }
      console.warn(`  ! ${name} is still over its limit at the quality floor`)
      break
    }
  }

  const desktopH = Math.round((desktopW * srcH) / srcW)
  // Poster (last) and first frame, desktop size.
  await sharp(path.join(src, all[all.length - 1])).resize({ width: desktopW }).webp({ quality: 78 }).toFile(path.join(OUT, 'poster.webp'))
  await sharp(path.join(src, all[0])).resize({ width: desktopW }).webp({ quality: 74 }).toFile(path.join(OUT, 'first.webp'))
  // Small social-share image (Open Graph prefers JPG/PNG at 1200x630).
  await sharp(path.join(src, all[all.length - 1])).resize({ width: 1200, height: 630, fit: 'cover' }).jpeg({ quality: 80 }).toFile(path.join(OUT, 'og.jpg'))

  const data = {
    count: picked.length,
    sourceCount: all.length,
    step,
    desktop: { width: desktopW, height: desktopH, quality: result.desktop.quality, bytes: result.desktop.bytes },
    mobile: { width: mobileW, height: mobileH, quality: result.mobile.quality, bytes: result.mobile.bytes },
    pattern: 'frame_{index}.webp',
    pad: 4,
  }
  fs.writeFileSync(path.join(ROOT, 'src', 'data', 'frames.json'), JSON.stringify(data, null, 2) + '\n')
  console.log(
    `Done: ${picked.length} frames. desktop ${fmt(result.desktop.bytes)} (q${result.desktop.quality}), mobile ${fmt(result.mobile.bytes)} (q${result.mobile.quality}).` +
      ` poster ${fmt(fs.statSync(path.join(OUT, 'poster.webp')).size)}, first ${fmt(fs.statSync(path.join(OUT, 'first.webp')).size)}`,
  )
}

run().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
