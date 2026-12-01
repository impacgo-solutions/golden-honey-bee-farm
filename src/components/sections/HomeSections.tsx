import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '@/content/brand'
import { bySlug, products, type Product } from '@/content/products'
import { reviews } from '@/content/reviews'
import { gsap, Flip, useGSAP, prefersReducedMotion } from '@/lib/motion'
import { shot } from '@/lib/shots'
import { cn } from '@/lib/format'
import { Hexagon } from '@/components/ui/Hexagon'
import { Icon, type IconName } from '@/components/illustrations/Icons'
import { Botanical } from '@/components/illustrations/Botanicals'
import { HoneycombLines } from '@/components/illustrations/Bee'
import { Stars, CountUp } from '@/components/ui/Controls'
import { Reveal } from '@/components/ui/Text'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductImage } from '@/components/product/ProductImage'
import founder from '@/assets/brand/founder.png'

/** Small script-style kicker + bold headline, used by every section */
export function Heading({ kicker, title, intro, center, light }: { kicker: string; title: string; intro?: string; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={cn(center && 'mx-auto text-center')}>
      <p className={cn('display text-[1.35rem] italic', light ? 'text-ink' : 'text-amber')} style={{ fontVariationSettings: "'opsz' 72, 'SOFT' 100, 'WONK' 1" }}>{kicker}</p>
      <h2 className={cn('mt-2 text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink', center && 'mx-auto max-w-[18ch]')}>{title}</h2>
      {intro && <p className={cn('mt-4 max-w-xl text-lg text-ink-soft', center && 'mx-auto')}>{intro}</p>}
    </Reveal>
  )
}

