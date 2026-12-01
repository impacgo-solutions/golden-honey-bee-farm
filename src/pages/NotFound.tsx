import { copy } from '@/content/copy'
import { Seo } from '@/lib/seo'
import { Jar } from '@/components/illustrations/Jar'
import { Bee } from '@/components/illustrations/Bee'
import { HoneyLink } from '@/components/ui/Buttons'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[78vh] flex-col items-center justify-center py-20 text-center">
      <Seo title="Page not found" noindex />
      <div className="relative h-64 w-52">
        <Jar tint="#F4ECDC" level={0.03} className="h-full w-full" />
        {/* a bee peering into the empty jar */}
        <div className="absolute -right-2 top-6 w-16 rotate-[28deg] text-ink" style={{ animation: 'float-y 3s ease-in-out infinite' }}>
          <Bee />
        </div>
      </div>
      <p className="label mt-10 text-amber">404</p>
      <h1 className="display mt-4 max-w-xl text-5xl">{copy.empty.notFound}</h1>
      <HoneyLink to="/shop" className="mt-10" icon>Find a full jar</HoneyLink>
    </section>
  )
}
