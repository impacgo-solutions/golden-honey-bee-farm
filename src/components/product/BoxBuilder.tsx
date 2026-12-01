import { useRef, useState } from 'react'
import { useDrag } from '@use-gesture/react'
import { toast } from 'sonner'
import { boxSizes, tastingJarPrice, type BoxSizeId } from '@/content/combos'
import { bySlug, honeys, minPrice, pfundHex, type Product } from '@/content/products'
import { cn, formatPrice } from '@/lib/format'
import { gsap, isFinePointer, prefersReducedMotion } from '@/lib/motion'
import { useCart, useUI } from '@/store'
import { flyToCart } from '@/hooks/useAddToCart'
import { HoneycombLines } from '@/components/illustrations/Bee'
import { Icon } from '@/components/illustrations/Icons'
import { HoneyButton } from '@/components/ui/Buttons'
import { Odometer } from '@/components/ui/Controls'
import { ProductImage } from '@/components/product/ProductImage'

const PALETTE = ['raw-wild-forest-honey', 'pure-natural-honey', 'multiflora-honey', 'litchi-honey', 'coffee-blossom-honey', 'jamun-honey', 'moringa-honey', 'karanj-honey', 'acacia-honey', 'tulsi-honey', 'mango-blossom-honey', 'sidr-honey']

const jarPrice = (p: Product) => tastingJarPrice(minPrice(p))

function PaletteJar({ p, onDrop, onAdd, full }: { p: Product; onDrop: (slug: string, x: number, y: number) => boolean; onAdd: (slug: string) => void; full: boolean }) {
  const el = useRef<HTMLDivElement>(null)
  const bind = useDrag(
    ({ active, movement: [mx, my], xy: [x, y], tap }) => {
      if (tap || !isFinePointer()) return
      if (!el.current) return
      if (active) gsap.set(el.current, { x: mx, y: my, scale: 1.12, rotate: mx * 0.05, zIndex: 50 })
      else {
        const dropped = onDrop(p.slug, x, y)
        gsap.to(el.current, { x: 0, y: 0, scale: 1, rotate: 0, duration: dropped ? 0.01 : 0.9, ease: 'elastic.out(1, 0.5)', clearProps: 'zIndex' })
      }
    },
    { filterTaps: true },
  )
  return (
    <li className="flex flex-col items-center">
      <div ref={el} {...bind()} className="relative h-24 w-16 cursor-grab touch-none active:cursor-grabbing" data-cursor="drag">
        <span className="absolute inset-1 rounded-full blur-lg" style={{ background: pfundHex(p), opacity: 0.35 }} />
        <ProductImage p={p} className="relative h-full w-full" />
      </div>
      <p className="mt-2 text-center text-sm font-medium leading-tight">{p.name}</p>
      <p className="price text-xs text-ink-soft">{formatPrice(jarPrice(p))}</p>
      <button disabled={full} onClick={() => onAdd(p.slug)} className="mt-2 inline-flex min-h-10 items-center gap-1 rounded-full border border-ink/30 px-3 text-xs font-medium transition-colors hover:bg-ink hover:text-ivory disabled:opacity-30" aria-label={`Add ${p.name} to the box`}>
        <Icon name="plus" size={14} /> Add
      </button>
    </li>
  )
}

/** Hexagon slot */
function Slot({ slug, i, onRemove }: { slug?: string; i: number; onRemove: (i: number) => void }) {
  const p = slug ? bySlug(slug) : undefined
  return (
    <div className="relative aspect-[1/1.12] w-full">
      <svg viewBox="0 0 100 112" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M50 2 L96 28 L96 84 L50 110 L4 84 L4 28 Z" fill={p ? '#FBF8F1' : 'rgba(23,19,12,.04)'} stroke="#17130C" strokeOpacity={p ? 0.5 : 0.25} strokeDasharray={p ? undefined : '3 4'} />
      </svg>
      {p ? (
        <button onClick={() => onRemove(i)} className="slot-jar group absolute inset-[14%_22%] grid place-items-center" aria-label={`Remove ${p.name} from slot ${i + 1}`}>
          <ProductImage p={p} className="h-full w-full" />
          <span className="absolute -right-2 -top-1 grid h-7 w-7 place-items-center rounded-full bg-ink text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Icon name="close" size={12} />
          </span>
        </button>
      ) : (
        <span className="label absolute inset-0 grid place-items-center text-ink/35">{i + 1}</span>
      )}
    </div>
  )
}

