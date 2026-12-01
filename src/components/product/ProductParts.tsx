import { useEffect, useRef, useState, type MouseEvent } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import * as Accordion from '@radix-ui/react-accordion'
import { PFUND, pfundHex, profileOf, FAMILIES, type Product } from '@/content/products'
import { gsap, prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/format'
import { Botanical, type BotanicalName } from '@/components/illustrations/Botanicals'
import { Icon } from '@/components/illustrations/Icons'
import { Stars } from '@/components/ui/Controls'
import { ProductImage } from '@/components/product/ProductImage'

const FAMILY_ART: Record<string, BotanicalName> = { floral: 'orangeBlossom', fruity: 'mango', herbal: 'tulsi', woody: 'eucalyptus', spiced: 'cinnamon', earthy: 'neem' }

/** Gallery: embla slides, thumbnails, and a zoom lens on hover */
export function Gallery({ p }: { p: Product }) {
  const tint = pfundHex(p)
  const [ref, api] = useEmblaCarousel({ loop: true })
  const [idx, setIdx] = useState(0)
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null)
  useEffect(() => {
    if (!api) return
    const on = () => setIdx(api.selectedScrollSnap())
    api.on('select', on)
    return () => { api.off('select', on) }
  }, [api])

  const slides = [
    { key: 'jar', node: <ProductImage p={p} eager className="h-[86%] w-auto drop-shadow-[0_30px_30px_rgba(120,60,0,.25)]" /> },
    {
      key: 'flower',
      node: (
        <div className="relative h-[78%] w-[80%]">
          <div className="absolute left-0 top-0 w-[46%] text-ink/80"><Botanical name={FAMILY_ART[p.flavourFamily]} /></div>
          <div className="absolute bottom-0 right-0 h-[80%] w-[46%]"><ProductImage p={p} className="h-full w-full" /></div>
        </div>
      ),
    },
    {
      key: 'pour',
      node: (
        <svg viewBox="0 0 300 300" className="h-[80%] w-[80%]" aria-hidden>
          <defs><radialGradient id="pg" cx=".45" cy=".4" r=".7"><stop offset="0" stopColor="#fff6d8" /><stop offset=".35" stopColor={tint} /><stop offset="1" stopColor="#3a1d04" /></radialGradient></defs>
          <path d="M150 10 C 148 80, 152 120, 150 160" stroke={tint} strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="150" cy="210" rx="120" ry="60" fill="url(#pg)" />
          <ellipse cx="150" cy="200" rx="80" ry="26" fill="#fff" opacity=".18" />
          <path d="M60 220 q90 40 180 0" stroke="#fff" strokeOpacity=".4" strokeWidth="3" fill="none" />
        </svg>
      ),
    },
  ]

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setLens({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  return (
    <div>
      <div className="arch relative overflow-hidden" style={{ background: `radial-gradient(60% 55% at 50% 58%, ${tint}66, transparent 72%), var(--oat)` }}>
        <div ref={ref} className="overflow-hidden" data-cursor="drag">
          <div className="flex">
            {slides.map((s) => (
              <div key={s.key} className="relative grid aspect-[4/5] min-w-0 flex-[0_0_100%] place-items-center" onMouseMove={onMove} onMouseLeave={() => setLens(null)}>
                <div className="grid h-full w-full place-items-center transition-transform duration-500" style={lens ? { transform: 'scale(1.6)', transformOrigin: `${lens.x}% ${lens.y}%` } : undefined}>
                  {s.node}
                </div>
              </div>
            ))}
          </div>
        </div>
        <span className="label pointer-events-none absolute bottom-6 left-1/2 hidden whitespace-nowrap lg:block -translate-x-1/2 rounded-full bg-ivory/80 px-3 py-1.5 backdrop-blur">Hover to zoom · drag to browse</span>
      </div>
      <div className="mt-4 flex justify-center gap-3" role="tablist" aria-label="Gallery images">
        {slides.map((s, i) => (
          <button key={s.key} role="tab" aria-selected={idx === i} aria-label={`Image ${i + 1}`} onClick={() => api?.scrollTo(i)} className={cn('grid h-16 w-14 place-items-center overflow-hidden rounded-[10px] bg-oat ring-offset-2 ring-offset-ivory transition-all', idx === i ? 'ring-2 ring-ink' : 'opacity-60 hover:opacity-100')}>
            <div className="pointer-events-none grid h-full w-full scale-[0.6] place-items-center">{s.node}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

export function TastingProfile({ p }: { p: Product }) {
  const prof = profileOf(p)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const bars = el.querySelectorAll<HTMLElement>('[data-bar]')
    if (prefersReducedMotion()) return
    gsap.fromTo(bars, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'honey', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
  }, [p.slug])
  const rows: Array<[string, number]> = [['Sweetness', prof.sweetness], ['Floral', prof.floral], ['Intensity', prof.intensity], ['Aftertaste', prof.aftertaste]]
  return (
    <div ref={ref}>
      <dl className="space-y-4">
        {rows.map(([l, v]) => (
          <div key={l} className="grid grid-cols-[7rem_1fr_2rem] items-center gap-4">
            <dt className="label text-ink-soft">{l}</dt>
            <dd className="relative h-1.5 overflow-hidden rounded-full bg-oat" aria-label={`${l} ${v} of 5`}>
              <span data-bar className="absolute inset-y-0 left-0 origin-left rounded-full" style={{ width: `${(v / 5) * 100}%`, background: pfundHex(p) }} />
            </dd>
            <span className="tabular text-sm text-ink-soft" aria-hidden>{v}/5</span>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function PfundScale({ p }: { p: Product }) {
  const grades = Object.entries(PFUND)
  const i = PFUND[p.pfundGrade].order
  return (
    <div>
      <div className="relative flex h-3 overflow-hidden rounded-full">
        {grades.map(([k, g]) => <span key={k} className="flex-1" style={{ background: g.hex }} />)}
      </div>
      <div className="relative mt-1 h-6">
        <span className="absolute -translate-x-1/2 text-center" style={{ left: `${((i + 0.5) / grades.length) * 100}%` }}>
          <svg width="12" height="8" viewBox="0 0 12 8" className="mx-auto"><path d="M6 0 12 8H0Z" fill="var(--ink)" /></svg>
        </span>
      </div>
      <p className="label text-ink-soft">Colour: <span className="text-ink">{PFUND[p.pfundGrade].label}</span> · Texture: <span className="text-ink">{p.texture === 'comb' ? 'Honeycomb' : p.texture}</span></p>
    </div>
  )
}

export function ProductAccordions({ p }: { p: Product }) {
  const items = [
    { id: 'origin', title: 'Origin story', body: <>{p.story} Sourced from {p.floralSource.toLowerCase()} in {p.region}.</> },
    { id: 'season', title: 'Harvest season', body: <>Harvested {p.season}. Each batch varies a little with the weather and the bloom — that’s the beauty of raw honey.</> },
    { id: 'use', title: 'How to use', body: <>Lovely with {p.pairings.join(', ').toLowerCase()}. Best for {p.uses.join(', ')}. Stir into warm — never boiling — drinks to keep the aroma.</> },
    { id: 'storage', title: 'Storage', body: <>Close tightly and keep at room temperature, away from sunlight. No fridge needed. Always use a dry spoon.</> },
    { id: 'crystal', title: 'Crystallisation, explained', body: <>If your honey turns thick or grainy, that’s crystallisation — it’s a sign of real honey. Stand the jar in warm water and stir gently to make it runny again.</> },
  ]
  return (
    <Accordion.Root type="multiple" defaultValue={['origin']} className="border-t border-hairline">
      {items.map((it) => (
        <Accordion.Item key={it.id} value={it.id} className="border-b border-hairline">
          <Accordion.Header>
            <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between text-left font-display text-xl">
              {it.title}
              <span className="relative grid h-9 w-9 place-items-center rounded-full border border-hairline transition-colors group-hover:border-ink">
                <Icon name="plus" size={16} className="transition-transform duration-500 group-data-[state=open]:rotate-45" />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden text-ink-soft data-[state=closed]:animate-[none]">
            <p className="prose-w pb-6">{it.body}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

export function RatingBreakdown({ p }: { p: Product }) {
  // TODO: replace — derived demo distribution until real reviews are connected
  const total = p.reviewCount
  const five = Math.round(total * (p.rating - 4) * 0.92)
  const dist = [five, Math.round((total - five) * 0.7), Math.round((total - five) * 0.2), Math.round((total - five) * 0.07), 0]
  dist[4] = Math.max(0, total - dist.slice(0, 4).reduce((a, b) => a + b, 0))
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="display text-7xl">{p.rating.toFixed(1)}</p>
        <Stars rating={p.rating} size={20} className="mt-2" />
        <p className="mt-2 text-ink-soft">{p.reviewCount} reviews</p>
      </div>
      <ul className="space-y-2 lg:col-span-8">
        {dist.map((n, i) => (
          <li key={i} className="grid grid-cols-[3rem_1fr_3rem] items-center gap-4 text-sm">
            <span className="tabular">{5 - i} ★</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-oat"><span className="block h-full rounded-full bg-gold" style={{ width: `${(n / total) * 100}%` }} /></span>
            <span className="tabular text-right text-ink-soft">{n}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const familyLabel = (p: Product) => FAMILIES[p.flavourFamily].label
