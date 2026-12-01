import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { RouteError } from '@/pages/RouteError'

const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => {
  const m = await load()
  return { Component: m.default }
}

/** Code-split per route (React Router data router + lazy) */
export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      errorElement: <RouteError />,
      children: [
        { index: true, lazy: page(() => import('@/pages/Home')) },
        { path: 'shop', lazy: page(() => import('@/pages/Shop')) },
        { path: 'honey/:slug', lazy: page(() => import('@/pages/Product')) },
        { path: 'gifts', lazy: page(() => import('@/pages/Gifts')) },
        { path: 'guide', lazy: page(() => import('@/pages/Guide')) },
        { path: 'story', lazy: page(() => import('@/pages/Story')) },
        { path: 'journal', lazy: page(() => import('@/pages/Journal')) },
        { path: 'journal/:slug', lazy: page(() => import('@/pages/Article')) },
        { path: 'wholesale', lazy: page(() => import('@/pages/Wholesale')) },
        { path: 'contact', lazy: page(() => import('@/pages/Contact')) },
        { path: 'cart', lazy: page(() => import('@/pages/Cart')) },
        { path: 'checkout', lazy: page(() => import('@/pages/Checkout')) },
        { path: 'wishlist', lazy: page(() => import('@/pages/Wishlist')) },
        { path: 'faq', lazy: page(() => import('@/pages/Faq')) },
        { path: 'shipping', lazy: page(() => import('@/pages/Legal').then((m) => ({ default: m.Shipping }))) },
        { path: 'privacy', lazy: page(() => import('@/pages/Legal').then((m) => ({ default: m.Privacy }))) },
        { path: '*', lazy: page(() => import('@/pages/NotFound')) },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/', future: { v7_relativeSplatPath: true, v7_fetcherPersist: true, v7_normalizeFormMethod: true, v7_partialHydration: true, v7_skipActionErrorRevalidation: true } },
)
