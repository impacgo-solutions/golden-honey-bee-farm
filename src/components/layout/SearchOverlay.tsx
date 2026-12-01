import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'motion/react'
import { useUI } from '@/store'
import { popularSearches, searchArticles, searchProducts } from '@/lib/search'
import { minPrice, pfundHex, bestsellerSlugs, bySlug } from '@/content/products'
import { formatPrice } from '@/lib/format'
import { Icon } from '@/components/illustrations/Icons'
import { getLenis } from '@/lib/scroll'
import { ProductImage } from '@/components/product/ProductImage'

export function SearchOverlay() {
  const { searchOpen, setSearch } = useUI()
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const results = useMemo(() => searchProducts(q), [q])
  const articles = useMemo(() => searchArticles(q), [q])
  const suggestions = bestsellerSlugs.slice(0, 4).map((s) => bySlug(s)!)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault()
        setSearch(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setSearch])

  useEffect(() => {
    if (searchOpen) getLenis()?.stop()
    else {
      getLenis()?.start()
      setQ('')
    }
  }, [searchOpen])

  const list = q ? results : suggestions
  return (
    <Dialog.Root open={searchOpen} onOpenChange={setSearch}>
      <AnimatePresence>
        {searchOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                className="fixed inset-0 z-[80] overflow-y-auto bg-ivory"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)' }}
                exit={{ clipPath: 'inset(0 0 100% 0)' }}
                transition={{ duration: 0.7, ease: [0.22, 0.9, 0.25, 1] }}
              >
                <div className="container-x py-6">
                  <div className="flex items-center justify-between">
                    <Dialog.Title className="label text-amber">Search the honey house</Dialog.Title>
                    <Dialog.Close className="grid h-11 w-11 place-items-center rounded-full hover:bg-oat" aria-label="Close search">
                      <Icon name="close" />
                    </Dialog.Close>
                  </div>
                  <form
                    className="mt-10 flex items-center gap-4 border-b-2 border-ink pb-4"
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (results[0]) {
                        nav(`/honey/${results[0].slug}`)
                        setSearch(false)
                      }
                    }}
                  >
                    <Icon name="search" size={30} className="shrink-0 text-amber" />
                    <input
                      autoFocus
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder="Forest, ginger, creamed…"
                      aria-label="Search honeys"
                      className="display w-full bg-transparent text-3xl outline-none placeholder:text-ink/25"
                    />
                    <kbd className="label hidden rounded border border-hairline px-2 py-1 text-ink-soft sm:block">Esc</kbd>
                  </form>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="label mr-2 self-center text-ink-soft">Popular</span>
                    {popularSearches.map((p) => (
                      <button key={p} onClick={() => setQ(p)} className="min-h-10 rounded-full border border-hairline px-4 text-sm transition-colors hover:border-ink hover:bg-mist">
                        {p}
                      </button>
                    ))}
                  </div>

                  <p className="label mt-12 text-ink-soft" aria-live="polite">
                    {q ? `${results.length} ${results.length === 1 ? 'honey' : 'honeys'} found` : 'Most loved right now'}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {list.map((p, i) => (
                      <motion.li key={p.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.5 }}>
                        <Link to={`/honey/${p.slug}`} onClick={() => setSearch(false)} className="group flex items-center gap-4 rounded-[16px] bg-oat p-4 transition-colors hover:bg-mist">
                          <span className="relative h-20 w-14 shrink-0">
                            <span className="absolute inset-0 rounded-full blur-xl" style={{ background: pfundHex(p), opacity: 0.35 }} />
                            <ProductImage p={p} className="relative h-full w-full transition-transform duration-500 group-hover:-rotate-6" />
                          </span>
                          <span className="min-w-0">
                            <span className="display block truncate text-xl">{p.name}</span>
                            <span className="block truncate text-sm text-ink-soft">{p.floralSource}</span>
                            <span className="price mt-1 block text-sm font-medium">{formatPrice(minPrice(p))}</span>
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  {q && results.length === 0 && <p className="mt-6 text-lg text-ink-soft">No honeys match “{q}” yet. Try a flower, a taste or a region.</p>}
                  {articles.length > 0 && (
                    <div className="mt-12">
                      <p className="label text-ink-soft">From the journal</p>
                      <ul className="mt-4 space-y-2">
                        {articles.map((a) => (
                          <li key={a.slug}>
                            <Link to={`/journal/${a.slug}`} onClick={() => setSearch(false)} className="display text-2xl hover:text-amber">
                              {a.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
