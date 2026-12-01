import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'
import { fileURLToPath, URL } from 'node:url'

const SITE = 'https://goldenhoneybeefarm.in' // TODO: replace with the final domain

/** Emits sitemap.xml at build time from the content folder. */
function sitemap(): Plugin {
  return {
    name: 'gh-sitemap',
    apply: 'build',
    async generateBundle() {
      const { products } = await import('./src/content/products')
      const { articles } = await import('./src/content/recipes')
      const staticRoutes = ['', 'shop', 'gifts', 'guide', 'story', 'journal', 'wholesale', 'contact', 'faq', 'shipping', 'privacy']
      const urls = [
        ...staticRoutes.map((r) => `/${r}`),
        ...products.map((p) => `/honey/${p.slug}`),
        ...articles.map((a) => `/journal/${a.slug}`),
      ]
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
        .join('\n')}\n</urlset>\n`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
    },
  }
}

export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), imagetools(), sitemap()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1000, // the lazy R3F chunk is ~250 KB gzip and only loads on capable desktops
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) return 'gsap'
            if (/react-dom|react-router|scheduler|\/react\//.test(id)) return 'react'
          }
        },
      },
    },
  },
})
