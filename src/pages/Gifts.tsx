import { giftBoxes } from '@/content/products'
import { Seo } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeader, Stagger } from '@/components/ui/Text'
import { ProductCard } from '@/components/product/ProductCard'
import { BoxBuilder } from '@/components/product/BoxBuilder'
import { ArrowLink } from '@/components/ui/Buttons'

export default function Gifts() {
  return (
    <>
      <Seo title="Honey gift boxes" description="Festive honey gift boxes and a build-your-own tasting box from Golden Honey Bee Farm. Perfect for Diwali, Sankranti, weddings and corporate gifting." path="/gifts" />
      <PageHero label="Gift boxes" title="Gifts that taste of *somewhere*." intro="Ready-made boxes for every occasion, or build your own with a handwritten note. Packed in kraft at our farm in Biccavolu." crumbs={[{ label: 'Home', to: '/' }, { label: 'Gift boxes' }]} art="box" />
      <section className="container-x pb-[var(--section-y)]">
        <Stagger className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {giftBoxes.map((p) => <div key={p.slug} data-stagger><ProductCard p={p} /></div>)}
        </Stagger>
      </section>
      <section className="container-x pb-[var(--section-y)]" id="builder">
        <SectionHeader label="Build your own" headline="Choose the honeys. *Write* the note." intro="Pick a box size, fill every slot, add a message — we’ll pack it by hand." />
        <div className="mt-12"><BoxBuilder full /></div>
        <div className="mt-12 rounded-[16px] border border-hairline p-8 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="display text-2xl">Gifting for a wedding or a company?</p>
            <p className="mt-2 text-ink-soft">Custom labels, bulk pricing and pan-India delivery.</p>
          </div>
          <ArrowLink to="/wholesale" className="mt-6 sm:mt-0">Send an enquiry</ArrowLink>
        </div>
      </section>
    </>
  )
}
