import Fuse from 'fuse.js'
import { products } from '@/content/products'
import { articles } from '@/content/recipes'

const fuse = new Fuse(products, {
  keys: [
    { name: 'name', weight: 3 },
    { name: 'floralSource', weight: 2 },
    { name: 'tasteNotes', weight: 1.5 },
    { name: 'region', weight: 1 },
    { name: 'flavourFamily', weight: 1 },
    { name: 'badges', weight: 0.6 },
    { name: 'uses', weight: 0.6 },
  ],
  threshold: 0.3,
  ignoreLocation: true,
})

const articleFuse = new Fuse(articles, { keys: ['title', 'dek'], threshold: 0.35, ignoreLocation: true })

export const searchProducts = (q: string) => (q.trim() ? fuse.search(q.trim()).slice(0, 8).map((r) => r.item) : [])
export const searchArticles = (q: string) => (q.trim() ? articleFuse.search(q.trim()).slice(0, 3).map((r) => r.item) : [])

export const popularSearches = ['Wild forest', 'Farm honey', 'Gift box', 'Ginger', 'Creamed', 'Andhra', 'Wellness', 'Dark']
