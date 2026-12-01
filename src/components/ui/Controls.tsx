import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn, formatPrice } from '@/lib/format'
import { gsap, prefersReducedMotion } from '@/lib/motion'
import { Icon } from '@/components/illustrations/Icons'
import { useWishlist } from '@/store'
import { toast } from 'sonner'

/** Filter / option chip that fills with honey colour when selected, with a check that draws itself */
export function Chip({ selected, onClick, children, swatch, className, size = 'md' }: { selected: boolean; onClick: () => void; children: ReactNode; swatch?: string; className?: string; size?: 'sm' | 'md' }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'group/chip inline-flex items-center gap-2 rounded-full border text-sm transition-all duration-500 ease-[var(--ease-honey)]',
        size === 'md' ? 'min-h-11 px-4' : 'min-h-9 px-3 text-xs',
        selected ? 'border-ink bg-mist text-ink' : 'border-hairline bg-ivory text-ink-soft hover:border-ink/40 hover:text-ink',
        className,
      )}
    >
      {swatch && <span className="h-4 w-4 rounded-full ring-1 ring-ink/15" style={{ background: swatch }} />}
      <span>{children}</span>
      <svg viewBox="0 0 14 14" className={cn('h-3.5 transition-all duration-500', selected ? 'w-3.5 opacity-100' : 'w-0 opacity-0')} aria-hidden>
        <path d="M2 7.5 5.5 11 12 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: selected ? 0 : 1, transition: 'stroke-dashoffset .5s var(--ease-honey) .1s' }} />
      </svg>
    </button>
  )
}

/** Numbers that roll vertically like an odometer */
export function Odometer({ value, className, format = (n: number) => String(n) }: { value: number; className?: string; format?: (n: number) => string }) {
  const str = format(value)
  return (
    <span className={cn('tabular inline-flex overflow-hidden', className)} aria-label={str}>
      {str.split('').map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={i} aria-hidden className="whitespace-pre">{ch}</span>
        const d = Number(ch)
        return (
          <span key={i} aria-hidden className="relative inline-block h-[1.15em] overflow-hidden leading-[1.15em]">
            <span className="flex flex-col transition-transform duration-700 ease-[var(--ease-honey)]" style={{ transform: `translateY(-${d * 10}%)` }}>
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="h-[1.15em]">{n}</span>
              ))}
            </span>
          </span>
        )
      })}
    </span>
  )
}

export function Price({ value, className }: { value: number | null; className?: string }) {
  if (value == null) return <span className={cn('price', className)}>Enquire</span>
  return <Odometer value={value} className={cn('price', className)} format={(n) => formatPrice(n)} />
}

/** Counter that rolls up when scrolled into view */
export function CountUp({ to, suffix = '', className, duration = 2 }: { to: number; suffix?: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [v, setV] = useState(prefersReducedMotion() ? to : 0)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const obj = { n: 0 }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        gsap.to(obj, { n: to, duration, ease: 'power3.out', onUpdate: () => setV(Math.round(obj.n)) })
        io.disconnect()
      }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to, duration])
  return (
    <span ref={ref} className={cn('tabular', className)}>
      {v}
      {suffix}
    </span>
  )
}

export function QuantityStepper({ value, onChange, min = 1, max = 99, size = 'md', label = 'Quantity' }: { value: number; onChange: (n: number) => void; min?: number; max?: number; size?: 'sm' | 'md'; label?: string }) {
  return (
    <div className={cn('inline-flex items-center rounded-full border border-hairline bg-ivory', size === 'sm' ? 'h-10' : 'h-12')} role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className={cn('grid place-items-center rounded-full transition-colors hover:bg-oat disabled:opacity-30', size === 'sm' ? 'h-10 w-10' : 'h-12 w-12')}>
        <Icon name="minus" size={16} />
      </button>
      <span className="min-w-6 text-center font-medium" aria-live="polite">
        <Odometer value={value} />
      </span>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} className={cn('grid place-items-center rounded-full transition-colors hover:bg-oat disabled:opacity-30', size === 'sm' ? 'h-10 w-10' : 'h-12 w-12')}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  )
}

/** Heart fills with a tiny honey-gold burst */
export function WishlistHeart({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const has = useWishlist((s) => s.slugs.includes(slug))
  const toggle = useWishlist((s) => s.toggle)
  const burst = useRef<HTMLSpanElement>(null)
  const onClick = () => {
    const added = toggle(slug)
    toast(added ? `${name} saved to your wishlist` : `${name} removed from your wishlist`)
    if (added && burst.current && !prefersReducedMotion()) {
      const dots = burst.current.children
      gsap.fromTo(dots, { scale: 0, x: 0, y: 0, opacity: 1 }, {
        scale: 1, opacity: 0, duration: 0.7, ease: 'power2.out',
        x: (i) => Math.cos((i / 8) * Math.PI * 2) * 20, y: (i) => Math.sin((i / 8) * Math.PI * 2) * 20,
      })
    }
  }
  return (
    <button type="button" onClick={onClick} aria-pressed={has} aria-label={has ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`} className={cn('relative grid h-11 w-11 place-items-center rounded-full bg-ivory/80 backdrop-blur transition-transform duration-300 hover:scale-105', className)}>
      <span ref={burst} aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="absolute h-1.5 w-1.5 scale-0 rounded-full bg-gold" />
        ))}
      </span>
      <Icon name="heart" size={19} fill={has ? 'var(--honey-gold)' : 'none'} className={cn('transition-colors', has ? 'text-amber' : 'text-ink')} />
    </button>
  )
}

export function Stars({ rating, className, size = 14 }: { rating: number; className?: string; size?: number }) {
  return (
    <span className={cn('inline-flex items-center gap-0.5 text-gold', className)} aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={size} strokeWidth={1.2} fill={i < Math.round(rating) ? 'currentColor' : 'none'} />
      ))}
    </span>
  )
}

export function Breadcrumbs({ items, className }: { items: Array<{ label: string; to?: string }>; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('label text-ink-soft', className)}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {it.to ? <Link to={it.to} className="transition-colors hover:text-amber">{it.label}</Link> : <span aria-current="page" className="text-ink">{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden className="text-hairline">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** A hairline that draws from the centre outward */
export function Hairline({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    gsap.set(el, { scaleX: 0 })
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        gsap.to(el, { scaleX: 1, duration: 1.4, ease: 'honey' })
        io.disconnect()
      }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={cn('hairline-draw', className)} aria-hidden />
}
