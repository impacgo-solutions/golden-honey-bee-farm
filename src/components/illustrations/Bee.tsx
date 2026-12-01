import type { SVGProps } from 'react'
import { cn } from '@/lib/format'

/** A hand-drawn line bee — elegant, not cartoon. */
export function Bee({ className, wings = true, ...rest }: SVGProps<SVGSVGElement> & { wings?: boolean }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" aria-hidden className={cn('overflow-visible', className)} {...rest}>
      {wings && (
        <g className="bee-wings" style={{ transformOrigin: '30px 18px' }}>
          <path d="M28 18 C18 2 6 6 10 14 C13 20 22 20 28 18 Z" fill="#FBF8F1" fillOpacity="0.6" stroke="currentColor" strokeWidth="1.2" data-draw />
          <path d="M32 17 C34 0 48 0 46 9 C44 16 37 18 32 17 Z" fill="#FBF8F1" fillOpacity="0.6" stroke="currentColor" strokeWidth="1.2" data-draw />
        </g>
      )}
      <path d="M14 28 C14 20 24 17 34 18 C46 19 54 24 54 30 C54 36 46 40 34 40 C22 40 14 36 14 28 Z" fill="var(--honey-gold)" stroke="currentColor" strokeWidth="1.3" data-draw />
      <path d="M26 19 C24 25 24 33 26 39.5 M35 18 C33 25 33 33 35 40 M44 20 C42 26 42 33 44 38.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" data-draw />
      <circle cx="11" cy="27" r="5.5" fill="currentColor" />
      <path d="M8 23 C5 17 2 15 0 15 M11 22 C10 16 9 13 7 11" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" data-draw />
      <path d="M54 30 L60 31" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/** The black oval + gold bee mark, drawn after the real logo. */
export function BeeMark({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden className={className} {...rest}>
      <path d="M17 9c4-6 12-4 11 2-1 4-7 4-11-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" data-draw />
      <path d="M14 14c-2 5 0 10 6 10 6 0 8-6 4-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" data-draw />
      <path d="M16 20c3 0 6-1 8-3M17 25c-2 4-1 8 3 9 3 1 6-1 6-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" data-draw />
      <circle cx="21" cy="35.5" r="1.4" fill="currentColor" />
    </svg>
  )
}

/** Small hand-drawn leaf used in every section label */
export function LeafMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 14" className={cn('h-3 w-5', className)} fill="none" aria-hidden>
      <path d="M1 12 C6 12 9 9 10 6 M10 6 C11 2 16 1 21 2 C20 7 15 10 10 6 Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 5 L18 3" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  )
}

/** Single fine-line honeycomb geometry detail (footer, gift box) — never wallpaper */
export function HoneycombLines({ className, cols = 6, rows = 4 }: { className?: string; cols?: number; rows?: number }) {
  const r = 14
  const w = Math.sqrt(3) * r
  const cells: string[] = []
  for (let row = 0; row < rows; row++) {
    for (let c = 0; c < cols; c++) {
      const cx = c * w + (row % 2 ? w / 2 : 0) + w
      const cy = row * r * 1.5 + r + 2
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = ((60 * i - 30) * Math.PI) / 180
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
      })
      cells.push(`M${pts.join(' L')} Z`)
    }
  }
  return (
    <svg viewBox={`0 0 ${cols * w + w * 1.5} ${rows * r * 1.5 + r * 1.2}`} className={className} fill="none" aria-hidden>
      {cells.map((d, i) => (
        <path key={i} d={d} stroke="currentColor" strokeWidth="0.8" vectorEffect="non-scaling-stroke" data-draw />
      ))}
    </svg>
  )
}
