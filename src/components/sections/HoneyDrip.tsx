import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/motion'

/** drips: x (0–1000), width, base length */
const DRIPS: Array<[number, number, number]> = [
  [18, 30, 70], [70, 22, 38], [118, 40, 120], [182, 24, 56], [232, 34, 92], [296, 46, 150], [370, 26, 60], [420, 36, 104],
  [486, 22, 44], [530, 50, 170], [610, 28, 74], [664, 38, 112], [730, 24, 50], [778, 44, 140], [850, 26, 66], [900, 36, 98], [958, 26, 54],
]

function buildPath(stretch: number, t: number) {
  let d = 'M0 0 L1000 0 L1000 18 '
  for (let i = DRIPS.length - 1; i >= 0; i--) {
    const [x, w, len] = DRIPS[i]
    const wob = Math.sin(t * 0.9 + i * 1.7) * 0.06
    const L = len * (1 + wob + stretch * (0.5 + (i % 3) * 0.3))
    const r = w / 2
    d += `L${x + w + 10} 18 C${x + w + 2} 18 ${x + w} ${22 + L * 0.3} ${x + w * 0.82} ${18 + L - r * 0.9} `
    d += `C${x + w * 0.9} ${18 + L + r * 0.55} ${x + w * 0.1} ${18 + L + r * 0.55} ${x + w * 0.18} ${18 + L - r * 0.9} `
    d += `C${x} ${22 + L * 0.3} ${x - 2} 18 ${x - 10} 18 `
  }
  return d + 'L0 18 Z'
}

/**
 * The hero's honey drips over the next section — glossy, slowly breathing,
 * and stretching with scroll speed like warm honey.
 */
export function HoneyDrip() {
  const path = useRef<SVGPathElement>(null)
  const shine = useRef<SVGPathElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const set = (s: number, t: number) => {
        const d = buildPath(s, t)
        path.current?.setAttribute('d', d)
        shine.current?.setAttribute('d', d)
      }
      set(0, 0)
      if (prefersReducedMotion()) return
      const state = { s: 0, t: 0 }
      const tick = () => {
        state.t += 0.016
        set(state.s, state.t)
      }
      gsap.ticker.add(tick)
      const st = ScrollTrigger.create({
        trigger: wrap.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate(self) {
          const v = Math.min(1.2, Math.abs(self.getVelocity()) / 2200)
          if (v > state.s) gsap.to(state, { s: v, duration: 0.3, overwrite: true })
          else gsap.to(state, { s: 0, duration: 2.4, ease: 'elastic.out(1, 0.35)', overwrite: true })
        },
      })
      return () => {
        gsap.ticker.remove(tick)
        st.kill()
      }
    },
    { scope: wrap },
  )
  return (
    <div ref={wrap} className="pointer-events-none relative z-20 -mb-[clamp(70px,13vw,200px)] h-[clamp(70px,13vw,200px)]" aria-hidden>
      <svg viewBox="0 0 1000 220" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="drip-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#EBA41D" />
            <stop offset="0.5" stopColor="#E59A14" />
            <stop offset="1" stopColor="#C97C08" />
          </linearGradient>
          <linearGradient id="drip-shine" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FFF3CC" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter id="drip-shadow" x="-5%" y="-5%" width="110%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#8A5A00" floodOpacity=".25" />
          </filter>
        </defs>
        <path ref={path} fill="url(#drip-fill)" filter="url(#drip-shadow)" />
        {/* glossy rim highlight */}
        <path ref={shine} fill="none" stroke="url(#drip-shine)" strokeWidth="3" transform="translate(-3 -4)" opacity=".7" />
      </svg>
    </div>
  )
}
