import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { cartSubtotal, shippingFor, useCart } from '@/store'
import { bySlug } from '@/content/products'
import { formatPrice, cn } from '@/lib/format'
import { Seo } from '@/lib/seo'
import { PageHero } from '@/components/ui/PageHero'
import { HoneyButton, HoneyLink } from '@/components/ui/Buttons'
import { Field, Input, rules, useForm } from '@/components/ui/Form'
import { WhatsAppOrder, whatsappOrderText } from '@/components/cart/CartParts'
import { Icon } from '@/components/illustrations/Icons'
import { Bee } from '@/components/illustrations/Bee'
import { ProductImage } from '@/components/product/ProductImage'

const PAY = [
  { id: 'upi', label: 'UPI', icon: 'drop' },
  { id: 'card', label: 'Card', icon: 'card' },
  { id: 'cod', label: 'Cash on delivery', icon: 'truck' },
  { id: 'whatsapp', label: 'Confirm on WhatsApp', icon: 'whatsapp' },
] as const

/** Placeholder checkout — no real payment is taken. TODO: replace with Razorpay / WhatsApp flow as the client prefers. */
export default function Checkout() {
  const lines = useCart((s) => s.lines)
  const clear = useCart((s) => s.clear)
  const [pay, setPay] = useState<(typeof PAY)[number]['id']>('upi')
  const [done, setDone] = useState<string | null>(null)
  const sub = cartSubtotal(lines)
  const ship = shippingFor(sub)
  const form = useForm(
    { name: '', phone: '', email: '', address: '', city: '', pin: '' },
    { name: rules.required('name'), phone: rules.phone, email: rules.email, address: rules.required('address'), city: rules.required('town or city'), pin: rules.pin },
  )
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.validate()) return
    if (pay === 'whatsapp') {
      const text = `${whatsappOrderText(lines)}\n\nDeliver to: ${form.values.name}, ${form.values.address}, ${form.values.city} ${form.values.pin}. Phone ${form.values.phone}`
      window.open(`https://wa.me/918985554567?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    }
    setDone(`GH-${Math.floor(100000 + Math.random() * 899999)}`)
    clear()
  }

  if (done) {
    return (
      <section className="container-x flex min-h-[70vh] flex-col items-center justify-center gap-6 py-20 text-center">
        <Seo title="Order placed" path="/checkout" noindex />
        <Bee className="w-20 text-ink" style={{ animation: 'float-y 3s ease-in-out infinite' }} />
        <p className="label text-amber">Order {done}</p>
        <h1 className="display text-5xl">Thank you. The bees are <em className="em-word">packing</em>.</h1>
        <p className="max-w-lg text-ink-soft">This is a demo checkout, so no payment was taken. In the live store you’d get a confirmation by SMS and email.</p>
        <HoneyLink to="/shop" icon>Keep browsing</HoneyLink>
      </section>
    )
  }

  return (
    <>
      <Seo title="Checkout" path="/checkout" noindex />
      <PageHero label="Checkout" title="Almost *there*." crumbs={[{ label: 'Basket', to: '/cart' }, { label: 'Checkout' }]} />
      <section className="container-x pb-[var(--section-y)]">
        {lines.length === 0 ? (
          <div className="py-10 text-center"><p className="display text-3xl">Your basket is empty.</p><HoneyLink to="/shop" className="mt-6">Shop honey</HoneyLink></div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <fieldset>
                <legend className="display text-3xl">Delivery</legend>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field id="name" label="Full name" error={form.errors.name}><Input {...form.bind('name')} autoComplete="name" /></Field>
                  <Field id="phone" label="Mobile" error={form.errors.phone}><Input {...form.bind('phone')} type="tel" inputMode="tel" autoComplete="tel" /></Field>
                  <div className="sm:col-span-2"><Field id="email" label="Email" error={form.errors.email}><Input {...form.bind('email')} type="email" autoComplete="email" /></Field></div>
                  <div className="sm:col-span-2"><Field id="address" label="Address" error={form.errors.address}><Input {...form.bind('address')} autoComplete="street-address" /></Field></div>
                  <Field id="city" label="Town / city" error={form.errors.city}><Input {...form.bind('city')} autoComplete="address-level2" /></Field>
                  <Field id="pin" label="PIN code" error={form.errors.pin}><Input {...form.bind('pin')} inputMode="numeric" autoComplete="postal-code" maxLength={6} /></Field>
                </div>
              </fieldset>
              <fieldset>
                <legend className="display text-3xl">Payment</legend>
                <div className="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup">
                  {PAY.map((p) => (
                    <button type="button" key={p.id} role="radio" aria-checked={pay === p.id} onClick={() => setPay(p.id)} className={cn('flex min-h-16 items-center gap-3 rounded-[12px] border px-5 text-left transition-colors', pay === p.id ? 'border-ink bg-mist' : 'border-hairline hover:border-ink/40')}>
                      <Icon name={p.icon} /> {p.label}
                      {pay === p.id && <Icon name="check" size={18} className="ml-auto text-amber" />}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm text-ink-soft">Demo only — no payment is processed.</p>
              </fieldset>
            </div>
            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="space-y-4 rounded-[16px] bg-oat p-8 lg:sticky lg:top-[calc(var(--header-h)+24px)]">
                <p className="display text-2xl">Order summary</p>
                <ul className="space-y-3">
                  {lines.map((l) => (
                    <li key={l.key} className="flex items-center gap-3">
                      <span className="relative h-14 w-11 shrink-0">{bySlug(l.slug) && <ProductImage p={bySlug(l.slug)!} className="h-full w-full" />}<span className="tabular absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[0.65rem] text-ivory">{l.qty}</span></span>
                      <span className="min-w-0 flex-1"><span className="block truncate">{l.name}</span><span className="label text-ink-soft">{l.sizeLabel}</span></span>
                      <span className="price">{formatPrice(l.unitPrice * l.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between border-t border-hairline pt-4"><span>Shipping</span><span className="price">{ship ? formatPrice(ship) : 'Free'}</span></div>
                <div className="flex items-baseline justify-between"><span className="label">Total</span><span className="price font-medium tracking-tight text-4xl">{formatPrice(sub + ship)}</span></div>
                <HoneyButton type="submit" className="w-full" icon>Place order</HoneyButton>
                <WhatsAppOrder lines={lines} className="w-full" />
                <Link to="/cart" className="label block text-center text-ink-soft hover:text-ink">Back to basket</Link>
              </div>
            </aside>
          </form>
        )}
      </section>
    </>
  )
}
