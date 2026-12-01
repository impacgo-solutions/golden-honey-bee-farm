# Honey Store Website — End-to-End Build Prompt (Final · Ivory & Honey Gold)

> Paste everything below the line into Claude Code, run from an empty project folder.
> Brand name, prices, photos and copy are placeholders. They live in one content folder so you can swap them later.

---

You are an award-winning creative developer, art director and e-commerce UX specialist (Awwwards SOTD / FWA / CSS Design Awards level). Build a premium, light-themed honey brand website that showcases 30+ honeys, infused blends and gift combinations. It must feel crafted by a top boutique studio: warm, tactile, editorial, delightful to scroll and effortless to shop. It must NOT look AI-generated or template-like. Work autonomously end to end: research, plan, scaffold, install, build, polish, test, and prepare for deployment.

## 0. RESEARCH & PLAN FIRST

1. **Research.** Use your web search / fetch tools to study recent Awwwards and FWA winners in food, beverage, luxury and D2C e-commerce (last 12 months), plus Codrops tutorials on liquid/viscous effects, product-grid transitions and scroll storytelling. Write the 10 strongest ideas, with links, to `RESEARCH.md`. Adopt only what fits the art direction below.
2. **Plan.** Write `PLAN.md` with:
   - the sitemap and component tree
   - a motion storyboard for every section, saying what moves, when, and with which ease
   - the section-transition map
   - the data model
   - the performance budget
   - a list of every dependency and why it is needed
3. **Build only after the plan exists.** Keep `PLAN.md` updated as you go.

## 1. TECH STACK

**Core**
- **React 18 + Vite + TypeScript**, React Router v6 (data routers)
- **Tailwind CSS v4** (`@tailwindcss/vite`) with design tokens as CSS variables
- **Zustand** for cart, wishlist, filters and UI state (persisted with `localStorage`, wrapped in try/catch)

**Motion & 3D**
- **GSAP 3** + `@gsap/react`, with `ScrollTrigger`, `SplitText`, `Flip`, `DrawSVGPlugin`, `MorphSVGPlugin`, `CustomEase`, `Observer`, `ScrambleTextPlugin` (all free on npm)
- **Lenis** smooth scroll, driven by `gsap.ticker`
- **Motion** (`motion`) for UI micro-interactions, the cart drawer, and layout animations
- **React Three Fiber + @react-three/drei + @react-three/postprocessing + maath**, for the hero glass jar and the honey liquid shader
- `detect-gpu` to choose a 3D quality tier, with a static image fallback

**UI & UX**
- **Radix UI primitives** (Dialog, Popover, Slider, Tabs, Accordion, Checkbox) for accessible components, styled fully custom
- `embla-carousel-react` for touch carousels
- `fuse.js` for instant fuzzy search
- `sonner` for toasts
- `@use-gesture/react` for drag in the gift-box builder and tilt effects

**Images & SEO**
- `vite-imagetools` for AVIF/WebP responsive images
- `react-helmet-async` for meta tags
- a prerender plugin (`vite-prerender-plugin` or equivalent) so product pages are crawlable
- static `sitemap.xml` and `robots.txt`

**Fonts**
- Self-host with `@fontsource-variable/fraunces`, plus **General Sans** and **Sentient** or another Fontshare face downloaded into `/public/fonts` (see Typography). Fall back to `@fontsource-variable/inter` only if a font fails.

Pin exact versions. You may add any library that clearly raises quality, but justify it in `PLAN.md` and respect the bundle budget.

## 2. ART DIRECTION — "Ivory & Honey Gold"

**Mood:** a modern luxury honey house. Think fine-jewellery website meets artisanal food brand. Ivory space, deep honey gold, near-black ink, warm sunlight, honey photographed like jewellery. Instantly reads as honey, and feels expensive.

**Why this works (colour strategy):** yellow and white look cheap when the yellow is lemony and used everywhere. They look premium when:
1. the base is **ivory**, not stark white;
2. the yellow is a **deep, warm honey gold**, never lemon;
3. gold is used in a few **big, confident moments** instead of everywhere;
4. the contrast comes from **near-black ink**, not brown or grey.

