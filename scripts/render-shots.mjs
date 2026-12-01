// Renders the 3D studio scenes to transparent WebP "photos".
// usage: (dev server running) node scripts/render-shots.mjs [baseUrl] [only]
// needs puppeteer-core:  npm i -D puppeteer-core   (uses the installed Chrome)
import puppeteer from 'puppeteer-core'
import { mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const base = process.argv[2] ?? 'http://localhost:5174'
const only = process.argv[3]
const out = new URL('../src/assets/shots/', import.meta.url)
mkdirSync(out, { recursive: true })

const src = readFileSync(new URL('../src/content/products.ts', import.meta.url), 'utf8')
const slugs = [...src.matchAll(/slug: '([a-z0-9-]+)', name:/g)].map((m) => m[1])

const jobs = [
  { name: 'hero', q: 'scene=hero', w: 900, h: 900 },
  { name: 'pour', q: 'scene=pour', w: 800, h: 1000 },
  { name: 'bee-1', q: 'scene=bee&wing=0.5&turn=-0.5', w: 500, h: 400 },
  { name: 'bee-2', q: 'scene=bee&wing=1.1&turn=0.6', w: 500, h: 400 },
  { name: 'comb', q: 'scene=comb', w: 700, h: 560 },
  ...slugs.map((s) => ({ name: s, q: `scene=product&slug=${s}`, w: 640, h: 800 })),
].filter((j) => !only || j.name === only || j.name.startsWith(only))

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
const page = await browser.newPage()
for (const j of jobs) {
  await page.setViewport({ width: j.w, height: j.h, deviceScaleFactor: 2 })
  await page.goto(`${base}/__studio?${j.q}&dpr=2`, { waitUntil: 'load', timeout: 120000 })
  await page.waitForFunction('window.__ready === true', { timeout: 180000 })
  await new Promise((r) => setTimeout(r, 400))
  const canvas = await page.$('canvas')
  await canvas.screenshot({ path: fileURLToPath(new URL(`${j.name}.webp`, out)), type: 'webp', quality: 86, omitBackground: true })
  console.log('rendered', j.name)
}
await browser.close()
