# REVIEW — self-assessment

Tested with headless Chrome at 1440×900 and 390×844 against the production build. The automated flow covered: product → choose size → qty 2 → add (cart icon updates, localStorage persists) → drawer → shop → "Bold & Earthy" filter (12 → 5 cards, URL updates) → "/" search "ginger" → checkout empty submit (6 inline errors) → valid submit → confirmation → 404. There were **0 console errors** on every page tested.

## Round 1 → fixes
- Card jars rendered huge because the custom `.sheen` CSS beat Tailwind's `absolute`. Moved the custom classes into `@layer components`.
- Prices showed "₹0299" because the odometer read a thin space as the digit 0. It now rolls only real digits.
- Button labels showed twice because the rolling label wasn't clipped. Fixed.
- Flavour-wheel labels sat upside down. They now counter-rotate and stay level.
- On night sections the jar glass looked grey. Added a `dark` jar variant with tinted glass and a gold outline.
- The 3D jar was too close, the glass interior rendered black, the label rotated away and the lid was shut under the dipper. Fixed the camera and materials, removed the continuous spin, and opened the jar with the lid resting beside it.
- Reviews, founder stats, the footer wordmark (variable-font overlap lines) and the mobile hero spacing were cleaned up.

## Scores (round 2)
| Area | Score | What still pulls it down |
|---|---|---|
| Design | 8.5 | Real photography will lift it most; the founder photo is a low-res expo crop |
| Usability | 8.5 | Checkout is a placeholder; forms have no backend |
| Creativity | 9 | — |
| Content | 8 | Prices, most of the range and the reviews are demo placeholders until the client confirms them |
| Mobile | 8 | No pins on mobile by design; the spectrum uses a native swipe |

## Not done / known gaps
- **Prerendering for SEO** isn't implemented. Meta, canonical and JSON-LD are rendered client-side by Helmet, and Google renders JavaScript. Add `vite-prerender-plugin` or deploy behind a prerender service if static HTML per route is needed.
- **The scroll-scrubbed video** is an SVG pour scrubbed by scroll, because there's no `.mp4` yet.
- **Lighthouse** wasn't run in this session.