The honey stays the hero, and the ink gives the site its luxury edge.

### What we are NOT doing (seen on typical honey templates)
- Lemon/neon yellow (#FFD400-type), yellow page backgrounds everywhere, yellow-on-yellow cards.
- Brown/orange "farm" accents and grey pill buttons.
- Drips on every section edge, clip-art honeycomb wallpaper, cartoon bees, stock "honey dipper" heroes.
- Low-contrast beige-on-beige text.

### Palette A — "Ivory & Honey Gold" (default)
| Token | Hex | Role |
|---|---|---|
| `--ivory` | `#FBF8F1` | main background |
| `--oat` | `#F4ECDC` | alternate sections, cards, inputs |
| `--honey-mist` | `#F6E3B0` | soft gold surface: sun-disc glow, highlight panels, selected chips |
| `--hairline` | `#E8DFCC` | borders and dividers |
| `--ink` | `#17130C` | headings, primary text, **primary buttons** (ivory text). Warm near-black, never pure black. |
| `--ink-soft` | `#5A5246` | body and secondary text |
| `--honey-gold` | `#E0A21B` | **brand colour**: the big golden moments, highlights, underlines, progress, badges, cursor, icons |
| `--honey-glow` | `#F2C14E` | light gold for glows and sheen on dark sections |
| `--deep-amber` | `#8A5A00` | small accent text, links, focus rings (AA on ivory) |
| `--night` | `#15110A` | the dark section (Honey Spectrum) and the footer |
| `--rose-clay` | `#E2A28C` | rare floral accent (floral-honey tags, sale stickers) |
| `--sage` | `#B9C49A` | rare herbal/raw tags and leaf details |

**Proportion (70 / 20 / 8 / 2):**
- 70% ivory and oat space.
- 20% ink type, honey photography and jars.
- 8% honey gold, as big confident moments.
- 2% rose clay and sage.

**The three "big golden moments" (the only places gold fills large areas):**
1. **Hero sun-disc:** a huge soft honey-mist disc behind the 3D jar.
2. **"Honey of the Month":** one full-bleed honey-gold section with ink text and a single featured jar. This is the boldest moment on the site.
3. **Gift box builder:** a honey-mist panel.

Everywhere else, gold appears only as accents.

**Approved contrast pairs (use only these for text):**
- ink on ivory, oat, honey-mist or honey-gold
- ink-soft on ivory or oat
- ivory on ink or night
- honey-gold or honey-glow on night (headlines, prices, labels)
- deep-amber on ivory (small accents and links)

Never put white text on honey-gold, and never use gold for body text on light. Verify every pair meets WCAG AA.

**Buttons:**
- **Primary:** ink pill with ivory text. The hover fills it with honey gold rising like liquid, and the text turns ink.
- **Secondary:** an ink text link with a honey-gold underline that draws on hover.

This ink + gold pairing is what reads as luxury.

**Dark section:** the **Honey Spectrum** sits on `--night`. Jars are **backlit like stained glass**, each glowing in its own honey colour. This is the screenshot moment. The footer is also night, with an outlined honey-gold wordmark.

### Palette B — "Lapis & Saffron" (optional alternate, `data-theme="lapis"`)
Same structure and roles, for a bolder designer look:

| Token | Hex |
|---|---|
| `--ivory` | `#F8F5EF` |
| `--oat` | `#EEE8DE` |
| `--ink` | `#15141C` |
| `--honey-gold` (role: brand) | `#2A3CCB` (lapis) |
| `--honey-glow` | `#F5A623` (saffron) |
| `--night` | `#141C5E` |
| `--honey-mist` | `#FBF0D9` |
| `--deep-amber` | `#A86400` |

Build both as token sets. **Default to Palette A.**

### Product colour system — real Pfund honey grades
Each honey gets its own tint from the real **Pfund honey grading scale**:
| Grade | Hex |
|---|---|
| Water white | `#F7EFC7` |
| Extra white | `#F3E2A0` |
| White | `#EDCF6E` |
| Extra light amber | `#E4B544` |
| Light amber | `#D39226` |
| Amber | `#B26A14` |
| Dark amber | `#7A3E0C` |

Use the grade to tint the product's jar illustration, card glow, spectrum swatch and product-page accent. These honey tints appear only on honey (jars, swatches, glows), never on buttons or UI chrome.

### Gradients, light & texture rules
- No multi-colour gradients. The only gradients allowed are:
  - the honey-mist sun-disc
  - per-honey radial glows (15–25% opacity)
  - a gold light sweep on the dark section
- Shadows are warm-tinted (`rgba(23,19,12,0.08)`) and layered (2–3 soft shadows), never grey drop-shadows.
- Paper grain over the page at 2–3% opacity.
- A **gold sheen** (a narrow diagonal highlight sweep) on jars and the primary button hover. Use it sparingly; it's the "luxury glint".

### Photography art direction (critical for the palette to work)
- Shoot jars and honey on **ivory/oat surfaces (linen, stone, ceramic) in warm natural sunlight**, with soft-crisp shadows and light passing through the honey so it glows.
- Use minimal props (a single flower, a wooden spoon, a honeycomb piece). No wicker baskets, no yellow backdrops, no clutter.
- Product packshots: a consistent 45° angle, the same light direction, on `#FBF8F1`.
- Until real photos exist, use the SVG jar placeholders with backlit glow.

### Typography
- **Display: Fraunces Variable.** Use the optical size axis, and use the `SOFT` and `WONK` axes for character. Big headings at `opsz 144`, `SOFT 50`, weight 500, letter-spacing -0.02em. Italic for emotional words ("*slow*-harvested", "*wild*"). Hero size `clamp(3.5rem, 10vw, 10rem)`, line-height 0.95.
- **UI and body: General Sans** at 16–18px, line-height 1.65, max 62ch.
- **Labels, prices and metadata:** General Sans medium, 12px, uppercase, tracking 0.14em. Prices use tabular numbers.
- Animate Fraunces' `SOFT` and `wght` axes on hover: headings "melt" slightly softer and bolder, like warm honey.
- Use a 9-step fluid type scale with `clamp()`, `text-wrap: balance` on headings, and true typographic quotes and dashes.

### Visual language (this is what keeps it from looking AI-made)
- **Hand-drawn botanical line illustrations** as inline SVGs: acacia, lavender, orange blossom, clover, eucalyptus, wildflowers, and a bee. They are 1.25px ink strokes, slightly imperfect, and draw themselves on scroll with DrawSVG. Create an original set of 12+.
- **Placeholder jar art:** an SVG jar component (glass outline, lid, kraft paper label, honey fill tinted by the product's Pfund colour, with a subtle highlight and a meniscus curve). Every product looks real before photos arrive. Swap to a photo automatically when `image` exists in the data.
- **Texture:**
  - a subtle paper grain over the whole page (SVG noise, 3% opacity)
  - a faint honeycomb pattern used only in 2–3 places (footer, gift box), never as wallpaper
- **Shapes:** organic blob masks and arched windows (rounded-top frames, like apiary doors) for imagery. Avoid generic rounded rectangles everywhere.
- **Icons:** a custom line icon set matching the illustration stroke. No emoji, no default icon packs as hero decoration.
- **Composition:** asymmetric editorial layouts, overlapping elements, oversized numerals, and captions beside images. Vary section rhythm (full-bleed, split, offset grid, centred quote) so it never feels like stacked template blocks.

### Spacing & layout
- An 8px base spacing scale. Section padding is `clamp(5rem, 12vh, 10rem)` vertically.
- A 12-column grid with max content width 1440px and 24–32px gutters. Media can break out to full-bleed.
- Every section header follows one pattern: small label with a hand-drawn leaf mark, a Fraunces headline, and a one-line intro, aligned to the grid.
- Corners: 4px on inputs, 16px on cards, full radius on pills, and arches for feature imagery.

## 3. CONTENT & WORDING

- **Voice:** warm, sensory, honest, a little poetic, never cheesy. Use short sentences and specific details (flower, region, season, texture, taste notes).
- **Banned phrases:** "nature's gold" (allowed once at most), "pure goodness", "elevate", "unlock", "delve", "journey", "experience the magic".
- All content lives in `src/content/`: `brand.ts`, `products.ts`, `combos.ts`, `beekeepers.ts`, `recipes.ts`, `faq.ts`. Mark every placeholder clearly with a `// TODO: replace` comment.

### Placeholder data
- Brand: `[BRAND NAME]`. Currency is configurable, defaulting to `₹`.

**Products: 32+ honeys.** Each has:

```
name, slug, floralSource, region, season, pfundGrade,
intensity (1–5), texture (liquid / creamed / comb / raw),
tasteNotes[3], flavourFamily, pairings[], uses[],
sizes [{grams, price}], badges[], rating, reviewCount,
story (2 sentences), image?
```

Use realistic placeholder honeys such as Acacia, Wildflower, Multiflora, Orange Blossom, Litchi, Lavender, Eucalyptus, Jamun, Mustard, Moringa, Tulsi, Neem, Karanj, Coriander, Ajwain, Sidr, Clover, Sunflower, Thyme, Chestnut, Linden, Buckwheat, Manuka-style, Forest Honey, Rosewood, Coffee Blossom, Himalayan Multiflora, Raw Comb, and Creamed Honey.

**Combos and infusions:** Cinnamon, Ginger-Lemon, Turmeric & Black Pepper, Chilli-infused, Cocoa Creamed, Garlic Honey, Saffron, and gift boxes (Tasting Trio, Discovery Six, Festive Hamper).

## 4. SITE MAP & SECTIONS

### Global UI
- **Announcement bar:** a slow marquee of offers, free shipping threshold and seasonal notes. It pauses on hover.
- **Header:**
  - Logo placeholder (an SVG bee + wordmark).
  - Links: Shop, Collections, Gift Boxes, Honey Guide, Our Story, Journal.
  - Search, wishlist and cart icons. The cart shows a count bubble that bounces when an item is added.
  - The header hides on scroll down and reveals on scroll up with a soft ivory blur background.
- **Mega menu:** a "Shop" hover/click panel with columns (By Flower, By Taste, By Texture, Gift Boxes) and a featured honey card. Items stagger in.
- **Search overlay:** full-screen ivory overlay with instant Fuse.js results showing jar thumbnails, plus "popular searches" chips. Opens with `/` or ⌘K.
- **Cart drawer:**
  - Slides from the right, showing line items, quantity steppers, and a free-shipping progress bar that fills with honey gold like poured honey, with a gentle wobble.
  - Upsell carousel ("Pairs well with…").
  - Checkout button (placeholder route).
- **Custom cursor (desktop only):** a small ink dot with a honey-gold ring. Over product cards it becomes a "Taste" pill, and over carousels "Drag". Keep it subtle; it must never hurt usability.
- **Footer:**
  - Night background with ivory text, an outlined honey-gold wordmark, and a single fine-line honeycomb geometry detail (not wallpaper).
  - A newsletter field with a bee that flies to the button on submit.
  - Link columns, socials, payment icons as placeholders, and a giant outlined brand wordmark at the bottom.

### Home
1. **Hero — "Liquid Gold, Slowly."**
   - A split editorial layout. On the left, the headline in Fraunces with a SplitText char reveal, a one-line subcopy, and two CTAs ("Shop all honeys", "Find your honey").
   - On the right, a **3D glass jar** (R3F, `MeshTransmissionMaterial` glass) filled with a viscous honey shader that sloshes gently with mouse movement. A wooden dipper above it drips a slow honey thread (shader or SVG path animation).
   - Floating hand-drawn flowers and a bee drift around it with parallax. A huge soft honey-mist sun-disc glows behind the jar.
   - **Fallback:** an SVG jar with an animated drip.
2. **Honey Drip transition.** The hero's bottom edge is a viscous honey drip SVG that stretches with scroll velocity (a MorphSVG/path-points animation) and pours into the next section.
3. **The Honey Spectrum** (signature section).
   - A pinned horizontal scroll of all 30+ honeys ordered from lightest to darkest by Pfund grade, as backlit jars on a shelf, set on the **night** dark section so each jar glows like stained glass.
   - A honey-glow light source moves along the shelf as the visitor scrolls, so the darker honeys reveal deep amber glows.
   - Hovering a jar lifts it and shows its name, flower, region and taste notes in a small card. Clicking opens the product.
   - A mini progress bar shows "Water White ← → Dark Amber".
4. **Find Your Flavour — interactive flavour wheel.**
   - A radial SVG wheel with six families: Floral, Fruity, Herbal, Woody, Warm & Spiced, Bold & Earthy.
   - Hover segments to expand them; select one to animate a curated grid of matching honeys beside the wheel using GSAP Flip.
   - The wheel rotates to centre the chosen segment.
5. **Bestsellers.** Editorial product cards with:
   - an arch image frame and the jar tinted by the honey's colour
   - name in Fraunces, taste notes, a size toggle, price, and a quick-add button
   - on hover, the jar rotates slightly, a honey "glint" sweeps across the glass, and the card's background glows with that honey's colour
5b. **Honey of the Month — the golden moment.** A full-bleed `--honey-gold` section, the boldest on the site.
   - A giant Fraunces headline in ink (e.g. "Litchi, *in season*") with SplitText chars rising.
   - One large featured jar with a slow rotating gold sheen. Taste notes sit in ink pills.
   - An "Add to cart" ink button and a mono "Limited batch · 240 jars" counter.
   - On scroll, the gold section's edges round inward (border-radius 0 → 48px) and it scales to 0.94 as the next section slides over it.
6. **From Flower to Jar — pinned story.**
   - Five steps: Bloom → Forage → Harvest → Strain (never heated) → Jar.
   - A hand-drawn bee flight path (DrawSVG) connects the steps as you scroll. Each step's illustration draws itself, with an oversized numeral and two lines of copy.
7. **Infusions & Combos.** An offset masonry layout of blends, with ingredient illustrations (cinnamon stick, ginger, turmeric root) that float in on scroll around each jar.
8. **Build Your Tasting Box.** A teaser for the box builder: an open kraft box with 3 or 6 empty hexagon slots. Visitors can drag jars into it on desktop, or tap to add on mobile, with a live price and a "Complete box" CTA.
9. **Honey Quiz teaser.** "Not sure where to start?" A 3-question quiz (How do you take it? Mild or bold? Floral or earthy?) that returns 3 recommended honeys with a short honey-gold sparkle.
10. **Our Beekeepers.** Portrait placeholders in arched frames, each with a name, region and quote. A slow embla carousel with a drag cursor.
11. **Reviews.** Large Fraunces italic quotes, a honey-gold star rating, and a reviewer name and city. The quotes crossfade with mask reveals.
12. **Journal / Recipes.** Three cards (e.g. "Honey & lemon tea, done right"). The image zooms inside its mask on hover.
13. **Trust strip.** Raw, unprocessed, lab-tested, sustainably sourced, free shipping. Custom line icons draw on reveal.
14. **Newsletter + footer.**

### Shop — `/shop`
- **Filter sidebar** (a drawer on mobile) with:
  - flavour family, floral source, texture, intensity slider, Pfund colour chips (actual honey colour swatches), region, use (tea, baking, wellness, gifting), and a price range
  - a result count and active filter chips with "clear all"
- **Sort options:** popular, price, lightest → darkest, mild → bold.
- **Grid behaviour:**
  - The grid re-orders with **GSAP Flip** when filters change: cards glide to their new positions, removed cards shrink away, and new ones grow in.
  - A grid/list view toggle.
  - Lazy-loaded, with infinite "Load more" (also reachable by keyboard).
- **Empty state:** a bee illustration with "No honeys match yet. Try loosening a filter."

### Product page — `/honey/:slug`
- **Gallery:** the jar image/illustration with an embla gallery and a zoom lens on hover. The background tint comes from the honey's Pfund colour.
- **Info column:**
  - name and floral source
  - rating with review count
  - a price that animates when the size changes
  - a size selector with pill buttons and a quantity stepper
  - an **Add to cart** button. On click, a jar thumbnail **flies along a curved path into the cart icon** and the cart bubble bounces.
- **Tasting profile:**
  - animated bars for sweetness, floral, intensity and aftertaste
  - three taste-note chips
  - texture and colour grade shown on a mini Pfund scale with a marker
- **Accordions:** origin story, harvest season, how to use, storage, and crystallisation explained ("it's a sign of real honey").
- **Additional sections:** "Pairs beautifully with" pairing cards, "Complete the box" upsell, reviews with a rating breakdown, and "You may also like".
- **Mobile:** a sticky add-to-cart bar that appears after scrolling past the main button.

### Other pages
- **Gift Boxes — `/gifts`:** a full builder (choose box size, add honeys, add a gift note) with a live preview of the box filling.
- **Honey Guide — `/guide`:** an interactive flavour wheel page, the Pfund colour explainer, and FAQs on crystallisation, raw vs processed, and storage.
- **Our Story — `/story`:** a pinned timeline, beekeeper portraits, a sustainability section with counters, and a map placeholder showing source regions with illustrated pins.
- **Journal — `/journal` + `/journal/:slug`:** recipe and article layouts.
- **Cart — `/cart`, Checkout — `/checkout`:** clean placeholder UI with no real payment.
- **Wishlist — `/wishlist`**, plus FAQ, Contact, Shipping and Privacy pages as placeholders.
- **404:** an empty honey jar with a bee looking inside it, and "This jar's empty. Let's find you a full one."

## 5. SECTION-TO-SECTION TRANSITION MAP

Each boundary gets its own deliberate transition, and no two adjacent ones are the same:

| Boundary | Transition |
|---|---|
| Hero → Spectrum | The one refined honey drip moment: a viscous drip edge that stretches with scroll velocity and "pours" into the next section |
| Spectrum → Flavour Wheel | The last (darkest) jar zooms and becomes the centre of the wheel (Flip) |
| Flavour Wheel → Bestsellers | Night to ivory transition: the dark section's golden light expands into a circle that becomes the ivory page, with cards rising on a staggered mask |
| Bestsellers → Honey of the Month | Golden flood: a honey-gold circle grows from the hovered or centre product card until it fills the screen |
| Honey of the Month → Flower to Jar | Arched window reveal: the next section appears through an arch shape that grows to full screen |
| Flower to Jar → Infusions | The bee's flight path continues across the boundary and leads the eye into the section |
| Infusions → Tasting Box | Ingredients fall into the open box (stagger with gravity ease) |
| Tasting Box → Quiz | Line-draw wipe: a single fine honey-gold line sweeps across and the section unfolds behind it |
| Quiz → Beekeepers | Parallax overlap: beekeepers slide over with rounded top corners |
| Beekeepers → Reviews | Large quote characters fade in from soft blur |
| Journal → Footer | Curtain reveal: the page lifts to expose the fixed night footer underneath |
| Route changes | Honey-coloured liquid wipe (SVG path morph from bottom), tinted by the honey's colour on product pages |

Every transition is scroll-scrubbed and reversible. Under `prefers-reduced-motion`, they become simple fades.

## 6. HOVER & MICRO-INTERACTION LIBRARY

Build these as reusable components:
- **HoneyButton:** a magnetic ink pill whose honey-gold fill rises from the bottom like liquid (wavy SVG top edge). The label rolls and turns ink, and a gold sheen sweeps across.
- **TasteCard:** the product card hover (jar tilt with `@use-gesture`, a glass glint sweep, a Pfund-colour glow, and quick-add sliding up).
- **DrawLink:** the underline draws in from the left and out to the right.
- **ArrowSwap** for "View all →" links.
- **SoftHeading:** the Fraunces `SOFT` and `wght` axes animate on hover.
- **ChipSelect:** filter chips that fill with honey colour when selected, with a tiny check that draws itself.
- **Quantity stepper:** numbers roll vertically.
- **Wishlist heart:** fills with a tiny honey-gold burst.
- **Toasts:** a tiny jar icon slides in with the message.
- **Accessibility:** every hover has a `:focus-visible` twin, and hover-only effects are disabled on touch devices.

## 7. MOTION PRINCIPLES

- Keep a central motion config in `src/lib/motion.ts`:
  - durations of 0.35 / 0.7 / 1.1s
  - eases: a custom **"honey"** CustomEase (slow start, thick viscous settle), `expo.out` for reveals, and `power3.inOut` for transitions
  - shared stagger values
- Motion should feel **viscous and warm**: things settle softly and never snap or bounce harshly.
- Choreograph reveals in order: label → headline → body → media. Use mask reveals, not plain fades.
- Animate only `transform`, `opacity` and `clip-path` (plus SVG attributes). Target 60fps.
- `gsap.matchMedia()` sets the motion level per device:
  - **Desktop:** full 3D, pinning and horizontal spectrum.
  - **Mobile:** a vertical spectrum (a swipe carousel), a static or lighter jar, and lighter effects.
- `prefers-reduced-motion` disables smooth scroll, parallax, scrub, 3D and drips, leaving gentle fades.

## 8. E-COMMERCE UX REQUIREMENTS

- Product cards and pages are fully usable without animation.
- Clear prices, sizes and stock badges ("Only 6 left", "Seasonal").
- Free-shipping progress shown in the cart.
- Cart and wishlist persist across reloads.
- Recently viewed products appear on the product page and in the cart.
- Breadcrumbs on shop and product pages.
- Forms have inline validation with friendly messages.
- Every interactive element is at least 44px tall on mobile, and the layout is designed mobile-first.

## 9. QUALITY BAR

- Pixel-perfect at 360, 390, 768, 1024, 1280, 1440 and 1920 widths.
- **Accessibility:**
  - WCAG 2.2 AA, semantic HTML, one `h1` per page, and a skip link
  - visible deep-amber focus rings and full keyboard support, including the mega menu, drawers, wheel, quiz and box builder
  - aria-live announcements for cart updates, and alt text on everything
- **Performance:**
  - LCP under 2.0s, CLS under 0.05, INP under 200ms
  - code-split per route, with R3F, the box builder and the quiz lazy-loaded
  - AVIF/WebP images, preloaded fonts, and a first-load JS target under 300KB gzipped
- **SEO:**
  - per-page titles, descriptions, canonicals, and Open Graph/Twitter images
  - JSON-LD for `Organization`, `Product` (with offers and aggregateRating), `BreadcrumbList`, `FAQPage` and `Recipe`
  - prerendered routes, `sitemap.xml` and `robots.txt`
- **Lighthouse:** Performance ≥ 90, Accessibility ≥ 95, Best Practices 100, SEO 100.
- **Code:** `src/components/{ui,sections,product,cart,illustrations,three}`, `src/pages`, `src/content`, `src/lib`, `src/store`, and `src/hooks`. TypeScript strict mode, with no copy hard-coded in components.

## 10. PREMIUM POLISH LAYER (do not skip)

### Cinematic first load (under 2.2s, once per session)
1. Ivory screen. A single honey drop falls from the top and lands, and the brand wordmark draws itself in ink (DrawSVG).
2. A thin gold progress line fills.
3. The wordmark lifts up into the header position (Flip).
4. Hero content reveals in sequence: sun-disc grows → jar fades up with its glass glint → headline chars rise → subcopy → CTAs → header links.

Return visits skip straight to the hero reveal (0.8s).

### Typography in motion
- Headlines reveal by line inside masks, with a slight `rotateX` (8° → 0) for depth.
- Italic emphasis words arrive 0.1s later than the rest, with a gold underline that draws after them.
- Large numbers (prices, counters, "240 jars") roll like an odometer.
- Fraunces `SOFT` / `wght` axes animate on hover, and very subtly with scroll velocity, so headings feel like warm honey.

### Image & media reveals
- Images reveal through clip-path (an arch growing from the bottom, or an inset closing to 0) while scaling 1.15 → 1 inside the mask.
- Parallax depth on lifestyle images (inner image moves at 0.85× scroll).
- Product jars float up with a soft shadow that "lands" a moment after the jar.
- One scroll-scrubbed video moment: honey pouring from a dipper (placeholder `.mp4` with a poster image), scrubbed frame by frame as the visitor scrolls the "From Flower to Jar" intro.

### Scroll feel
- Lenis tuned for weight: `lerp ≈ 0.09`, smooth wheel on, native touch on mobile.
- A scroll-velocity "viscosity" effect on product grids and the spectrum shelf: items lag slightly and settle, like moving through honey (max 6px offset).
- Pinned sections never exceed 2.5 screens of scroll, so the page never feels stuck.
- Section labels in the header subtly change to the current section name.

### Micro-details that read as luxury
- A gold sheen sweep across the primary button and jars on hover (once per hover, never looping).
- Prices use tabular numbers with a thin space before the currency symbol.
- Hairline dividers draw from the centre outward.
- The cart icon jar fills a little more with each item added (a tiny honey level in the icon).
- Custom text selection colour: honey-mist background with ink text.
- A thin custom scrollbar in ink.
- Favicon: a small gold honey drop.
- Empty states and the 404 page use the hand-drawn illustration style with one line of warm humour.

### Restraint rules (what keeps it premium)
- At most one "big" animation in view at a time. Supporting elements use quiet fades.
- No looping attention-seekers (except the slow hero jar and the announcement marquee).
- Every motion uses the shared "honey" ease, so the whole site feels like one hand made it.

## 11. ANTI-"AI-LOOK" CHECKLIST (verify before finishing)

- [ ] No generic centred hero with three feature cards underneath.
- [ ] No purple/blue gradients, glassmorphism overload, or emoji used as icons.
- [ ] No saturated-yellow backgrounds, honeycomb wallpaper, cartoon bees, or drips on every edge (one refined drip moment in the hero only).
- [ ] Honey colours appear only on honey; UI chrome uses ivory, oat, ink and honey gold per the 70/20/8/2 rule. No lemon yellow anywhere.
- [ ] No identical section layouts back to back.
- [ ] Original illustrations and a consistent stroke style across icons and drawings.
- [ ] Real-feeling copy everywhere. No lorem ipsum, and placeholders read like real text.
- [ ] Typographic details: italics with purpose, tabular prices, balanced headings.
- [ ] Texture and imperfection: grain, hand-drawn lines, organic shapes.
- [ ] Every animation has a reason (it tells the honey story or helps shopping).

## 12. SELF-REVIEW LOOP

1. Run the site, view every page at desktop and mobile widths, and test the full shopping flow: browse → filter → product → add to cart → build box → cart → checkout placeholder.
2. Score it honestly from 1–10 on Design, Usability, Creativity, Content and Mobile in `REVIEW.md`, listing what pulls each score down.
3. Fix the weakest areas and re-score. Repeat until every score is 8 or higher.

## 13. FINISH

1. `npm run build` passes with zero TypeScript or ESLint errors and no console errors.
2. Add `README.md` explaining:
   - how to run and build the site
   - how to add or edit a honey, combo or recipe in `src/content`
   - how to swap placeholder jars for real photos (drop in `/src/assets/products/<slug>.jpg` and set `image`)
   - how to change the brand name, colours and currency
   - how to deploy to Vercel or Netlify
3. Give me a summary of what you built, the libraries used and why, and a list of every placeholder to replace.

## ASSETS (optional now, replace later)

```
./assets/logo.svg             → brand logo (placeholder bee wordmark is generated if missing)
./assets/products/<slug>.jpg  → product photos, square, shot on ivory/oat surfaces, warm natural light, 45° angle
./assets/beekeepers/*.jpg     → portraits
./assets/lifestyle/*.jpg      → apiary, flowers, pouring honey shots
./content.md                  → real brand name, prices, story, contact details
```

If an asset is missing, use the generated SVG jars, illustrations and placeholders. Never block on missing assets.
