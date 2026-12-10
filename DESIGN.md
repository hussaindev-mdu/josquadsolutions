---
version: 2.0
name: JO SQUAD SOLUTIONS
description: Editorial architecture-studio system for a Chennai painting contractor. Near-black ground with warm ivory sections (the colour of the freshly painted building), huge Clash Display headings with one Instrument Serif italic word, gold used as a single point of light (max ~5% of any screen), hairlines instead of boxes, and a scroll-scrubbed before/after building as the only image.

colors:
  base: "#0A0A0A"            # page ground
  surface: "#111111"         # quiet panels
  elevated: "#1A1A1A"        # floating button, menu tiles, inputs on dark
  hairline: "rgba(255,255,255,0.08)"
  hairline-strong: "rgba(255,255,255,0.16)"
  text: "#F5F5F0"            # primary text on dark (18.5:1 on base)
  secondary: "#A3A39D"       # secondary text on dark (7.6:1 on base)
  gold: "#FFB800"            # accent ONLY: primary button, accent word, dots, progress line
  ivory: "#F4EFE6"           # light sections
  ivory-text: "#0A0A0A"      # text on ivory (17.6:1)
  ivory-secondary: "#5E5A52" # secondary on ivory (6.3:1)
  ivory-hairline: "rgba(10,10,10,0.12)"
  error: "#FF7A66"           # on dark; on ivory use "#B3261E"

typography:
  display:  { fontFamily: "Clash Display, Inter Tight, sans-serif", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 0.95 }
  accent:   { fontFamily: "Instrument Serif", fontStyle: italic, fontWeight: 400, letterSpacing: "-0.02em" }   # one word per heading
  body:     { fontFamily: "Inter", fontWeight: 400, fontSize: "1rem", lineHeight: 1.6 }
  hero:     "clamp(2.5rem, 6vw, 5.75rem)"
  page-title: "clamp(2.5rem, 5.4vw, 5rem)"
  section:  "clamp(1.875rem, 3.4vw, 3.25rem)"
  statement: "clamp(1.5rem, 2.9vw, 2.625rem)"   # intro sentence, mission/vision quotes
  list-title: "clamp(1.25rem, 2.1vw, 1.875rem)"   # services/sectors list rows
  lead:     "clamp(1.0625rem, 1.4vw, 1.25rem)"
  eyebrow:  { fontFamily: "Inter", fontWeight: 500, fontSize: "0.8125rem", letterSpacing: "0.02em" }  # "(01) — Services"
  small:    "0.875rem"

grid: { columns: 12, max: "1440px", gutter: "clamp(1.25rem, 2.2vw, 2rem)", margin: "clamp(1.25rem, 4vw, 4rem)" }
spacing: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160]
section-padding: "clamp(4rem, 7vw, 7rem)"

radius:
  none: 0          # sections, lists, images
  input: 0         # underline inputs
  pill: 999px      # buttons, float button, tags

motion:
  ease: "cubic-bezier(0.16, 1, 0.3, 1)"
  durations: { hover: 0.3s, reveal: 1.0s, line: 1.1s, page: 0.6s }
  stagger: 0.06s
---

## Overview

The site reads like an architecture studio's monograph about one building: a weathered Chennai block that becomes clean ivory as you scroll. Everything else steps back: near-black pages, warm ivory chapters, enormous type, hairline rules and lists. Gold is a single point of light. If you can see more than a button, a word and a dot of gold on one screen, there is too much.

## Colors

- **Dark chapters** use `base` with a fine film-grain overlay (SVG noise, 5% opacity, fixed, pointer-events none). `surface`/`elevated` only for the rare panel (safety note, menu, floating button).
- **Ivory chapters** (`#F4EFE6`) echo the painted building. Use them for the intro statement, mission/vision, and one section per page at most, so dark/ivory alternation is a rhythm and not a stripe pattern.
- **Gold** appears only on: the primary pill, the one italic accent word per heading (on dark only; on ivory the accent word stays ink), the active-nav dot, eyebrow dots, the hero progress line, the process progress line, the services hover sweep line and one bento tile. No gradients, no glows.

## Typography

- Display headings: Clash Display 500 (600 for the footer wordmark), `-0.03em`, line-height ~1.04, sentence case, `text-wrap: balance`. Scale reduced after client review: big but readable.
- Paragraphs and lists of sentences (About text, Why-us list, contact details) are always Inter, never the display face.
- Exactly one Instrument Serif italic word per heading, slightly larger optical size (1.05em) so it sits on the same cap height.
- Body: Inter 400, 16–18px, measure 60–68ch. Secondary text uses `secondary` (dark) / `ivory-secondary` (ivory), never opacity on body copy.
- Eyebrows: `(01) — Services` in Inter 500, 13px, secondary colour, with the number in tabular figures. They introduce sections, never replace headings.
- Numbers (bento, process) are Clash Display with tabular figures.

## Layout

