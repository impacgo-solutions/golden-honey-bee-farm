import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FAMILIES, pfundHex, type Product } from '@/content/products'
import { cn, formatGrams, formatPrice } from '@/lib/format'
import { Icon } from '@/components/illustrations/Icons'
import { Stars, WishlistHeart } from '@/components/ui/Controls'
import { useAddToCart } from '@/hooks/useAddToCart'
import { ProductImage } from './ProductImage'

/** Clean product card: big packshot on a soft honey glow, name, rating, size, price, one-tap add. */
export function ProductCard({ p, layout = 'grid', priority }: { p: Product; layout?: 'grid' | 'list'; priority?: boolean }) {
  const [grams, setGrams] = useState(p.sizes[0].grams)
  const size = p.sizes.find((s) => s.grams === grams) ?? p.sizes[0]
  const tint = pfundHex(p)
  const btn = useRef<HTMLButtonElement>(null)
  const add = useAddToCart()
  const badge = p.stock && p.stock < 12 ? `Only ${p.stock} left` : p.badges[0]
  const list = layout === 'list'

  return (
    <article data-flip-id={p.slug} className={cn('group relative flex rounded-[20px] bg-white p-2 shadow sm:rounded-[24px] sm:p-3-[0_1px_2px_rgba(23,19,12,.04),0_10px_30px_-12px_rgba(90,60,10,.16)] transition-all duration-500 ease-[var(--ease-honey)] hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgba(23,19,12,.05),0_30px_60px_-20px_rgba(138,90,0,.35)]', list ? 'flex-row items-center gap-5' : 'flex-col')}>
      <Link to={`/honey/${p.slug}`} aria-label={p.name} className={cn('relative block overflow-hidden rounded-[18px] bg-[#FFF8E8]', list ? 'aspect-square w-32 shrink-0 sm:w-44' : 'aspect-[4/4.4] w-full')}>
        <span aria-hidden className="absolute inset-0 transition-opacity duration-700" style={{ background: `radial-gradient(55% 50% at 50% 55%, ${tint}55, transparent 72%)` }} />
        <ProductImage p={p} eager={priority} className="absolute inset-[6%] h-[88%] w-[88%] transition-transform duration-700 ease-[var(--ease-honey)] group-hover:-translate-y-1 group-hover:scale-[1.05]" />
        {badge && !list && (
          <span className={cn('label absolute left-2 top-2 rounded-full px-2 py-1 text-[0.52rem] sm:left-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[0.6rem]', badge.startsWith('Only') ? 'bg-rose text-ink' : 'bg-white text-ink shadow-sm')}>{badge}</span>
        )}
      </Link>
      {!list && (
        <div className="absolute right-3.5 top-3.5 z-10 sm:right-5 sm:top-5">
          <WishlistHeart slug={p.slug} name={p.name} className="h-9 w-9 bg-white shadow-sm sm:h-10 sm:w-10" />
        </div>
      )}

      <div className={cn('flex flex-1 flex-col', list ? 'pr-3' : 'px-1.5 pb-1.5 pt-3 sm:px-2 sm:pb-2 sm:pt-4')}>
        <div className="flex items-center justify-between gap-2">
          <p className="label text-[0.62rem] text-amber">{p.kind === 'gift' ? 'Gift box' : p.kind === 'infusion' ? 'Infusion' : FAMILIES[p.flavourFamily].label}</p>
          <span className="hidden items-center gap-1 text-xs text-ink-soft sm:flex"><Stars rating={p.rating} size={11} /> <span className="tabular">({p.reviewCount})</span></span>
        </div>
        <h3 className="mt-1 text-[0.98rem] font-semibold sm:mt-1.5 sm:text-[1.2rem] leading-snug tracking-[-0.01em]">
          <Link to={`/honey/${p.slug}`} className="transition-colors hover:text-amber">{p.name}</Link>
        </h3>
        <p className="mt-1 line-clamp-1 hidden text-sm text-ink-soft sm:block">{p.tasteNotes.join(' · ')}</p>
        {list && <p className="mt-2 hidden max-w-xl text-sm text-ink-soft sm:block">{p.story}</p>}
        {p.sizes.length > 1 && (
          <div className="mt-3 hidden flex-wrap gap-1.5 sm:flex" role="radiogroup" aria-label={`Size for ${p.name}`}>
            {p.sizes.map((s) => (
              <button key={s.grams} role="radio" aria-checked={s.grams === grams} onClick={() => setGrams(s.grams)} className={cn('min-h-8 rounded-full border px-3 text-xs font-medium transition-colors', s.grams === grams ? 'border-ink bg-ink text-ivory' : 'border-hairline text-ink-soft hover:border-ink/40 hover:text-ink')}>
                {s.label ?? formatGrams(s.grams)}
              </button>
            ))}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div>
            <span className="price text-base font-semibold sm:text-xl">{formatPrice(size.price)}</span>
            {p.sizes.length === 1 && <span className="ml-2 hidden text-xs sm:inline text-ink-soft">{size.label ?? formatGrams(size.grams)}</span>}
          </div>
          <button
            ref={btn}
            onClick={() => add(p, size.grams, 1, btn.current)}
            className="sheen inline-flex h-10 w-10 items-center justify-center gap-1.5 rounded-full bg-gold text-sm font-semibold sm:h-11 sm:w-auto sm:pl-4 sm:pr-5 text-ink transition-all duration-300 hover:bg-ink hover:text-ivory"
            aria-label={`Add ${p.name}, ${size.label ?? formatGrams(size.grams)}, to basket`}
          >
            <Icon name="plus" size={16} strokeWidth={2} /> <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </article>
  )
}
