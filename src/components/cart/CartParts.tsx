import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import useEmblaCarousel from 'embla-carousel-react'
import { brand } from '@/content/brand'
import { bySlug, minPrice, products, type Product } from '@/content/products'
import { formatPrice, whatsappLink, cn } from '@/lib/format'
import { gsap, prefersReducedMotion } from '@/lib/motion'
import { cartSubtotal, shippingFor, useCart, type CartLine } from '@/store'
import { Icon } from '@/components/illustrations/Icons'
import { QuantityStepper } from '@/components/ui/Controls'
import { useAddToCart } from '@/hooks/useAddToCart'
import { ProductImage } from '@/components/product/ProductImage'

/** Free-shipping bar that fills with honey gold like poured honey, with a gentle wobble */
export function ShippingProgress({ subtotal }: { subtotal: number }) {
  const fill = useRef<HTMLDivElement>(null)
  const pct = Math.min(1, subtotal / brand.freeShippingThreshold)
  const left = brand.freeShippingThreshold - subtotal
  useEffect(() => {
    if (!fill.current) return
    if (prefersReducedMotion()) {
      gsap.set(fill.current, { scaleX: pct })
      return
    }
    gsap.to(fill.current, { scaleX: pct, duration: 1.4, ease: 'elastic.out(1, 0.55)' })
  }, [pct])
  return (
    <div>
      <p className="text-sm" aria-live="polite">
        {left > 0 ? (
          <>You’re <strong className="price">{formatPrice(left)}</strong> away from free shipping.</>
        ) : (
          <>Lovely — your order ships <strong>free</strong>.</>
        )}
      </p>
      <div className="relative mt-3 h-2.5 overflow-hidden rounded-full bg-oat" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct * 100)} aria-label="Progress to free shipping">
        <div ref={fill} className="absolute inset-0 origin-left rounded-full bg-gold" style={{ transform: 'scaleX(0)' }}>
          <div className="absolute inset-0 rounded-full" style={{ background: 'linear-gradient(180deg, rgba(255,240,200,.55), transparent 60%)' }} />
        </div>
      </div>
    </div>
  )
}

export function CartLineRow({ line, compact }: { line: CartLine; compact?: boolean }) {
  const setQty = useCart((s) => s.setQty)
  const remove = useCart((s) => s.remove)
  const p = bySlug(line.slug)
  return (
    <li className="flex gap-4 py-5">
      <Link to={`/honey/${line.slug}`} className="relative grid h-24 w-20 shrink-0 place-items-center rounded-[14px] bg-oat">
        <span className="absolute inset-3 rounded-full blur-xl" style={{ background: line.tint, opacity: 0.35 }} />
        {p && <ProductImage p={p} className="relative h-20 w-16 object-contain" />}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={`/honey/${line.slug}`} className="display block text-xl leading-tight hover:text-amber">{line.name}</Link>
            <p className="label mt-1 text-ink-soft">{line.sizeLabel}</p>
            {line.box && (
              <p className="mt-1 text-xs text-ink-soft">
                {line.box.slugs.map((s) => bySlug(s)?.name).join(' · ')}
                {line.box.note && <><br />Note: “{line.box.note}”</>}
              </p>
            )}
          </div>
          <p className="price shrink-0 font-medium">{formatPrice(line.unitPrice * line.qty)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantityStepper size="sm" value={line.qty} min={0} onChange={(n) => setQty(line.key, n)} label={`Quantity of ${line.name}`} />
          {!compact && (
            <button onClick={() => remove(line.key)} className="label flex min-h-10 items-center gap-1 text-ink-soft hover:text-ink">
              <Icon name="trash" size={14} /> Remove
            </button>
          )}
        </div>
      </div>
    </li>
  )
}

/** "Pairs well with…" — slow embla carousel */
export function Upsell({ exclude, title = 'Pairs well with…' }: { exclude: string[]; title?: string }) {
  const [ref] = useEmblaCarousel({ align: 'start', dragFree: true })
  const add = useAddToCart()
  const picks = products.filter((p) => !exclude.includes(p.slug) && (p.kind === 'infusion' || p.badges.includes('Bestseller'))).slice(0, 6)
  return (
    <div>
      <p className="label mb-3 text-amber">{title}</p>
      <div className="overflow-hidden" ref={ref} data-cursor="drag">
        <ul className="flex gap-3">
          {picks.map((p: Product) => (
            <li key={p.slug} className="flex w-44 shrink-0 flex-col rounded-[14px] bg-oat p-3">
              <Link to={`/honey/${p.slug}`} className="relative mx-auto block h-24 w-16">
                <ProductImage p={p} className="h-full w-full" />
              </Link>
              <p className="mt-2 truncate font-display text-base">{p.name}</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="price text-sm">{formatPrice(minPrice(p))}</span>
                <button onClick={(e) => add(p, p.sizes[0].grams, 1, e.currentTarget)} className="grid h-9 w-9 place-items-center rounded-full bg-ink text-ivory transition-colors hover:bg-gold hover:text-ink" aria-label={`Add ${p.name} to basket`}>
                  <Icon name="plus" size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function whatsappOrderText(lines: CartLine[]) {
  const sub = cartSubtotal(lines)
  const ship = shippingFor(sub)
  return [
    `Hello ${brand.name}! I’d like to order:`,
    ...lines.map((l) => `• ${l.name} (${l.sizeLabel}) × ${l.qty} — ${formatPrice(l.unitPrice * l.qty)}`),
    `Subtotal: ${formatPrice(sub)}`,
    `Shipping: ${ship ? formatPrice(ship) : 'Free'}`,
    `Total: ${formatPrice(sub + ship)}`,
  ].join('\n')
}

export function WhatsAppOrder({ lines, className }: { lines: CartLine[]; className?: string }) {
  return (
    <a
      href={whatsappLink(whatsappOrderText(lines))}
      target="_blank"
      rel="noreferrer"
      className={cn('inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/80 px-6 text-[0.95rem] font-medium transition-colors hover:bg-mist', className)}
    >
      <Icon name="whatsapp" size={18} /> Order on WhatsApp
    </a>
  )
}
