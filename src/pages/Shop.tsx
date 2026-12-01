import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import * as Slider from '@radix-ui/react-slider'
import { AnimatePresence, motion } from 'motion/react'
import { FAMILIES, PFUND, minPrice, products, type Family, type PfundGrade, type Product, type Texture, type Use } from '@/content/products'
import { copy } from '@/content/copy'
import { Flip, gsap, prefersReducedMotion } from '@/lib/motion'
import { cn, formatPrice } from '@/lib/format'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { getLenis } from '@/lib/scroll'
import { PageHero } from '@/components/ui/PageHero'
import { Chip } from '@/components/ui/Controls'
import { ProductCard } from '@/components/product/ProductCard'
import { Icon } from '@/components/illustrations/Icons'
import { Bee } from '@/components/illustrations/Bee'
import { HoneyButton } from '@/components/ui/Buttons'

const TEXTURES: Texture[] = ['liquid', 'raw', 'creamed', 'comb']
const USES: Use[] = ['tea', 'baking', 'wellness', 'gifting', 'breakfast', 'cooking']
const SORTS = { popular: 'Most popular', 'price-asc': 'Price: low to high', 'price-desc': 'Price: high to low', light: 'Lightest → darkest', mild: 'Mild → bold' } as const
type Sort = keyof typeof SORTS
const KINDS = { honey: 'Single honeys', infusion: 'Infusions', gift: 'Gift boxes' } as const
const REGION_GROUPS = ['Andhra Pradesh', 'Godavari', 'Eastern Ghats', 'Himalaya & North', 'South India'] as const
const regionOf = (p: Product) => {
  const r = p.region
  if (/Godavari|Biccavolu|Papikondalu/.test(r)) return 'Godavari'
  if (/Eastern Ghats/.test(r)) return 'Eastern Ghats'
  if (/Andhra|Araku|Kurnool|Srikakulam|Nuzvid|Anantapur/.test(r)) return 'Andhra Pradesh'
  if (/Kashmir|Himachal|Uttarakhand|J&K|Spiti|Rajasthan|Bihar|Uttar|Madhya|Meghalaya|Maharashtra/.test(r)) return 'Himalaya & North'
  if (/Nilgiris|Tamil|Western Ghats|Karnataka/.test(r)) return 'South India'
  return 'Our farm'
}
const MAX_PRICE = 2500
const PAGE = 12

function useFilters() {
  const [params, setParams] = useSearchParams()
  const list = (k: string) => params.get(k)?.split(',').filter(Boolean) ?? []
  const f = {
    family: list('family') as Family[],
    texture: list('texture') as Texture[],
    grade: list('grade') as PfundGrade[],
    use: list('use') as Use[],
    kind: list('kind') as Array<keyof typeof KINDS>,
    region: list('region'),
    intensity: [Number(params.get('imin') ?? 1), Number(params.get('imax') ?? 5)] as [number, number],
    price: [Number(params.get('pmin') ?? 0), Number(params.get('pmax') ?? MAX_PRICE)] as [number, number],
    sort: (params.get('sort') as Sort) ?? 'popular',
    q: params.get('q') ?? '',
  }
  const set = (patch: Record<string, string | string[] | null>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => {
      const val = Array.isArray(v) ? v.join(',') : v
      if (!val) next.delete(k)
      else next.set(k, val)
    })
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const toggle = (k: string, v: string) => {
    const cur = list(k)
    set({ [k]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] })
  }
  return { f, set, toggle, clear: () => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true }) }
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-hairline py-6">
      <legend className="label float-left mb-4 w-full text-ink">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  )
}

