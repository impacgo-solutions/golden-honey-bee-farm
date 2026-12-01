import type { ReactNode } from 'react'
import { cn } from '@/lib/format'

const HEX = 'polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0% 50%)'
const HEX_V = 'polygon(50% 0%, 97% 25%, 97% 75%, 50% 100%, 3% 75%, 3% 25%)'

/** Hexagon frame with a gold border (the honeycomb motif from the logo) */
export function Hexagon({ children, className, pointy = false, border = true }: { children: ReactNode; className?: string; pointy?: boolean; border?: boolean }) {
  const clip = pointy ? HEX_V : HEX
  return (
    <div className={cn('relative', pointy ? 'aspect-[0.9]' : 'aspect-[1.12]', className)}>
      {border && <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-glow via-gold to-amber" style={{ clipPath: clip }} />}
      <div className={cn('absolute overflow-hidden', border ? 'inset-[3.5%]' : 'inset-0')} style={{ clipPath: clip }}>
        {children}
      </div>
    </div>
  )
}
