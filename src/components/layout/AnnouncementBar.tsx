import { brand } from '@/content/brand'
import { LeafMark } from '@/components/illustrations/Bee'

export function AnnouncementBar() {
  const items = [...brand.announcements, ...brand.announcements]
  return (
    <div className="marquee relative z-[60] overflow-hidden bg-ink text-ivory" role="region" aria-label="Announcements">
      <ul className="marquee-track flex w-max items-center gap-10 py-2.5 pr-10">
        {items.map((t, i) => (
          <li key={i} className="label flex items-center gap-10 whitespace-nowrap text-[0.7rem]" aria-hidden={i >= brand.announcements.length}>
            <span>{t}</span>
            <LeafMark className="text-gold" />
          </li>
        ))}
      </ul>
    </div>
  )
}
