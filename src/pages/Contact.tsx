import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { brand } from '@/content/brand'
import { Seo, orgLd } from '@/lib/seo'
import { whatsappLink } from '@/lib/format'
import { PageHero } from '@/components/ui/PageHero'
import { HoneyButton } from '@/components/ui/Buttons'
import { Field, Input, Textarea, rules, useForm } from '@/components/ui/Form'
import { Icon } from '@/components/illustrations/Icons'
import { LogoBadge } from '@/components/ui/Logo'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const form = useForm({ name: '', email: '', phone: '', message: '' }, { name: rules.required('name'), email: rules.email, message: rules.required('message') })
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.validate()) return
    // TODO: replace — connect the form to the client's inbox
    setSent(true)
    toast.success('Message sent — thank you!')
    form.reset()
  }
  return (
    <>
      <Seo title="Contact" description={`Call ${brand.contact.phones[0]}, WhatsApp, or visit us at ${brand.contact.address.join(', ')}.`} path="/contact" jsonLd={{ ...orgLd, '@type': 'LocalBusiness' }} />
      <PageHero label="Contact" title="Come say *hello*." intro="Questions about a honey, an order, or visiting the farm? We’re a call away." crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} art="sun" />
      <section className="container-x grid gap-14 pb-[var(--section-y)] lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <div className="flex items-center gap-5 rounded-[16px] bg-night p-6 text-ivory">
            <LogoBadge className="h-20" />
            <div>
              <p className="display text-2xl text-glow">{brand.name}</p>
              <p className="text-sm text-ivory/70">{brand.contact.person} · {brand.contact.hours}</p>
            </div>
          </div>
          <a href={whatsappLink('Hello Golden Honey Bee Farm!')} target="_blank" rel="noreferrer" className="sheen flex min-h-16 items-center justify-between rounded-[16px] bg-gold px-6 font-medium text-ink transition-colors hover:bg-glow">
            <span className="flex items-center gap-3 text-lg"><Icon name="whatsapp" size={26} /> Chat on WhatsApp</span>
            <Icon name="arrowUpRight" />
          </a>
          <ul className="divide-y divide-hairline border-y border-hairline">
            {brand.contact.phones.map((p, i) => (
              <li key={p}><a href={brand.contact.phoneHrefs[i]} className="flex min-h-16 items-center gap-4 text-lg hover:text-amber"><Icon name="phone" /> <span className="tabular">{p}</span></a></li>
            ))}
            <li><a href={`mailto:${brand.contact.email}`} className="flex min-h-16 items-center gap-4 break-all text-lg hover:text-amber"><Icon name="mail" /> {brand.contact.email}</a></li>
            <li className="flex gap-4 py-5 text-lg"><Icon name="pin" className="mt-1 shrink-0" /><address className="not-italic">{brand.contact.address.map((l) => <span key={l} className="block">{l}</span>)}</address></li>
            <li><a href={brand.social.instagram.url} target="_blank" rel="noreferrer" className="flex min-h-16 items-center gap-4 text-lg hover:text-amber"><Icon name="instagram" /> {brand.social.instagram.handle}</a></li>
          </ul>
        </div>
        <div className="space-y-10 lg:col-span-7">
          <div className="arch overflow-hidden bg-oat">
            <iframe title="Map to Golden Honey Bee Farm, Biccavolu" src={`https://www.google.com/maps?q=${encodeURIComponent(brand.contact.mapQuery)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[16/11] w-full border-0" style={{ filter: 'sepia(.35) saturate(.8)' }} />
          </div>
          {sent ? (
            <div className="rounded-[16px] bg-oat p-10 text-center">
              <p className="display text-3xl">Thank you — we’ll reply soon.</p>
              <button onClick={() => setSent(false)} className="label mt-6 text-amber">Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Name" error={form.errors.name}><Input {...form.bind('name')} autoComplete="name" /></Field>
              <Field id="email" label="Email" error={form.errors.email}><Input {...form.bind('email')} type="email" autoComplete="email" /></Field>
              <div className="sm:col-span-2"><Field id="phone" label="Phone (optional)"><Input {...form.bind('phone')} type="tel" autoComplete="tel" /></Field></div>
              <div className="sm:col-span-2"><Field id="message" label="Message" error={form.errors.message}><Textarea {...form.bind('message')} /></Field></div>
              <div className="sm:col-span-2"><HoneyButton type="submit" icon>Send message</HoneyButton></div>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
