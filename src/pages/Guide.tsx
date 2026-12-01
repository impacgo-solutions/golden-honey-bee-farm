import { Link } from 'react-router-dom'
import { PFUND, spectrum } from '@/content/products'
import { faqs } from '@/content/faq'
import { Seo } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeader, Stagger } from '@/components/ui/Text'
import { FlavourWheel } from '@/components/sections/FlavourWheel'
import { Quiz } from '@/components/sections/Quiz'
import { Jar } from '@/components/illustrations/Jar'
import { FaqList, faqLd } from './Faq'
import { ProductImage } from '@/components/product/ProductImage'

export default function Guide() {
  const guideFaqs = faqs.filter((f) => f.group !== 'Orders')
  return (
    <>
      <Seo title="Honey guide" description="Learn to taste honey: the flavour wheel, the Pfund colour scale, crystallisation, raw vs processed, and how to store it." path="/guide" jsonLd={faqLd(guideFaqs)} />
      <PageHero label="Honey guide" title="Learn to taste like a *beekeeper*." intro="Every honey carries its flower, its season and its place. Here’s how to read the jar." crumbs={[{ label: 'Home', to: '/' }, { label: 'Honey guide' }]} art="wildflower" />
      <FlavourWheel tone="light" />
      <Quiz />

      <section className="section-y">
        <div className="container-x">
          <SectionHeader label="The Pfund scale" headline="Colour tells you *flavour*." intro="Beekeepers grade honey by colour on the Pfund scale. As a rule: the lighter the honey, the milder it tastes; the darker, the bolder and more mineral." />
          <Stagger className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {(Object.entries(PFUND) as Array<[keyof typeof PFUND, (typeof PFUND)[keyof typeof PFUND]]>).map(([k, g]) => {
              const ex = spectrum.find((p) => p.pfundGrade === k)
              return (
                <div key={k} data-stagger className="flex flex-col items-center rounded-[16px] bg-oat p-5 text-center">
                  <span className="relative h-28 w-20"><span className="absolute inset-0 rounded-full blur-xl" style={{ background: g.hex, opacity: 0.5 }} /><Jar tint={g.hex} className="relative h-full w-full" /></span>
                  <p className="mt-4 font-display text-lg leading-tight">{g.label}</p>
                  <p className="label mt-1 text-ink-soft">{g.hex}</p>
                  {ex && <Link to={`/honey/${ex.slug}`} className="mt-3 text-sm text-amber underline-offset-4 hover:underline">e.g. {ex.name}</Link>}
                </div>
              )
            })}
          </Stagger>
        </div>
      </section>

      <section className="section-y bg-oat">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader label="Raw vs processed" headline="What we *don’t* do matters most." />
            <div className="mt-10 overflow-hidden rounded-[16px] border border-hairline bg-ivory">
              <table className="w-full text-left text-sm">
                <thead><tr className="border-b border-hairline"><th className="p-4" /><th className="label p-4 text-amber">Our raw honey</th><th className="label p-4 text-ink-soft">Typical processed</th></tr></thead>
                <tbody>
                  {[['Heating', 'Never heated', 'Heated to stay runny'], ['Filtering', 'Cloth-strained', 'Pressure-filtered'], ['Pollen & enzymes', 'Kept in', 'Mostly removed'], ['Blending', 'Single source', 'Often blended'], ['Crystallises?', 'Yes — naturally', 'Slowly, if at all']].map(([a, b, c]) => (
                    <tr key={a} className="border-b border-hairline last:border-0"><th className="p-4 font-medium">{a}</th><td className="p-4">{b}</td><td className="p-4 text-ink-soft">{c}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="lg:pt-24">
            <div className="flex items-end gap-4">
              {spectrum.filter((_, i) => i % 5 === 0).map((p) => (
                <span key={p.slug} className="h-32 w-20"><ProductImage p={p} className="h-full w-full" /></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeader label="FAQ" headline="Crystals, storage & *more*." /></div>
          <div className="lg:col-span-8"><FaqList items={guideFaqs} /></div>
        </div>
      </section>
    </>
  )
}
