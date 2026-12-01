import * as Accordion from '@radix-ui/react-accordion'
import { faqs } from '@/content/faq'
import { Seo } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { Icon } from '@/components/illustrations/Icons'

export function FaqList({ items = faqs }: { items?: typeof faqs }) {
  const groups = [...new Set(items.map((f) => f.group))]
  return (
    <div className="space-y-14">
      {groups.map((g) => (
        <div key={g}>
          <p className="label mb-4 text-amber">{g}</p>
          <Accordion.Root type="single" collapsible className="border-t border-hairline">
            {items.filter((f) => f.group === g).map((f) => (
              <Accordion.Item key={f.q} value={f.q} className="border-b border-hairline">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-3 text-left font-display text-xl">
                    {f.q}
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-hairline transition-colors group-hover:border-ink">
                      <Icon name="plus" size={16} className="transition-transform duration-500 group-data-[state=open]:rotate-45" />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden">
                  <p className="prose-w pb-6 text-ink-soft">{f.a}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      ))}
    </div>
  )
}

export const faqLd = (items = faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export default function Faq() {
  return (
    <>
      <Seo title="FAQ" description="Answers on crystallisation, raw vs processed honey, storage, delivery and WhatsApp orders." path="/faq" jsonLd={faqLd()} />
      <PageHero label="Questions" title="Honey, *honestly* answered." crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} art="drop" />
      <div className="container-x max-w-4xl pb-[var(--section-y)]"><FaqList /></div>
    </>
  )
}
