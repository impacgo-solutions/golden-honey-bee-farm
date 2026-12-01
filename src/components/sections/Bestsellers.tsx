import { useRef } from 'react'
import { copy } from '@/content/copy'
import { bestsellerSlugs, bySlug } from '@/content/products'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/motion'
import { SectionHeader } from '@/components/ui/Text'
import { ArrowLink } from '@/components/ui/Buttons'
import { ProductCard } from '@/components/product/ProductCard'

/**
 * Night → ivory: the dark section's golden light expands into a circle that becomes
 * the ivory page; cards rise on a staggered mask.
 */
export function Bestsellers() {
  const root = useRef<HTMLDivElement>(null)
  const list = bestsellerSlugs.map((s) => bySlug(s)!).filter(Boolean)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.fromTo(
        q('.bs-sheet'),
        { clipPath: 'circle(8% at 50% 0%)' },
        { clipPath: 'circle(150% at 50% 0%)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 5%', scrub: 0.6 } },
      )
      gsap.fromTo(q('.bs-ring'), { scale: 0.2, opacity: 1 }, { scale: 3, opacity: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 20%', scrub: 0.6 } })
      gsap.from(q('.bs-card'), { yPercent: 18, opacity: 0, clipPath: 'inset(30% 0 0 0)', duration: 1.3, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: q('.bs-grid')[0], start: 'top 85%', once: true } })
      // viscosity on the grid
      gsap.utils.toArray<HTMLElement>(q('.bs-card')).forEach((card, i) => {
        gsap.to(card, { y: (i % 3) * -24, ease: 'none', scrollTrigger: { trigger: q('.bs-grid')[0], start: 'top bottom', end: 'bottom top', scrub: 1.2 + (i % 3) * 0.3 } })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative bg-night">
      <div aria-hidden className="bs-ring pointer-events-none absolute left-1/2 top-0 z-20 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(242,193,78,.55), rgba(242,193,78,0))' }} />
      <section className="bs-sheet section-y relative bg-ivory" id="bestsellers" data-section="Most loved" style={{ clipPath: 'circle(150% at 50% 0%)' }}>
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader label={copy.bestsellers.label} headline={copy.bestsellers.headline} intro={copy.bestsellers.intro} />
            <ArrowLink to="/shop">View all honeys</ArrowLink>
          </div>
          <div className="bs-grid mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <div key={p.slug} className="bs-card" data-hotm-origin={i === 1 ? '' : undefined}>
                <ProductCard p={p} priority={i < 3} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
