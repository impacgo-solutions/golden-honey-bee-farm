# PLAN — Golden Honey Bee Farm

## Sources merged
- **HONEY_WEBSITE_PROMPT.md** sets the art direction, sections, motion, quality bar and stack. It's the primary spec.
- **The client brief (PDF)** supplies the brand facts, story copy, confirmed products, the 6-page structure (including **Wholesale & Bee Supplies** and **Contact**), the "From Hive to Home" strip, trust badges, footer details and open questions.
- **The visiting card** supplies the real contacts: Sri Ramaraju K., +91 89855 54567 and +91 73823 46234, goldenhoneybee234@gmail.com, D.No 7-1/1 Near Canal Road, Biccavolu 533 343, E.G. Dist.
- **The logo and founder photo** feed a black oval and gold script mark, which is why the palette is ink plus honey gold on ivory. The jar labels reproduce the oval mark.

Where the brief and the MD differ, the MD wins on design (Fraunces + General Sans, not Playfair + Poppins; ivory base, not cream + brown text). The brief wins on facts and pages.

## Sitemap
`/` · `/shop` · `/honey/:slug` · `/gifts` · `/guide` · `/story` · `/journal` · `/journal/:slug` · `/wholesale` · `/contact` · `/cart` · `/checkout` · `/wishlist` · `/faq` · `/shipping` · `/privacy` · `*` (404)

## Home order and the transition map (as built)
| # | Section | Transition into next |
|---|---|---|
| 1 | Hero: split editorial, R3F jar with dipper (SVG fallback), sun-disc, floating botanicals and bee | **HoneyDrip**: viscous drip edge that stretches with scroll velocity and pours into the night |
| 2 | Honey Spectrum: pinned horizontal shelf of 30 honeys (light → dark), backlit, moving glow, hover card, progress | the darkest jar zooms into the wheel centre (scrubbed) |
| 3 | Flavour Wheel: radial SVG that rotates to the chosen family; GSAP Flip grid | night → ivory golden-light circle (clip-path) |
| 4 | Bestsellers: TasteCards with viscosity parallax | golden flood: a honey-gold circle grows to full screen |
| 5 | Honey of the Month (Litchi): full-bleed gold, SplitText chars, counter | rounds to 48px and scales to 0.94; next opens through an **arch** |
| 6 | From Hive to Home: scrubbed honey pour, then pinned 5 steps with a DrawSVG bee flight path | the bee's dotted path continues into the next section |
| 7 | Infusions: offset masonry, ingredients float in | ingredients fall (bounce ease) toward the box |
| 8 | Tasting Box builder (golden moment #3, honey-mist) | a single gold line sweeps, the section unfolds behind it |
| 9 | Quiz: 3 questions → 3 honeys + sparkle | — |
| 10 | Founder story (real photo, quote, counters) | Beekeepers slide over with rounded top corners |
| 11 | Beekeepers: embla carousel with drag cursor | the big quote mark fades in from blur |
| 12 | Reviews: blur/mask word reveals, auto-rotate, pause on hover | — |
| 13 | Journal → Trust strip (icons draw) → Instagram | **curtain**: the page lifts off the fixed night footer (desktop) |
| — | Route changes | honey liquid wipe (path morph up from the bottom, dripping away); tinted by the Pfund colour on product pages |

## Motion system
`src/lib/motion.ts` registers every GSAP plugin (all free in gsap 3.13). It defines the **honey** CustomEase (slow start, thick settle), the **pour** ease, durations of 0.35 / 0.7 / 1.1, and the stagger presets. Lenis runs from `gsap.ticker` at `lerp 0.09`. `gsap.matchMedia()` splits desktop (pinning, horizontal spectrum, 3D) from mobile (native swipe, no pins). `prefers-reduced-motion` turns off Lenis, scrubbing, the loader and the drips, and every reveal resolves to its end state.

## Data model
`Product { slug, name, kind: honey|infusion|gift|supply, status: confirmed|demo, floralSource, region, season, pfundGrade, intensity 1-5, texture, tasteNotes[3], flavourFamily, pairings[], uses[], sizes[{grams,label?,price}], badges[], rating, reviewCount, story, stock?, image?, ingredients?, profile? }`

The cart line is `{ key, slug, name, grams, sizeLabel, unitPrice, qty, tint, box?: { slugs[], note? } }`.

## Dependencies (why)
| Dependency | Why |
|---|---|
| react 18 · react-router-dom 6 (data router + `lazy`) | The spec; code-split per route |
| tailwindcss 4 + @tailwindcss/vite | Design tokens as CSS variables |
| zustand | Cart, wishlist, recent and UI state; persisted with safe storage |
| gsap + @gsap/react | ScrollTrigger, SplitText, Flip, DrawSVG, CustomEase; the whole motion language |
| lenis | Weighted smooth scroll |
| motion | Cart drawer, overlays, mega menu, quiz steps |
| three, @react-three/fiber 8, drei 9, maath, detect-gpu | 3D hero jar (lazy, about 250 KB gz, desktop and capable GPUs only) |
| @radix-ui/* (dialog, slider, accordion, tabs, popover, checkbox) | Accessible primitives, styled custom |
| embla-carousel-react | Beekeepers, gallery, upsell |
| fuse.js | Instant fuzzy search |
| sonner | Toasts with a jar icon |
| @use-gesture/react | Card tilt, drag-into-box |
| react-helmet-async | Per-page meta and JSON-LD |
| @fontsource-variable/fraunces + self-hosted General Sans | Typography |
| vite-imagetools | Ready for AVIF/WebP once real photos arrive |

**Deliberately skipped:** `@react-three/postprocessing`. The transmission glass already gives the look, and post-processing would add about 100 KB and GPU cost for little gain.

## Performance budget (measured on build)
- First load is about **285 KB gz**: react 79, gsap 71, app shell 124, home 12. The target was under 300.
- The R3F chunk (about 249 KB gz) loads only on capable desktops, after the SVG jar has painted, so it doesn't count against LCP.
- Pinned sections never scroll more than about 2.4 screens.
