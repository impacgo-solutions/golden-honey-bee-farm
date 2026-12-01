import { useParams } from 'react-router-dom'
import { articles } from '@/content/recipes'
import { brand } from '@/content/brand'
import { bySlug } from '@/content/products'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { formatDate } from '@/lib/format'
import { Breadcrumbs } from '@/components/ui/Controls'
import { RevealHeading, Reveal, SectionHeader } from '@/components/ui/Text'
import { ArticleArt, ArticleCard } from '@/components/sections/Journal'
import { ProductCard } from '@/components/product/ProductCard'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const a = articles.find((x) => x.slug === slug)
  if (!a) return <NotFound />
  const honey = bySlug(a.honey)
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3)
  const ld: object[] = [breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Journal', path: '/journal' }, { name: a.title, path: `/journal/${a.slug}` }])]
  if (a.kind === 'recipe') {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'Recipe',
      name: a.title,
      description: a.dek,
      author: { '@type': 'Organization', name: brand.name },
      datePublished: a.date,
      totalTime: `PT${a.minutes}M`,
      recipeIngredient: a.ingredients,
      recipeInstructions: a.steps?.map((s) => ({ '@type': 'HowToStep', text: s })),
    })
  } else {
    ld.push({ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.dek, datePublished: a.date, author: { '@type': 'Organization', name: brand.name } })
  }
  return (
    <>
      <Seo title={a.title} description={a.dek} path={`/journal/${a.slug}`} jsonLd={ld} />
      <article>
        <header className="container-x pt-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Journal', to: '/journal' }, { label: a.title }]} />
          <div className="mx-auto mt-12 max-w-4xl text-center">
            <p className="label text-amber">{a.kind} · {a.minutes} min · {formatDate(a.date)}</p>
            <RevealHeading as="h1" text={a.title} immediate className="mt-5 text-hero" />
            <Reveal delay={0.3}><p className="mx-auto mt-6 max-w-2xl text-xl text-ink-soft">{a.dek}</p></Reveal>
          </div>
          <div className="arch group relative mx-auto mt-14 aspect-[16/10] max-w-5xl overflow-hidden"><ArticleArt a={a} /></div>
        </header>
        <div className="container-x grid gap-12 py-[var(--section-y)] lg:grid-cols-12">
          <div className="lg:col-span-7 lg:col-start-2">
            {a.ingredients && (
              <section className="rounded-[16px] bg-oat p-8">
                <h2 className="display text-3xl">Ingredients</h2>
                <ul className="mt-5 space-y-2">
                  {a.ingredients.map((i) => <li key={i} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{i}</li>)}
                </ul>
              </section>
            )}
            {a.steps && (
              <section className="mt-12">
                <h2 className="display text-3xl">Method</h2>
                <ol className="mt-6 space-y-6">
                  {a.steps.map((s, i) => (
                    <li key={i} className="grid grid-cols-[3rem_1fr] gap-4">
                      <span className="display text-4xl text-gold">{i + 1}</span>
                      <p className="pt-2 text-lg">{s}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            {a.body?.map((p, i) => (
              <p key={i} className={`prose-w text-lg leading-relaxed text-ink-soft ${i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-ink' : 'mt-6'}`}>{p}</p>
            ))}
          </div>
          {honey && (
            <aside className="lg:col-span-3 lg:col-start-10">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)]">
                <p className="label mb-5 text-amber">Made with</p>
                <ProductCard p={honey} />
              </div>
            </aside>
          )}
        </div>
      </article>
      <section className="section-y border-t border-hairline">
        <div className="container-x">
          <SectionHeader label="Keep reading" headline="More from the *journal*." />
          <div className="mt-12 grid gap-10 md:grid-cols-3">{more.map((m) => <ArticleCard key={m.slug} a={m} />)}</div>
        </div>
      </section>
    </>
  )
}
