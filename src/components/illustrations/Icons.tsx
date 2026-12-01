import type { SVGProps } from 'react'

/** Custom line icon set — matches the 1.25–1.5px botanical stroke. No icon packs. */
const P: Record<string, string> = {
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm5.3-2.2L21 21',
  heart: 'M12 20s-7.5-4.6-9-9.4C1.9 7 4.2 4 7.3 4c2 0 3.5 1.1 4.7 2.8C13.2 5.1 14.7 4 16.7 4 19.8 4 22.1 7 21 10.6 19.5 15.4 12 20 12 20Z',
  jar: 'M8 3h8v3H8zM6.5 6h11c1 0 1.5.7 1.5 1.6V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7.6C5 6.7 5.5 6 6.5 6Z',
  close: 'M5 5l14 14M19 5 5 19',
  arrowRight: 'M4 12h15m-5-6 6 6-6 6',
  arrowLeft: 'M20 12H5m5-6-6 6 6 6',
  arrowUpRight: 'M7 17 17 7M8 7h9v9',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm5 12.5 4.2 4.2L19 7',
  menu: 'M3 8h18M3 16h12',
  filter: 'M4 6h16M7 12h10M10 18h4',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  list: 'M4 6h16M4 12h16M4 18h16',
  phone: 'M5 4h3.5l1.8 4.4-2.3 1.4a11 11 0 0 0 6.2 6.2l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4Z',
  mail: 'M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5',
  pin: 'M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 14.8 12 21 12 21Zm0-8.7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  instagram: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm4.5 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5-9.6v.1',
  youtube: 'M3.5 8.2c.2-1.6 1.2-2.6 2.8-2.8C8 5.2 10 5 12 5s4 .2 5.7.4c1.6.2 2.6 1.2 2.8 2.8.2 1.2.3 2.5.3 3.8s-.1 2.6-.3 3.8c-.2 1.6-1.2 2.6-2.8 2.8-1.7.2-3.7.4-5.7.4s-4-.2-5.7-.4c-1.6-.2-2.6-1.2-2.8-2.8C3.3 14.6 3.2 13.3 3.2 12s.1-2.6.3-3.8ZM10 9v6l5-3-5-3Z',
  whatsapp: 'M4 20l1.2-4A8 8 0 1 1 8 18.8L4 20Zm5-11.5c.2-.5.6-.5.9-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.5 2.4.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .6-.3 1.4-1 1.7-.7.3-1.6.4-3.2-.3-1.8-.8-3.1-2.4-3.6-3.3-.6-1-.8-2.4.2-3.5Z',
  drop: 'M12 3s-6 7.4-6 11.4A6 6 0 0 0 18 14.4C18 10.4 12 3 12 3Zm-2.8 11.6a2.8 2.8 0 0 0 2.6 2.6',
  hive: 'M4 9h16v11H4zM3 9l9-6 9 6M4 13.5h16M4 17h16M10.5 20v-2h3v2',
  leaf: 'M5 19C5 10 10 5 20 4c0 9-5 15-14 15Zm0 0 8-8',
  shield: 'M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6l-7-3Zm-3 9 2.2 2.2L15.5 10',
  truck: 'M3 6h11v10H3zM14 9.5h3.8L21 13v3h-7M7 19.2a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Zm10 0a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z',
  lab: 'M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10',
  star: 'm12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9L12 3.5Z',
  gift: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7S10.5 3 8 3.5 6.5 7 12 7Zm0 0s1.5-4 4-3.5S17.5 7 12 7Z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9c.7-3.5 3.5-6 7-6s6.3 2.5 7 6',
  chevronDown: 'm6 9 6 6 6-6',
  sparkle: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
  trash: 'M4 7h16M10 4h4M6 7l1 13h10l1-13',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2',
  card: 'M3 6h18v12H3zM3 10h18M6.5 15h4',
  box: 'M3 8 12 4l9 4v9l-9 4-9-4V8Zm0 0 9 4 9-4M12 12v9',
}
export type IconName = keyof typeof P

export function Icon({ name, size = 20, strokeWidth = 1.5, ...rest }: { name: IconName; size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  const filled = rest.fill && rest.fill !== 'none'
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...rest}>
      <path d={P[name]} data-draw fill={filled ? (rest.fill as string) : 'none'} />
    </svg>
  )
}
