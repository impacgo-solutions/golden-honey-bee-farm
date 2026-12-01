import { Link, useRouteError } from 'react-router-dom'
import { Jar } from '@/components/illustrations/Jar'

export function RouteError() {
  const err = useRouteError() as Error | undefined
  if (err) console.error(err)
  return (
    <main className="grid min-h-screen place-items-center bg-ivory p-8 text-center text-ink">
      <div className="flex flex-col items-center gap-6">
        <Jar tint="#F4ECDC" level={0.05} className="h-44 w-36" />
        <h1 className="display text-5xl">A sticky moment.</h1>
        <p className="max-w-md text-ink-soft">Something went wrong loading this page. Please refresh, or head back to the shop.</p>
        <Link to="/" className="rounded-full bg-ink px-7 py-3 text-ivory">Back to the honey house</Link>
      </div>
    </main>
  )
}
