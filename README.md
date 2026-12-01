# Golden Honey Bee Farm — website

A premium, light-themed honey store for **Golden Honey Bee Farm** (Biccavolu, East Godavari, Andhra Pradesh). It follows the *Ivory & Honey Gold* art direction in `HONEY_WEBSITE_PROMPT.md` and uses the real brand facts from the client brief and the founder's visiting card.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into /dist
npm run preview    # serve the production build on :4173
npm run lint
```

Add `?jar3d=1` to the URL to force the 3D hero jar on any device, for QA. Normally it loads only on desktop GPUs that `detect-gpu` rates tier 2 or higher. Every other device gets the SVG jar.

## Where things live

```
src/
  content/      ← all words, prices and data (edit here, not in components)
    brand.ts      name, founder, phones, WhatsApp, email, address, socials, FSSAI, timeline, trust badges
    products.ts   43 products (3 confirmed + demo range), Pfund grades, flavour families, B2B supplies
    combos.ts     tasting-box sizes and pricing rules
    copy.ts       every home-page section's label / headline / intro
    beekeepers.ts, reviews.ts, recipes.ts, faq.ts
  components/
    layout/       header + mega menu, search overlay (/ or Ctrl+K), loader, route wipe, cursor, footer
    sections/     home sections (Hero, HoneyDrip, Spectrum, FlavourWheel, Bestsellers, HoneyOfMonth, FlowerToJar, …)
    product/      ProductCard (TasteCard), BoxBuilder, gallery / tasting profile / accordions
    cart/         CartDrawer + shared cart parts (free-shipping bar, upsell, WhatsApp order)
    illustrations/ Jar (placeholder art), 30 hand-drawn botanicals & ingredients, bee, icons
    three/        HeroJar3D (React Three Fiber, lazy-loaded)
    ui/           HoneyButton, DrawLink, ArrowLink, Chip, Odometer, QuantityStepper, WishlistHeart, forms…
  lib/          motion.ts (GSAP + "honey" ease), scroll.ts (Lenis), seo.tsx (meta + JSON-LD), search.ts (Fuse)
  store/        Zustand: cart, wishlist, recently viewed, UI (persisted, storage wrapped in try/catch)
  pages/        Home, Shop, Product, Gifts, Guide, Story, Journal, Article, Wholesale, Contact, Cart, Checkout, Wishlist, FAQ, Shipping, Privacy, 404
```

## Common edits

**Add or edit a honey.** Add an entry to `src/content/products.ts` using the `honey({...})` helper. `pfundGrade` sets the jar tint, `flavourFamily` places it on the wheel and in filters, and `sizes` are `{ grams, price }`. It appears automatically in the shop, search, spectrum, sitemap and its own page at `/honey/<slug>`.

**Combos and gift boxes.** Use the same file with `kind: 'infusion'` or `kind: 'gift'`. Add `ingredients: ['ginger', 'lemon']` for the floating illustrations (names are listed in `Botanicals.tsx`).

**Recipes and journal.** Edit `src/content/recipes.ts`. Recipes get `Recipe` JSON-LD automatically.

**Real product photos.** Drop the photo into `src/assets/products/<slug>.jpg`, set `image: '<slug>.jpg'` on the product, and render it in `ProductCard` / `Gallery` where `<Jar …/>` is used today. The jar SVG is the fallback.

**Brand name, contacts, currency, free-shipping threshold.** Edit `src/content/brand.ts`.

**Colours.** The tokens are at the top of `src/styles/index.css`. Palette B ("Lapis & Saffron") is already built: set `<html data-theme="lapis">` in `index.html`.

**Fonts.** Fraunces Variable comes from `@fontsource-variable/fraunces`. General Sans is self-hosted in `public/fonts`.

## Deploy

**Vercel:** import the repo. Framework is Vite, build command `npm run build`, output directory `dist`. Add a rewrite of `/(.*)` to `/index.html` for client routing.

**Netlify:** build command `npm run build`, publish directory `dist`. Add `public/_redirects` containing `/*  /index.html  200`.

Before launch, change `siteUrl` in `brand.ts`, `SITE` in `vite.config.ts` and the URL in `public/robots.txt` to the final domain.

## Placeholders to replace before launch

Every one is marked `// TODO: replace` in the code.

- **Prices.** All prices are demo INR values. The confirmed ones come from the brief's demo table.
- **Product range.** Only Raw Wild Forest Honey, Pure Natural Honey, Multiflora and Honey Bee Supplies are confirmed. The other honeys, infusions and boxes are a demo range.
- **Photos.** There are no packshots yet, so jars are SVG / 3D. The logo and founder portrait are crops from the expo panel; ask for originals.
- **Claims.** "Never heated", "moves hives with the seasons" and the founder quote are drafts that need client approval.
- **Reviews.** Testimonials and rating counts are placeholders.
- **Team.** Beekeeper team cards are role placeholders; only the founder is real.
- **Licence.** The FSSAI licence number.
- **Contact.** Confirm which number takes WhatsApp orders (set to +91 89855 54567), and the business hours.
- **Forms.** The newsletter, contact and wholesale forms and checkout aren't connected to a backend. The WhatsApp order hand-off works.
- **Instagram.** The feed tiles are illustrated. Connect the live feed later.
- **Domain.** `goldenhoneybeefarm.in` is assumed.
