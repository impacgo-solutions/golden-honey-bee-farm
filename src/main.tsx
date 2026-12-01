import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { RouterProvider } from 'react-router-dom'
import './styles/index.css'
import './lib/motion'
import { router } from './router'

const root = createRoot(document.getElementById('root')!)

// Dev-only 3D photo studio used to render product shots (never shipped to production)
if (import.meta.env.DEV && window.location.pathname.startsWith('/__studio')) {
  const Studio = lazy(() => import('./studio/Studio'))
  root.render(
    <Suspense fallback={null}>
      <Studio />
    </Suspense>,
  )
} else {
  root.render(
    <StrictMode>
      <HelmetProvider>
        <RouterProvider router={router} future={{ v7_startTransition: true }} />
      </HelmetProvider>
    </StrictMode>,
  )
}
