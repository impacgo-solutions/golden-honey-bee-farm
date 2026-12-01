import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { copy } from '@/content/copy'
import { honeys, infusions, minPrice, pfundHex, type Product } from '@/content/products'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/motion'
import { cn, formatPrice } from '@/lib/format'
import { Icon } from '@/components/illustrations/Icons'
import { SectionHeader } from '@/components/ui/Text'
import { HoneyButton } from '@/components/ui/Buttons'
import { useAddToCart } from '@/hooks/useAddToCart'
import { ProductImage } from '@/components/product/ProductImage'

type Answers = [string?, string?, string?]

function recommend([use, strength, family]: Answers): Product[] {
  const pool = [...honeys, ...infusions]
  const target = strength === 'mild' ? 1.8 : strength === 'bold' ? 4.6 : 3.2
  const scored = pool.map((p) => {
    let s = 0
    if (use && p.uses.includes(use as never)) s += 3
    s -= Math.abs(p.intensity - target) * 1.4
    if (family === 'earthy' ? p.flavourFamily === 'earthy' || p.flavourFamily === 'woody' : p.flavourFamily === family) s += 4
    if (p.status === 'confirmed') s += 1.2
    s += p.rating - 4.5
    return { p, s }
  })
  return scored.sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.p)
}

export function Quiz() {
  const [step, setStep] = useState(0)
  const [ans, setAns] = useState<Answers>([])
  const root = useRef<HTMLElement>(null)
  const sparkle = useRef<HTMLDivElement>(null)
  const add = useAddToCart()
  const qs = copy.quiz.questions
  const done = step >= qs.length
  const recs = done ? recommend(ans) : []

  const choose = (id: string) => {
    const next = [...ans] as Answers
    next[step] = id
    setAns(next)
    setStep(step + 1)
    if (step + 1 >= qs.length && sparkle.current && !prefersReducedMotion()) {
      requestAnimationFrame(() => {
        const dots = sparkle.current!.children
        gsap.fromTo(dots, { scale: 0, opacity: 1, x: 0, y: 0 }, { scale: () => gsap.utils.random(0.6, 1.4), opacity: 0, x: () => gsap.utils.random(-260, 260), y: () => gsap.utils.random(-160, 120), duration: 1.4, ease: 'power3.out', stagger: 0.01 })
      })
    }
  }

  // Tasting Box → Quiz: a single honey-gold line sweeps across and the section unfolds behind it
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 25%', scrub: 0.6 } })
      tl.fromTo(q('.quiz-line'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.5 })
        .fromTo(q('.quiz-panel'), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', ease: 'none', duration: 0.5 })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="quiz" className="relative bg-ivory pb-[var(--section-y)]" data-section="Honey finder" aria-labelledby="quiz-title">
      <div className="quiz-line mx-auto h-px w-full origin-left bg-gold" aria-hidden />
      <div className="quiz-panel bg-oat pt-[var(--section-y)] pb-[var(--section-y)]">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="quiz-title" label={copy.quiz.label} headline={copy.quiz.headline} intro={copy.quiz.intro} />
            <ol className="mt-10 flex gap-2" aria-label="Quiz progress">
              {qs.map((_, i) => (
                <li key={i} className={cn('h-1 flex-1 rounded-full transition-colors duration-700', i < step ? 'bg-gold' : 'bg-hairline')}>
                  <span className="sr-only">Question {i + 1} {i < step ? 'answered' : ''}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative min-h-[420px] lg:col-span-7 lg:col-start-6">
            <div ref={sparkle} className="pointer-events-none absolute left-1/2 top-1/3 z-10" aria-hidden>
              {Array.from({ length: 28 }, (_, i) => (
                <span key={i} className="absolute h-2 w-2 scale-0 rounded-full" style={{ background: i % 3 ? 'var(--honey-gold)' : 'var(--honey-glow)', clipPath: i % 2 ? 'polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)' : undefined }} />
              ))}
            </div>
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div key={step} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.6, ease: [0.22, 0.9, 0.25, 1] }}>
                  <p className="label text-amber">Question {step + 1} of {qs.length}</p>
                  <h3 className="display mt-4 text-[clamp(2rem,4vw,3.4rem)]">{qs[step].q}</h3>
                  <div className="mt-10 grid gap-3 sm:grid-cols-2">
                    {qs[step].options.map((o, i) => (
                      <button key={o.id} onClick={() => choose(o.id)} className="group flex min-h-16 items-center justify-between rounded-[16px] border border-hairline bg-ivory px-6 text-left text-lg transition-all duration-500 hover:border-ink hover:bg-mist">
                        <span><span className="label mr-3 text-ink-soft">{String.fromCharCode(65 + i)}</span>{o.label}</span>
                        <Icon name="arrowRight" size={18} className="-translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button onClick={() => setStep(step - 1)} className="label mt-8 inline-flex min-h-11 items-center gap-2 text-ink-soft hover:text-ink">
                      <Icon name="arrowLeft" size={14} /> Back
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div key="result" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 0.9, 0.25, 1] }} aria-live="polite">
                  <p className="label text-amber">Poured for you</p>
                  <h3 className="display mt-4 text-[clamp(2rem,4vw,3.4rem)]">Three honeys to <em className="em-word">start</em> with.</h3>
                  <ul className="mt-10 grid gap-4 sm:grid-cols-3">
                    {recs.map((p, i) => (
                      <motion.li key={p.slug} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.12, duration: 0.8 }} className="flex flex-col rounded-[16px] bg-ivory p-5">
                        <Link to={`/honey/${p.slug}`} className="relative mx-auto block h-36 w-24">
                          <span className="absolute inset-0 rounded-full blur-xl" style={{ background: pfundHex(p), opacity: 0.4 }} />
                          <ProductImage p={p} className="relative h-full w-full" />
                        </Link>
                        <p className="mt-4 font-display text-xl">{p.name}</p>
                        <p className="mt-1 text-sm text-ink-soft">{p.tasteNotes.join(' · ')}</p>
                        <div className="mt-auto flex items-center justify-between pt-4">
                          <span className="price font-medium">{formatPrice(minPrice(p))}</span>
                          <button onClick={(e) => add(p, p.sizes[0].grams, 1, e.currentTarget)} className="grid h-11 w-11 place-items-center rounded-full bg-ink text-ivory hover:bg-gold hover:text-ink" aria-label={`Add ${p.name} to basket`}>
                            <Icon name="plus" size={18} />
                          </button>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                  <HoneyButton variant="outline" className="mt-8" onClick={() => { setStep(0); setAns([]) }}>
                    Take it again
                  </HoneyButton>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
