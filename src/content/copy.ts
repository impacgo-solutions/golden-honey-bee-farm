/** Section copy for the home page and shared UI. Edit words here, not in components. */
export const copy = {
  hero: {
    label: 'Est. 2019 · East Godavari, Andhra Pradesh',
    // words wrapped in *asterisks* render as Fraunces italic with a drawn gold underline
    headline: 'Pure honey from nature’s *finest* beekeepers.',
    sub: 'Raw, unprocessed honey from our own hives in Andhra Pradesh — from our hive to your home.',
    ctaPrimary: 'Shop honey',
    ctaSecondary: 'Find your honey',
    badges: ['Raw', 'Unheated', 'Own hives'],
    caption: 'Pure Natural Honey · 500 g · Light amber',
  },
  spectrum: {
    label: 'The Honey Spectrum',
    headline: 'Every flower pours a *different* gold.',
    intro: 'Thirty honeys, lined up from water-white to dark amber. Hold one to the light.',
    from: 'Water white',
    to: 'Dark amber',
  },
  wheel: {
    label: 'Find your flavour',
    headline: 'Floral, fruity, or *wild*?',
    intro: 'Pick a flavour family. We’ll pour you the honeys that taste like it.',
  },
  bestsellers: {
    label: 'Most loved',
    headline: 'The jars families *keep* coming back for.',
    intro: 'Our three farm honeys, and the ones you reorder most.',
  },
  hotm: {
    label: 'Honey of the month',
    headline: 'Litchi, *in season*.',
    body: 'For a few short weeks each spring, bees work the litchi orchards of Bihar. The honey smells of the fruit before it reaches your tongue — rose water, lime zest, summer.',
    counterLabel: 'Limited batch',
    jars: 240,
  },
  process: {
    label: 'From hive to home',
    headline: 'Five *slow* steps. Nothing added.',
    intro: 'This is everything that happens between the flower and your spoon.',
    steps: [
      { title: 'Bloom', body: 'Our bees forage on wildflowers, farm crops and forest blooms across the Godavari and the Eastern Ghats.', art: 'bloom' },
      { title: 'Forage', body: 'Ethical hives move with the flowering seasons, so the bees always have something good to work.', art: 'forage' },
      { title: 'Harvest', body: 'Careful harvest: frames are collected only when the honey is ripe and capped. The bees keep their share.', art: 'harvest' },
      { title: 'Strain', body: 'Raw and pure: cloth-strained at room temperature. Never heated, never blended.', art: 'strain' },
      { title: 'Jar', body: 'Packed for you: sealed in hygienic glass jars and shipped from our farm to your door.', art: 'jar' },
    ],
  },
  infusions: {
    label: 'Infusions & combos',
    headline: 'Raw honey, *steeped* slowly.',
    intro: 'Real spice, real fruit, weeks of patience. Nothing from a bottle of flavouring.',
  },
  box: {
    label: 'Build your tasting box',
    headline: 'Pick three. Or be *brave*, pick six.',
    intro: 'Drag jars into the box (or tap to add). 100 g tasting jars, packed in kraft with a tasting card.',
    cta: 'Complete box',
  },
  quiz: {
    label: 'Honey finder',
    headline: 'Not sure where to *start*?',
    intro: 'Three quick questions. We’ll pour you three honeys to try.',
    questions: [
      { q: 'How do you take your honey?', options: [{ id: 'tea', label: 'In tea or warm water' }, { id: 'breakfast', label: 'On toast & breakfast' }, { id: 'wellness', label: 'A spoon a day' }, { id: 'cooking', label: 'In the kitchen' }] },
      { q: 'Mild or bold?', options: [{ id: 'mild', label: 'Gentle & mild' }, { id: 'medium', label: 'Somewhere between' }, { id: 'bold', label: 'Dark & bold' }] },
      { q: 'Floral or earthy?', options: [{ id: 'floral', label: 'Floral' }, { id: 'fruity', label: 'Fruity' }, { id: 'herbal', label: 'Herbal' }, { id: 'earthy', label: 'Earthy & woody' }] },
    ],
  },
  founder: {
    label: 'Our story',
    headline: 'It began with *fifty* bee boxes.',
    cta: 'Read our story',
  },
  keepers: {
    label: 'The beekeepers',
    headline: 'The hands *behind* the hives.',
    intro: 'A small, family-run team between the delta and the forest.',
  },
  reviews: { label: 'Kind words', headline: 'From their tables' },
  journal: {
    label: 'The Journal',
    headline: 'Recipes, rituals & *hive* notes.',
    intro: 'Slow recipes and stories from the farm.',
  },
  instagram: {
    label: 'On Instagram',
    headline: 'Pure by nature. *Trusted* by families.',
  },
  newsletter: {
    headline: 'Letters from the *hive*.',
    body: 'Harvest news, new honeys and the occasional recipe. One letter a month, never more.',
    placeholder: 'Your email',
    cta: 'Subscribe',
    success: 'Thank you — the bees will write soon.',
  },
  empty: {
    shop: 'No honeys match yet. Try loosening a filter.',
    cart: 'Your basket is still empty. The bees are working on it.',
    wishlist: 'Nothing saved yet. Tap the heart on a jar you like.',
    notFound: 'This jar’s empty. Let’s find you a full one.',
  },
}

/** Splits "a *b* c" into segments for italic emphasis rendering */
export const emphasis = (s: string) =>
  s.split(/(\*[^*]+\*)/g).filter(Boolean).map((part) => ({ text: part.replace(/\*/g, ''), em: part.startsWith('*') }))
