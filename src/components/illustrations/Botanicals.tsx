import type { SVGProps } from 'react'
import { cn } from '@/lib/format'

/**
 * Original hand-drawn botanical set — 1.25px ink strokes, slightly imperfect.
 * Every path carries `data-draw` so DrawSVG can draw it on scroll.
 */
const leaf = (x: number, y: number, len: number, angle: number, w = 0.42) => {
  const rad = (angle * Math.PI) / 180
  const ex = x + Math.cos(rad) * len
  const ey = y + Math.sin(rad) * len
  const nx = -Math.sin(rad) * len * w
  const ny = Math.cos(rad) * len * w
  const mx = (x + ex) / 2
  const my = (y + ey) / 2
  return `M${x.toFixed(1)} ${y.toFixed(1)} Q${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} Q${(mx - nx * 0.9).toFixed(1)} ${(my - ny * 0.9).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} L${(x + (ex - x) * 0.8).toFixed(1)} ${(y + (ey - y) * 0.8).toFixed(1)}`
}
const petals = (cx: number, cy: number, r: number, n: number, rot = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((360 / n) * i + rot) * (Math.PI / 180)
    const ex = cx + Math.cos(a) * r
    const ey = cy + Math.sin(a) * r
    const px = -Math.sin(a) * r * 0.45
    const py = Math.cos(a) * r * 0.45
    return `M${cx} ${cy} Q${(cx + ex) / 2 + px} ${(cy + ey) / 2 + py} ${ex.toFixed(1)} ${ey.toFixed(1)} Q${(cx + ex) / 2 - px} ${(cy + ey) / 2 - py} ${cx} ${cy}`
  }).join(' ')

