/**
 * Product catalogue.
 *
 * status: 'confirmed' → listed by the client (IndiaMART / brief).
 * status: 'demo'      → demo range for the e-commerce showcase.
 *
 * TODO: replace — every price below is a placeholder in INR until the client shares a price list.
 * To add real photos: drop `/src/assets/products/<slug>.jpg` and set `image: '<slug>.jpg'`.
 */

export const PFUND = {
  'water-white': { label: 'Water white', hex: '#F7EFC7', order: 0 },
  'extra-white': { label: 'Extra white', hex: '#F3E2A0', order: 1 },
  white: { label: 'White', hex: '#EDCF6E', order: 2 },
  'extra-light-amber': { label: 'Extra light amber', hex: '#E4B544', order: 3 },
  'light-amber': { label: 'Light amber', hex: '#D39226', order: 4 },
  amber: { label: 'Amber', hex: '#B26A14', order: 5 },
  'dark-amber': { label: 'Dark amber', hex: '#7A3E0C', order: 6 },
} as const
export type PfundGrade = keyof typeof PFUND

export const FAMILIES = {
  floral: { label: 'Floral', blurb: 'Blossom-bright and perfumed.' },
  fruity: { label: 'Fruity', blurb: 'Juicy, orchard-sweet, a little tart.' },
  herbal: { label: 'Herbal', blurb: 'Green, cooling, quietly medicinal.' },
  woody: { label: 'Woody', blurb: 'Resin, bark and forest floor.' },
  spiced: { label: 'Warm & Spiced', blurb: 'Seeds, spice and a gentle heat.' },
  earthy: { label: 'Bold & Earthy', blurb: 'Dark, malty, deeply mineral.' },
} as const
export type Family = keyof typeof FAMILIES

export type Texture = 'liquid' | 'creamed' | 'comb' | 'raw'
export type Kind = 'honey' | 'infusion' | 'gift' | 'supply'
export type Use = 'tea' | 'baking' | 'wellness' | 'gifting' | 'breakfast' | 'cooking'

export interface Size {
  grams: number
  label?: string
  price: number | null // null = enquire
}

export interface Product {
  slug: string
  name: string
  kind: Kind
  status: 'confirmed' | 'demo'
  floralSource: string
  region: string
  season: string
  pfundGrade: PfundGrade
  intensity: 1 | 2 | 3 | 4 | 5
  texture: Texture
  tasteNotes: [string, string, string]
  flavourFamily: Family
  pairings: string[]
  uses: Use[]
  sizes: Size[]
  badges: string[]
  rating: number
  reviewCount: number
  story: string
  stock?: number
  image?: string
  ingredients?: string[]
  profile?: { sweetness: number; floral: number; intensity: number; aftertaste: number }
  enquire?: boolean
}

const std = (a: number, b: number, c: number): Size[] => [
  { grams: 250, price: a },
  { grams: 500, price: b },
  { grams: 1000, price: c },
]

type Seed = Omit<Product, 'kind' | 'status' | 'sizes'> & Partial<Pick<Product, 'kind' | 'status' | 'sizes'>>
const honey = (p: Seed): Product => ({ kind: 'honey', status: 'demo', sizes: std(349, 649, 1199), ...p })

