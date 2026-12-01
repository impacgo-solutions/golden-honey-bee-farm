/**
 * Infusions, combos and gift boxes live in products.ts (kind: 'infusion' | 'gift')
 * so they share cart, search and product pages. This file holds the box-builder rules.
 * TODO: replace — box prices are placeholders.
 */
export { infusions, giftBoxes } from './products'

export const boxSizes = [
  { id: 'trio', label: 'Tasting Trio', slots: 3, jarGrams: 100, base: 149, blurb: 'Three honeys, 100 g each. The perfect hello.' },
  { id: 'six', label: 'Discovery Six', slots: 6, jarGrams: 100, base: 249, blurb: 'Six honeys, pale to dark. A whole season in a box.' },
] as const
export type BoxSizeId = (typeof boxSizes)[number]['id']

/** price for one 100 g tasting jar of a given honey (derived from its smallest price) */
export const tastingJarPrice = (smallest: number) => Math.max(99, Math.round((smallest * 0.45) / 10) * 10 - 1)
