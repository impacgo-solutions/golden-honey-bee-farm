import { useRef } from 'react'
import { brand } from '@/content/brand'
import { keepers } from '@/content/beekeepers'
import { Seo, orgLd } from '@/lib/seo'
import { gsap, useGSAP, mm } from '@/lib/motion'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeader, Reveal } from '@/components/ui/Text'
import { CountUp } from '@/components/ui/Controls'
import { ArchPortrait, KeeperCard } from '@/components/sections/People'
import { Botanical } from '@/components/illustrations/Botanicals'
import { Icon } from '@/components/illustrations/Icons'
import { HoneyLink } from '@/components/ui/Buttons'
import founder from '@/assets/brand/founder.png'

const PINS = [
  { name: 'Biccavolu — home farm', x: 60, y: 46, real: true },
  { name: 'Godavari delta hives', x: 66, y: 50 },
  { name: 'Papikondalu forests', x: 56, y: 38 },
  { name: 'Eastern Ghats (wild forest)', x: 48, y: 30 },
  { name: 'Araku valley (coffee blossom)', x: 70, y: 22 },
  { name: 'Chittoor — where it began', x: 30, y: 86, real: true },
]

function Timeline() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const ctx = gsap.matchMedia()
      ctx.add(mm.desktop, () => {
        const track = q('.tl-track')[0] as HTMLElement
        gsap.to(track, { x: () => -(track.scrollWidth - window.innerWidth + 80), ease: 'none', scrollTrigger: { trigger: q('.tl-pin')[0], start: 'top top', end: () => `+=${Math.min(track.scrollWidth, window.innerHeight * 2.2)}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } })
        gsap.fromTo(q('.tl-line'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: q('.tl-pin')[0], start: 'top top', end: () => `+=${Math.min(track.scrollWidth, window.innerHeight * 2.2)}`, scrub: true } })
      })
      return () => ctx.revert()
    },
    { scope: root },
  )
  return (
    <section ref={root} className="bg-night text-ivory on-night" aria-labelledby="tl-title">
      <div className="tl-pin flex min-h-[100svh] flex-col justify-center overflow-hidden py-20">
        <div className="container-x"><SectionHeader id="tl-title" label="Timeline" headline="From fifty boxes to a *honey house*." tone="dark" /></div>
        <div className="relative mt-16">
          <div className="tl-line absolute left-0 right-0 top-[2.6rem] hidden h-px origin-left bg-glow/50 lg:block" aria-hidden />
          <ol className="tl-track flex flex-col gap-12 px-[var(--gutter)] lg:w-max lg:flex-row lg:gap-0">
            {brand.timeline.map((t) => (
              <li key={t.year} className="relative lg:w-[34vw] lg:max-w-[460px] lg:pr-16">
                <p className="display text-6xl text-glow lg:text-7xl">{t.year}</p>
                <span className="mt-4 hidden h-3 w-3 rounded-full bg-glow shadow-[0_0_20px_#F2C14E] lg:block" />
                <p className="display mt-6 text-3xl">{t.title}</p>
                <p className="mt-3 max-w-sm text-ivory/70">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default function Story() {
  return (
    <>
      <Seo title="Our story" description={brand.about.short} path="/story" jsonLd={orgLd} />
      <PageHero label="Our story" title="Fifty bee boxes and *one* promise." crumbs={[{ label: 'Home', to: '/' }, { label: 'Our story' }]} art="hive" />

      <section className="container-x grid gap-14 pb-[var(--section-y)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ArchPortrait src={founder} alt={`${brand.founder.name}, founder`} className="aspect-[4/5] w-full max-w-[420px]" />
          <p className="label mt-4 text-ink-soft">{brand.founder.name} · Founder · first-generation entrepreneur</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Reveal>
            <blockquote className="display text-[clamp(1.8rem,3vw,2.8rem)] italic leading-tight" style={{ fontVariationSettings: "'opsz' 144, 'SOFT' 100" }}>“{brand.founder.quote}”</blockquote>
          </Reveal>
          {brand.about.long.map((para, i) => (
            <Reveal key={i} delay={0.1 * i}><p className="prose-w mt-6 text-lg text-ink-soft">{para}</p></Reveal>
          ))}
          <div className="mt-10 flex flex-wrap gap-3">
            <HoneyLink to="/shop" icon>Taste our honey</HoneyLink>
            <a href={brand.social.youtube.url} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/30 px-6 font-medium hover:bg-mist"><Icon name="youtube" /> Watch the hives</a>
          </div>
        </div>
      </section>

      <Timeline />

      <section className="section-y">
        <div className="container-x">
          <SectionHeader label="Ethical beekeeping" headline="Bees first. *Always*." intro="Our promise to the colonies that make every jar possible." />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              ['hive', 'Only the surplus', 'We harvest only ripe, capped frames and always leave the colony enough to thrive.'],
              ['leaf', 'Follow the flowers', 'Hives move with the seasons so bees always forage on clean, natural bloom.'], // TODO: replace — confirm migratory practice
              ['drop', 'Never heated', 'Cloth-strained at room temperature. No heating, no blending, no additives.'], // TODO: replace — confirm
            ].map(([icon, t, b]) => (
              <li key={t} className="rounded-[16px] bg-oat p-8">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-mist"><Icon name={icon as never} size={24} strokeWidth={1.25} /></span>
                <p className="display mt-6 text-2xl">{t}</p>
                <p className="mt-3 text-ink-soft">{b}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-hairline pt-10 md:grid-cols-4">
            {brand.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-2"><dt className="label text-ink-soft">{s.label}</dt><dd className="display text-5xl"><CountUp to={s.value} suffix={s.suffix} /></dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y bg-oat">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader label="Where our honey comes from" headline="Between the *delta* and the forest." intro="Our home farm sits near Canal Road in Biccavolu, East Godavari. The hives travel from the delta to the Eastern Ghats." />
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7">
            {/* illustrated map placeholder — TODO: replace with a real map illustration */}
            <svg viewBox="0 0 100 100" className="w-full" aria-label="Illustrated map of source regions in Andhra Pradesh" role="img">
              <path d="M18 92 C 12 70, 22 58, 30 50 C 36 40, 34 26, 46 18 C 58 10, 74 12, 84 20 C 88 30, 80 40, 74 52 C 70 60, 60 66, 52 72 C 44 80, 34 96, 18 92 Z" fill="#FBF8F1" stroke="#17130C" strokeWidth=".4" />
              <path d="M40 36 C 50 42, 58 44, 66 52 C 70 56, 72 58, 76 60" fill="none" stroke="#E0A21B" strokeWidth=".8" strokeDasharray="1.4 1.4" />
              <text x="58" y="58" fontSize="2.6" fill="#8A5A00" fontStyle="italic" className="font-display">Godavari</text>
              {PINS.map((p) => (
                <g key={p.name}>
                  <circle cx={p.x} cy={p.y} r={p.real ? 2 : 1.4} fill={p.real ? '#E0A21B' : '#17130C'} />
                  <circle cx={p.x} cy={p.y} r="3.6" fill="none" stroke="#E0A21B" strokeWidth=".3" />
                  <text x={p.x + 4} y={p.y + 1} fontSize="2.4" fill="#17130C">{p.name}</text>
                </g>
              ))}
            </svg>
            <div className="pointer-events-none absolute -left-6 bottom-0 w-24 text-ink/40" aria-hidden><Botanical name="karanj" /></div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeader label="The beekeepers" headline="The hands *behind* the hives." />
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {keepers.filter((k) => !k.real).map((k) => <li key={k.id}><KeeperCard k={k} /></li>)}
          </ul>
        </div>
      </section>
    </>
  )
}