- 12-column grid, max 1440px, asymmetric: headings usually span 7–9 columns starting at column 1; supporting copy sits from column 7 or 8. Never centre a paragraph wider than 40ch.
- Section padding `clamp(5rem, 10vw, 10rem)`; more space above a heading than below it.
- Every section is a different composition: pinned canvas, marquee, statement, hover list, bento, row of steps, giant CTA type. Never two card grids in a row; cards appear only in the capacity bento.
- Dividers are 1px hairlines. No borders around content blocks except the safety note and inputs' bottom rule.

## Components

### Navbar
Fixed, 20px top padding, 76px tall (64px mobile). Logo left (52px desktop / 42px mobile height, never cropped). Links 15px Inter 500, `rgba(245,245,240,0.86)`; hover → text; active → text plus a 4px gold dot centred 6px below. Right: "Get a quote" gold pill (44px tall in the nav). Transparent over heroes with a soft dark fade behind it for contrast; after 40px of scroll it becomes `rgba(10,10,10,0.72)` + `backdrop-filter: blur(12px)` with a bottom hairline. Hides on scroll down (translateY -100%), shows on scroll up. Under 900px: hamburger (44×44) → full-screen menu.

### Mobile menu
Full-screen `base` overlay. Links in Clash Display, clamp(2.5rem, 11vw, 4rem), stacked, each sliding up from a line mask with 0.06s stagger; active link carries the gold dot. Contact details (phone, email, WhatsApp) at the bottom in Inter. Closes on route change, Esc and link tap; focus trapped while open; body scroll locked (Lenis stopped).

### Buttons
- **Primary pill:** 52px tall, 0 28px padding, radius 999px, gold fill, `#0A0A0A` text, Inter 600 15px, arrow icon. Hover: the label lifts within its mask and a duplicate slides in (rolling text); magnetic pull of up to 10px toward the pointer on fine pointers only.
- **Text link:** label + "→", 1px underline drawn from left to right on hover (`background-size` 0 → 100%). On dark: text colour; on ivory: ink.
- Focus: 2px gold outline, 4px offset (on ivory: 2px ink outline).

### Lists (services, sectors, why-us, process)
Rows separated by hairlines; number `(01)` left, large title, arrow right. Hover (fine pointers): a 1px gold line sweeps left→right along the bottom, the title shifts 12px right, the description expands (grid-template-rows 0fr → 1fr). Touch: rows are accordions with `aria-expanded`.

### Forms
Underline inputs: transparent background, 1px bottom rule (`hairline-strong`), 56px tall, label above in 13px secondary. Focus: rule turns gold. Error: rule `error`, message below. Selects use a custom chevron. Submit is the primary pill.

### Floating WhatsApp
56px circle, WhatsApp green `#25D366` fill, white glyph, darker green `#1EBE5B` + scale 1.06 on hover; one soft green pulse ring every ~6s (disabled under reduced motion). The only green on the site. Bottom-right with safe-area insets. Desktop tooltip "Chat on WhatsApp". On mobile, pages get 88px of extra bottom padding so it never covers CTAs.

### Footer
"Ready for a fresh coat?" + pill. Three columns (Pages, Services, Contact). An oversized "JO SQUAD" wordmark spanning the container width (fit via clamp to ~19vw). Bottom row: © line + values.

## Motion rules

1. Lenis smooth scroll (lerp ~0.1) synced to GSAP's ticker; disabled under reduced motion.
2. Text reveals: lines slide up 105% inside an overflow-hidden mask, 1.1s, ease `(0.16,1,0.3,1)`, stagger 0.06s, once.
3. Section/image reveals: `clip-path: inset(100% 0 0 0)` → `inset(0)`, 1.2s, once.
4. Word-by-word statement: words go from 15% to 100% opacity scrubbed by scroll.
5. Page transition (~1.5s): a paint roller (paint-loaded nap sleeve, bent chrome frame, light wooden handle; drawn in SVG) rolls stripes up and down the screen, alternating like painting a wall: 5 stripes on desktop, 4 on tablet, 3 on phones (roller ≈ one stripe wide), in gold #FFB800, terracotta #C8643B, sand #D8C4A0, teal #2F6F6A, slate #3E5C76, with roller stipple and ragged dry edges. When the screen is painted the roller leaves, the route swaps and scroll resets underneath, and the paint lifts off. Colours live in `PAINTS` in PageTransition.jsx; this is the one place the palette goes beyond black/ivory/gold.
6. Nothing scroll-jacks except the pinned hero and the process sticky column, which follow native scroll.
7. `prefers-reduced-motion`: no Lenis, no reveals (content visible), no marquee motion, static poster hero with all text visible, instant route changes (no brush).

## Do's and Don'ts

**Do:** keep gold ≤ ~5% of a screen; vary composition section to section; keep the client's exact wording and qualifiers.
**Don't:** gold gradients, glows, glassmorphism (except the nav blur), heavy borders, icon grids, all-caps headings, invented stats/clients/testimonials, stock photos of people.

## Responsive

Breakpoints: 360, 390, 768, 900 (nav switch), 1024, 1440. Mobile: single column, headings still huge (min 3rem), lists become accordions, bento stacks (gold tile first), process becomes a simple vertical list, primary pills go full width below 480px. Touch targets ≥ 44px. No horizontal scroll at 360px.
