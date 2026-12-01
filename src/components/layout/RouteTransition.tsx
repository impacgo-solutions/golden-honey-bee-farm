import { useLayoutEffect, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/motion'
import { scrollToTop } from '@/lib/scroll'

/** Instant, user-friendly page changes: jump to top and fade the new page in softly. */
export function RouteTransition() {
  const loc = useLocation()
  const outlet = useOutlet()
  const ref = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    scrollToTop(true)
    if (ref.current && !prefersReducedMotion()) gsap.fromTo(ref.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform' })
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [loc.pathname])

  return (
    <div ref={ref} key={loc.pathname}>
      {outlet}
    </div>
  )
}
