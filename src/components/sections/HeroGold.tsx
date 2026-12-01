import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '@/content/brand'
import { copy } from '@/content/copy'
import { gsap, useGSAP, prefersReducedMotion, mm } from '@/lib/motion'
import { shot } from '@/lib/shots'
import { Icon } from '@/components/illustrations/Icons'
import { HoneycombLines } from '@/components/illustrations/Bee'
import { Jar } from '@/components/illustrations/Jar'
import founder from '@/assets/brand/founder.png'

/** honey drop used as the "O" in HONEY */
function DropO() {
  return (
    <span className="hero-drop relative mx-[0.02em] inline-block h-[0.78em] w-[0.62em] align-[-0.02em]" aria-hidden>
      <svg viewBox="0 0 60 76" className="h-full w-full overflow-visible drop-shadow-[0_8px_14px_rgba(120,60,0,.35)]">
        <defs>
          <radialGradient id="dropg" cx="35%" cy="55%" r="70%">
            <stop offset="0" stopColor="#FFE9A8" />
            <stop offset=".45" stopColor="#F4B52C" />
            <stop offset="1" stopColor="#B46A07" />
          </radialGradient>
        </defs>
        <path d="M30 2C30 2 4 34 4 50a26 26 0 0 0 52 0C56 34 30 2 30 2Z" fill="url(#dropg)" stroke="#fff" strokeWidth="3" />
        <ellipse cx="20" cy="48" rx="6" ry="11" fill="#fff" opacity=".65" transform="rotate(-18 20 48)" />
      </svg>
    </span>
  )
}

