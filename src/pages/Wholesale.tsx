import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { supplies } from '@/content/products'
import { brand } from '@/content/brand'
import { Seo } from '@/lib/seo'
import { whatsappLink } from '@/lib/format'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeader, Stagger } from '@/components/ui/Text'
import { HoneyButton } from '@/components/ui/Buttons'
import { Field, Input, Select, Textarea, rules, useForm } from '@/components/ui/Form'
import { Botanical, type BotanicalName } from '@/components/illustrations/Botanicals'
import { Icon } from '@/components/illustrations/Icons'

const ART: BotanicalName[] = ['hive', 'frame', 'drop']

export default function Wholesale() {
  const [sent, setSent] = useState(false)
  const form = useForm(
    { name: '', business: '', phone: '', email: '', interest: 'bulk-wholesale-honey', quantity: '', message: '' },
    { name: rules.required('name'), phone: rules.phone, email: rules.email, quantity: rules.required('rough quantity') },
  )
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.validate()) return
    // TODO: replace — connect to the client's email/CRM endpoint. For now we also offer WhatsApp.
    setSent(true)
    toast.success('Enquiry received — we’ll call you within one working day.')
  }
  const v = form.values
  const waText = `Wholesale enquiry\nName: ${v.name}\nBusiness: ${v.business}\nPhone: ${v.phone}\nInterest: ${supplies.find((s) => s.slug === v.interest)?.name}\nQuantity: ${v.quantity}\n${v.message}`

  return (
    <>
      <Seo title="Wholesale honey & bee supplies" description="Bulk raw honey in 5 kg and 25 kg tins, and bee boxes & colonies for new beekeepers — from Golden Honey Bee Farm, East Godavari." path="/wholesale" />
      <PageHero label="Wholesale & bee supplies" title="Honey by the *tin*. Bees by the box." intro="For hotels, bakeries, Ayurvedic makers and retailers — and for anyone ready to keep their first colony." crumbs={[{ label: 'Home', to: '/' }, { label: 'Wholesale' }]} art="frame" />

      <section className="container-x pb-[var(--section-y)]">
        <Stagger className="grid gap-6 md:grid-cols-3">
          {supplies.map((s, i) => (
            <article key={s.slug} data-stagger className="flex flex-col rounded-[16px] bg-oat p-8">
              <div className="h-24 w-24 text-ink"><Botanical name={ART[i]} /></div>
              <p className="label mt-6 text-amber">{s.unit}</p>
              <h2 className="display mt-2 text-3xl">{s.name}</h2>
              <p className="mt-3 text-ink-soft">{s.body}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {s.points.map((p) => <li key={p} className="flex gap-2"><Icon name="check" size={16} className="mt-0.5 shrink-0 text-amber" />{p}</li>)}
              </ul>
              <p className="label mt-auto pt-8 text-ink-soft">Price on enquiry</p>
            </article>
          ))}
        </Stagger>
      </section>

      <section className="bg-oat section-y" id="enquiry">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader label="Enquiry" headline="Tell us what you *need*." intro="We reply within one working day with pricing, availability and delivery." />
            <div className="mt-10 space-y-3">
              {brand.contact.phones.map((p, i) => (
                <a key={p} href={brand.contact.phoneHrefs[i]} className="flex min-h-11 items-center gap-3 text-lg"><Icon name="phone" /> <span className="tabular">{p}</span></a>
              ))}
              <a href={`mailto:${brand.contact.email}`} className="flex min-h-11 items-center gap-3 break-all text-lg"><Icon name="mail" /> {brand.contact.email}</a>
            </div>
          </div>
          <div className="lg:col-span-7">
            {sent ? (
              <div className="rounded-[16px] bg-ivory p-10 text-center">
                <p className="display text-4xl">Thank you, {v.name.split(' ')[0]}.</p>
                <p className="mt-4 text-ink-soft">We’ve noted your enquiry and will call {v.phone} soon. Want a faster reply?</p>
                <a href={whatsappLink(waText)} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-ivory hover:bg-gold hover:text-ink"><Icon name="whatsapp" /> Send it on WhatsApp too</a>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-4 rounded-[16px] bg-ivory p-6 sm:grid-cols-2 sm:p-10">
                <Field id="name" label="Your name" error={form.errors.name}><Input {...form.bind('name')} autoComplete="name" /></Field>
                <Field id="business" label="Business (optional)"><Input {...form.bind('business')} autoComplete="organization" /></Field>
                <Field id="phone" label="Phone" error={form.errors.phone}><Input {...form.bind('phone')} type="tel" autoComplete="tel" inputMode="tel" /></Field>
                <Field id="email" label="Email" error={form.errors.email}><Input {...form.bind('email')} type="email" autoComplete="email" /></Field>
                <Field id="interest" label="Interested in"><Select {...form.bind('interest')}>{supplies.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</Select></Field>
                <Field id="quantity" label="Rough quantity" error={form.errors.quantity} hint="e.g. 50 kg / month, or 2 bee boxes"><Input {...form.bind('quantity')} /></Field>
                <div className="sm:col-span-2"><Field id="message" label="Anything else?"><Textarea {...form.bind('message')} /></Field></div>
                <div className="sm:col-span-2"><HoneyButton type="submit" icon>Send enquiry</HoneyButton></div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
