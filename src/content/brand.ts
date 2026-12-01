/**
 * Brand facts for Golden Honey Bee Farm.
 * Sources: client brief (Dec 2026), the founder's visiting card, expo panel.
 * Anything marked TODO still needs client confirmation before launch.
 */
export const brand = {
  name: 'Golden Honey Bee Farm',
  shortName: 'Golden Honey',
  tagline: 'Pure Honey from Nature’s Finest Beekeepers',
  promise: 'From our hive to your home',
  founded: 2019,
  startingBoxes: 50,
  founder: {
    name: 'K. Sriramaraju',
    role: 'Founder & beekeeper',
    // TODO: replace — draft quote from the brief, needs client approval
    quote: 'I started with 50 boxes and a promise to never compromise on purity. That promise is still in every jar.',
  },
  contact: {
    person: 'Sri Ramaraju K.',
    phones: ['+91 89855 54567', '+91 73823 46234'],
    phoneHrefs: ['tel:+918985554567', 'tel:+917382346234'],
    // TODO: replace — confirm which number takes WhatsApp orders
    whatsapp: '918985554567',
    email: 'goldenhoneybee234@gmail.com',
    address: ['D.No: 7-1/1, Near Canal Road', 'Biccavolu – 533 343', 'East Godavari District, Andhra Pradesh'],
    mapQuery: 'Biccavolu, East Godavari, Andhra Pradesh 533343',
    hours: 'Mon – Sat · 9 am – 7 pm IST', // TODO: replace — confirm hours
  },
  social: {
    instagram: { handle: '@golden_honey_bee_farm', url: 'https://www.instagram.com/golden_honey_bee_farm/' },
    youtube: { handle: '@sriramaraju4567', url: 'https://www.youtube.com/@sriramaraju4567' },
    indiamart: { handle: 'IndiaMART', url: 'https://www.indiamart.com/' }, // TODO: replace with the exact listing URL
  },
  fssai: 'FSSAI Lic. No. 000000000000000', // TODO: replace with the real licence number
  currency: { symbol: '₹', code: 'INR', locale: 'en-IN' },
  freeShippingThreshold: 999,
  siteUrl: 'https://goldenhoneybeefarm.in', // TODO: replace with the final domain
  instagramLines: ['Pure by Nature. Trusted by Families.', 'From Our Hive To Your Home', 'Ethical bee keeping · Premium Quality'],
  about: {
    short:
      'Golden Honey Bee Farm began in 2019 with about 50 bee boxes and one belief: honey should reach your table exactly as the bees made it. Founder K. Sriramaraju, a first-generation entrepreneur, has grown the farm into a full beekeeping and honey production enterprise through steady, hands-on work.',
    long: [
      'What started as a small apiary of roughly 50 bee boxes in 2019 is today a growing beekeeping and honey business rooted in the Godavari region of Andhra Pradesh.',
      // TODO: replace — "move hives with the seasons" and "never heated" are inferred; confirm with client
      'We practise ethical beekeeping, move our hives to follow the flowering seasons, and harvest raw and wild forest honey without heating, blending or additives.',
      'Every jar is packed with care for the families who trust us, because for us honey is not just a product but our way of life.',
    ],
  },
  trust: [
    { icon: 'drop', title: '100% natural raw honey', body: 'Nothing added, nothing taken out.' },
    { icon: 'hive', title: 'Ethical beekeeping', body: 'Bees first. We only take the surplus.' },
    { icon: 'leaf', title: 'Direct from our own hives', body: 'No middlemen, no blending houses.' },
    { icon: 'shield', title: 'No added sugar or preservatives', body: 'Just honey. Read the label — one word.' },
    { icon: 'pin', title: 'Est. 2019, Andhra Pradesh', body: 'Godavari delta & the Eastern Ghats.' },
  ],
  announcements: [
    'Free shipping on orders over ₹999',
    'Wild forest honey — new harvest from the Eastern Ghats',
    'Order on WhatsApp: +91 89855 54567',
    'Festive gift boxes now packing',
    'Raw · Unheated · Straight from our hives',
  ],
  nav: [
    { label: 'Shop', to: '/shop', mega: true },
    { label: 'Gift Boxes', to: '/gifts' },
    { label: 'Honey Guide', to: '/guide' },
    { label: 'Our Story', to: '/story' },
    { label: 'Wholesale', to: '/wholesale' },
    { label: 'Journal', to: '/journal' },
  ],
  timeline: [
    { year: '2019', title: '50 bee boxes', body: 'K. Sriramaraju sets up the first apiary — about fifty boxes and a lot of early mornings. The first hive videos are filmed in Chittoor District.' },
    { year: '2020', title: 'Learning the flowers', body: 'Seasons are mapped: which blooms open when, and where the bees are happiest.' }, // TODO: replace — confirm
    { year: '2022', title: 'Into the forest', body: 'Wild forest honey from the Eastern Ghats joins the farm honey.' }, // TODO: replace — confirm
    { year: '2024', title: 'Beyond the farm gate', body: 'Bee boxes and colonies for new beekeepers, with hands-on guidance from our team.' }, // TODO: replace — confirm
    { year: 'Today', title: 'A honey house', body: 'A full beekeeping and honey production enterprise in East Godavari — still run by hand, still family-first.' },
  ],
  stats: [
    { value: 2019, label: 'Year we began', suffix: '' },
    { value: 50, label: 'Bee boxes we started with', suffix: '' },
    { value: 0, label: 'Sugar, syrup or heat added', suffix: '' },
    { value: 100, label: 'Raw & natural', suffix: '%' },
  ],
} as const

export type Brand = typeof brand