export function HeroGold() {
  const root = useRef<HTMLElement>(null)
  const heroShot = shot('hero')
  const bee1 = shot('bee-1')
  const bee2 = shot('bee-2')

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
      tl.from(q('.h-pill'), { y: 20, opacity: 0, duration: 0.9 })
        .from(q('.h-line > span'), { yPercent: 110, duration: 1.2, stagger: 0.08 }, '<0.1')
        .from(q('.hero-drop'), { y: -120, scale: 0.6, opacity: 0, duration: 1.1, ease: 'bounce.out' }, '<0.3')
        .from(q('.h-sub, .h-cta, .h-stats'), { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, '<0.2')
        .from(q('.h-jar'), { y: 80, scale: 0.92, opacity: 0, duration: 1.6, ease: 'honey' }, 0.15)
        .from(q('.h-glow'), { scale: 0.5, opacity: 0, duration: 1.8 }, 0.1)
        .from(q('.h-card'), { x: -30, opacity: 0, duration: 1 }, 1)
        .from(q('.h-bee'), { opacity: 0, x: (i) => (i ? -120 : 120), y: -60, duration: 1.6, ease: 'power3.out', stagger: 0.2 }, 0.6)

      const ctx = gsap.matchMedia()
      ctx.add(mm.desktop, () => {
        gsap.to(q('.h-jar'), { yPercent: 8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        gsap.to(q('.h-copy'), { yPercent: -10, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        const onMove = (e: MouseEvent) => {
          const x = e.clientX / window.innerWidth - 0.5
          const y = e.clientY / window.innerHeight - 0.5
          gsap.to(q('.h-jar-inner'), { x: x * 14, y: y * 10, rotate: x * 1.5, duration: 1.4, ease: 'power3.out' })
          gsap.to(q('.h-bee'), { x: (i) => x * (30 + i * 20), y: (i) => y * (20 + i * 10), duration: 2, ease: 'power3.out' })
        }
        window.addEventListener('mousemove', onMove)
        return () => window.removeEventListener('mousemove', onMove)
      })
      return () => ctx.revert()
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      className="relative -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]"
      style={{ background: 'linear-gradient(180deg, #F8C94E 0%, #F2B530 55%, #EBA41D 100%)' }}
      aria-labelledby="hero-title"
      data-section="Welcome"
    >
      <HoneycombLines className="pointer-events-none absolute -left-16 top-24 w-[420px] text-white/25" cols={6} rows={5} />
      <HoneycombLines className="pointer-events-none absolute -right-24 bottom-10 hidden w-[360px] text-white/20 lg:block" cols={5} rows={4} />

      <div className="container-x relative grid items-center gap-2 pb-6 pt-6 lg:gap-8 lg:pb-28 lg:pt-6 lg:min-h-[calc(100svh-36px)] lg:grid-cols-12 lg:pb-28 lg:pt-6">
        <div className="h-copy relative z-10 lg:col-span-6">
          <p className="h-pill label inline-flex items-center gap-2 rounded-full bg-white/35 px-4 py-2 text-ink backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-ink" /> 100% Natural · Raw · Est. 2019
          </p>
          <h1 id="hero-title" className="mt-6">
            <span className="h-line block overflow-hidden pb-[0.06em]">
              <span className="block whitespace-nowrap font-sans text-[clamp(2.9rem,6.6vw,7rem)] font-semibold uppercase leading-[0.9] tracking-[-0.035em] text-white [text-shadow:0_6px_30px_rgba(150,80,0,.25)]">
                Pure H<DropO />ney
              </span>
            </span>
            <span className="h-line block overflow-hidden">
              <span className="display block text-[clamp(1.9rem,3.8vw,3.6rem)] italic leading-[1.05] text-ink" style={{ fontVariationSettings: "'opsz' 144, 'SOFT' 100, 'WONK' 1" }}>
                from nature’s finest beekeepers
              </span>
            </span>
          </h1>
          <p className="h-sub mt-4 max-w-[30rem] text-base text-ink/80 sm:mt-6 sm:text-lg">{copy.hero.sub}</p>
          <div className="mt-6 flex items-center gap-4 sm:mt-9 sm:gap-5">
            <Link to="/shop" className="h-cta sheen group inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full bg-ink px-6 text-[0.98rem] sm:min-h-14 sm:px-8 font-medium text-ivory shadow-[0_14px_30px_-10px_rgba(23,19,12,.55)] transition-transform duration-500 hover:-translate-y-0.5">
              Shop Now <Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a href={brand.social.youtube.url} target="_blank" rel="noreferrer" className="h-cta group inline-flex min-h-14 items-center gap-3 font-medium text-ink">
              <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white sm:h-14 sm:w-14 text-ink shadow-lg transition-transform duration-500 group-hover:scale-110">
                <span className="absolute inset-0 animate-ping rounded-full bg-white/60 [animation-duration:2.4s]" />
                <svg viewBox="0 0 24 24" className="relative ml-0.5 h-5 w-5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
              Watch our hives
            </a>
          </div>
          <dl className="h-stats mt-7 flex gap-x-7 text-ink sm:mt-12 sm:gap-x-10">
            <div><dt className="label text-ink/70">Families served</dt><dd className="mt-1 text-xl font-semibold sm:text-2xl">1,200+</dd></div>
            <div><dt className="label text-ink/70">Rated</dt><dd className="mt-1 flex items-center gap-1 text-xl font-semibold sm:text-2xl">4.9 <Icon name="star" size={18} fill="currentColor" /></dd></div>
            <div><dt className="label text-ink/70">Since</dt><dd className="mt-1 text-xl font-semibold sm:text-2xl">2019</dd></div>
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-[380px] sm:max-w-[640px]">
            <div aria-hidden className="h-glow absolute inset-[6%] rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,250,230,.95) 0%, rgba(255,240,200,.6) 40%, rgba(255,230,160,0) 70%)' }} />
            <div className="h-jar absolute inset-0">
              <div className="h-jar-inner h-full w-full" style={{ animation: 'float-y 6s ease-in-out infinite' }}>
                {heroShot ? (
                  <img src={heroShot} alt="A hexagonal jar of Golden Honey Pure Natural Honey with a honey dipper dripping onto fresh honeycomb" className="h-full w-full object-contain drop-shadow-[0_30px_40px_rgba(120,60,0,.28)]" width={900} height={900} />
                ) : (
                  <Jar tint="#E4A52A" name="Pure Natural Honey" className="mx-auto h-full w-auto" />
                )}
              </div>
            </div>
            {bee1 && <img src={bee1} alt="" aria-hidden className="h-bee pointer-events-none absolute right-[2%] top-[4%] w-[22%]" style={{ animation: 'bee-fly-a 7s ease-in-out infinite' }} />}
            {bee2 && <img src={bee2} alt="" aria-hidden className="h-bee pointer-events-none absolute left-[0%] top-[30%] w-[16%] -scale-x-100" style={{ animation: 'bee-fly-b 8s ease-in-out infinite' }} />}

            <a href={brand.contact.phoneHrefs[0]} className="h-card absolute bottom-[8%] left-0 flex scale-90 origin-bottom-left sm:scale-100 sm:bottom-[16%] items-center gap-3 rounded-full bg-white/95 py-2 pl-2 pr-2 shadow-[0_18px_40px_-12px_rgba(90,50,0,.45)] backdrop-blur transition-transform duration-500 hover:-translate-y-1 sm:left-[2%]">
              <img src={founder} alt="" className="h-11 w-11 rounded-full object-cover object-top" />
              <span className="pr-2 leading-tight">
                <span className="block text-sm font-semibold text-ink">{brand.founder.name}</span>
                <span className="block text-xs text-ink-soft">Founder · talk to us</span>
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-ink"><Icon name="phone" size={18} /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