function FilterPanel({ f, toggle, set }: ReturnType<typeof useFilters>) {
  return (
    <div>
      <Group title="Type">
        <div className="flex flex-wrap gap-2">
          {Object.entries(KINDS).map(([k, l]) => <Chip key={k} size="sm" selected={f.kind.includes(k as never)} onClick={() => toggle('kind', k)}>{l}</Chip>)}
        </div>
      </Group>
      <Group title="Flavour family">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(FAMILIES) as Family[]).map((k) => <Chip key={k} size="sm" selected={f.family.includes(k)} onClick={() => toggle('family', k)}>{FAMILIES[k].label}</Chip>)}
        </div>
      </Group>
      <Group title="Honey colour (Pfund)">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PFUND) as PfundGrade[]).map((g) => (
            <button key={g} role="checkbox" aria-checked={f.grade.includes(g)} onClick={() => toggle('grade', g)} title={PFUND[g].label} aria-label={PFUND[g].label} className={cn('grid h-11 w-11 place-items-center rounded-full ring-offset-2 ring-offset-ivory transition-all', f.grade.includes(g) ? 'ring-2 ring-ink' : 'ring-1 ring-hairline hover:ring-ink/40')}>
              <span className="h-7 w-7 rounded-full" style={{ background: PFUND[g].hex, boxShadow: `0 0 12px ${PFUND[g].hex}` }} />
            </button>
          ))}
        </div>
      </Group>
      <Group title="Texture">
        <div className="flex flex-wrap gap-2">
          {TEXTURES.map((t) => <Chip key={t} size="sm" selected={f.texture.includes(t)} onClick={() => toggle('texture', t)}>{t === 'comb' ? 'Honeycomb' : t[0].toUpperCase() + t.slice(1)}</Chip>)}
        </div>
      </Group>
      <Group title={`Intensity · ${f.intensity[0]}–${f.intensity[1]}`}>
        <Slider.Root className="slider-root" min={1} max={5} step={1} value={f.intensity} onValueChange={(v) => set({ imin: v[0] === 1 ? null : String(v[0]), imax: v[1] === 5 ? null : String(v[1]) })} aria-label="Intensity">
          <Slider.Track className="slider-track"><Slider.Range className="slider-range" /></Slider.Track>
          <Slider.Thumb className="slider-thumb" aria-label="Minimum intensity" />
          <Slider.Thumb className="slider-thumb" aria-label="Maximum intensity" />
        </Slider.Root>
        <div className="label mt-2 flex justify-between text-ink-soft"><span>Mild</span><span>Bold</span></div>
      </Group>
      <Group title={`Price · ${formatPrice(f.price[0])} – ${formatPrice(f.price[1])}`}>
        <Slider.Root className="slider-root" min={0} max={MAX_PRICE} step={50} value={f.price} onValueChange={(v) => set({ pmin: v[0] === 0 ? null : String(v[0]), pmax: v[1] === MAX_PRICE ? null : String(v[1]) })} aria-label="Price range">
          <Slider.Track className="slider-track"><Slider.Range className="slider-range" /></Slider.Track>
          <Slider.Thumb className="slider-thumb" aria-label="Minimum price" />
          <Slider.Thumb className="slider-thumb" aria-label="Maximum price" />
        </Slider.Root>
      </Group>
      <Group title="Use">
        <div className="flex flex-wrap gap-2">
          {USES.map((u) => <Chip key={u} size="sm" selected={f.use.includes(u)} onClick={() => toggle('use', u)}>{u[0].toUpperCase() + u.slice(1)}</Chip>)}
        </div>
      </Group>
      <Group title="Region">
        <div className="flex flex-wrap gap-2">
          {[...REGION_GROUPS, 'Our farm'].map((r) => <Chip key={r} size="sm" selected={f.region.includes(r)} onClick={() => toggle('region', r)}>{r}</Chip>)}
        </div>
      </Group>
    </div>
  )
}

