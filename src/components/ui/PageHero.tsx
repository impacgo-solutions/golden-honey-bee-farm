import type { ReactNode } from 'react'
import { Breadcrumbs } from './Controls'
import { Reveal, RevealHeading, SectionLabel } from './Text'
import { Botanical, type BotanicalName } from '@/components/illustrations/Botanicals'
import { cn } from '@/lib/format'

export function PageHero({ label, title, intro, crumbs, art, children, className }: { label: string; title: string; intro?: string; crumbs?: Array<{ label: string; to?: string }>; art?: BotanicalName; children?: ReactNode; className?: string }) {
  return (
    <section className={cn('relative overflow-hidden pb-8 pt-6 lg:pb-20 lg:pt-14', className)}>
      {art && (
        <div className="pointer-events-none absolute -right-6 top-6 hidden w-56 text-ink/25 lg:block" aria-hidden>
          <Botanical name={art} strokeWidth={1.1} />
        </div>
      )}
      <div className="container-x relative">
        {crumbs && <Breadcrumbs items={crumbs} className="mb-6 lg:mb-10" />}
        <Reveal><SectionLabel>{label}</SectionLabel></Reveal>
        <RevealHeading as="h1" text={title} immediate delay={0.2} className="mt-5 max-w-[18ch] text-hero" />
        {intro && (
          <Reveal delay={0.35}>
            <p className="prose-w mt-6 text-lg text-ink-soft md:text-xl">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