export function BoxBuilder({ full = false }: { full?: boolean }) {
  const [sizeId, setSizeId] = useState<BoxSizeId>('trio')
  const size = boxSizes.find((b) => b.id === sizeId)!
  const [slots, setSlots] = useState<string[]>([])
  const [note, setNote] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const cta = useRef<HTMLButtonElement>(null)
  const add = useCart((s) => s.add)
  const bump = useUI((s) => s.bumpCart)
  const announce = useUI((s) => s.announce)
  const palette = full ? honeys.filter((h) => h.sizes[0].price) : PALETTE.map((s) => bySlug(s)!)
  const isFull = slots.length >= size.slots
  const total = size.base + slots.reduce((n, s) => n + jarPrice(bySlug(s)!), 0)

  const addSlug = (slug: string) => {
    if (slots.length >= size.slots) {
      toast('Your box is full — remove a jar to swap it.')
      return
    }
    setSlots((s) => [...s, slug])
    announce(`${bySlug(slug)?.name} added to your tasting box. ${slots.length + 1} of ${size.slots}.`)
    requestAnimationFrame(() => {
      if (!box.current || prefersReducedMotion()) return
      const last = box.current.querySelectorAll('.slot-jar')
      const el = last[last.length - 1]
      if (el) gsap.from(el, { y: -80, scale: 0.6, opacity: 0, duration: 0.9, ease: 'bounce.out' })
    })
  }
  const onDrop = (slug: string, x: number, y: number) => {
    const r = box.current?.getBoundingClientRect()
    if (r && x > r.left && x < r.right && y > r.top && y < r.bottom) {
      addSlug(slug)
      return true
    }
    return false
  }
  const changeSize = (id: BoxSizeId) => {
    setSizeId(id)
    const n = boxSizes.find((b) => b.id === id)!.slots
    setSlots((s) => s.slice(0, n))
  }
  const complete = () => {
    if (!isFull) return
    add({ slug: sizeId === 'six' ? 'discovery-six-box' : 'golden-trio-gift-box', name: `Your ${size.label} box`, grams: size.slots * size.jarGrams, sizeLabel: `${size.slots} × ${size.jarGrams} g`, unitPrice: total, tint: '#E4B544', box: { slugs: slots, note: note.trim() || undefined }, key: `box-${sizeId}` })
    flyToCart(cta.current, '#E4B544')
    setTimeout(bump, 820)
    toast.success(`${size.label} box added to your basket`)
    announce(`${size.label} box added to your basket`)
    setSlots([])
    setNote('')
  }

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-mist p-6 sm:p-10 lg:p-14">
      <HoneycombLines className="pointer-events-none absolute -bottom-6 -right-6 w-80 text-ink/10" cols={6} rows={4} />
      <div className="relative grid gap-12 lg:grid-cols-12">
        {/* the box */}
        <div className="lg:col-span-5">
          <div className="flex gap-2" role="radiogroup" aria-label="Box size">
            {boxSizes.map((b) => (
              <button key={b.id} role="radio" aria-checked={sizeId === b.id} onClick={() => changeSize(b.id)} className={cn('min-h-11 flex-1 rounded-full border px-4 text-sm font-medium transition-colors', sizeId === b.id ? 'border-ink bg-ink text-ivory' : 'border-ink/25 hover:border-ink')}>
                {b.label} · {b.slots}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-ink-soft">{size.blurb}</p>
          <div ref={box} className="box-drop relative mt-8 rounded-[20px] border border-[#b98d4e] bg-[#E7D1A8] p-5 shadow-[inset_0_10px_30px_rgba(90,60,20,.25)]" aria-label={`Tasting box, ${slots.length} of ${size.slots} filled`} role="group">
            <div aria-hidden className="absolute -top-5 left-6 right-6 h-6 origin-bottom -skew-x-6 rounded-t-md bg-[#D9BD8C]" />
            <div className={cn('relative grid gap-3', size.slots === 3 ? 'grid-cols-3' : 'grid-cols-3')}>
              {Array.from({ length: size.slots }, (_, i) => (
                <Slot key={i} i={i} slug={slots[i]} onRemove={(idx) => setSlots((s) => s.filter((_, k) => k !== idx))} />
              ))}
            </div>
            <p className="label mt-4 text-center text-[#6b4a1d]">{isFinePointer() ? 'Drag jars here' : 'Tap “Add” to fill'} · {slots.length}/{size.slots}</p>
          </div>
          {full && (
            <div className="mt-6">
              <label htmlFor="gift-note" className="label text-ink">Gift note (optional)</label>
              <textarea id="gift-note" value={note} onChange={(e) => setNote(e.target.value.slice(0, 160))} rows={3} placeholder="Happy Sankranti! With love…" className="mt-2 w-full rounded-[4px] border border-ink/20 bg-ivory p-3 outline-none focus:border-ink" />
              <p className="mt-1 text-right text-xs text-ink-soft">{note.length}/160</p>
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="label text-ink-soft">Box total</p>
              <p className="text-4xl font-medium tracking-tight"><Odometer value={total} format={(n) => formatPrice(n)} className="price" /></p>
            </div>
            <HoneyButton ref={cta} onClick={complete} disabled={!isFull} icon>
              {isFull ? 'Complete box' : `Add ${size.slots - slots.length} more`}
            </HoneyButton>
          </div>
        </div>

        {/* palette */}
        <div className="lg:col-span-7">
          <p className="label text-amber">Choose your honeys</p>
          <ul className={cn('mt-6 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4', full && 'max-h-[720px] overflow-y-auto pr-2 lg:grid-cols-5')} data-lenis-prevent={full ? '' : undefined}>
            {palette.map((p) => (
              <PaletteJar key={p.slug} p={p} onDrop={onDrop} onAdd={addSlug} full={isFull} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
