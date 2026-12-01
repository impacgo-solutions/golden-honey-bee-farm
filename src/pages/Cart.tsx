import { bySlug, type Product } from '@/content/products'
import { copy } from '@/content/copy'
import { cartCount, cartSubtotal, shippingFor, useCart, useRecent } from '@/store'
import { formatPrice } from '@/lib/format'
import { Seo } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { HoneyLink } from '@/components/ui/Buttons'
import { CartLineRow, ShippingProgress, Upsell, WhatsAppOrder } from '@/components/cart/CartParts'
import { ProductCard } from '@/components/product/ProductCard'
import { Jar } from '@/components/illustrations/Jar'
import { SectionHeader } from '@/components/ui/Text'

export default function Cart() {
  const lines = useCart((s) => s.lines)
  const recent = useRecent((s) => s.slugs)
  const sub = cartSubtotal(lines)
  const ship = shippingFor(sub)
  const recentItems = recent.map((s) => bySlug(s)).filter(Boolean).slice(0, 4) as Product[]
  return (
    <>
      <Seo title="Your basket" path="/cart" noindex />
      <PageHero label="Basket" title={lines.length ? `${cartCount(lines)} ${cartCount(lines) === 1 ? 'jar' : 'jars'}, *nearly* yours.` : 'Your basket is *empty*.'} crumbs={[{ label: 'Home', to: '/' }, { label: 'Basket' }]} />
      <section className="container-x pb-[var(--section-y)]">
        {lines.length === 0 ? (
          <div className="flex flex-col items-center gap-6 py-10 text-center">
            <Jar tint="#F4ECDC" level={0.04} className="h-48 w-40" />
            <p className="display text-3xl">{copy.empty.cart}</p>
            <HoneyLink to="/shop" icon>Browse honeys</HoneyLink>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ul className="divide-y divide-hairline border-y border-hairline">{lines.map((l) => <CartLineRow key={l.key} line={l} />)}</ul>
              <div className="mt-10"><Upsell exclude={lines.map((l) => l.slug)} /></div>
            </div>
            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="space-y-5 rounded-[16px] bg-oat p-8 lg:sticky lg:top-[calc(var(--header-h)+24px)]">
                <ShippingProgress subtotal={sub} />
                <div className="flex justify-between border-t border-hairline pt-5"><span>Subtotal</span><span className="price">{formatPrice(sub)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="price">{ship ? formatPrice(ship) : 'Free'}</span></div>
                <div className="flex items-baseline justify-between border-t border-hairline pt-5"><span className="label">Total</span><span className="price font-medium tracking-tight text-4xl">{formatPrice(sub + ship)}</span></div>
                <HoneyLink to="/checkout" className="w-full" icon>Checkout</HoneyLink>
                <WhatsAppOrder lines={lines} className="w-full" />
                <p className="text-center text-xs text-ink-soft">UPI · Cards · Cash on delivery (placeholder)</p>
              </div>
            </aside>
          </div>
        )}
      </section>
      {recentItems.length > 0 && (
        <section className="section-y border-t border-hairline">
          <div className="container-x">
            <SectionHeader label="Recently viewed" headline="Still *thinking* about these?" />
            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{recentItems.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
          </div>
        </section>
      )}
    </>
  )
}