export default function Shop() {
  const filters = useFilters()
  const { f, set, toggle, clear } = filters
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [shown, setShown] = useState(PAGE)
  const [drawer, setDrawer] = useState(false)
  const grid = useRef<HTMLDivElement>(null)
  const flip = useRef<Flip.FlipState | null>(null)

  const results = useMemo(() => {
    const q = f.q.toLowerCase()
    let r = products.filter((p) =>
      (!f.family.length || f.family.includes(p.flavourFamily)) &&
      (!f.texture.length || f.texture.includes(p.texture)) &&
      (!f.grade.length || f.grade.includes(p.pfundGrade)) &&
      (!f.use.length || f.use.some((u) => p.uses.includes(u))) &&
      (!f.kind.length || f.kind.includes(p.kind as never)) &&
      (!f.region.length || f.region.includes(regionOf(p))) &&
      p.intensity >= f.intensity[0] && p.intensity <= f.intensity[1] &&
      minPrice(p) >= f.price[0] && minPrice(p) <= f.price[1] &&
      (!q || `${p.name} ${p.floralSource} ${p.tasteNotes.join(' ')} ${p.region}`.toLowerCase().includes(q)),
    )
    const s = f.sort
    r = [...r].sort((a, b) =>
      s === 'price-asc' ? minPrice(a) - minPrice(b)
      : s === 'price-desc' ? minPrice(b) - minPrice(a)
      : s === 'light' ? PFUND[a.pfundGrade].order - PFUND[b.pfundGrade].order
      : s === 'mild' ? a.intensity - b.intensity
      : (b.status === 'confirmed' ? 1 : 0) - (a.status === 'confirmed' ? 1 : 0) || b.reviewCount * b.rating - a.reviewCount * a.rating,
    )
    return r
  }, [f.family, f.texture, f.grade, f.use, f.kind, f.region, f.intensity, f.price, f.sort, f.q])

  // capture state before every filter change, then Flip the grid
  const key = JSON.stringify([results.map((p) => p.slug), view, shown])
  const lastKey = useRef(key)
  if (lastKey.current !== key && grid.current && !prefersReducedMotion() && !flip.current) {
    flip.current = Flip.getState(grid.current.querySelectorAll('[data-flip-id]'))
  }
  useLayoutEffect(() => {
    lastKey.current = key
    if (!flip.current || !grid.current) return
    Flip.from(flip.current, {
      targets: grid.current.querySelectorAll('[data-flip-id]'),
      duration: 0.9,
      ease: 'honey',
      absolute: true,
      scale: true,
      stagger: 0.02,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'honey', stagger: 0.03 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.8, duration: 0.5 }),
    })
    flip.current = null
  }, [key])

  const chips: Array<{ label: string; clear: () => void }> = [
    ...f.kind.map((k) => ({ label: KINDS[k], clear: () => toggle('kind', k) })),
    ...f.family.map((k) => ({ label: FAMILIES[k].label, clear: () => toggle('family', k) })),
    ...f.grade.map((k) => ({ label: PFUND[k].label, clear: () => toggle('grade', k) })),
    ...f.texture.map((k) => ({ label: k, clear: () => toggle('texture', k) })),
    ...f.use.map((k) => ({ label: k, clear: () => toggle('use', k) })),
    ...f.region.map((k) => ({ label: k, clear: () => toggle('region', k) })),
    ...(f.intensity[0] > 1 || f.intensity[1] < 5 ? [{ label: `Intensity ${f.intensity[0]}–${f.intensity[1]}`, clear: () => set({ imin: null, imax: null }) }] : []),
    ...(f.price[0] > 0 || f.price[1] < MAX_PRICE ? [{ label: `${formatPrice(f.price[0])}–${formatPrice(f.price[1])}`, clear: () => set({ pmin: null, pmax: null }) }] : []),
    ...(f.q ? [{ label: `“${f.q}”`, clear: () => set({ q: null }) }] : []),
  ]
  const visible = results.slice(0, shown)

  return (
    <>
      <Seo title="Shop raw honey" description="Shop raw wild forest honey, farm honey, single-flower honeys, infusions and gift boxes from Golden Honey Bee Farm, East Godavari." path="/shop" jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }])} />
      <PageHero label="The honey shop" title="Every jar, *straight* from the hive." intro="Raw honeys from our own hives and partner apiaries across India — filter by flower, colour, texture or taste." crumbs={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} art="sunflower" />

      <div className="container-x pb-[var(--section-y)]">
        <div className="sticky top-0 z-30 -mx-[var(--gutter)] flex flex-nowrap items-center justify-between gap-2 border-y border-hairline bg-ivory/90 px-[var(--gutter)] py-3 backdrop-blur-xl">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button onClick={() => { setDrawer(true); getLenis()?.stop() }} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-ink/30 px-4 text-sm font-medium lg:hidden">
              <Icon name="filter" size={18} /> Filters {chips.length > 0 && <span className="tabular grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-xs text-ivory">{chips.length}</span>}
            </button>
            <p className="label whitespace-nowrap text-ink-soft" aria-live="polite"><span className="tabular text-ink">{results.length}</span> {results.length === 1 ? 'honey' : 'honeys'}</p>
          </div>
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="sort">Sort by</label>
            <div className="relative">
              <select id="sort" value={f.sort} onChange={(e) => set({ sort: e.target.value === 'popular' ? null : e.target.value })} className="min-h-11 max-w-[9.5rem] appearance-none truncate rounded-full border border-hairline bg-ivory py-2 pl-3 pr-8 text-xs font-medium sm:max-w-none sm:pl-4 sm:pr-10 sm:text-sm outline-none focus:border-ink">
                {Object.entries(SORTS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
              <Icon name="chevronDown" size={14} className="pointer-events-none absolute right-3 top-1/2 sm:right-4 -translate-y-1/2" />
            </div>
            <div className="hidden rounded-full border border-hairline p-1 sm:flex" role="radiogroup" aria-label="View">
              {(['grid', 'list'] as const).map((v) => (
                <button key={v} role="radio" aria-checked={view === v} aria-label={`${v} view`} onClick={() => setView(v)} className={cn('grid h-9 w-9 place-items-center rounded-full transition-colors', view === v ? 'bg-ink text-ivory' : 'hover:bg-oat')}>
                  <Icon name={v} size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {chips.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {chips.map((c) => (
              <button key={c.label} onClick={c.clear} className="inline-flex min-h-9 items-center gap-2 rounded-full bg-mist px-3 text-sm capitalize transition-colors hover:bg-gold">
                {c.label} <Icon name="close" size={12} />
              </button>
            ))}
            <button onClick={clear} className="label ml-2 min-h-9 text-amber underline-offset-4 hover:underline">Clear all</button>
          </div>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block" aria-label="Filters">
            <div className="sticky top-[calc(var(--header-h)+80px)] max-h-[calc(100vh-var(--header-h)-100px)] overflow-y-auto pr-4" data-lenis-prevent>
              <FilterPanel {...filters} />
            </div>
          </aside>
          <div className="lg:col-span-9">
            {results.length === 0 ? (
              <div className="flex flex-col items-center gap-6 py-24 text-center">
                <Bee className="w-24 text-ink" />
                <p className="display text-3xl">{copy.empty.shop}</p>
                <HoneyButton onClick={clear}>Clear all filters</HoneyButton>
              </div>
            ) : (
              <div ref={grid} className={cn(view === 'grid' ? 'grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3' : 'flex flex-col')}>
                {visible.map((p) => <ProductCard key={p.slug} p={p} layout={view} />)}
              </div>
            )}
            {shown < results.length && (
              <div className="mt-16 flex flex-col items-center gap-3">
                <p className="label text-ink-soft">Showing {visible.length} of {results.length}</p>
                <div className="h-0.5 w-48 overflow-hidden rounded-full bg-oat"><div className="h-full bg-gold" style={{ width: `${(visible.length / results.length) * 100}%` }} /></div>
                <HoneyButton variant="outline" onClick={() => setShown((n) => n + PAGE)} className="mt-3">Load more honeys</HoneyButton>
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog.Root open={drawer} onOpenChange={(o) => { setDrawer(o); if (!o) getLenis()?.start() }}>
        <AnimatePresence>
          {drawer && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div className="fixed inset-0 z-[80] bg-ink/35" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount aria-describedby={undefined}>
                <motion.div className="fixed inset-x-0 bottom-0 z-[81] flex max-h-[88vh] flex-col rounded-t-[28px] bg-ivory" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.6, ease: [0.22, 0.9, 0.25, 1] }}>
                  <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
                    <Dialog.Title className="display text-2xl">Filters</Dialog.Title>
                    <Dialog.Close className="grid h-11 w-11 place-items-center rounded-full hover:bg-oat" aria-label="Close filters"><Icon name="close" /></Dialog.Close>
                  </div>
                  <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent><FilterPanel {...filters} /></div>
                  <div className="flex gap-3 border-t border-hairline p-4">
                    <button onClick={clear} className="min-h-12 flex-1 rounded-full border border-ink/30 font-medium">Clear</button>
                    <Dialog.Close className="min-h-12 flex-[2] rounded-full bg-ink font-medium text-ivory">Show {results.length} honeys</Dialog.Close>
                  </div>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  )
}
