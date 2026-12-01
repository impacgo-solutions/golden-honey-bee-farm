import { useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { brand } from '@/content/brand'
import { copy } from '@/content/copy'
import { keepers, type Keeper } from '@/content/beekeepers'
import { reviews } from '@/content/reviews'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/format'
import { Botanical, type BotanicalName } from '@/components/illustrations/Botanicals'
import { Icon } from '@/components/illustrations/Icons'
import { CountUp, Stars } from '@/components/ui/Controls'
import { Emph, Reveal, SectionHeader, SectionLabel, RevealHeading } from '@/components/ui/Text'
import { HoneyLink } from '@/components/ui/Buttons'
import founder from '@/assets/brand/founder.png'

/** Arched portrait with a warm duotone so the expo-panel crop sits in the palette */
export function ArchPortrait({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return
      const img = ref.current.querySelector('img')
      gsap.fromTo(ref.current, { clipPath: 'inset(100% 0 0 0 round 999px 999px 16px 16px)' }, { clipPath: 'inset(0% 0 0 0 round 999px 999px 16px 16px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
      gsap.to(img, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className={cn('arch relative overflow-hidden bg-oat', className)}>
      <img src={src} alt={alt} loading="lazy" className="h-[112%] w-full object-cover object-top" style={{ filter: 'sepia(.28) saturate(.9) contrast(1.04) brightness(1.03)' }} />
      <div className="pointer-events-none absolute inset-0 mix-blend-multiply" style={{ background: 'linear-gradient(180deg, rgba(246,227,176,.25), rgba(224,162,27,.12))' }} />
    </div>
  )
}

export function FounderStory() {
  return (
    <section className="section-y relative overflow-hidden bg-ivory" data-section="Our story" aria-labelledby="founder-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <ArchPortrait src={founder} alt={`${brand.founder.name}, founder of ${brand.name}`} className="aspect-[4/5] w-full max-w-[400px]" />
          <div className="absolute -right-4 bottom-10 hidden w-28 text-ink/70 lg:block" aria-hidden><Botanical name="karanj" /></div>
          <p className="label mt-4 text-ink-soft">{brand.founder.name} · {brand.founder.role}</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal><SectionLabel>{copy.founder.label}</SectionLabel></Reveal>
          <RevealHeading id="founder-title" text={copy.founder.headline} className="mt-5 text-section" />
          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-gold pl-6 font-display text-2xl italic leading-snug" style={{ fontVariationSettings: "'opsz' 72, 'SOFT' 100" }}>
              “{brand.founder.quote}”
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="prose-w mt-8 text-lg text-ink-soft">{brand.about.short}</p>
          </Reveal>
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {brand.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-2 border-t border-hairline pt-4">
                <dt className="label text-ink-soft">{s.label}</dt>
                <dd className="display text-4xl"><CountUp to={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
          </dl>
          <Reveal delay={0.1} className="mt-10">
            <HoneyLink to="/story" icon>{copy.founder.cta}</HoneyLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const KEEPER_ART: Record<NonNullable<Keeper['art']>, BotanicalName> = { forest: 'neem', delta: 'sunflower', jar: 'strainer', hive: 'hive' }

export function KeeperCard({ k }: { k: Keeper }) {
  return (
    <figure className="flex h-full flex-col">
      <div className="arch relative aspect-[4/5] overflow-hidden bg-oat">
        {k.photo ? (
          <img src={k.photo} alt={k.name} loading="lazy" className="h-full w-full object-cover object-top" style={{ filter: 'sepia(.28) saturate(.9)' }} />
        ) : (
          <div className="grid h-full place-items-center bg-mist/60">
            <div className="w-1/2 text-ink/80"><Botanical name={KEEPER_ART[k.art ?? 'hive']} /></div>
            <span className="label absolute bottom-6 text-ink-soft">Portrait coming soon</span>
          </div>
        )}
      </div>
      <figcaption className="mt-5">
        <p className="label text-amber">{k.role} · {k.region}</p>
        <p className="display mt-2 text-2xl">{k.name}</p>
        <blockquote className="mt-3 text-ink-soft">“{k.quote}”</blockquote>
      </figcaption>
    </figure>
  )
}

/** Quiz → Beekeepers: parallax overlap, sliding over with rounded top corners */
export function Beekeepers() {
  const [ref, api] = useEmblaCarousel({ align: 'start', loop: false, dragFree: true })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!api) return
    const on = () => { setCanPrev(api.canScrollPrev()); setCanNext(api.canScrollNext()) }
    api.on('select', on).on('reInit', on).on('scroll', on)
    on()
  }, [api])
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(root.current, { yPercent: 8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 40%', scrub: true } })
    },
    { scope: root },
  )
  const team = keepers.filter((k) => !k.real)
  return (
    <section ref={root} className="section-y relative z-10 -mt-16 rounded-t-[48px] bg-ivory shadow-[0_-30px_60px_-30px_rgba(23,19,12,.25)]" data-section="Beekeepers" aria-labelledby="keepers-title">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader id="keepers-title" label={copy.keepers.label} headline={copy.keepers.headline} intro={copy.keepers.intro} />
          <div className="flex gap-2">
            <button onClick={() => api?.scrollPrev()} disabled={!canPrev} className="grid h-12 w-12 place-items-center rounded-full border border-ink/30 transition-colors hover:bg-ink hover:text-ivory disabled:opacity-30" aria-label="Previous beekeeper"><Icon name="arrowLeft" /></button>
            <button onClick={() => api?.scrollNext()} disabled={!canNext} className="grid h-12 w-12 place-items-center rounded-full border border-ink/30 transition-colors hover:bg-ink hover:text-ivory disabled:opacity-30" aria-label="Next beekeeper"><Icon name="arrowRight" /></button>
          </div>
        </div>
      </div>
      <div className="mt-14 overflow-hidden pl-[max(var(--gutter),calc((100vw-1440px)/2+var(--gutter)))]" ref={ref} data-cursor="drag">
        <ul className="flex gap-6 pr-[var(--gutter)]">
          {team.map((k) => (
            <li key={k.id} className="w-[78vw] shrink-0 sm:w-[44vw] lg:w-[25vw] lg:max-w-[360px]">
              <KeeperCard k={k} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Reviews() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const quote = useRef<HTMLQuoteElement>(null)
  const root = useRef<HTMLElement>(null)
  const r = reviews[i]
  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const id = window.setInterval(() => setI((n) => (n + 1) % reviews.length), 7000)
    return () => window.clearInterval(id)
  }, [paused])
  useEffect(() => {
    if (!quote.current || prefersReducedMotion()) return
    const split = SplitText.create(quote.current, { type: 'words', mask: 'words' })
    const tl = gsap.timeline()
    tl.from(split.words, { yPercent: 100, filter: 'blur(8px)', opacity: 0, duration: 1, stagger: 0.025, ease: 'expo.out' })
    return () => { tl.kill(); split.revert() }
  }, [i])
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from(root.current!.querySelector('.rv-mark'), { opacity: 0, filter: 'blur(24px)', scale: 1.3, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } })
    },
    { scope: root },
  )
  return (
    <section ref={root} className="section-y relative overflow-hidden bg-oat" data-section="Kind words" aria-roledescription="carousel" aria-label="Customer reviews" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="container-x relative">
        <span aria-hidden className="rv-mark display pointer-events-none absolute -top-16 left-0 text-[16rem] leading-none text-gold/30">“</span>
        <div className="mx-auto max-w-5xl text-center">
          <SectionLabel className="justify-center">{copy.reviews.label}</SectionLabel>
          <div className="mt-8 flex justify-center"><Stars rating={r.rating} size={20} /></div>
          <blockquote key={i} ref={quote} className="display mt-8 min-h-[3.6em] text-[clamp(1.7rem,3.6vw,3.3rem)] italic leading-[1.12]" style={{ fontVariationSettings: "'opsz' 144, 'SOFT' 100, 'WONK' 1" }} aria-live="polite">
            {r.quote}
          </blockquote>
          <p className="label mt-8 text-ink">{r.name} · <span className="text-ink-soft">{r.city}</span></p>
          <div className="mt-10 flex items-center justify-center gap-3">
            {reviews.map((_, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Show review ${k + 1}`} aria-current={k === i} className="group grid h-11 w-11 place-items-center">
                <span className={cn('block h-1.5 rounded-full transition-all duration-700', k === i ? 'w-8 bg-ink' : 'w-1.5 bg-ink/25 group-hover:bg-ink/50')} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function TrustStrip() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.from(q('[data-draw]'), { drawSVG: '0%', duration: 1.6, stagger: 0.12, ease: 'honey', scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } })
      gsap.from(q('.trust-item'), { y: 20, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } })
    },
    { scope: root },
  )
  return (
    <section ref={root} className="border-y border-hairline bg-ivory py-12" aria-label="Our promises">
      <ul className="container-x grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
        {brand.trust.map((t) => (
          <li key={t.title} className="trust-item flex flex-col items-start gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-mist text-ink">
              <Icon name={t.icon as never} size={24} strokeWidth={1.25} />
            </span>
            <p className="font-display text-lg leading-tight">{t.title}</p>
            <p className="text-sm text-ink-soft">{t.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { Emph }
