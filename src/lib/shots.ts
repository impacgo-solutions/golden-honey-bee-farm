/** Rendered product "photography" (src/assets/shots/*.webp, made by scripts/render-shots.mjs). */
const files = import.meta.glob('../assets/shots/*.webp', { eager: true, import: 'default', query: '?url' }) as Record<string, string>

const map: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop()!.replace('.webp', '')
  map[name] = url
}

/** URL for a product slug or scene name (hero, pour, bee-1, bee-2, comb) */
export const shot = (name: string): string | undefined => map[name]
