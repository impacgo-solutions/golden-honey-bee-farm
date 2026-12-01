import { pfundHex, type Product } from '@/content/products'
import { shot } from '@/lib/shots'
import { cn } from '@/lib/format'
import { Jar } from '@/components/illustrations/Jar'

/** Product photo (rendered packshot) with the SVG jar as a fallback. */
export function ProductImage({ p, className, eager, alt }: { p: Pick<Product, 'slug' | 'name' | 'pfundGrade' | 'texture' | 'floralSource'>; className?: string; eager?: boolean; alt?: string }) {
  const src = shot(p.slug)
  if (!src) return <Jar tint={pfundHex(p)} name={p.name} sub={p.floralSource} texture={p.texture} className={className} title={alt ?? p.name} />
  return <img src={src} alt={alt ?? `${p.name} — ${p.floralSource}`} loading={eager ? 'eager' : 'lazy'} decoding="async" width={640} height={800} className={cn('object-contain', className)} draggable={false} />
}