function Cta({ to, children, variant = 'ink' }: { to: string; children: React.ReactNode; variant?: 'ink' | 'gold' | 'outline' }) {
  return (
    <Link
      to={to}
      className={cn(
        'sheen group inline-flex min-h-13 items-center gap-2.5 rounded-full px-7 py-3.5 font-medium transition-all duration-300 hover:-translate-y-0.5',
        variant === 'ink' && 'bg-ink text-ivory shadow-[0_12px_26px_-10px_rgba(23,19,12,.5)] hover:bg-[#2a2216]',
        variant === 'gold' && 'bg-gold text-ink hover:bg-glow',
        variant === 'outline' && 'border border-ink/80 text-ink hover:bg-ink hover:text-ivory',
      )}
    >
      {children} <Icon name="arrowRight" size={17} className="transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

/** "Delicious & pure" — text + honey pour in a hexagon (from the reference) */
export function FeatureHex() {
  const pour = shot('pour')
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.from(q('.fx-hex'), { scale: 0.85, rotate: -8, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } })
      gsap.to(q('.fx-img'), { yPercent: -6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )
  return (
    <section ref={root} className="relative overflow-hidden bg-ivory pb-16 pt-[calc(clamp(70px,13vw,200px)+2rem)] lg:pb-32" data-section="Our honey">
      <div className="pointer-events-none absolute -left-6 bottom-10 w-28 text-amber/50" aria-hidden><Botanical name="sunflower" /></div>
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:col-start-2">
          <Heading kicker="Delicious & pure" title="Honey exactly as the bees made it." intro={brand.about.short} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {['Never heated or blended', 'From our own hives', 'No sugar, no syrup', 'Packed by hand in Biccavolu'].map((t) => (
              <li key={t} className="flex items-center gap-3 font-medium"><span className="grid h-7 w-7 place-items-center rounded-full bg-mist text-amber"><Icon name="check" size={15} strokeWidth={2.2} /></span>{t}</li>
            ))}
          </ul>
          <div className="mt-10"><Cta to="/shop">Shop Now</Cta></div>
        </div>
        <div className="relative lg:col-span-4 lg:col-start-8">
          <Hexagon className="fx-hex mx-auto w-full max-w-[440px]">
            <div className="absolute inset-0" style={{ background: 'radial-gradient(70% 60% at 50% 60%, #FFE6A0, #F6C451 55%, #E8A11C)' }} />
            {pour ? <img src={pour} alt="Honey pouring from a wooden dipper into a jar" loading="lazy" className="fx-img absolute inset-x-[8%] -bottom-[4%] top-[2%] h-[106%] w-[84%] object-contain" /> : null}
          </Hexagon>
          <div className="absolute -bottom-6 -left-4 hidden w-40 sm:block" aria-hidden>
            <Hexagon className="w-full"><div className="absolute inset-0 bg-ivory" />{shot('comb') && <img src={shot('comb')} alt="" className="absolute inset-[8%] h-[84%] w-[84%] object-contain" />}</Hexagon>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TrustRow() {
  return (
    <section className="bg-ivory pb-20" aria-label="Our promises">
      <ul className="container-x grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {brand.trust.map((t, i) => (
          <Reveal as="li" key={t.title} delay={i * 0.06} className="flex flex-col items-center rounded-[20px] bg-white p-4 text-center sm:p-6 shadow-[0_8px_24px_-14px_rgba(90,60,10,.25)]">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mist text-amber"><Icon name={t.icon as IconName} size={26} strokeWidth={1.4} /></span>
            <p className="mt-4 font-semibold leading-tight">{t.title}</p>
            <p className="mt-1 text-sm text-ink-soft">{t.body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

const TABS: Array<{ id: string; label: string; filter: (p: Product) => boolean }> = [
  { id: 'best', label: 'Bestsellers', filter: (p) => p.status === 'confirmed' || p.badges.includes('Bestseller') },
  { id: 'single', label: 'Single-flower', filter: (p) => p.kind === 'honey' && p.status === 'demo' },
  { id: 'infusion', label: 'Infusions', filter: (p) => p.kind === 'infusion' },
  { id: 'gift', label: 'Gift boxes', filter: (p) => p.kind === 'gift' },
]

export function ShopPreview() {
  const [tab, setTab] = useState(TABS[0].id)
  const grid = useRef<HTMLDivElement>(null)
  const items = useMemo(() => { const all = products.filter(TABS.find((t) => t.id === tab)!.filter); return all.slice(0, all.length >= 8 ? 8 : Math.max(3, Math.min(4, all.length))) }, [tab])
  const choose = (id: string) => {
    if (id === tab) return
    const state = grid.current && !prefersReducedMotion() ? Flip.getState(grid.current.children) : null
    setTab(id)
    requestAnimationFrame(() => {
      if (state && grid.current) Flip.from(state, { targets: grid.current.children, duration: 0.7, ease: 'honey', absolute: true, onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05 }), onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3 }) })
    })
  }
  return (
    <section className="relative bg-[#FFF8E8] py-16 lg:py-32" data-section="Shop">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Heading kicker="Our honey" title="Pick your jar of gold." />
          <div className="-mx-[var(--gutter)] flex w-[calc(100%+2*var(--gutter))] gap-2 overflow-x-auto px-[var(--gutter)] no-scrollbar sm:mx-0 sm:w-auto sm:flex-wrap sm:px-0" role="tablist" aria-label="Product categories">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => choose(t.id)} className={cn('min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-all duration-300', tab === t.id ? 'bg-ink text-ivory shadow-md' : 'bg-white text-ink hover:bg-mist')}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div ref={grid} className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
          {items.map((p, i) => <div key={p.slug} data-flip-id={`sp-${p.slug}`}><ProductCard p={p} priority={i < 4} /></div>)}
        </div>
        <div className="mt-14 text-center"><Cta to="/shop" variant="outline">View all honeys</Cta></div>
      </div>
    </section>
  )
}

/** Golden band: honey of the month */
export function MonthBand() {
  const p = bySlug('litchi-honey')!
  return (
    <section className="relative overflow-hidden py-24 lg:py-28" style={{ background: 'linear-gradient(120deg, #F8C94E, #EBA41D)' }} data-section="Honey of the month">
      <HoneycombLines className="pointer-events-none absolute -right-10 -top-6 w-[460px] text-white/25" cols={6} rows={5} />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-12">
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <div aria-hidden className="absolute inset-[10%] rounded-full bg-white/50 blur-3xl" />
          <ProductImage p={p} className="relative mx-auto h-[min(460px,70vw)] w-auto drop-shadow-[0_30px_40px_rgba(120,60,0,.3)]" />
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <Heading kicker="Honey of the month" title="Litchi blossom, in season." light />
          <p className="mt-5 max-w-lg text-lg text-ink/80">For a few short weeks each spring, bees work the litchi orchards. The honey smells of the fruit before it reaches your tongue — rose water, lime zest, summer.</p>
          <ul className="mt-6 flex flex-wrap gap-2">{p.tasteNotes.map((t) => <li key={t} className="rounded-full bg-white/40 px-4 py-2 text-sm font-medium">{t}</li>)}</ul>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Cta to={`/honey/${p.slug}`}>Shop Litchi</Cta>
            <p className="label text-ink/80">Limited batch · <CountUp to={240} /> jars</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const STEPS: Array<{ icon: IconName; title: string; body: string }> = [
  { icon: 'leaf', title: 'Ethical hives', body: 'Our bees forage on wildflowers and forest blooms.' },
  { icon: 'hive', title: 'Careful harvest', body: 'Frames are collected only when the honey is ripe.' },
  { icon: 'drop', title: 'Raw & pure', body: 'Strained, never heated or blended.' },
  { icon: 'truck', title: 'Packed for you', body: 'Sealed in hygienic jars and shipped to your door.' },
]

export function HiveToHome() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.fromTo(q('.hth-line'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'center 50%', scrub: true } })
      gsap.from(q('.hth-step'), { y: 40, opacity: 0, duration: 1, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } })
    },
    { scope: root },
  )
  return (
    <section ref={root} className="bg-ivory py-16 lg:py-32" data-section="Hive to home">
      <div className="container-x">
        <Heading kicker="From hive to home" title="Four simple steps. Nothing added." center />
        <ol className="relative mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 lg:grid-cols-4">
          <div aria-hidden className="hth-line absolute left-[12%] right-[12%] top-12 hidden h-0.5 origin-left bg-[repeating-linear-gradient(90deg,var(--honey-gold)_0_10px,transparent_10px_18px)] lg:block" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="hth-step relative flex flex-col items-center text-center">
              <Hexagon pointy className="w-20 sm:w-24" border>
                <div className="absolute inset-0 grid place-items-center bg-white text-amber"><Icon name={s.icon} size={34} strokeWidth={1.3} /></div>
              </Hexagon>
              <span className="label mt-5 text-amber">Step {i + 1}</span>
              <p className="mt-2 text-lg font-semibold sm:text-xl">{s.title}</p>
              <p className="mt-1 max-w-[16rem] text-sm text-ink-soft sm:text-base">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function FounderHex() {
  return (
    <section className="relative overflow-hidden bg-[#FFF8E8] py-16 lg:py-32" data-section="Our story">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <Hexagon pointy className="mx-auto w-full max-w-[400px]">
            <img src={founder} alt={`${brand.founder.name}, founder of ${brand.name}`} loading="lazy" className="h-full w-full object-cover object-top" style={{ filter: 'saturate(.95) contrast(1.03)' }} />
          </Hexagon>
          <div className="absolute bottom-6 right-4 rounded-2xl bg-white px-5 py-4 shadow-lg sm:right-10">
            <p className="text-3xl font-semibold"><CountUp to={50} /> → today</p>
            <p className="text-sm text-ink-soft">bee boxes in 2019</p>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Heading kicker="Meet the founder" title="It began with fifty bee boxes." />
          <blockquote className="display mt-7 border-l-4 border-gold pl-6 text-[1.6rem] italic leading-snug" style={{ fontVariationSettings: "'opsz' 72, 'SOFT' 100" }}>“{brand.founder.quote}”</blockquote>
          <p className="mt-3 pl-7 font-semibold">{brand.founder.name} <span className="font-normal text-ink-soft">· Founder</span></p>
          <p className="mt-7 max-w-xl text-lg text-ink-soft">{brand.about.long[0]} {brand.about.long[2]}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Cta to="/story">Read our story</Cta>
            <a href={brand.contact.phoneHrefs[0]} className="inline-flex min-h-13 items-center gap-2.5 rounded-full border border-ink/80 px-7 py-3.5 font-medium transition-colors hover:bg-ink hover:text-ivory"><Icon name="phone" size={17} /> {brand.contact.phones[0]}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function GiftBanner() {
  const p = bySlug('golden-trio-gift-box')!
  return (
    <section className="bg-ivory py-20">
      <div className="container-x">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-[28px] bg-ink px-6 py-10 text-ivory sm:px-14 lg:grid-cols-2 lg:py-6">
          <HoneycombLines className="pointer-events-none absolute -left-10 -top-10 w-[380px] text-gold/15" cols={6} rows={4} />
          <div className="relative">
            <p className="display text-[1.35rem] italic text-glow">Festive gifting</p>
            <h2 className="mt-2 text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">The Golden Trio gift box</h2>
            <p className="mt-4 max-w-md text-ivory/75">Forest, farm and multiflora honey in one festive pack — or build your own box with a handwritten note.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Cta to={`/honey/${p.slug}`} variant="gold">Shop the trio · ₹ 799</Cta>
              <Link to="/gifts" className="inline-flex min-h-13 items-center rounded-full border border-ivory/40 px-7 py-3.5 font-medium transition-colors hover:bg-ivory hover:text-ink">Build your own box</Link>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden className="absolute inset-[15%] rounded-full bg-gold/40 blur-3xl" />
            <ProductImage p={p} className="relative mx-auto h-[240px] w-auto sm:h-[360px]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function ReviewCards() {
  return (
    <section className="bg-[#FFF8E8] py-16 lg:py-32" data-section="Reviews">
      <div className="container-x">
        <Heading kicker="Kind words" title="Loved by families across India." center />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {reviews.slice(0, 3).map((r, i) => {
            const p = bySlug(r.product)
            return (
              <Reveal as="li" key={r.name} delay={i * 0.1} className="flex flex-col rounded-[24px] bg-white p-8 shadow-[0_10px_30px_-14px_rgba(90,60,10,.25)]">
                <Stars rating={r.rating} size={16} />
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed">“{r.quote}”</blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-hairline pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-mist font-semibold text-amber">{r.name[0]}</span>
                  <div className="flex-1"><p className="font-semibold">{r.name}</p><p className="text-sm text-ink-soft">{r.city}</p></div>
                  {p && <Link to={`/honey/${p.slug}`} className="h-12 w-10" aria-label={p.name}><ProductImage p={p} className="h-full w-full" /></Link>}
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