export const BOTANICALS: Record<string, string[]> = {
  acacia: [
    'M60 156 C58 120 64 90 58 50 C56 36 62 24 60 10',
    ...[30, 50, 70, 90, 110].flatMap((y, i) => [leaf(60, y, 22, i % 2 ? -20 : 200, 0.25), leaf(60, y + 6, 20, i % 2 ? 160 : 20, 0.25)]),
    'M60 10 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M48 22 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M72 26 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0',
  ],
  lavender: [
    'M58 158 C60 120 56 80 62 30',
    'M62 30 q-6 -4 -2 -10 q6 2 2 10 M60 40 q-8 -3 -5 -10 q7 1 5 10 M64 40 q8 -3 5 -10 q-7 1 -5 10 M60 52 q-8 -3 -5 -10 q7 1 5 10 M64 52 q8 -3 5 -10 q-7 1 -5 10 M60 64 q-8 -3 -5 -10 q7 1 5 10 M64 64 q8 -3 5 -10 q-7 1 -5 10 M61 76 q-7 -3 -4 -9 q6 1 4 9',
    'M58 158 C46 130 40 100 34 70', 'M34 70 q-5 -3 -2 -8 q5 2 2 8 M33 80 q-6 -2 -4 -8 q6 1 4 8 M37 80 q6 -2 4 -8 q-6 1 -4 8',
    leaf(58, 130, 26, 230, 0.2), leaf(58, 118, 24, -40, 0.2),
  ],
  orangeBlossom: [
    'M20 150 C40 120 50 100 70 80 C80 70 88 58 92 44',
    petals(92, 36, 16, 5, -90), 'M92 36 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0',
    petals(48, 96, 10, 5, 10),
    leaf(64, 86, 34, 150, 0.4), leaf(40, 120, 30, -20, 0.4), leaf(80, 66, 26, 10, 0.4),
  ],
  clover: [
    'M60 158 C62 130 58 110 60 84',
    'M60 84 c-14 -16 -30 -4 -18 10 c-14 2 -10 22 6 16 M60 84 c14 -16 30 -4 18 10 c14 2 10 22 -6 16 M60 84 c-10 4 -14 24 0 30 c14 -6 10 -26 0 -30',
    'M60 52 m-12 0 a12 14 0 1 0 24 0 a12 14 0 1 0 -24 0 M52 46 q8 -6 16 0 M50 54 q10 -6 20 0 M52 62 q8 -5 16 0',
    'M60 66 L60 84',
  ],
  eucalyptus: [
    'M30 158 C40 120 70 90 80 10',
    ...[[44, 128, 210], [52, 108, -10], [60, 88, 200], [68, 66, -15], [74, 46, 195], [78, 26, -20]].map(([x, y, a]) => `M${x} ${y} m${a > 90 ? -14 : 2} -6 a12 11 0 1 0 12 0 a12 11 0 1 0 -12 0`),
  ],
  wildflower: [
    'M50 158 C52 120 48 90 52 60', 'M52 60 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0', petals(52, 60, 18, 7),
    'M50 120 C66 100 76 90 86 70', petals(86, 64, 10, 5, 20),
    'M50 130 C38 110 30 100 22 86', 'M22 86 q-4 -14 4 -18 q6 8 -4 18 M22 86 q-12 -6 -8 -14 q10 2 8 14',
    leaf(50, 140, 20, 200, 0.3), leaf(51, 102, 18, -30, 0.3),
  ],
  sunflower: [
    'M60 158 C62 130 58 110 60 86', leaf(60, 124, 30, 200, 0.5), leaf(60, 110, 28, -25, 0.5),
    petals(60, 54, 32, 14), 'M60 54 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0', 'M54 50 l2 2 M60 48 l2 2 M64 54 l2 2 M56 58 l2 2 M62 60 l2 2',
  ],
  tulsi: [
    'M60 158 C58 130 62 100 60 40',
    leaf(60, 130, 26, 200, 0.55), leaf(60, 124, 26, -20, 0.55), leaf(60, 100, 22, 205, 0.55), leaf(60, 94, 22, -25, 0.55),
    'M60 40 q-6 -4 -2 -10 q6 2 2 10 M60 50 q-6 -2 -4 -8 q6 0 4 8 M60 50 q6 -2 4 -8 q-6 0 -4 8 M60 60 q-6 -2 -4 -8 q6 0 4 8 M60 60 q6 -2 4 -8 q-6 0 -4 8 M60 70 L60 40',
  ],
  neem: [
    'M10 140 C40 120 80 90 110 30',
    ...[[26, 130], [40, 120], [54, 108], [68, 94], [82, 78], [94, 60]].flatMap(([x, y], i) => [leaf(x, y, 22, -80 - i * 4, 0.28), leaf(x, y, 20, 100 - i * 2, 0.28)]),
  ],
  coffee: [
    'M10 120 C40 110 70 100 110 70',
    leaf(40, 112, 40, -70, 0.45), leaf(70, 100, 38, 110, 0.45),
    petals(54, 104, 10, 5, 10), petals(90, 84, 9, 5, 40),
    'M30 116 m-4 0 a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0 M100 76 m-4 0 a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0',
  ],
  mango: [
    'M60 158 C60 120 58 90 60 60', leaf(60, 64, 48, -60, 0.32), leaf(60, 64, 46, -120, 0.32), leaf(60, 74, 44, -10, 0.3), leaf(60, 74, 44, 190, 0.3),
    'M60 60 C64 44 60 30 66 14 M66 14 q-6 4 -4 10 M64 26 q6 2 8 -4 M62 38 q-6 2 -8 -4',
  ],
  karanj: [
    'M20 150 C50 120 70 90 90 40', leaf(40, 128, 30, -60, 0.5), leaf(56, 110, 30, 150, 0.5), leaf(70, 88, 28, -50, 0.5),
    'M90 40 q-8 -6 -4 -14 q8 4 4 14 M84 50 q-10 -2 -8 -10 q8 0 8 10 M94 50 q8 -6 4 -12 q-6 4 -4 12',
  ],
  // ——— ingredients ———
  cinnamon: ['M14 64 L106 40 Q114 40 112 50 L22 76 Q12 76 14 64 Z', 'M22 62 Q60 50 104 42 M24 72 Q60 62 108 50', 'M30 60 q-4 6 0 12 M60 52 q-4 6 0 12 M88 46 q-4 6 0 12'],
  ginger: ['M20 80 C20 60 40 56 52 64 C56 46 76 44 82 58 C96 50 110 62 102 76 C112 88 98 104 84 96 C74 110 52 108 48 96 C30 104 14 96 20 80 Z', 'M52 64 q4 8 0 16 M82 58 q-4 10 2 18 M40 88 q8 -2 12 4', 'M82 58 L88 40 M88 40 q-6 -10 2 -16'],
  lemon: ['M60 60 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0', 'M60 60 m-33 0 a33 33 0 1 0 66 0 a33 33 0 1 0 -66 0', 'M60 27 L60 93 M27 60 L93 60 M37 37 L83 83 M83 37 L37 83'],
  turmeric: ['M16 74 C16 60 34 58 46 64 L90 52 C104 48 112 60 104 68 L56 84 C40 92 16 90 16 74 Z', 'M46 64 L52 84 M70 58 L74 76 M90 52 L92 68', 'M90 52 C92 40 98 34 108 32'],
  chilli: ['M20 40 C30 30 40 34 44 42 C60 70 80 92 108 104 C110 110 96 112 86 108 C56 96 34 74 24 52 Z', 'M20 40 C16 30 18 20 26 14 M20 40 q-8 -2 -10 6 q8 4 12 -2'],
  garlic: ['M60 20 C60 30 70 36 78 46 C96 64 94 96 76 104 C66 110 54 110 44 104 C26 96 24 64 42 46 C50 36 60 30 60 20 Z', 'M60 20 C56 46 52 76 56 108 M60 20 C66 46 70 76 66 108 M44 104 C40 80 46 60 54 48 M76 104 C80 80 74 60 66 48', 'M48 112 l-4 8 M60 112 l0 9 M72 112 l4 8'],
  saffron: ['M60 120 C60 90 58 70 60 46', 'M60 46 q-14 -20 -8 -36 q10 14 8 36 M60 46 q14 -20 8 -36 q-10 14 -8 36 M60 46 q-22 -6 -30 -22 q16 0 30 22 M60 46 q22 -6 30 -22 q-16 0 -30 22', 'M60 46 L52 20 M60 46 L60 16 M60 46 L68 20'],
  cocoa: ['M60 14 C86 22 96 60 86 96 C80 112 40 112 34 96 C24 60 34 22 60 14 Z', 'M60 14 C54 46 54 80 60 110 M46 20 C38 50 40 80 46 106 M74 20 C82 50 80 80 74 106'],
  pepper: ['M40 60 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M64 54 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M54 76 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M78 74 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0', 'M36 56 q3 2 4 6 M60 50 q3 2 4 6 M50 72 q3 2 4 6 M74 70 q3 2 4 6'],
  // ——— objects ———
  dipper: ['M60 4 L60 70', 'M50 70 L70 70 L72 78 L48 78 Z M48 84 L72 84 L74 92 L46 92 Z M46 98 L74 98 L72 106 L48 106 Z', 'M48 78 L48 84 M72 78 L72 84 M46 92 L46 98 M74 92 L74 98 M48 106 Q60 116 72 106'],
  hive: ['M20 50 L100 50 L100 130 L20 130 Z', 'M14 50 L60 20 L106 50', 'M20 76 L100 76 M20 102 L100 102', 'M50 124 L70 124', 'M30 130 L30 144 M90 130 L90 144'],
  frame: ['M14 20 L106 20 L106 120 L14 120 Z M20 28 L100 28 L100 114 L20 114 Z', ...[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4].map((c) => {
    const x = 28 + c * 16 + (r % 2) * 8
    const y = 40 + r * 18
    return `M${x} ${y - 8} L${x + 7} ${y - 4} L${x + 7} ${y + 4} L${x} ${y + 8} L${x - 7} ${y + 4} L${x - 7} ${y - 4} Z`
  }))],
  jar: ['M44 22 L76 22 L76 36 L44 36 Z', 'M40 42 Q28 44 28 58 L28 134 Q28 146 42 146 L78 146 Q92 146 92 134 L92 58 Q92 44 80 42 Z', 'M28 80 L92 80 M28 114 L92 114', 'M40 62 Q37 96 40 132', 'M60 92 m-8 0 a8 6 0 1 0 16 0 a8 6 0 1 0 -16 0'],
  drop: ['M60 14 C60 14 30 58 30 78 a30 30 0 0 0 60 0 C90 58 60 14 60 14 Z', 'M46 76 q0 -10 8 -18'],
  sun: ['M60 60 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0', ...Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180
    return `M${(60 + Math.cos(a) * 30).toFixed(1)} ${(60 + Math.sin(a) * 30).toFixed(1)} L${(60 + Math.cos(a) * 42).toFixed(1)} ${(60 + Math.sin(a) * 42).toFixed(1)}`
  })],
  box: ['M14 60 L60 40 L106 60 L106 116 L60 136 L14 116 Z', 'M14 60 L60 80 L106 60 M60 80 L60 136', 'M14 60 L30 36 L76 18 L60 40 M106 60 L96 34 L76 18'],
  strainer: ['M20 40 L100 40 L80 100 L40 100 Z', 'M28 52 L92 52 M34 66 L86 66 M38 80 L82 80', 'M60 100 L60 124 M60 124 q-4 6 0 10 q4 -4 0 -10'],
}

export type BotanicalName = keyof typeof BOTANICALS

interface BotanicalProps extends SVGProps<SVGSVGElement> {
  name: BotanicalName
  stroke?: string
  strokeWidth?: number
  fillTint?: string
}

export function Botanical({ name, className, stroke = 'currentColor', strokeWidth = 1.25, fillTint, ...rest }: BotanicalProps) {
  const paths = BOTANICALS[name]
  return (
    <svg viewBox="0 0 120 160" fill="none" aria-hidden className={cn('overflow-visible', className)} {...rest}>
      {fillTint && <path d={paths[0]} fill={fillTint} fillOpacity="0.35" stroke="none" />}
      {paths.map((d, i) => (
        <path key={i} d={d} data-draw stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
