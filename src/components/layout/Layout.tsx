import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import { startLenis, stopLenis } from '@/lib/scroll'
import { ScrollTrigger } from '@/lib/motion'
import { useUI } from '@/store'
import { brand } from '@/content/brand'
import { AnnouncementBar } from './AnnouncementBar'
import { Header } from './Header'
import { Footer } from './Footer'
import { RouteTransition } from './RouteTransition'
import { SearchOverlay } from './SearchOverlay'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { Icon } from '@/components/illustrations/Icons'
import { useIsDesktop } from '@/hooks/useMedia'

function LiveRegion() {
  const msg = useUI((s) => s.announcement)
  return (
    <div className="sr-only" aria-live="polite" role="status">
      {msg}
    </div>
  )
}

function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${brand.contact.whatsapp}?text=${encodeURIComponent('Hello Golden Honey Bee Farm! I have a question about your honey.')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-4 right-4 z-[45] flex h-12 sm:bottom-5 sm:right-5 sm:h-14 items-center gap-2 overflow-hidden rounded-full bg-ink pl-4 pr-4 text-ivory shadow-lift ring-1 ring-gold/40 transition-all duration-500 ease-[var(--ease-honey)] hover:bg-gold hover:pr-5 hover:text-ink"
    >
      <Icon name="whatsapp" size={24} />
      <span className="label max-w-0 overflow-hidden whitespace-nowrap transition-all duration-500 group-hover:max-w-40 group-focus-visible:max-w-40">Chat with us</span>
    </a>
  )
}

export function Layout() {
  const loc = useLocation()
  const footer = useRef<HTMLElement>(null)
  const desktop = useIsDesktop()
  const [footerH, setFooterH] = useState(0)

  useEffect(() => {
    startLenis()
    return () => stopLenis()
  }, [])

  // Curtain reveal: the page lifts to expose the fixed night footer (desktop, when it fits)
  useLayoutEffect(() => {
    const el = footer.current
    if (!el) return
    const ro = new ResizeObserver(() => setFooterH(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const curtain = desktop && footerH > 0 && footerH < window.innerHeight * 0.98

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => window.clearTimeout(id)
  }, [loc.pathname, curtain])

  return (
    <>
      <a href="#main" className="sr-only z-[500] rounded-full bg-ink px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <div className="relative z-10 bg-ivory" style={{ marginBottom: curtain ? footerH : 0, boxShadow: curtain ? '0 40px 60px -20px rgba(23,19,12,.35)' : undefined }}>
        <main id="main" tabIndex={-1} className="outline-none">
          <RouteTransition />
        </main>
      </div>
      <div className={curtain ? 'fixed inset-x-0 bottom-0 z-0' : 'relative'}>
        <Footer ref={footer} />
      </div>
      <CartDrawer />
      <SearchOverlay />
      <WhatsAppFab />
      <div className="grain" aria-hidden />
      <LiveRegion />
      <Toaster position="bottom-left" toastOptions={{ duration: 2600 }} icons={{ success: <JarToastIcon /> }} />
    </>
  )
}

function JarToastIcon() {
  return (
    <svg width="18" height="22" viewBox="0 0 36 44" aria-hidden style={{ animation: 'jar-bob 1.2s ease-in-out 1' }}>
      <rect x="9" y="1" width="18" height="7" rx="2" fill="#E0A21B" />
      <path d="M6 10h24c2 0 3 1.5 3 3.5V38c0 3-2 5-5 5H8c-3 0-5-2-5-5V13.5C3 11.5 4 10 6 10Z" fill="#F2C14E" />
    </svg>
  )
}
