import { useCallback } from 'react'
import { toast } from 'sonner'
import { useCart, useUI } from '@/store'
import { pfundHex, type Product } from '@/content/products'
import { formatGrams } from '@/lib/format'
import { gsap, prefersReducedMotion } from '@/lib/motion'

/** Flies a little honey jar along a curved path from `from` into the header cart icon. */
export function flyToCart(from: HTMLElement | null, tint: string) {
  const target = document.querySelector<HTMLElement>('[data-cart-icon]')
  if (!from || !target || prefersReducedMotion()) return
  const a = from.getBoundingClientRect()
  const b = target.getBoundingClientRect()
  const jar = document.createElement('div')
  jar.setAttribute('aria-hidden', 'true')
  jar.style.cssText = `position:fixed;left:${a.left + a.width / 2 - 18}px;top:${a.top + a.height / 2 - 22}px;width:36px;height:44px;z-index:300;pointer-events:none;`
  jar.innerHTML = `<svg viewBox="0 0 36 44" width="36" height="44"><rect x="9" y="1" width="18" height="7" rx="2" fill="#17130C"/><path d="M6 10h24c2 0 3 1.5 3 3.5V38c0 3-2 5-5 5H8c-3 0-5-2-5-5V13.5C3 11.5 4 10 6 10Z" fill="${tint}" stroke="#17130C" stroke-width="1.2"/><path d="M8 15v18" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></svg>`
  document.body.appendChild(jar)
  const dx = b.left + b.width / 2 - (a.left + a.width / 2)
  const dy = b.top + b.height / 2 - (a.top + a.height / 2)
  const tl = gsap.timeline({ onComplete: () => jar.remove() })
  tl.to(jar, { duration: 0.9, x: dx, ease: 'power1.inOut' }, 0)
    .to(jar, { duration: 0.9, y: dy, ease: 'back.in(1.6)' }, 0) // the two eases give the curved arc
    .to(jar, { duration: 0.9, rotate: 340, scale: 0.35, ease: 'power2.in' }, 0)
    .to(jar, { duration: 0.15, opacity: 0 }, 0.8)
}

export function useAddToCart() {
  const add = useCart((s) => s.add)
  const bump = useUI((s) => s.bumpCart)
  const announce = useUI((s) => s.announce)

  return useCallback(
    (p: Product, grams: number, qty = 1, origin?: HTMLElement | null) => {
      const size = p.sizes.find((s) => s.grams === grams) ?? p.sizes[0]
      if (size.price == null) return
      const label = size.label ?? formatGrams(size.grams)
      add({ slug: p.slug, name: p.name, grams: size.grams, sizeLabel: label, unitPrice: size.price, tint: pfundHex(p), qty })
      flyToCart(origin ?? null, pfundHex(p))
      window.setTimeout(bump, prefersReducedMotion() ? 0 : 820)
      const msg = `${p.name} · ${label} added to your basket`
      announce(msg)
      toast.success(msg)
    },
    [add, bump, announce],
  )
}
