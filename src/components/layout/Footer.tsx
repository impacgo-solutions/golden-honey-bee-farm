import { forwardRef, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '@/content/brand'
import { copy } from '@/content/copy'
import { Bee, HoneycombLines } from '@/components/illustrations/Bee'
import { Icon } from '@/components/illustrations/Icons'
import { Emph } from '@/components/ui/Text'
import { LogoBadge } from '@/components/ui/Logo'
import { gsap, prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/format'

const COLS = [
  { title: 'Shop', links: [['All honeys', '/shop'], ['Wild forest honey', '/honey/raw-wild-forest-honey'], ['Infusions', '/shop?kind=infusion'], ['Gift boxes', '/gifts'], ['Wholesale & bee supplies', '/wholesale']] },
  { title: 'Learn', links: [['Honey guide', '/guide'], ['Our story', '/story'], ['Journal', '/journal'], ['FAQ', '/faq']] },
  { title: 'Help', links: [['Contact', '/contact'], ['Shipping & returns', '/shipping'], ['Privacy', '/privacy'], ['Wishlist', '/wishlist']] },
] as const

export function Newsletter({ tone = 'night' }: { tone?: 'night' | 'light' }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  const bee = useRef<HTMLSpanElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setState('error')
      return
    }
    // TODO: replace — connect to the client's email provider
    if (bee.current && btn.current && !prefersReducedMotion()) {
      const a = bee.current.getBoundingClientRect()
      const b = btn.current.getBoundingClientRect()
      gsap.timeline()
        .to(bee.current, { duration: 1.1, x: b.left - a.left + b.width / 2 - 20, ease: 'sine.inOut' }, 0)
        .to(bee.current, { duration: 0.55, y: -36, ease: 'sine.out', yoyo: true, repeat: 1 }, 0)
        .to(bee.current, { duration: 0.4, scale: 0, opacity: 0 }, 1)
        .set(bee.current, { x: 0, y: 0, scale: 1, opacity: 1 }, 2.4)
    }
    setState('done')
    setEmail('')
  }
  const dark = tone === 'night'
  return (
    <form onSubmit={submit} noValidate className="relative">
      <span ref={bee} className="pointer-events-none absolute -top-10 left-2 block" aria-hidden>
        <Bee className={cn('h-8 w-10', dark ? 'text-ivory' : 'text-ink')} style={{ animation: 'float-y 3s ease-in-out infinite' }} />
      </span>
      <label htmlFor={`nl-${tone}`} className="sr-only">Email address</label>
      <div className={cn('flex items-center gap-2 rounded-full p-1.5 ring-1', dark ? 'bg-ivory/5 ring-ivory/20 focus-within:ring-glow' : 'bg-ivory ring-hairline focus-within:ring-ink')}>
        <input
          id={`nl-${tone}`}
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setState('idle') }}
          placeholder={copy.newsletter.placeholder}
          aria-invalid={state === 'error'}
          aria-describedby={`nl-msg-${tone}`}
          className={cn('min-h-11 w-full bg-transparent px-4 outline-none', dark ? 'text-ivory placeholder:text-ivory/40' : 'text-ink placeholder:text-ink-soft/60')}
        />
        <button ref={btn} className={cn('sheen min-h-11 shrink-0 rounded-full px-6 font-medium transition-colors', dark ? 'bg-gold text-ink hover:bg-glow' : 'bg-ink text-ivory hover:bg-gold hover:text-ink')}>
          {copy.newsletter.cta}
        </button>
      </div>
      <p id={`nl-msg-${tone}`} role="status" className={cn('mt-3 min-h-5 text-sm', state === 'error' ? (dark ? 'text-rose' : 'text-amber') : dark ? 'text-glow' : 'text-amber')}>
        {state === 'error' ? 'That email looks a little off — mind checking it?' : state === 'done' ? copy.newsletter.success : ''}
      </p>
    </form>
  )
}

export const Footer = forwardRef<HTMLElement>(function Footer(_, ref) {
  const year = new Date().getFullYear()
  return (
    <footer ref={ref} className="on-night relative overflow-hidden bg-night text-ivory">
      <HoneycombLines className="pointer-events-none absolute -right-10 top-10 w-[420px] text-glow/15" cols={7} rows={5} />
      <div className="container-x relative pb-8 pt-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2.2rem,4vw,3.6rem)] text-ivory">
              <Emph text={copy.newsletter.headline} />
            </h2>
            <p className="mt-4 max-w-md text-ivory/70">{copy.newsletter.body}</p>
            <div className="mt-10 max-w-md">
              <Newsletter />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="label text-glow">{c.title}</p>
                <ul className="mt-5 space-y-1">
                  {c.links.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to} className="inline-flex min-h-10 items-center text-ivory/80 transition-colors hover:text-glow">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-3">
              <p className="label text-glow">Visit & call</p>
              <div className="mt-5 grid gap-6 text-ivory/80 sm:grid-cols-2">
                <address className="not-italic leading-relaxed">
                  {brand.name}
                  <br />
                  {brand.contact.address.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
                <div className="space-y-1">
                  {brand.contact.phones.map((p, i) => (
                    <a key={p} href={brand.contact.phoneHrefs[i]} className="flex min-h-10 items-center gap-3 hover:text-glow"><Icon name="phone" size={17} /> <span className="tabular">{p}</span></a>
                  ))}
                  <a href={`mailto:${brand.contact.email}`} className="flex min-h-10 items-center gap-3 break-all hover:text-glow"><Icon name="mail" size={17} /> {brand.contact.email}</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/10 pt-8">
          <div className="flex items-center gap-4">
            <LogoBadge className="h-14" />
            <div className="text-sm text-ivory/60">
              <p>{brand.tagline}</p>
              <p className="label mt-1 text-[0.65rem] text-ivory/45">{brand.fssai}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href={brand.social.instagram.url} target="_blank" rel="noreferrer" aria-label={`Instagram ${brand.social.instagram.handle}`} className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-ivory/20 transition-colors hover:bg-gold hover:text-ink"><Icon name="instagram" /></a>
            <a href={brand.social.youtube.url} target="_blank" rel="noreferrer" aria-label="YouTube channel" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-ivory/20 transition-colors hover:bg-gold hover:text-ink"><Icon name="youtube" /></a>
            <a href={`https://wa.me/${brand.contact.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-ivory/20 transition-colors hover:bg-gold hover:text-ink"><Icon name="whatsapp" /></a>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="Payment methods accepted">
            {['UPI', 'Visa', 'Mastercard', 'RuPay', 'COD'].map((p) => (
              <li key={p} className="label rounded-md border border-ivory/15 px-2.5 py-1.5 text-[0.62rem] text-ivory/60">{p}</li>
            ))}
          </ul>
        </div>

        <p aria-hidden className="display pointer-events-none mt-10 select-none whitespace-nowrap bg-clip-text pb-[0.18em] text-center text-[clamp(3.4rem,15.5vw,15rem)] italic leading-[0.9] text-transparent" style={{ backgroundImage: 'linear-gradient(180deg, rgba(242,193,78,.55), rgba(224,162,27,.08) 85%)', fontVariationSettings: "'opsz' 144, 'SOFT' 100, 'WONK' 1" }}>
          Golden Honey
        </p>
        <div className="mt-8 flex flex-wrap justify-between gap-4 text-xs text-ivory/45">
          <p>© {year} {brand.name}. Biccavolu, East Godavari, Andhra Pradesh.</p>
          <p>Raw · Unheated · From our hive to your home</p>
        </div>
      </div>
    </footer>
  )
})
