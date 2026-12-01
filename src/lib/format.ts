import { brand } from '@/content/brand'

const THIN = ' '
const nf = new Intl.NumberFormat(brand.currency.locale, { maximumFractionDigits: 0 })

/** ₹ with a thin space, tabular numbers handled by CSS `.price` */
export const formatPrice = (n: number | null | undefined) => (n == null ? 'Enquire' : `${brand.currency.symbol}${THIN}${nf.format(n)}`)

export const formatGrams = (g: number) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`)

export const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ')

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export const whatsappLink = (text: string) => `https://wa.me/${brand.contact.whatsapp}?text=${encodeURIComponent(text)}`

/** Safe localStorage helpers (private mode / blocked storage) */
export const safeStorage = {
  get(key: string) {
    try { return window.localStorage.getItem(key) } catch { return null }
  },
  set(key: string, v: string) {
    try { window.localStorage.setItem(key, v) } catch { /* ignore */ }
  },
}
export const safeSession = {
  get(key: string) {
    try { return window.sessionStorage.getItem(key) } catch { return null }
  },
  set(key: string, v: string) {
    try { window.sessionStorage.setItem(key, v) } catch { /* ignore */ }
  },
}
