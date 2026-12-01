import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import * as Dialog from '@radix-ui/react-dialog'
import { brand } from '@/content/brand'
import { FAMILIES, bySlug, honeyOfTheMonth, minPrice, pfundHex } from '@/content/products'
import { cn, formatPrice } from '@/lib/format'
import { Icon } from '@/components/illustrations/Icons'
import { Logo } from '@/components/ui/Logo'
import { cartCount, useCart, useUI, useWishlist } from '@/store'
import { getLenis } from '@/lib/scroll'
import { gsap, prefersReducedMotion } from '@/lib/motion'
import { ProductImage } from '@/components/product/ProductImage'

const MEGA = [
  {
    title: 'By flower',
    links: [
      { label: 'Wild forest', to: '/honey/raw-wild-forest-honey' },
      { label: 'Farm honey', to: '/honey/pure-natural-honey' },
      { label: 'Multiflora', to: '/honey/multiflora-honey' },
      { label: 'Coffee blossom', to: '/honey/coffee-blossom-honey' },
      { label: 'Litchi', to: '/honey/litchi-honey' },
      { label: 'Jamun', to: '/honey/jamun-honey' },
    ],
  },
  { title: 'By taste', links: Object.entries(FAMILIES).map(([k, v]) => ({ label: v.label, to: `/shop?family=${k}` })) },
  {
    title: 'By texture',
    links: [
      { label: 'Liquid', to: '/shop?texture=liquid' },
      { label: 'Raw', to: '/shop?texture=raw' },
      { label: 'Creamed', to: '/shop?texture=creamed' },
      { label: 'Honeycomb', to: '/shop?texture=comb' },
      { label: 'Infusions', to: '/shop?kind=infusion' },
    ],
  },
  {
    title: 'Gift boxes',
    links: [
      { label: 'Golden Trio', to: '/honey/golden-trio-gift-box' },
      { label: 'Discovery Six', to: '/honey/discovery-six-box' },
      { label: 'Festive Hamper', to: '/honey/festive-hamper' },
      { label: 'Build your own', to: '/gifts' },
      { label: 'Wholesale & bulk', to: '/wholesale' },
    ],
  },
]

