import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { copy } from '@/content/copy'
import { FAMILIES, honeys, infusions, pfundHex, spectrum, minPrice, type Family } from '@/content/products'
import { Flip, gsap, useGSAP, prefersReducedMotion } from '@/lib/motion'
import { cn, formatPrice } from '@/lib/format'
import { SectionHeader } from '@/components/ui/Text'
import { ArrowLink } from '@/components/ui/Buttons'
import { ProductImage } from '@/components/product/ProductImage'

const KEYS = Object.keys(FAMILIES) as Family[]
const COLORS: Record<Family, string> = { floral: '#F3E2A0', fruity: '#EDCF6E', herbal: '#B9C49A', woody: '#B26A14', spiced: '#D39226', earthy: '#7A3E0C' }

const arc = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => {
  const p = (r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  const [x0, y0] = p(r1, a0)
  const [x1, y1] = p(r1, a1)
  const [x2, y2] = p(r0, a1)
  const [x3, y3] = p(r0, a0)
  return `M${x0} ${y0} A${r1} ${r1} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 0 0 ${x3} ${y3} Z`
}

export function FlavourWheel({ tone = 'night' }: { tone?: 'night' | 'light' }) {
  const [sel, setSel] = useState<Family>('floral')
  const [hover, setHover] = useState<Family | null>(null)
  const root = useRef<HTMLElement>(null)
  const wheel = useRef<SVGGElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)
  const items = [...honeys, ...infusions].filter((p) => p.flavourFamily === sel).slice(0, 6)
  const darkest = spectrum[spectrum.length - 1]
  const dark = tone === 'night'

  const choose = (f: Family) => {
    if (f === sel) return
    if (grid.current && !prefersReducedMotion()) flipState.current = Flip.getState(grid.current.querySelectorAll('[data-flip]'))
    setSel(f)
  }

  // rotate the wheel so the chosen segment faces the grid (3 o'clock)
  useLayoutEffect(() => {
    const idx = KEYS.indexOf(sel)
    const centre = idx * 60 + 30 - 90
    const d = prefersReducedMotion() ? 0 : 1.4
    if (wheel.current) {
      gsap.to(wheel.current, { rotation: -centre, svgOrigin: '250 250', duration: d, ease: 'honey' })
      // labels counter-rotate so they always stay level and readable
      wheel.current.querySelectorAll<SVGTextElement>('.wheel-label').forEach((t) => {
        gsap.to(t, { rotation: centre, svgOrigin: `${t.dataset.x} ${t.dataset.y}`, duration: d, ease: 'honey' })
      })
    }
    if (flipState.current && grid.current) {
      Flip.from(flipState.current, {
        targets: grid.current.querySelectorAll('[data-flip]'),
        duration: 0.9,
        ease: 'honey',
        absolute: true,
        stagger: 0.04,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.9, stagger: 0.05, ease: 'honey' }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.5 }),
      })
      flipState.current = null
    }
  }, [sel])

  // Spectrum → Wheel: the darkest jar arrives large and settles into the wheel's centre
  useGSAP(
    () => {
      if (prefersReducedMotion() || !dark) return
      const q = gsap.utils.selector(root)
      gsap.fromTo(q('.wheel-centre'), { scale: 2.6, yPercent: -160, opacity: 0.2 }, { scale: 1, yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 25%', scrub: 1 } })
      gsap.from(q('.wheel-seg'), { opacity: 0, scale: 0.6, transformOrigin: '250px 250px', stagger: 0.06, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 50%', once: true } })
    },
    { scope: root },
  )

  const onKey = (e: KeyboardEvent) => {
    const i = KEYS.indexOf(sel)
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); choose(KEYS[(i + 1) % 6]) }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); choose(KEYS[(i + 5) % 6]) }
  }

  return (
    <section ref={root} id="flavour" className={cn('section-y relative overflow-hidden', dark ? 'on-night bg-night text-ivory' : 'bg-oat')} data-section="Find your flavour">
      <div className="container-x">
        <SectionHeader label={copy.wheel.label} headline={copy.wheel.headline} intro={copy.wheel.intro} tone={dark ? 'dark' : 'light'} />
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5">
            <svg viewBox="0 0 500 500" className="w-full overflow-visible" role="radiogroup" aria-label="Flavour families" onKeyDown={onKey}>
              <g ref={wheel}>
                {KEYS.map((k, i) => {
                  const a0 = ((i * 60 - 90) * Math.PI) / 180
                  const a1 = (((i + 1) * 60 - 90) * Math.PI) / 180
                  const active = sel === k
                  const out = active ? 236 : hover === k ? 226 : 212
                  const mid = (a0 + a1) / 2
                  return (
                    <g
                      key={k}
                      className="wheel-seg cursor-pointer outline-none"
                      role="radio"
                      aria-checked={active}
                      aria-label={FAMILIES[k].label}
                      tabIndex={active ? 0 : -1}
                      onClick={() => choose(k)}
                      onMouseEnter={() => setHover(k)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(k)}
                      onBlur={() => setHover(null)}
                    >
                      <path d={arc(250, 250, 108, out, a0 + 0.012, a1 - 0.012)} fill={COLORS[k]} fillOpacity={active ? 1 : dark ? 0.22 : 0.45} stroke={active ? (dark ? '#F2C14E' : '#17130C') : 'transparent'} strokeWidth="1.5" style={{ transition: 'd .6s var(--ease-honey), fill-opacity .6s' }} />
                      <text
                        x={250 + Math.cos(mid) * 166}
                        y={250 + Math.sin(mid) * 166}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        data-x={250 + Math.cos(mid) * 166}
                        data-y={250 + Math.sin(mid) * 166}
                        className="wheel-label font-display"
                        fontSize="19"
                        fontStyle={active ? 'italic' : 'normal'}
                        fill={active ? '#17130C' : dark ? '#FBF8F1' : '#17130C'}
                      >
                        {FAMILIES[k].label}
                      </text>
                    </g>
                  )
                })}
                <circle cx="250" cy="250" r="246" fill="none" stroke={dark ? '#F2C14E' : '#17130C'} strokeOpacity=".25" strokeDasharray="2 6" />
              </g>
              <circle cx="250" cy="250" r="100" fill={dark ? '#15110A' : '#FBF8F1'} stroke={dark ? '#F2C14E' : '#E0A21B'} strokeOpacity=".5" />
            </svg>
            <div className="wheel-centre pointer-events-none absolute left-1/2 top-1/2 h-[30%] w-[22%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute inset-0 rounded-full blur-xl" style={{ background: pfundHex(darkest), opacity: 0.6 }} />
              <ProductImage p={darkest} className="relative h-full w-full" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className={cn('display text-4xl italic', dark ? 'text-glow' : 'text-ink')}>{FAMILIES[sel].label}</p>
                <p className={cn('mt-1', dark ? 'text-ivory/70' : 'text-ink-soft')}>{FAMILIES[sel].blurb}</p>
              </div>
              <ArrowLink to={`/shop?family=${sel}`} tone={dark ? 'ivory' : 'ink'} className="hidden sm:inline-flex">
                Shop {FAMILIES[sel].label.toLowerCase()}
              </ArrowLink>
            </div>
            <ul ref={grid} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-live="polite">
              {items.map((p) => (
                <li key={p.slug} data-flip data-flip-id={`w-${p.slug}`}>
                  <Link to={`/honey/${p.slug}`} className={cn('group flex h-full flex-col items-center rounded-[16px] p-4 text-center transition-colors duration-500', dark ? 'bg-ivory/[0.04] ring-1 ring-ivory/10 hover:bg-ivory/[0.08]' : 'bg-ivory hover:bg-mist')} data-cursor="taste">
                    <span className="relative h-28 w-20">
                      <span className="absolute inset-0 rounded-full blur-xl transition-opacity duration-500 group-hover:opacity-90" style={{ background: pfundHex(p), opacity: 0.45 }} />
                      <ProductImage p={p} className="relative h-full w-full transition-transform duration-700 ease-[var(--ease-honey)] group-hover:-translate-y-2 group-hover:-rotate-3" />
                    </span>
                    <span className="mt-3 font-display text-lg leading-tight">{p.name}</span>
                    <span className={cn('mt-1 text-xs', dark ? 'text-ivory/60' : 'text-ink-soft')}>{p.tasteNotes[0]} · {p.tasteNotes[1]}</span>
                    <span className={cn('price mt-2 text-sm', dark ? 'text-glow' : 'text-ink')}>{formatPrice(minPrice(p))}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
