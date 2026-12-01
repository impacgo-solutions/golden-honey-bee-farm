import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { brand } from '@/content/brand'
import { reviews } from '@/content/reviews'
import { bySlug, minPrice, pfundHex, products, type Product as P } from '@/content/products'
import { formatGrams, formatPrice, whatsappLink } from '@/lib/format'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useAddToCart } from '@/hooks/useAddToCart'
import { useRecent } from '@/store'
import { Breadcrumbs, Price, QuantityStepper, Stars, WishlistHeart } from '@/components/ui/Controls'
import { HoneyButton, ArrowLink } from '@/components/ui/Buttons'
import { SectionHeader, Stagger } from '@/components/ui/Text'
import { Gallery, PfundScale, ProductAccordions, RatingBreakdown, TastingProfile, familyLabel } from '@/components/product/ProductParts'
import { ProductCard } from '@/components/product/ProductCard'
import { Icon } from '@/components/illustrations/Icons'
import NotFound from './NotFound'
import { ProductImage } from '@/components/product/ProductImage'

function Related({ title, label, items }: { title: string; label: string; items: P[] }) {
  if (!items.length) return null
  return (
    <section className="section-y border-t border-hairline">
      <div className="container-x">
        <SectionHeader label={label} headline={title} />
        <Stagger className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <div key={p.slug} data-stagger><ProductCard p={p} /></div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export default function Product() {
  const { slug = '' } = useParams()
  const p = bySlug(slug)
  const [grams, setGrams] = useState(p?.sizes[0].grams ?? 0)
  const [qty, setQty] = useState(1)
  const [sticky, setSticky] = useState(false)
  const addBtn = useRef<HTMLButtonElement>(null)
  const add = useAddToCart()
  const recent = useRecent()

  useEffect(() => {
    if (!p) return
    setGrams(p.sizes[0].grams)
    setQty(1)
    recent.push(p.slug)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  useEffect(() => {
    const el = addBtn.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(el)
    return () => io.disconnect()
  }, [slug])

  if (!p) return <NotFound />
  const size = p.sizes.find((s) => s.grams === grams) ?? p.sizes[0]
  const tint = pfundHex(p)
  const pairs = products.filter((x) => x.slug !== p.slug && (x.kind === 'infusion' ? p.kind !== 'infusion' : x.flavourFamily === p.flavourFamily)).slice(0, 4)
  const also = products.filter((x) => x.slug !== p.slug && x.kind === p.kind && Math.abs(x.intensity - p.intensity) <= 1 && !pairs.includes(x)).slice(0, 4)
  const recentItems = recent.slugs.filter((s) => s !== p.slug).map((s) => bySlug(s)).filter(Boolean).slice(0, 4) as P[]
  const review = reviews.find((r) => r.product === p.slug) ?? reviews[0]
  const doAdd = () => add(p, size.grams, qty, addBtn.current)

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: p.story,
      brand: { '@type': 'Brand', name: brand.name },
      sku: p.slug,
      category: 'Honey',
      image: `${brand.siteUrl}/og-logo.png`,
      aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviewCount },
      offers: p.sizes.filter((s) => s.price).map((s) => ({ '@type': 'Offer', priceCurrency: 'INR', price: s.price, availability: 'https://schema.org/InStock', url: `${brand.siteUrl}/honey/${p.slug}`, name: s.label ?? formatGrams(s.grams) })),
    },
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, { name: p.name, path: `/honey/${p.slug}` }]),
  ]

  return (
    <>
      <Seo title={`${p.name} — raw ${p.kind === 'honey' ? 'honey' : p.kind}`} description={`${p.story} ${p.tasteNotes.join(', ')}. From ${formatPrice(minPrice(p))}.`} path={`/honey/${p.slug}`} jsonLd={ld} />
      <div className="relative" style={{ background: `linear-gradient(180deg, ${tint}22, transparent 520px)` }}>
        <div className="container-x pt-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, { label: p.kind === 'gift' ? 'Gift boxes' : familyLabel(p), to: p.kind === 'gift' ? '/gifts' : `/shop?family=${p.flavourFamily}` }, { label: p.name }]} />
        </div>
        <section className="container-x grid gap-12 pb-[var(--section-y)] pt-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)]"><Gallery p={p} /></div>
          </div>
          <div className="lg:col-span-6 lg:pt-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="label text-amber">{p.floralSource}{p.status === 'confirmed' ? ' · From our own hives' : ''}</p>
                <h1 className="display mt-3 text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.95]">{p.name}</h1>
              </div>
              <WishlistHeart slug={p.slug} name={p.name} className="mt-2 shrink-0 border border-hairline" />
            </div>
            <a href="#reviews" className="mt-4 inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink">
              <Stars rating={p.rating} /> {p.rating} · {p.reviewCount} reviews
            </a>
            <p className="prose-w mt-6 text-lg text-ink-soft">{p.story}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.tasteNotes.map((t) => <li key={t} className="rounded-full border border-hairline bg-ivory px-4 py-2 text-sm">{t}</li>)}
            </ul>

            <div className="mt-10 border-t border-hairline pt-8">
              <div className="flex items-baseline justify-between">
                <Price value={size.price ? size.price * qty : null} className="text-5xl font-medium tracking-tight" />
                {p.stock && p.stock < 12 ? <span className="label rounded-full bg-rose px-3 py-1.5 text-ink">Only {p.stock} left</span> : <span className="label flex items-center gap-2 text-ink-soft"><span className="h-2 w-2 rounded-full bg-sage" /> In stock · ships in 24 h</span>}
              </div>
              <p className="label mt-6 text-ink">Size</p>
              <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
                {p.sizes.map((s) => (
                  <button key={s.grams} role="radio" aria-checked={s.grams === grams} onClick={() => setGrams(s.grams)} className={`min-h-12 rounded-full border px-5 text-sm font-medium transition-all duration-300 ${s.grams === grams ? 'border-ink bg-ink text-ivory' : 'border-hairline hover:border-ink'}`}>
                    {s.label ?? formatGrams(s.grams)} <span className="price ml-1 opacity-70">{formatPrice(s.price)}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <QuantityStepper value={qty} onChange={setQty} />
                <HoneyButton ref={addBtn} onClick={doAdd} className="flex-1" icon>Add to basket</HoneyButton>
              </div>
              <a href={whatsappLink(`Hello! I'd like to order ${p.name} (${size.label ?? formatGrams(size.grams)}) × ${qty}.`)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ink/30 text-sm font-medium transition-colors hover:bg-mist">
                <Icon name="whatsapp" size={18} /> Or order on WhatsApp
              </a>
              <ul className="mt-6 grid grid-cols-3 gap-3 text-center text-xs text-ink-soft">
                <li className="flex flex-col items-center gap-2 rounded-[12px] bg-oat p-3"><Icon name="drop" /> Raw & unheated</li>
                <li className="flex flex-col items-center gap-2 rounded-[12px] bg-oat p-3"><Icon name="truck" /> Free over {formatPrice(brand.freeShippingThreshold)}</li>
                <li className="flex flex-col items-center gap-2 rounded-[12px] bg-oat p-3"><Icon name="shield" /> No added sugar</li>
              </ul>
            </div>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div>
                <p className="label mb-5 text-amber">Tasting profile</p>
                <TastingProfile p={p} />
              </div>
              <div>
                <p className="label mb-5 text-amber">Colour grade</p>
                <PfundScale p={p} />
                <p className="mt-4 text-sm text-ink-soft">Region: <span className="text-ink">{p.region}</span><br />Season: <span className="text-ink">{p.season}</span></p>
              </div>
            </div>

            <div className="mt-12"><ProductAccordions p={p} /></div>
          </div>
        </section>
      </div>

      <section className="bg-oat section-y">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader label="Complete the box" headline="Taste it beside *two* others." intro="Build a tasting trio with this honey and two you’ve never tried." />
            <ArrowLink to="/gifts" className="mt-8">Build a tasting box</ArrowLink>
          </div>
          <div className="flex items-end justify-center gap-6 lg:col-span-6 lg:col-start-7">
            {[p, ...pairs.slice(0, 2)].map((x, i) => (
              <Link key={x.slug} to={`/honey/${x.slug}`} className="group flex flex-col items-center" style={{ marginBottom: i === 0 ? 30 : 0 }}>
                <span className="relative h-40 w-28 sm:h-52 sm:w-36"><span className="absolute inset-0 rounded-full blur-2xl" style={{ background: pfundHex(x), opacity: 0.4 }} /><ProductImage p={x} className="relative h-full w-full transition-transform duration-700 group-hover:-translate-y-2" /></span>
                <span className="mt-3 font-display text-lg">{x.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Related label="Pairs beautifully with" title="Good *company* for this jar." items={pairs} />

      <section id="reviews" className="section-y border-t border-hairline">
        <div className="container-x">
          <SectionHeader label="Reviews" headline="What families *say*." />
          <div className="mt-12"><RatingBreakdown p={p} /></div>
          <figure className="mt-14 rounded-[16px] bg-oat p-8 lg:p-12">
            <Stars rating={5} />
            <blockquote className="display mt-4 text-2xl italic leading-snug lg:text-3xl">“{review.quote}”</blockquote>
            <figcaption className="label mt-6 text-ink-soft">{review.name} · {review.city}</figcaption>
          </figure>
        </div>
      </section>

      <Related label="You may also like" title="More honeys like *this*." items={also} />
      {recentItems.length > 0 && <Related label="Recently viewed" title="Pick up where you *left* off." items={recentItems} />}

      {/* mobile sticky add-to-cart */}
      <AnimatePresence>
        {sticky && (
          <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.5, ease: [0.22, 0.9, 0.25, 1] }} className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-hairline bg-ivory/95 px-4 py-3 backdrop-blur-xl lg:hidden">
            <span className="h-12 w-9 shrink-0"><ProductImage p={p} className="h-full w-full" /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-lg leading-tight">{p.name}</p>
              <p className="price text-sm text-ink-soft">{size.label ?? formatGrams(size.grams)} · {formatPrice(size.price)}</p>
            </div>
            <button onClick={doAdd} className="min-h-12 rounded-full bg-ink px-5 font-medium text-ivory">Add</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
