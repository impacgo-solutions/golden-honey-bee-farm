import { useId } from 'react'
import { cn } from '@/lib/format'

interface JarProps {
  tint: string
  name?: string
  sub?: string
  className?: string
  /** level of honey 0–1 */
  level?: number
  backlit?: boolean
  texture?: 'liquid' | 'creamed' | 'comb' | 'raw'
  variant?: 'classic' | 'hex' | 'squat'
  title?: string
  /** on the night section: tinted glass, glowing outline */
  dark?: boolean
  /** lid off (for the hero dipper) */
  open?: boolean
}

/**
 * Placeholder jar art — glass outline, ink lid with a gold band, kraft label with the
 * black-and-gold oval mark (after the real logo), honey tinted by its Pfund colour,
 * a highlight and a meniscus curve.
 */
export function Jar({ tint, name, sub, className, level = 0.86, backlit, texture = 'liquid', variant = 'classic', title, dark, open }: JarProps) {
  const id = useId().replace(/:/g, '')
  const top = 250 - level * 190
  const body =
    variant === 'hex'
      ? 'M48 64 L152 64 L170 92 L170 238 Q170 252 156 252 L44 252 Q30 252 30 238 L30 92 Z'
      : variant === 'squat'
        ? 'M44 70 Q30 70 26 90 L22 222 Q22 252 52 252 L148 252 Q178 252 178 222 L174 90 Q170 70 156 70 Z'
        : 'M56 62 Q34 64 32 92 L32 226 Q32 252 60 252 L140 252 Q168 252 168 226 L168 92 Q166 64 144 62 Z'
  const creamy = texture === 'creamed'
  return (
    <svg viewBox="0 0 200 270" className={cn('overflow-visible', className)} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`h${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={tint} stopOpacity={creamy ? 0.95 : 0.78} />
          <stop offset="0.55" stopColor={tint} />
          <stop offset="1" stopColor="#3a1d04" stopOpacity={creamy ? 0.25 : 0.55} />
        </linearGradient>
        <radialGradient id={`b${id}`} cx="0.42" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#fff6d8" stopOpacity={backlit ? 0.85 : 0.35} />
          <stop offset="1" stopColor={tint} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`c${id}`}>
          <path d={body} />
        </clipPath>
        <pattern id={`comb${id}`} width="18" height="15.6" patternUnits="userSpaceOnUse" patternTransform="scale(1.1)">
          <path d="M4.5 0 L13.5 0 L18 7.8 L13.5 15.6 L4.5 15.6 L0 7.8 Z" fill="none" stroke="#5a3200" strokeOpacity="0.35" strokeWidth="1" />
        </pattern>
      </defs>

      {/* honey */}
      <g clipPath={`url(#c${id})`}>
        <rect x="0" y="0" width="200" height="270" fill={dark ? tint : "#fffaf0"} fillOpacity={dark ? 0.12 : 0.35} />
        <path d={`M20 ${top} Q100 ${top + 9} 180 ${top} L180 270 L20 270 Z`} fill={`url(#h${id})`} />
        <path d={`M20 ${top} Q100 ${top + 9} 180 ${top} L180 270 L20 270 Z`} fill={`url(#b${id})`} />
        {texture === 'comb' && <rect x="20" y={top} width="160" height="200" fill={`url(#comb${id})`} />}
        {creamy && <path d={`M20 ${top} Q100 ${top + 9} 180 ${top} L180 270 L20 270 Z`} fill="#fff" fillOpacity="0.14" />}
        {/* meniscus */}
        <path d={`M34 ${top - 1} Q100 ${top + 10} 166 ${top - 1}`} fill="none" stroke="#fff6dc" strokeOpacity="0.8" strokeWidth="2" />
        {/* glass highlights */}
        <path d="M46 96 Q44 150 48 214" stroke="#fff" strokeOpacity="0.7" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M60 98 Q58 120 60 140" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M156 110 Q160 170 154 226" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      {/* glass outline */}
      <path d={body} fill="none" stroke={dark ? "#F2C14E" : "#17130C"} strokeOpacity={dark ? 0.55 : 1} strokeWidth="1.6" />
      {/* neck */}
      <path d="M58 46 L142 46 L144 62 L56 62 Z" fill={dark ? tint : "#fffaf0"} fillOpacity={dark ? 0.15 : 0.4} stroke={dark ? "#F2C14E" : "#17130C"} strokeOpacity={dark ? 0.5 : 1} strokeWidth="1.4" />
      {/* lid */}
      {!open && (<>
      <rect x="48" y="14" width="104" height="34" rx="6" fill="#17130C" />
      <rect x="48" y="38" width="104" height="3" fill="#E0A21B" />
      <path d="M58 20 L58 34 M70 20 L70 34 M82 20 L82 34 M94 20 L94 34 M106 20 L106 34 M118 20 L118 34 M130 20 L130 34 M142 20 L142 34" stroke="#fff" strokeOpacity="0.08" strokeWidth="2" />
      </>)}
      {open && <path d="M54 46 Q100 40 146 46" fill="none" stroke="#17130C" strokeWidth="1.4" />}
      {/* label */}
      <g>
        <path d="M33 132 L167 132 L167 206 L33 206 Z" fill="#EFE0C2" />
        <path d="M33 132 L167 132 L167 206 L33 206 Z" fill="none" stroke="#17130C" strokeOpacity="0.25" strokeWidth="0.8" />
        <ellipse cx="100" cy="158" rx="25" ry="19" fill="#17130C" stroke="#E0A21B" strokeWidth="1.6" />
        <path d="M92 150 q8 -8 14 0 q-6 4 -14 0 Z M98 158 q6 -4 10 2 q-6 2 -10 -2 Z" fill="#E0A21B" />
        <text x="100" y="170" textAnchor="middle" fontFamily="Fraunces Variable, serif" fontStyle="italic" fontSize="8" fill="#F2C14E" textLength="40" lengthAdjust="spacingAndGlyphs">Golden Honey</text>
        {name && (
          <text x="100" y="190" textAnchor="middle" fontFamily="Fraunces Variable, serif" fontSize={name.length > 16 ? 8.5 : 10.5} fill="#17130C">
            {name.length > 22 ? name.slice(0, 21) + '…' : name}
          </text>
        )}
        {sub && (
          <text x="100" y="200" textAnchor="middle" fontFamily="General Sans, sans-serif" fontSize="5.5" letterSpacing="1.2" fill="#5A5246">
            {sub.toUpperCase()}
          </text>
        )}
      </g>
    </svg>
  )
}
