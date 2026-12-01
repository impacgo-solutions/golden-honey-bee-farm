import { bySlug, type Product } from '@/content/products'
import { copy } from '@/content/copy'
import { useWishlist } from '@/store'
import { Seo } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { ProductCard } from '@/components/product/ProductCard'
import { HoneyLink } from '@/components/ui/Buttons'
import { Icon } from '@/components/illustrations/Icons'

export default function Wishlist() {
  const slugs = useWishlist((s) => s.slugs)
  const items = slugs.map((s) => bySlug(s)).filter(Boolean) as Product[]
  return (
    <>
      <Seo title="Wishlist" path="/wishlist" noindex />
      <PageHero label="Wishlist" title="Jars you’ve *saved*." crumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
      <section className="container-x pb-[var(--section-y)]">
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-6 py-10 text-center">
            <Icon name="heart" size={56} strokeWidth={1} className="text-amber" />
            <p className="display text-3xl">{copy.empty.wishlist}</p>
            <HoneyLink to="/shop" icon>Browse honeys</HoneyLink>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        )}
      </section>
    </>
  )
}
