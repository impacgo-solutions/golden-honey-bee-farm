import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '@/content/brand'
import { copy } from '@/content/copy'
import { articles, type Article } from '@/content/recipes'
import { bySlug, pfundHex, products } from '@/content/products'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/format'
import { Botanical, type BotanicalName } from '@/components/illustrations/Botanicals'
import { Bee } from '@/components/illustrations/Bee'
import { Icon } from '@/components/illustrations/Icons'
import { SectionHeader, Stagger } from '@/components/ui/Text'
import { ArrowLink } from '@/components/ui/Buttons'
import { ProductImage } from '@/components/product/ProductImage'

const ART: Record<Article['art'], [BotanicalName, BotanicalName]> = {
  tea: ['lemon', 'tulsi'],
  toast: ['chilli', 'garlic'],
  hive: ['hive', 'sunflower'],
  forest: ['neem', 'eucalyptus'],
  jar: ['drop', 'mango'],
  milk: ['cocoa', 'coffee'],
}

/** Illustrated editorial art (until photography exists) */
export function ArticleArt({ a, className }: { a: Article; className?: string }) {
  const p = bySlug(a.honey)
  const tint = p ? pfundHex(p) : '#E4B544'
  const [b1, b2] = ART[a.art]
  return (
    <div className={cn('art-inner relative h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-honey)] group-hover:scale-[1.06]', className)} style={{ background: `radial-gradient(70% 60% at 50% 65%, ${tint}55, transparent 70%), var(--oat)` }}>
      <div className="absolute left-[8%] top-[10%] w-[26%] text-ink/70"><Botanical name={b1} /></div>
      <div className="absolute bottom-[8%] right-[6%] w-[28%] text-ink/60"><Botanical name={b2} /></div>
      <div className="absolute bottom-[10%] left-1/2 h-[58%] w-[30%] -translate-x-1/2">
        {p && <ProductImage p={p} className="h-full w-full" />}
      </div>
    </div>
  )
}

export function ArticleCard({ a, big }: { a: Article; big?: boolean }) {
  return (
    <article className="group" data-stagger>
      <Link to={`/journal/${a.slug}`} className="block" data-cursor="view">
        <div className={cn('arch relative overflow-hidden', big ? 'aspect-[4/5]' : 'aspect-[4/5]')}>
          <ArticleArt a={a} />
        </div>
        <p className="label mt-5 text-amber">{a.kind} · {a.minutes} min</p>
        <h3 className="soft-heading display mt-2 text-[1.75rem] leading-tight transition-colors group-hover:text-amber">{a.title}</h3>
        <p className="mt-2 text-ink-soft">{a.dek}</p>
      </Link>
    </article>
  )
}

export function JournalTeaser() {
  return (
    <section className="section-y bg-ivory" data-section="Journal" aria-labelledby="journal-title">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader id="journal-title" label={copy.journal.label} headline={copy.journal.headline} intro={copy.journal.intro} />
          <ArrowLink to="/journal">Read the journal</ArrowLink>
        </div>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/** Instagram feed (illustrated tiles; swap for the live feed embed later) */
export function InstagramFeed() {
  const root = useRef<HTMLElement>(null)
  const tiles = products.filter((p) => p.kind !== 'gift').filter((_, i) => i % 5 === 0).slice(0, 6)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      q('.ig-tile').forEach((t, i) => gsap.to(t, { y: (i % 2 ? -1 : 1) * 30, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } }))
    },
    { scope: root },
  )
  return (
    <section ref={root} className="section-y overflow-hidden bg-ivory" aria-labelledby="ig-title">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader id="ig-title" label={copy.instagram.label} headline={copy.instagram.headline} />
          <a href={brand.social.instagram.url} target="_blank" rel="noreferrer" className="group inline-flex min-h-11 items-center gap-3 font-medium">
            <Icon name="instagram" /> {brand.social.instagram.handle}
            <Icon name="arrowUpRight" size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
        {/* TODO: replace — connect the live Instagram feed */}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map((p, i) => (
            <li key={p.slug} className="ig-tile">
              <a href={brand.social.instagram.url} target="_blank" rel="noreferrer" className="group relative block aspect-square overflow-hidden rounded-[16px]" aria-label={`Instagram post: ${p.name}`}>
                <div className="absolute inset-0 transition-transform duration-1000 ease-[var(--ease-honey)] group-hover:scale-110" style={{ background: `radial-gradient(60% 60% at 50% 60%, ${pfundHex(p)}66, transparent 70%), ${i % 2 ? 'var(--oat)' : 'var(--honey-mist)'}` }}>
                  {i % 3 === 1 ? (
                    <div className="absolute inset-[22%] text-ink/70"><Bee /></div>
                  ) : (
                    <div className="absolute inset-[18%_30%_10%_30%]"><ProductImage p={p} className="h-full w-full" /></div>
                  )}
                </div>
                <span className="absolute inset-0 grid place-items-center bg-ink/0 text-ivory opacity-0 transition-all duration-500 group-hover:bg-ink/40 group-hover:opacity-100">
                  <Icon name="instagram" size={28} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