export const products: Product[] = [
  // ——— Confirmed by the client ———
  honey({
    slug: 'raw-wild-forest-honey', name: 'Raw Wild Forest Honey', status: 'confirmed',
    floralSource: 'Wild forest blooms', region: 'Eastern Ghats, Andhra Pradesh', season: 'Mar – May',
    pfundGrade: 'dark-amber', intensity: 5, texture: 'raw',
    tasteNotes: ['Smoked jaggery', 'Forest resin', 'Cocoa'], flavourFamily: 'earthy',
    pairings: ['Ragi porridge', 'Dark chocolate', 'Black coffee'], uses: ['wellness', 'breakfast', 'cooking'],
    sizes: std(299, 549, 999), badges: ['Bestseller', 'Wild'], rating: 4.9, reviewCount: 214, stock: 18,
    story: 'Collected from wild forest hives of the Eastern Ghats; dark, rich and unprocessed. Every batch tastes of whichever trees flowered that spring.',
    profile: { sweetness: 3, floral: 2, intensity: 5, aftertaste: 5 },
  }),
  honey({
    slug: 'pure-natural-honey', name: 'Pure Natural Honey', status: 'confirmed',
    floralSource: 'Farm & wildflower forage', region: 'Biccavolu, East Godavari', season: 'All year',
    pfundGrade: 'extra-light-amber', intensity: 3, texture: 'liquid',
    tasteNotes: ['Golden syrup', 'Warm butter', 'Meadow'], flavourFamily: 'floral',
    pairings: ['Warm rotis', 'Lemon water', 'Curd'], uses: ['tea', 'breakfast', 'baking'],
    sizes: std(249, 449, 849), badges: ['Bestseller', 'Everyday'], rating: 4.8, reviewCount: 386,
    story: 'Everyday raw honey from our own bee boxes, golden and smooth. This is the jar our own families reach for first.',
    profile: { sweetness: 4, floral: 3, intensity: 3, aftertaste: 3 },
  }),
  honey({
    slug: 'multiflora-honey', name: 'Multiflora Honey', status: 'confirmed',
    floralSource: 'Seasonal wildflowers', region: 'Godavari delta', season: 'Oct – Feb',
    pfundGrade: 'white', intensity: 2, texture: 'liquid',
    tasteNotes: ['Wildflower', 'Honeysuckle', 'Pear'], flavourFamily: 'floral',
    pairings: ['Green tea', 'Fruit salad', 'Paneer'], uses: ['tea', 'breakfast'],
    sizes: [{ grams: 500, price: 399 }], badges: ['Light & floral'], rating: 4.7, reviewCount: 142,
    story: 'Nectar from seasonal wildflowers; light and floral. A spoonful of whatever the delta was blooming that month.',
    profile: { sweetness: 4, floral: 5, intensity: 2, aftertaste: 2 },
  }),

  // ——— Demo range (honey spectrum) ———
  honey({ slug: 'acacia-honey', name: 'Acacia', floralSource: 'Acacia blossom', region: 'Kashmir valley', season: 'May – Jun', pfundGrade: 'water-white', intensity: 1, texture: 'liquid', tasteNotes: ['Vanilla', 'Clean sugar', 'Elderflower'], flavourFamily: 'floral', pairings: ['Yoghurt', 'Fresh cheese', 'Herbal tea'], uses: ['tea', 'breakfast'], badges: ['Slow to crystallise'], rating: 4.8, reviewCount: 98, story: 'Pale as morning light and almost never sets. The gentlest honey we pour.' }),
  honey({ slug: 'litchi-honey', name: 'Litchi', floralSource: 'Litchi orchards', region: 'Muzaffarpur, Bihar', season: 'Mar – Apr', pfundGrade: 'water-white', intensity: 2, texture: 'liquid', tasteNotes: ['Rose water', 'Litchi', 'Lime zest'], flavourFamily: 'fruity', pairings: ['Kulfi', 'Sparkling water', 'Fruit chaat'], uses: ['tea', 'baking'], badges: ['Seasonal', 'Honey of the month'], rating: 4.9, reviewCount: 167, stock: 6, story: 'Bees work the litchi orchards for a few short weeks. The honey smells like the fruit before you even taste it.' }),
  honey({ slug: 'sunflower-honey', name: 'Sunflower', floralSource: 'Sunflower fields', region: 'Kurnool, Andhra Pradesh', season: 'Jan – Mar', pfundGrade: 'extra-white', intensity: 2, texture: 'creamed', tasteNotes: ['Apricot', 'Buttercup', 'Hay'], flavourFamily: 'fruity', pairings: ['Toast', 'Oats', 'Peanut butter'], uses: ['breakfast', 'baking'], badges: ['Creamed'], rating: 4.6, reviewCount: 74, story: 'Sets fast into a spreadable, sunny cream. Tastes like apricots warmed on a windowsill.' }),
  honey({ slug: 'mustard-honey', name: 'Mustard', floralSource: 'Mustard fields', region: 'Bharatpur, Rajasthan', season: 'Dec – Feb', pfundGrade: 'extra-white', intensity: 2, texture: 'creamed', tasteNotes: ['Cabbage-sweet', 'Cream', 'Mild pepper'], flavourFamily: 'herbal', pairings: ['Ginger tea', 'Salad dressing', 'Sarson ka saag'], uses: ['wellness', 'cooking'], badges: ['Creamed', 'Winter harvest'], rating: 4.5, reviewCount: 61, story: 'Winter fields of yellow flowers make a pale, fast-setting honey. Smooth, mild and quietly savoury.' }),
  honey({ slug: 'coriander-honey', name: 'Coriander', floralSource: 'Coriander flowers', region: 'Kota, Rajasthan', season: 'Feb – Mar', pfundGrade: 'white', intensity: 3, texture: 'liquid', tasteNotes: ['Citrus peel', 'Green seed', 'Caramel'], flavourFamily: 'spiced', pairings: ['Masala chai', 'Grilled paneer', 'Lemonade'], uses: ['tea', 'cooking'], badges: ['Rare'], rating: 4.7, reviewCount: 39, story: 'A spice-field honey with a bright, citrusy lift. Brilliant in a marinade.' }),
  honey({ slug: 'orange-blossom-honey', name: 'Orange Blossom', floralSource: 'Orange orchards', region: 'Nagpur, Maharashtra', season: 'Feb – Mar', pfundGrade: 'white', intensity: 2, texture: 'liquid', tasteNotes: ['Neroli', 'Marmalade', 'Jasmine'], flavourFamily: 'floral', pairings: ['Black tea', 'Almond cake', 'Ricotta'], uses: ['tea', 'baking', 'gifting'], badges: ['Fragrant'], rating: 4.8, reviewCount: 112, story: 'Open the jar and the orchard comes out first. Perfumed, bright, endlessly pourable.' }),
  honey({ slug: 'moringa-honey', name: 'Moringa', floralSource: 'Drumstick tree flowers', region: 'Anantapur, Andhra Pradesh', season: 'Jan – Mar', pfundGrade: 'white', intensity: 3, texture: 'liquid', tasteNotes: ['Green pea', 'Butter', 'White pepper'], flavourFamily: 'herbal', pairings: ['Warm water', 'Millet dosa', 'Herbal tea'], uses: ['wellness', 'tea'], badges: ['Andhra grown'], rating: 4.6, reviewCount: 52, story: 'From the drumstick trees that line Andhra’s village roads. Green, buttery and gently peppery.' }),
  honey({ slug: 'cashew-blossom-honey', name: 'Cashew Blossom', floralSource: 'Cashew orchards', region: 'Srikakulam, Andhra Pradesh', season: 'Jan – Mar', pfundGrade: 'extra-light-amber', intensity: 3, texture: 'liquid', tasteNotes: ['Roasted nut', 'Mango skin', 'Toffee'], flavourFamily: 'fruity', pairings: ['Ice cream', 'Granola', 'Cold coffee'], uses: ['baking', 'breakfast'], badges: ['Andhra grown'], rating: 4.7, reviewCount: 47, story: 'Cashew flowers are tiny but generous. The honey has a toasted, tropical warmth.' }),
  honey({ slug: 'mango-blossom-honey', name: 'Mango Blossom', floralSource: 'Mango orchards', region: 'Nuzvid, Andhra Pradesh', season: 'Jan – Feb', pfundGrade: 'extra-light-amber', intensity: 3, texture: 'liquid', tasteNotes: ['Ripe mango', 'Clove', 'Honeycomb'], flavourFamily: 'fruity', pairings: ['Lassi', 'Shrikhand', 'Toast'], uses: ['breakfast', 'baking'], badges: ['Seasonal', 'Andhra grown'], rating: 4.8, reviewCount: 88, story: 'From the mango belt next door to our farm. Ripe, round and a little spiced.' }),
  honey({ slug: 'tulsi-honey', name: 'Tulsi', floralSource: 'Holy basil', region: 'Uttar Pradesh', season: 'Sep – Nov', pfundGrade: 'extra-light-amber', intensity: 3, texture: 'liquid', tasteNotes: ['Clove', 'Mint', 'Liquorice'], flavourFamily: 'herbal', pairings: ['Kadha', 'Ginger tea', 'Warm water'], uses: ['wellness', 'tea'], badges: ['Wellness'], rating: 4.7, reviewCount: 93, story: 'Holy basil gives this honey its clove-and-mint warmth. A grandmother’s remedy in a jar.' }),
  honey({ slug: 'sesame-honey', name: 'Sesame', floralSource: 'Sesame fields', region: 'Godavari delta', season: 'Apr – May', pfundGrade: 'extra-light-amber', intensity: 3, texture: 'liquid', tasteNotes: ['Toasted seed', 'Brown sugar', 'Halva'], flavourFamily: 'spiced', pairings: ['Chikki', 'Tahini toast', 'Porridge'], uses: ['cooking', 'baking'], badges: ['Godavari'], rating: 4.6, reviewCount: 35, story: 'Sesame flowers bloom across the delta after the rice harvest. Nutty, toasty, very more-ish.' }),
  honey({ slug: 'clover-honey', name: 'Clover', floralSource: 'White clover', region: 'Himachal Pradesh', season: 'Jun – Jul', pfundGrade: 'extra-white', intensity: 1, texture: 'creamed', tasteNotes: ['Cream', 'Cinnamon', 'Fresh hay'], flavourFamily: 'floral', pairings: ['Pancakes', 'Milk', 'Oats'], uses: ['breakfast', 'baking'], badges: ['Kids’ favourite'], rating: 4.6, reviewCount: 70, story: 'The classic table honey — soft, creamy and gentle. Disappears fastest at breakfast.' }),
  honey({ slug: 'lavender-honey', name: 'Lavender', floralSource: 'Lavender fields', region: 'Bhaderwah, J&K', season: 'Jun – Jul', pfundGrade: 'white', intensity: 2, texture: 'liquid', tasteNotes: ['Lavender', 'Lemon balm', 'Honeysuckle'], flavourFamily: 'floral', pairings: ['Earl Grey', 'Shortbread', 'Goat cheese'], uses: ['tea', 'baking', 'gifting'], badges: ['Small batch'], rating: 4.8, reviewCount: 41, stock: 9, story: 'From India’s young lavender valleys. Calm, perfumed and quietly special.' }),
  honey({ slug: 'thyme-honey', name: 'Wild Thyme', floralSource: 'Wild thyme', region: 'Uttarakhand', season: 'Jul – Aug', pfundGrade: 'light-amber', intensity: 4, texture: 'liquid', tasteNotes: ['Thyme', 'Menthol', 'Dried fig'], flavourFamily: 'herbal', pairings: ['Feta', 'Roast vegetables', 'Lemon tea'], uses: ['cooking', 'wellness'], badges: ['Wild'], rating: 4.7, reviewCount: 28, story: 'Mountain thyme gives a resinous, almost savoury honey. A little goes a long way.' }),
  honey({ slug: 'eucalyptus-honey', name: 'Eucalyptus', floralSource: 'Eucalyptus groves', region: 'Nilgiris, Tamil Nadu', season: 'Apr – Jun', pfundGrade: 'light-amber', intensity: 4, texture: 'liquid', tasteNotes: ['Menthol', 'Caramel', 'Wet wood'], flavourFamily: 'herbal', pairings: ['Hot water & lemon', 'Ginger tea', 'Cough days'], uses: ['wellness', 'tea'], badges: ['Wellness'], rating: 4.6, reviewCount: 66, story: 'Cooling and caramelly at once. The jar we reach for when the weather turns.' }),
  honey({ slug: 'karanj-honey', name: 'Karanj', floralSource: 'Pongamia trees', region: 'East Godavari', season: 'Mar – Apr', pfundGrade: 'light-amber', intensity: 3, texture: 'raw', tasteNotes: ['Malt', 'Dried apricot', 'Warm spice'], flavourFamily: 'spiced', pairings: ['Masala chai', 'Banana bread', 'Curd rice'], uses: ['tea', 'baking'], badges: ['Our farm', 'Raw'], rating: 4.7, reviewCount: 58, story: 'The Pongamia trees around our hives flower purple each spring. This is their honey — malty and warm.' }),
  honey({ slug: 'coffee-blossom-honey', name: 'Coffee Blossom', floralSource: 'Coffee flowers', region: 'Araku Valley, Andhra Pradesh', season: 'Feb – Mar', pfundGrade: 'light-amber', intensity: 4, texture: 'liquid', tasteNotes: ['Jasmine', 'Cherry', 'Light roast'], flavourFamily: 'fruity', pairings: ['Filter coffee', 'Tiramisu', 'Cold brew'], uses: ['tea', 'baking', 'gifting'], badges: ['Araku', 'Rare'], rating: 4.9, reviewCount: 54, stock: 11, story: 'Coffee plants flower for only a few days in the Araku hills. Jasmine first, then a soft roasted finish.' }),
  honey({ slug: 'ajwain-honey', name: 'Ajwain', floralSource: 'Carom flowers', region: 'Madhya Pradesh', season: 'Jan – Feb', pfundGrade: 'amber', intensity: 4, texture: 'liquid', tasteNotes: ['Thyme seed', 'Molasses', 'Anise'], flavourFamily: 'spiced', pairings: ['Warm water', 'Ginger', 'After meals'], uses: ['wellness', 'cooking'], badges: ['Digestive'], rating: 4.6, reviewCount: 44, story: 'A sharp, herb-seed honey traditionally taken after heavy meals. Bold and warming.' }),
  honey({ slug: 'sidr-honey', name: 'Sidr (Ber)', floralSource: 'Ziziphus trees', region: 'Rajasthan', season: 'Oct – Nov', pfundGrade: 'amber', intensity: 4, texture: 'liquid', tasteNotes: ['Butterscotch', 'Dates', 'Saffron'], flavourFamily: 'woody', pairings: ['Dates', 'Warm milk', 'Kahwa'], uses: ['wellness', 'gifting'], badges: ['Rare', 'Prized'], rating: 4.9, reviewCount: 37, sizes: std(699, 1299, 2399), story: 'From desert ber trees that bloom after the monsoon. Thick, buttery and precious.' }),
  honey({ slug: 'jamun-honey', name: 'Jamun', floralSource: 'Jamun trees', region: 'Eastern Ghats', season: 'Mar – Apr', pfundGrade: 'amber', intensity: 4, texture: 'raw', tasteNotes: ['Blackcurrant', 'Tannin', 'Plum'], flavourFamily: 'fruity', pairings: ['Warm water', 'Millet porridge', 'Morning ritual'], uses: ['wellness'], badges: ['Wellness', 'Wild'], rating: 4.8, reviewCount: 121, story: 'Wild jamun trees give a dark, tangy honey with a dry, tannic finish. Many take a spoon each morning.' }),
  honey({ slug: 'neem-honey', name: 'Neem', floralSource: 'Neem trees', region: 'Andhra Pradesh', season: 'Mar – May', pfundGrade: 'amber', intensity: 4, texture: 'raw', tasteNotes: ['Bitter-sweet', 'Herb', 'Treacle'], flavourFamily: 'herbal', pairings: ['Warm water', 'Turmeric milk', 'Ugadi pachadi'], uses: ['wellness'], badges: ['Andhra grown'], rating: 4.5, reviewCount: 63, story: 'Every Telugu home knows the bitter-sweet of neem at Ugadi. Its honey carries that same balance.' }),
  honey({ slug: 'rosewood-honey', name: 'Rosewood', floralSource: 'Indian rosewood', region: 'Western Ghats', season: 'Apr – May', pfundGrade: 'amber', intensity: 4, texture: 'liquid', tasteNotes: ['Sandalwood', 'Fig', 'Rose'], flavourFamily: 'woody', pairings: ['Cheese board', 'Black tea', 'Kheer'], uses: ['gifting', 'cooking'], badges: ['Small batch'], rating: 4.7, reviewCount: 22, story: 'A perfumed, woody honey from the shola forests. Pour it over something simple.' }),
  honey({ slug: 'himalayan-multiflora-honey', name: 'Himalayan Multiflora', floralSource: 'Alpine wildflowers', region: 'Himachal Pradesh', season: 'Jun – Sep', pfundGrade: 'light-amber', intensity: 3, texture: 'raw', tasteNotes: ['Alpine herbs', 'Toffee', 'Apple'], flavourFamily: 'floral', pairings: ['Kahwa', 'Apple slices', 'Porridge'], uses: ['tea', 'breakfast'], badges: ['High altitude'], rating: 4.7, reviewCount: 80, story: 'High meadows, short summers, hundreds of flowers. A honey with altitude in it.' }),
  honey({ slug: 'chestnut-honey', name: 'Chestnut', floralSource: 'Sweet chestnut', region: 'Meghalaya', season: 'Jun – Jul', pfundGrade: 'dark-amber', intensity: 5, texture: 'liquid', tasteNotes: ['Leather', 'Bitter cocoa', 'Tobacco leaf'], flavourFamily: 'earthy', pairings: ['Aged cheese', 'Walnuts', 'Espresso'], uses: ['cooking', 'gifting'], badges: ['Bold'], rating: 4.6, reviewCount: 19, story: 'Bitter, dark and grown-up. For people who take their coffee black.' }),
  honey({ slug: 'buckwheat-honey', name: 'Buckwheat', floralSource: 'Buckwheat flowers', region: 'Spiti, Himachal Pradesh', season: 'Aug – Sep', pfundGrade: 'dark-amber', intensity: 5, texture: 'liquid', tasteNotes: ['Molasses', 'Malt', 'Pumpernickel'], flavourFamily: 'earthy', pairings: ['Rye toast', 'BBQ glaze', 'Warm milk'], uses: ['cooking', 'wellness'], badges: ['Bold', 'Rare'], rating: 4.5, reviewCount: 17, story: 'The darkest honey we sell. Malty, mineral and impossible to forget.' }),
  honey({ slug: 'tea-tree-honey', name: 'Tea Tree (Manuka-style)', floralSource: 'Leptospermum', region: 'Nilgiris, Tamil Nadu', season: 'Nov – Dec', pfundGrade: 'dark-amber', intensity: 5, texture: 'creamed', tasteNotes: ['Earthy herb', 'Burnt sugar', 'Eucalyptus'], flavourFamily: 'woody', pairings: ['Spoon, straight', 'Warm water', 'Sore throats'], uses: ['wellness'], badges: ['Wellness', 'Prized'], rating: 4.8, reviewCount: 33, sizes: [{ grams: 250, price: 899 }, { grams: 500, price: 1649 }], story: 'A thick, creamed honey from tea-tree blossom in the hills. Rich and medicinal.' }),
  honey({ slug: 'raw-honeycomb', name: 'Raw Honeycomb', floralSource: 'Our hives, uncut', region: 'Biccavolu, East Godavari', season: 'Mar – May', pfundGrade: 'extra-light-amber', intensity: 3, texture: 'comb', tasteNotes: ['Beeswax', 'Wildflower', 'Butter'], flavourFamily: 'floral', pairings: ['Cheese board', 'Toast', 'Straight from the frame'], uses: ['gifting', 'breakfast'], badges: ['Our farm', 'Limited'], rating: 4.9, reviewCount: 49, stock: 5, sizes: [{ grams: 300, price: 549 }, { grams: 500, price: 849 }], story: 'Cut straight from the frame, wax and all. Honey the way the bees left it.' }),
  honey({ slug: 'creamed-honey', name: 'Whipped Creamed Honey', floralSource: 'Farm multiflora', region: 'Biccavolu, East Godavari', season: 'All year', pfundGrade: 'extra-white', intensity: 2, texture: 'creamed', tasteNotes: ['Clotted cream', 'Vanilla', 'Meadow'], flavourFamily: 'floral', pairings: ['Warm toast', 'Croissant', 'Fruit'], uses: ['breakfast', 'gifting'], badges: ['Spreadable'], rating: 4.8, reviewCount: 102, sizes: [{ grams: 250, price: 349 }, { grams: 500, price: 599 }], story: 'Our farm honey, slowly stirred until it sets like silk. No drips, all spread.' }),
  honey({ slug: 'forest-blossom-honey', name: 'Forest Blossom', floralSource: 'Mixed forest bloom', region: 'Papikondalu, Godavari', season: 'Mar – May', pfundGrade: 'amber', intensity: 4, texture: 'raw', tasteNotes: ['Tamarind', 'Burnt honey', 'Wild herbs'], flavourFamily: 'woody', pairings: ['Pesarattu', 'Chai', 'Roasted sweet potato'], uses: ['breakfast', 'wellness'], badges: ['Wild', 'Godavari'], rating: 4.8, reviewCount: 71, story: 'From the gorge forests where the Godavari cuts through the hills. Tangy, deep and alive.' }),
  honey({ slug: 'linden-honey', name: 'Linden', floralSource: 'Linden trees', region: 'Kashmir', season: 'Jun – Jul', pfundGrade: 'extra-white', intensity: 2, texture: 'liquid', tasteNotes: ['Mint', 'Green wood', 'Lime'], flavourFamily: 'herbal', pairings: ['Chamomile', 'Bedtime milk', 'Yoghurt'], uses: ['tea', 'wellness'], badges: ['Calming'], rating: 4.6, reviewCount: 24, story: 'Linden flowers are known for calm. This pale, minty honey is our evening jar.' }),

  // ——— Infusions & combos (demo) ———
  honey({ slug: 'cinnamon-honey', name: 'Cinnamon Infused', kind: 'infusion', floralSource: 'Farm honey + Ceylon cinnamon', region: 'Infused at our farm', season: 'All year', pfundGrade: 'amber', intensity: 3, texture: 'liquid', tasteNotes: ['Cinnamon bark', 'Brown sugar', 'Warmth'], flavourFamily: 'spiced', pairings: ['Oats', 'Apple slices', 'Coffee'], uses: ['breakfast', 'baking'], badges: ['Infusion'], rating: 4.8, reviewCount: 88, ingredients: ['cinnamon'], sizes: [{ grams: 250, price: 399 }, { grams: 500, price: 699 }], story: 'Whole cinnamon quills steeped for three weeks. Like a warm bakery in a spoon.' }),
  honey({ slug: 'ginger-lemon-honey', name: 'Ginger-Lemon', kind: 'infusion', floralSource: 'Farm honey + ginger + lemon', region: 'Infused at our farm', season: 'All year', pfundGrade: 'light-amber', intensity: 4, texture: 'liquid', tasteNotes: ['Fresh ginger', 'Lemon peel', 'Zing'], flavourFamily: 'spiced', pairings: ['Hot water', 'Green tea', 'Monsoon evenings'], uses: ['wellness', 'tea'], badges: ['Infusion', 'Bestseller'], rating: 4.9, reviewCount: 156, ingredients: ['ginger', 'lemon'], sizes: [{ grams: 250, price: 399 }, { grams: 500, price: 699 }], story: 'Sun-dried ginger and lemon peel in raw honey. Stir into hot water and breathe it in.' }),
  honey({ slug: 'turmeric-pepper-honey', name: 'Turmeric & Black Pepper', kind: 'infusion', floralSource: 'Farm honey + turmeric + pepper', region: 'Infused at our farm', season: 'All year', pfundGrade: 'light-amber', intensity: 4, texture: 'creamed', tasteNotes: ['Turmeric root', 'Black pepper', 'Earth'], flavourFamily: 'spiced', pairings: ['Warm milk', 'Golden latte', 'Kadha'], uses: ['wellness'], badges: ['Infusion', 'Wellness'], rating: 4.7, reviewCount: 91, ingredients: ['turmeric', 'pepper'], sizes: [{ grams: 250, price: 429 }], story: 'Haldi doodh, the easy way. Whipped with turmeric and a crack of black pepper.' }),
  honey({ slug: 'chilli-honey', name: 'Guntur Chilli Honey', kind: 'infusion', floralSource: 'Farm honey + Guntur chilli', region: 'Infused at our farm', season: 'All year', pfundGrade: 'amber', intensity: 5, texture: 'liquid', tasteNotes: ['Slow heat', 'Smoke', 'Sweet'], flavourFamily: 'spiced', pairings: ['Pizza', 'Fried chicken', 'Paneer tikka'], uses: ['cooking'], badges: ['Infusion', 'Hot'], rating: 4.8, reviewCount: 64, ingredients: ['chilli'], sizes: [{ grams: 250, price: 449 }], story: 'Andhra’s own Guntur chillies, steeped in raw honey. Sweet first, then a slow, proud heat.' }),
  honey({ slug: 'cocoa-creamed-honey', name: 'Cocoa Creamed', kind: 'infusion', floralSource: 'Creamed honey + cocoa', region: 'Infused at our farm', season: 'All year', pfundGrade: 'dark-amber', intensity: 3, texture: 'creamed', tasteNotes: ['Dark cocoa', 'Cream', 'Hazelnut'], flavourFamily: 'earthy', pairings: ['Toast', 'Strawberries', 'Hot milk'], uses: ['breakfast', 'gifting'], badges: ['Infusion', 'Kids’ favourite'], rating: 4.9, reviewCount: 120, ingredients: ['cocoa'], sizes: [{ grams: 250, price: 449 }], story: 'Creamed honey folded with real cocoa. The spread that ends the jam argument.' }),
  honey({ slug: 'garlic-honey', name: 'Garlic Honey', kind: 'infusion', floralSource: 'Raw honey + garlic cloves', region: 'Infused at our farm', season: 'All year', pfundGrade: 'light-amber', intensity: 4, texture: 'raw', tasteNotes: ['Mellow garlic', 'Umami', 'Sweet'], flavourFamily: 'spiced', pairings: ['Morning clove', 'Stir-fries', 'Dressings'], uses: ['wellness', 'cooking'], badges: ['Infusion'], rating: 4.6, reviewCount: 45, ingredients: ['garlic'], sizes: [{ grams: 250, price: 399 }], story: 'Whole cloves slowly ferment in raw honey until mellow and sweet. An old remedy, made properly.' }),
  honey({ slug: 'saffron-honey', name: 'Kashmiri Saffron', kind: 'infusion', floralSource: 'Acacia honey + saffron', region: 'Infused at our farm', season: 'All year', pfundGrade: 'extra-light-amber', intensity: 3, texture: 'liquid', tasteNotes: ['Saffron', 'Hay', 'Rose'], flavourFamily: 'floral', pairings: ['Warm milk', 'Kheer', 'Gifting'], uses: ['gifting', 'wellness'], badges: ['Infusion', 'Prized'], rating: 4.9, reviewCount: 58, ingredients: ['saffron'], sizes: [{ grams: 250, price: 899 }], story: 'Pale acacia honey turned gold by Kashmiri saffron threads. A jar for celebrations.' }),

  // ——— Gift boxes ———
  honey({ slug: 'golden-trio-gift-box', name: 'Golden Trio Gift Box', kind: 'gift', status: 'confirmed', floralSource: 'Forest, farm & multiflora', region: 'Packed at Biccavolu', season: 'All year', pfundGrade: 'light-amber', intensity: 3, texture: 'liquid', tasteNotes: ['Forest', 'Farm', 'Wildflower'], flavourFamily: 'floral', pairings: ['Diwali', 'Sankranti', 'Housewarmings'], uses: ['gifting'], badges: ['Gift', 'Bestseller'], rating: 4.9, reviewCount: 131, sizes: [{ grams: 750, label: '3 × 250 g', price: 799 }], story: 'Forest, farm and multiflora honey in one festive pack. Our three, side by side.' }),
  honey({ slug: 'discovery-six-box', name: 'Discovery Six', kind: 'gift', floralSource: 'Six single-flower honeys', region: 'Packed at Biccavolu', season: 'All year', pfundGrade: 'amber', intensity: 3, texture: 'liquid', tasteNotes: ['Light to dark', 'Six flowers', 'Tasting notes card'], flavourFamily: 'woody', pairings: ['Tasting evenings', 'Curious friends'], uses: ['gifting'], badges: ['Gift'], rating: 4.8, reviewCount: 46, sizes: [{ grams: 600, label: '6 × 100 g', price: 1299 }], story: 'Six honeys from pale to dark, with a tasting card. A whole spectrum in one box.' }),
  honey({ slug: 'festive-hamper', name: 'Festive Hamper', kind: 'gift', floralSource: 'Honeys, comb & infusions', region: 'Packed at Biccavolu', season: 'Oct – Jan', pfundGrade: 'dark-amber', intensity: 4, texture: 'comb', tasteNotes: ['Comb', 'Saffron', 'Forest'], flavourFamily: 'earthy', pairings: ['Weddings', 'Corporate gifting', 'Festivals'], uses: ['gifting'], badges: ['Gift', 'Seasonal'], rating: 4.9, reviewCount: 27, sizes: [{ grams: 1500, label: 'Hamper', price: 2499 }], story: 'Wild forest honey, raw comb, saffron honey and a wooden dipper in a kraft hamper. Made for big occasions.' }),
]