/** cart icon: a tiny jar that fills a little more with each item */
function CartJar({ count }: { count: number }) {
  const level = Math.min(1, count / 8)
  const y = 20 - level * 12
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <clipPath id="cartjar">
        <path d="M6.5 7h11c1 0 1.5.7 1.5 1.6V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8.6C5 7.7 5.5 7 6.5 7Z" />
      </clipPath>
      <rect x="0" y={y} width="24" height="24" fill="var(--honey-gold)" clipPath="url(#cartjar)" style={{ transition: 'y .8s var(--ease-honey)' }} />
      <path d="M8 3h8v4H8zM6.5 7h11c1 0 1.5.7 1.5 1.6V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8.6C5 7.7 5.5 7 6.5 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

export function Header() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const lines = useCart((s) => s.lines)
  const wish = useWishlist((s) => s.slugs.length)
  const { setCart, setSearch, bump, sectionLabel } = useUI()
  const count = cartCount(lines)
  const bubble = useRef<HTMLSpanElement>(null)
  const loc = useLocation()
  const megaTimer = useRef<number | undefined>(undefined)
  const featured = bySlug(honeyOfTheMonth)!

  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240)
        last = y
      }
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    setMega(false)
    setMobile(false)
  }, [loc.pathname, loc.search])

  useEffect(() => {
    if (!bump || !bubble.current || prefersReducedMotion()) return
    gsap.fromTo(bubble.current, { scale: 0.4, y: -6 }, { scale: 1, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' })
  }, [bump])

  useEffect(() => {
    if (!mega) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mega])

  const openMega = () => {
    window.clearTimeout(megaTimer.current)
    setMega(true)
  }
  const closeMega = () => {
    megaTimer.current = window.setTimeout(() => setMega(false), 160)
  }

  const onNight = false
  return (
    <>
      <header
        data-site-header
        className={cn(
          'sticky top-0 z-50 transition-[transform,background-color,box-shadow] duration-700 ease-[var(--ease-honey)]',
          hidden && !mega ? '-translate-y-full' : 'translate-y-0',
          scrolled || mega ? 'bg-ivory/80 shadow-[0_1px_0_var(--hairline)] backdrop-blur-xl' : 'bg-transparent',
        )}
        onMouseLeave={closeMega}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <button className="grid h-11 w-11 place-items-center rounded-full hover:bg-oat lg:hidden" aria-label="Open menu" onClick={() => setMobile(true)}>
              <Icon name="menu" size={22} />
            </button>
            <Link to="/" aria-label={`${brand.name} — home`} className="rounded-full" data-logo>
              <Logo tone={onNight ? 'ivory' : 'ink'} />
            </Link>
            <AnimatePresence mode="wait">
              {sectionLabel && (
                <motion.span
                  key={sectionLabel}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: [0.22, 0.9, 0.25, 1] }}
                  className="label ml-4 hidden border-l border-hairline pl-4 text-ink-soft xl:inline"
                  aria-hidden
                >
                  {sectionLabel}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {brand.nav.map((n) =>
                'mega' in n ? (
                  <li key={n.to} onMouseEnter={openMega}>
                    <button
                      className={cn('group/nav relative flex min-h-11 items-center gap-1 rounded-full px-4 text-[0.95rem] font-medium', mega && 'text-amber')}
                      aria-expanded={mega}
                      aria-controls="mega-menu"
                      onClick={() => setMega((m) => !m)}
                    >
                      {n.label}
                      <Icon name="chevronDown" size={14} className={cn('transition-transform duration-500', mega && 'rotate-180')} />
                    </button>
                  </li>
                ) : (
                  <li key={n.to} onMouseEnter={closeMega}>
                    <NavLink to={n.to} className={({ isActive }) => cn('group/nav relative flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-medium transition-colors hover:text-amber', isActive && 'text-amber')}>
                      {({ isActive }) => (
                        <>
                          {n.label}
                          <span aria-hidden className={cn('absolute inset-x-4 bottom-2 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-honey)]', isActive ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100')} />
                        </>
                      )}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-0.5">
            <button className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-oat" aria-label="Search (press /)" onClick={() => setSearch(true)}>
              <Icon name="search" />
            </button>
            <Link to="/wishlist" className="relative hidden h-11 w-11 place-items-center rounded-full transition-colors hover:bg-oat sm:grid" aria-label={`Wishlist, ${wish} items`}>
              <Icon name="heart" />
              {wish > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-gold" />}
            </Link>
            <button data-cart-icon className="relative grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-oat" aria-label={`Open basket, ${count} items`} onClick={() => setCart(true)}>
              <CartJar count={count} />
              <span ref={bubble} className={cn('tabular absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[0.65rem] font-semibold text-ivory transition-opacity', count ? 'opacity-100' : 'opacity-0')}>
                {count}
              </span>
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {mega && (
            <motion.div
              id="mega-menu"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              exit={{ clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.6, ease: [0.22, 0.9, 0.25, 1] }}
              className="absolute inset-x-0 top-full hidden border-t border-hairline bg-ivory shadow-lift lg:block"
              onMouseEnter={openMega}
            >
              <div className="container-x grid grid-cols-12 gap-8 py-10">
                {MEGA.map((col, ci) => (
                  <div key={col.title} className="col-span-2">
                    <p className="label mb-4 text-amber">{col.title}</p>
                    <ul className="space-y-1">
                      {col.links.map((l, li) => (
                        <motion.li key={l.to} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + ci * 0.05 + li * 0.03, duration: 0.5 }}>
                          <Link to={l.to} className="group/ml inline-flex min-h-9 items-center gap-2 font-display text-lg text-ink transition-colors hover:text-amber">
                            <span className="h-px w-0 bg-gold transition-all duration-500 group-hover/ml:w-4" />
                            {l.label}
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Link to={`/honey/${featured.slug}`} className="group col-span-4 flex items-center gap-6 rounded-[16px] bg-oat p-6 transition-colors hover:bg-mist">
                  <div className="relative h-44 w-32 shrink-0">
                    <div className="absolute inset-0 rounded-full blur-2xl" style={{ background: pfundHex(featured), opacity: 0.35 }} />
                    <ProductImage p={featured} className="sheen relative h-full w-full transition-transform duration-700 group-hover:-rotate-3" />
                  </div>
                  <div>
                    <p className="label text-amber">Honey of the month</p>
                    <p className="display mt-2 text-3xl">{featured.name}</p>
                    <p className="mt-2 text-sm text-ink-soft">{featured.tasteNotes.join(' · ')}</p>
                    <p className="price mt-3 font-medium">from {formatPrice(minPrice(featured))}</p>
                  </div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <Dialog.Root open={mobile} onOpenChange={(o) => { setMobile(o); if (o) getLenis()?.stop(); else getLenis()?.start() }}>
        <AnimatePresence>
          {mobile && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div className="fixed inset-0 z-[70] bg-ink/30 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount>
                <motion.div
                  className="fixed inset-y-0 left-0 z-[71] flex w-[min(92vw,420px)] flex-col overflow-y-auto bg-ivory p-6"
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ duration: 0.6, ease: [0.22, 0.9, 0.25, 1] }}
                >
                  <div className="flex items-center justify-between">
                    <Logo />
                    <Dialog.Close className="grid h-11 w-11 place-items-center rounded-full hover:bg-oat" aria-label="Close menu">
                      <Icon name="close" />
                    </Dialog.Close>
                  </div>
                  <Dialog.Title className="sr-only">Menu</Dialog.Title>
                  <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
                  <nav className="mt-10" aria-label="Mobile">
                    <ul className="space-y-1">
                      {[{ label: 'Home', to: '/' }, ...brand.nav, { label: 'Contact', to: '/contact' }, { label: 'Wishlist', to: '/wishlist' }].map((n, i) => (
                        <motion.li key={n.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6 }}>
                          <Link to={n.to} className="display flex min-h-14 items-center justify-between border-b border-hairline text-3xl">
                            {n.label}
                            <Icon name="arrowRight" size={18} className="text-amber" />
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </nav>
                  <div className="mt-auto space-y-3 pt-10 text-sm text-ink-soft">
                    <a href={brand.contact.phoneHrefs[0]} className="flex min-h-11 items-center gap-3"><Icon name="phone" size={18} /> {brand.contact.phones[0]}</a>
                    <a href={`https://wa.me/${brand.contact.whatsapp}`} className="flex min-h-11 items-center gap-3" target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} /> Order on WhatsApp</a>
                  </div>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  )
}
