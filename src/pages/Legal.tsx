import { brand } from '@/content/brand'
import { Seo } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'

function Doc({ sections }: { sections: Array<[string, string]> }) {
  return (
    <div className="container-x max-w-3xl pb-[var(--section-y)]">
      {sections.map(([h, b]) => (
        <section key={h} className="border-t border-hairline py-8">
          <h2 className="display text-2xl">{h}</h2>
          <p className="mt-3 text-ink-soft">{b}</p>
        </section>
      ))}
      <p className="label mt-6 text-ink-soft">Placeholder policy for the demo — to be reviewed before launch.</p>
    </div>
  )
}

// TODO: replace — shipping fee, timelines and returns policy need client confirmation
export function Shipping() {
  return (
    <>
      <Seo title="Shipping & returns" path="/shipping" />
      <PageHero label="Help" title="Shipping & *returns*." crumbs={[{ label: 'Home', to: '/' }, { label: 'Shipping & returns' }]} />
      <Doc
        sections={[
          ['Where we ship', 'Across India, from our farm in East Godavari, Andhra Pradesh.'],
          ['How fast', 'Orders leave within 24 hours on working days and usually arrive in 3–6 working days.'],
          ['What it costs', `Free on orders above ₹${brand.freeShippingThreshold}. A flat ₹79 below that.`],
          ['Packing', 'Glass jars are sealed and wrapped in recyclable kraft padding. If a jar arrives broken, send us a photo on WhatsApp and we’ll replace it.'],
          ['Returns', 'Because honey is food, we can’t take opened jars back. Unopened jars can be returned within 7 days of delivery.'],
        ]}
      />
    </>
  )
}

export function Privacy() {
  return (
    <>
      <Seo title="Privacy" path="/privacy" />
      <PageHero label="Help" title="Your *privacy*." crumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy' }]} />
      <Doc
        sections={[
          ['What we collect', 'Only what we need to deliver your order: name, phone, email and address.'],
          ['How we use it', 'To process orders, answer questions and — if you subscribe — send one newsletter a month.'],
          ['What we never do', 'Sell or share your details with advertisers.'],
          ['Your basket', 'Your basket and wishlist are stored in your own browser so they survive a reload.'],
          ['Contact', `Questions? Email ${brand.contact.email}.`],
        ]}
      />
    </>
  )
}
