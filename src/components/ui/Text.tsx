import { useRef, type ElementType, type ReactNode } from 'react'
import { emphasis } from '@/content/copy'
import { cn } from '@/lib/format'
import { gsap, SplitText, useGSAP, prefersReducedMotion, stagger } from '@/lib/motion'
import { LeafMark } from '@/components/illustrations/Bee'

/** Renders "a *b* c" with Fraunces italic emphasis + a hand-drawn gold underline */
export function Emph({ text }: { text: string }) {
  return (
    <>
      {emphasis(text).map((s, i) =>
        s.em ? (
          <span key={i} className="em-word" data-em>
            {s.text}
            <svg className="em-line" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden>
              <path d="M2 6 C 22 2, 40 9, 60 5 S 90 3, 98 6" fill="none" strokeWidth="2.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" data-underline />
            </svg>
          </span>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </>
  )
}

interface RevealHeadingProps {
  text: string
  as?: ElementType
  className?: string
  /** play immediately (hero) instead of on scroll */
  immediate?: boolean
  delay?: number
  mode?: 'lines' | 'chars'
  soft?: boolean
  id?: string
}

/**
 * Headlines reveal by line inside masks with a slight rotateX (8° → 0).
 * Italic emphasis words arrive 0.1s later, then the gold underline draws.
 */
export function RevealHeading({ text, as: Tag = 'h2', className, immediate, delay = 0, mode = 'lines', soft = true, id }: RevealHeadingProps) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const underlines = el.querySelectorAll('[data-underline]')
      if (prefersReducedMotion()) {
        gsap.set(underlines, { drawSVG: '100%' })
        return
      }
      gsap.set(underlines, { drawSVG: '0%' })
      let split: SplitText | null = null
      const build = () => {
        split = SplitText.create(el, {
          type: mode === 'chars' ? 'lines,words,chars' : 'lines,words',
          linesClass: 'line-mask',
          mask: 'lines',
          autoSplit: true,
          onSplit(self) {
            const targets = mode === 'chars' ? self.chars : self.words
            const ems = targets.filter((t) => (t as HTMLElement).closest('[data-em]'))
            const rest = targets.filter((t) => !ems.includes(t))
            gsap.set(el, { perspective: 600 })
            const tl = gsap.timeline({
              delay,
              scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%', once: true },
            })
            tl.from(rest, { yPercent: 110, rotateX: 8, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: mode === 'chars' ? stagger.chars : 0.05 })
              .from(ems, { yPercent: 110, rotateX: 8, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.04 }, 0.1)
              .to(underlines, { drawSVG: '100%', duration: 0.9, ease: 'honey' }, '-=0.5')
            return tl
          },
        })
      }
      if (document.fonts?.ready) document.fonts.ready.then(build)
      else build()
      return () => split?.revert()
    },
    { scope: ref, dependencies: [text] },
  )
  return (
    <Tag ref={ref} id={id} className={cn(soft && 'soft-heading', className)}>
      <Emph text={text} />
    </Tag>
  )
}

export function SectionLabel({ children, className, tone = 'amber' }: { children: ReactNode; className?: string; tone?: 'amber' | 'glow' | 'ink' }) {
  return (
    <p className={cn('label inline-flex items-center gap-2', tone === 'amber' && 'text-amber', tone === 'glow' && 'text-glow', tone === 'ink' && 'text-ink', className)}>
      <LeafMark />
      {children}
    </p>
  )
}

interface SectionHeaderProps {
  label: string
  headline: string
  intro?: string
  className?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark' | 'gold'
  as?: ElementType
  children?: ReactNode
  id?: string
}

/** label with leaf mark → Fraunces headline → one-line intro, aligned to the grid */
export function SectionHeader({ label, headline, intro, className, align = 'left', tone = 'light', as = 'h2', children, id }: SectionHeaderProps) {
  return (
    <header className={cn('flex flex-col gap-5', align === 'center' && 'items-center text-center', className)}>
      <Reveal>
        <SectionLabel tone={tone === 'dark' ? 'glow' : tone === 'gold' ? 'ink' : 'amber'}>{label}</SectionLabel>
      </Reveal>
      <RevealHeading as={as} id={id} text={headline} className={cn('text-section max-w-[16ch]', tone === 'dark' ? 'text-ivory' : 'text-ink')} />
      {intro && (
        <Reveal delay={0.15}>
          <p className={cn('prose-w text-lg', tone === 'dark' ? 'text-ivory/75' : 'text-ink-soft', align === 'center' && 'mx-auto')}>{intro}</p>
        </Reveal>
      )}
      {children}
    </header>
  )
}

/** Masked rise reveal for any block */
export function Reveal({ children, className, delay = 0, y = 28, as: Tag = 'div' }: { children: ReactNode; className?: string; delay?: number; y?: number; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      gsap.from(ref.current, {
        y,
        opacity: 0,
        duration: 1,
        delay,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
      })
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

/** Children with [data-stagger] rise one after another */
export function Stagger({ children, className, as: Tag = 'div', start = 'top 85%' }: { children: ReactNode; className?: string; as?: ElementType; start?: string }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const items = ref.current.querySelectorAll('[data-stagger]')
      gsap.from(items, {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: ref.current, start, once: true },
      })
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
