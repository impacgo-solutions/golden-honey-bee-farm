import { create } from 'zustand'
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware'
import { bySlug } from '@/content/products'
import { brand } from '@/content/brand'

/** localStorage wrapped in try/catch so private windows never crash the shop */
const safe: StateStorage = {
  getItem: (k) => { try { return window.localStorage.getItem(k) } catch { return null } },
  setItem: (k, v) => { try { window.localStorage.setItem(k, v) } catch { /* ignore */ } },
  removeItem: (k) => { try { window.localStorage.removeItem(k) } catch { /* ignore */ } },
}
const storage = createJSONStorage(() => safe)

export interface CartLine {
  key: string
  slug: string
  name: string
  grams: number
  sizeLabel: string
  unitPrice: number
  qty: number
  tint: string
  box?: { slugs: string[]; note?: string }
}

interface CartState {
  lines: CartLine[]
  add: (line: Omit<CartLine, 'key' | 'qty'> & { qty?: number; key?: string }) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (l) =>
        set((s) => {
          const key = l.key ?? `${l.slug}:${l.grams}`
          const existing = s.lines.find((x) => x.key === key)
          if (existing && !l.box) {
            return { lines: s.lines.map((x) => (x.key === key ? { ...x, qty: Math.min(99, x.qty + (l.qty ?? 1)) } : x)) }
          }
          return { lines: [...s.lines, { ...l, key: l.box ? `${key}:${Date.now()}` : key, qty: l.qty ?? 1 }] }
        }),
      setQty: (key, qty) => set((s) => ({ lines: qty <= 0 ? s.lines.filter((x) => x.key !== key) : s.lines.map((x) => (x.key === key ? { ...x, qty: Math.min(99, qty) } : x)) })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((x) => x.key !== key) })),
      clear: () => set({ lines: [] }),
    }),
    { name: 'gh-cart', storage, version: 1 },
  ),
)

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0)
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty * l.unitPrice, 0)
export const shippingFor = (subtotal: number) => (subtotal === 0 || subtotal >= brand.freeShippingThreshold ? 0 : 79) // TODO: replace — confirm shipping fee

interface WishState {
  slugs: string[]
  toggle: (slug: string) => boolean
}
export const useWishlist = create<WishState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => {
        const has = get().slugs.includes(slug)
        set({ slugs: has ? get().slugs.filter((s) => s !== slug) : [...get().slugs, slug] })
        return !has
      },
    }),
    { name: 'gh-wishlist', storage },
  ),
)

interface RecentState {
  slugs: string[]
  push: (slug: string) => void
}
export const useRecent = create<RecentState>()(
  persist(
    (set) => ({
      slugs: [],
      push: (slug) => set((s) => ({ slugs: [slug, ...s.slugs.filter((x) => x !== slug)].slice(0, 8) })),
    }),
    { name: 'gh-recent', storage },
  ),
)

interface UIState {
  cartOpen: boolean
  searchOpen: boolean
  bump: number
  announcement: string
  sectionLabel: string
  setCart: (o: boolean) => void
  setSearch: (o: boolean) => void
  bumpCart: () => void
  announce: (msg: string) => void
  setSectionLabel: (l: string) => void
}
export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  bump: 0,
  announcement: '',
  sectionLabel: '',
  setCart: (cartOpen) => set({ cartOpen }),
  setSearch: (searchOpen) => set({ searchOpen }),
  bumpCart: () => set((s) => ({ bump: s.bump + 1 })),
  announce: (announcement) => set({ announcement }),
  setSectionLabel: (sectionLabel) => set({ sectionLabel }),
}))

/** helper to resolve a product for a cart line */
export const lineProduct = (l: CartLine) => bySlug(l.slug)