/** B2B items shown on /wholesale (enquiry form, no cart). */
export const supplies = [
  {
    slug: 'bee-boxes-colonies', name: 'Bee Boxes & Colonies', status: 'confirmed' as const,
    body: 'For new beekeepers: bee boxes and colonies, with guidance from our team.',
    unit: 'Per unit', points: ['Standard Langstroth-style boxes', 'Healthy Apis mellifera colonies', 'Set-up visit & first-season guidance'],
  },
  {
    slug: 'bulk-wholesale-honey', name: 'Bulk & Wholesale Honey', status: 'demo' as const,
    body: 'For hotels, bakeries and retailers; consistent raw honey in food-grade tins.',
    unit: '5 kg / 25 kg tins', points: ['Batch-tested for purity', 'Private label on request', 'Pan-India dispatch'],
  },
  {
    slug: 'raw-wild-forest-bulk', name: 'Raw Wild Forest Honey — Bulk', status: 'confirmed' as const,
    body: 'Our wild forest honey for chefs, Ayurvedic makers and gourmet stores.',
    unit: '5 kg tins', points: ['Seasonal availability', 'Unheated & unblended', 'Lot traceability'],
  },
]

export const honeys = products.filter((p) => p.kind === 'honey')
export const infusions = products.filter((p) => p.kind === 'infusion')
export const giftBoxes = products.filter((p) => p.kind === 'gift')
export const bySlug = (slug: string) => products.find((p) => p.slug === slug)
export const pfundHex = (p: Pick<Product, 'pfundGrade'>) => PFUND[p.pfundGrade].hex
export const minPrice = (p: Product) => Math.min(...p.sizes.map((s) => s.price ?? Infinity))

export const spectrum = [...honeys].sort(
  (a, b) => PFUND[a.pfundGrade].order - PFUND[b.pfundGrade].order || a.intensity - b.intensity,
)

export const bestsellerSlugs = ['raw-wild-forest-honey', 'pure-natural-honey', 'multiflora-honey', 'ginger-lemon-honey', 'coffee-blossom-honey', 'golden-trio-gift-box']
export const honeyOfTheMonth = 'litchi-honey'

export const profileOf = (p: Product) =>
  p.profile ?? {
    sweetness: Math.max(1, 6 - p.intensity),
    floral: p.flavourFamily === 'floral' ? 5 : p.flavourFamily === 'fruity' ? 4 : p.flavourFamily === 'herbal' ? 3 : 2,
    intensity: p.intensity,
    aftertaste: Math.min(5, p.intensity + (p.flavourFamily === 'earthy' || p.flavourFamily === 'woody' ? 1 : 0)),
  }
