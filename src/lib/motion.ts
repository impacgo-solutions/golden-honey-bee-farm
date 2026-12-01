import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Flip } from 'gsap/Flip'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin'
import { CustomEase } from 'gsap/CustomEase'
import { Observer } from 'gsap/Observer'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, DrawSVGPlugin, MorphSVGPlugin, CustomEase, Observer, ScrambleTextPlugin, useGSAP)

/** "honey" — slow start, thick viscous settle. Used by every motion on the site. */
CustomEase.create('honey', 'M0,0 C0.32,0 0.18,0.62 0.42,0.86 0.6,1.03 0.78,1 1,1')
/** a slightly heavier pour for big transitions */
CustomEase.create('pour', 'M0,0 C0.5,0 0.25,1 1,1')

export const dur = { fast: 0.35, base: 0.7, slow: 1.1 } as const
export const ease = { honey: 'honey', pour: 'pour', reveal: 'expo.out', transition: 'power3.inOut' } as const
export const stagger = { tight: 0.03, chars: 0.022, items: 0.08, cards: 0.12 } as const

gsap.defaults({ ease: ease.honey, duration: dur.base })

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isFinePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/** Breakpoint conditions for gsap.matchMedia() */
export const mm = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  motion: '(prefers-reduced-motion: no-preference)',
} as const

export { gsap, ScrollTrigger, SplitText, Flip, CustomEase, Observer, useGSAP }
