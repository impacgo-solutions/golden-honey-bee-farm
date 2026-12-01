import { useState } from 'react'
import { Link } from 'react-router-dom'
import { articles } from '@/content/recipes'
import { Seo } from '@/lib/seo'
import { formatDate, cn } from '@/lib/format'
import { PageHero } from '@/components/ui/PageHero'
import { Stagger } from '@/components/ui/Text'
import { ArticleArt, ArticleCard } from '@/components/sections/Journal'
import { Chip } from '@/components/ui/Controls'

const KINDS = ['all', 'recipe', 'guide', 'story'] as const

export default function Journal() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>('all')
  const [lead, ...rest] = articles
  const list = (kind === 'all' ? rest : articles.filter((a) => a.kind === kind))
  return (
    <>
      <Seo title="Journal" description="Honey recipes, guides and stories from the hives of Golden Honey Bee Farm." path="/journal" />
      <PageHero label="The Journal" title="Recipes, rituals & *hive* notes." crumbs={[{ label: 'Home', to: '/' }, { label: 'Journal' }]} art="dipper" />
      {kind === 'all' && (
        <section className="container-x pb-20">
          <Link to={`/journal/${lead.slug}`} className="group grid items-center gap-10 lg:grid-cols-12" data-cursor="view">
            <div className="arch relative aspect-[5/4] overflow-hidden lg:col-span-7"><ArticleArt a={lead} /></div>
            <div className="lg:col-span-5">
              <p className="label text-amber">{lead.kind} · {lead.minutes} min · {formatDate(lead.date)}</p>
              <h2 className="soft-heading display mt-4 text-[clamp(2.4rem,4.5vw,4.2rem)] transition-colors group-hover:text-amber">{lead.title}</h2>
              <p className="mt-4 text-lg text-ink-soft">{lead.dek}</p>
            </div>
          </Link>
        </section>
      )}
      <section className="container-x pb-[var(--section-y)]">
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter articles">
          {KINDS.map((k) => <Chip key={k} selected={kind === k} onClick={() => setKind(k)}>{k === 'all' ? 'Everything' : k[0].toUpperCase() + k.slice(1) + 's'}</Chip>)}
        </div>
        <Stagger key={kind} className={cn('grid gap-12 md:grid-cols-2 lg:grid-cols-3')}>
          {list.map((a) => <ArticleCard key={a.slug} a={a} />)}
        </Stagger>
      </section>
    </>
  )
}
