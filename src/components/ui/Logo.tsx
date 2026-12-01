import logo from '@/assets/brand/logo.png'
import { cn } from '@/lib/format'

/** The real logo badge (cropped to its black oval) */
export function LogoBadge({ className }: { className?: string }) {
  return (
    <span className={cn('relative block aspect-[0.86] overflow-hidden rounded-[50%] bg-ink shadow-warm ring-1 ring-gold/70', className)}>
      <img src={logo} alt="" width={400} height={400} className="absolute left-1/2 top-1/2 h-[124%] w-[124%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover" style={{ objectPosition: '50% 48%' }} />
    </span>
  )
}

/** Badge + wordmark used in the header */
export function Logo({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'ivory' }) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoBadge className="h-11 w-auto" />
      <span className="flex flex-col leading-none">
        <span className={cn('display text-[1.35rem] italic', tone === 'ink' ? 'text-ink' : 'text-ivory')} style={{ fontVariationSettings: "'opsz' 72, 'SOFT' 100, 'WONK' 1" }}>
          Golden Honey
        </span>
        <span className={cn('label mt-1 text-[0.6rem] tracking-[0.24em]', tone === 'ink' ? 'text-amber' : 'text-glow')}>Bee Farm · Est. 2019</span>
      </span>
    </span>
  )
}
