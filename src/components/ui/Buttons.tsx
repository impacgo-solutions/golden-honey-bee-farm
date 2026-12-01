import { forwardRef, useRef, type ButtonHTMLAttributes, type ReactNode, type MouseEvent } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/format'
import { gsap, isFinePointer, prefersReducedMotion } from '@/lib/motion'
import { Icon } from '@/components/illustrations/Icons'

type Variant = 'ink' | 'gold' | 'ivory' | 'outline'

const base =
  'sheen group/btn relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 font-sans text-[0.95rem] font-medium tracking-[0.01em] transition-[color,transform,box-shadow] duration-500 ease-[var(--ease-honey)] disabled:pointer-events-none disabled:opacity-50 select-none'
const variants: Record<Variant, string> = {
  ink: 'bg-ink text-ivory hover:text-ink focus-visible:text-ink shadow-warm',
  gold: 'bg-gold text-ink hover:text-ivory focus-visible:text-ivory',
  ivory: 'bg-ivory text-ink hover:text-ink',
  outline: 'bg-transparent text-ink ring-1 ring-inset ring-ink/80 hover:text-ink',
}
const fillColor: Record<Variant, string> = { ink: 'var(--honey-gold)', gold: 'var(--ink)', ivory: 'var(--honey-gold)', outline: 'var(--honey-mist)' }

function Inner({ children, variant, icon }: { children: ReactNode; variant: Variant; icon?: boolean }) {
  return (
    <>
      {/* liquid fill rising with a wavy top edge */}
      <span aria-hidden className="pointer-events-none absolute inset-x-[-10%] bottom-0 h-[160%] translate-y-full transition-transform duration-700 ease-[var(--ease-honey)] group-hover/btn:translate-y-[8%] group-focus-visible/btn:translate-y-[8%]">
        <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="block h-3 w-full" style={{ fill: fillColor[variant] }}>
          <path d="M0 10 C 25 0, 50 20, 75 10 S 125 0, 150 10 S 190 18, 200 10 V20 H0 Z" />
        </svg>
        <span className="block h-full w-full" style={{ background: fillColor[variant] }} />
      </span>
      {/* rolling label */}
      <span className="relative z-[2] block h-[1.3em] overflow-hidden leading-[1.3em]">
        <span className="flex flex-col transition-transform duration-500 ease-[var(--ease-honey)] group-hover/btn:-translate-y-1/2 group-focus-visible/btn:-translate-y-1/2" style={{ height: '2.6em', lineHeight: '1.3em' }}>
          <span className="flex h-[1.3em] items-center gap-2 leading-[1.3em]">{children}</span>
          <span aria-hidden className="flex h-[1.3em] items-center gap-2 leading-[1.3em]">{children}</span>
        </span>
      </span>
      {icon && <Icon name="arrowRight" size={18} className="relative z-[2] transition-transform duration-500 group-hover/btn:translate-x-1" />}
    </>
  )
}

/** magnetic pull on fine pointers */
function useMagnet() {
  const ref = useRef<HTMLElement | null>(null)
  const onMove = (e: MouseEvent) => {
    if (!ref.current || !isFinePointer() || prefersReducedMotion()) return
    const r = ref.current.getBoundingClientRect()
    gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.6, ease: 'power3.out' })
  }
  const onLeave = () => ref.current && gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' })
  return { ref, onMove, onLeave }
}

type HoneyButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; icon?: boolean; magnetic?: boolean }

export const HoneyButton = forwardRef<HTMLButtonElement, HoneyButtonProps>(function HoneyButton(
  { children, className, variant = 'ink', icon, magnetic = true, ...rest },
  fwd,
) {
  const m = useMagnet()
  return (
    <button
      ref={(el) => {
        m.ref.current = el
        if (typeof fwd === 'function') fwd(el)
        else if (fwd) fwd.current = el
      }}
      onMouseMove={magnetic ? m.onMove : undefined}
      onMouseLeave={magnetic ? m.onLeave : undefined}
      className={cn(base, variants[variant], className)}
      {...rest}
    >
      <Inner variant={variant} icon={icon}>{children}</Inner>
    </button>
  )
})

export function HoneyLink({ children, className, variant = 'ink', icon, ...rest }: LinkProps & { variant?: Variant; icon?: boolean }) {
  const m = useMagnet()
  return (
    <Link
      ref={(el) => { m.ref.current = el }}
      onMouseMove={m.onMove}
      onMouseLeave={m.onLeave}
      className={cn(base, variants[variant], className)}
      {...rest}
    >
      <Inner variant={variant} icon={icon}>{children}</Inner>
    </Link>
  )
}

/** Underline draws in from the left and out to the right */
export function DrawLink({ children, className, tone = 'ink', ...rest }: LinkProps & { tone?: 'ink' | 'ivory' }) {
  return (
    <Link
      className={cn(
        'group/dl relative inline-flex items-center gap-2 py-1 font-medium',
        tone === 'ink' ? 'text-ink' : 'text-ivory',
        className,
      )}
      {...rest}
    >
      <span className="relative">
        {children}
        <span aria-hidden className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-right scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-honey)] group-hover/dl:origin-left group-hover/dl:scale-x-100 group-focus-visible/dl:origin-left group-focus-visible/dl:scale-x-100" />
      </span>
    </Link>
  )
}

/** "View all →" — the arrow swaps out and a new one slides in */
export function ArrowLink({ children, className, tone = 'ink', ...rest }: LinkProps & { tone?: 'ink' | 'ivory' }) {
  return (
    <Link className={cn('group/al inline-flex shrink-0 items-center gap-3 whitespace-nowrap font-medium', tone === 'ink' ? 'text-ink' : 'text-ivory', className)} {...rest}>
      <span className="relative">
        {children}
        <span aria-hidden className="absolute -bottom-0.5 left-0 h-[1.5px] w-full bg-gold" />
      </span>
      <span className={cn('relative grid h-9 w-9 place-items-center overflow-hidden rounded-full ring-1', tone === 'ink' ? 'ring-ink/25' : 'ring-ivory/30')}>
        <Icon name="arrowRight" size={16} className="transition-transform duration-500 ease-[var(--ease-honey)] group-hover/al:translate-x-8" />
        <Icon name="arrowRight" size={16} className="absolute -translate-x-8 transition-transform duration-500 ease-[var(--ease-honey)] group-hover/al:translate-x-0" />
      </span>
    </Link>
  )
}

export function IconButton({ label, children, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button aria-label={label} className={cn('relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 hover:bg-oat', className)} {...rest}>
      {children}
    </button>
  )
}
