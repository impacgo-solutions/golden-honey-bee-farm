/** Journal articles & recipes. TODO: replace — demo editorial content. */
export interface Article {
  slug: string
  kind: 'recipe' | 'story' | 'guide'
  title: string
  dek: string
  minutes: number
  date: string
  honey: string // product slug — tints the art
  art: 'tea' | 'toast' | 'hive' | 'forest' | 'jar' | 'milk'
  ingredients?: string[]
  steps?: string[]
  body?: string[]
}

export const articles: Article[] = [
  {
    slug: 'honey-lemon-tea-done-right', kind: 'recipe', title: 'Honey & lemon tea, done right', dek: 'The secret is patience: let the water cool before the honey goes in.', minutes: 5, date: '2026-11-12', honey: 'multiflora-honey', art: 'tea',
    ingredients: ['1 cup water', '1 tbsp Multiflora or Pure Natural Honey', '½ lemon', 'A thin coin of ginger (optional)'],
    steps: ['Boil the water with the ginger, then let it rest for two minutes.', 'Squeeze in the lemon.', 'Stir in the honey once the water is just warm to the touch — boiling water dulls the aroma.', 'Sip slowly. Repeat in the evening.'],
  },
  {
    slug: 'forest-honey-ragi-porridge', kind: 'recipe', title: 'Ragi porridge with wild forest honey', dek: 'A Godavari breakfast: earthy millet, warm milk and a dark ribbon of forest honey.', minutes: 12, date: '2026-10-28', honey: 'raw-wild-forest-honey', art: 'milk',
    ingredients: ['3 tbsp ragi flour', '1 cup milk', '½ cup water', '1 tbsp Raw Wild Forest Honey', 'Pinch of cardamom', 'Toasted cashews'],
    steps: ['Whisk the ragi into the cold water until smooth.', 'Add to warm milk and stir over low heat for 6–8 minutes until glossy.', 'Take off the heat, add cardamom, and let it cool for a minute.', 'Pour the honey over the top and scatter the cashews.'],
  },
  {
    slug: 'chilli-honey-paneer', kind: 'recipe', title: 'Guntur chilli-honey paneer', dek: 'Sticky, sweet, properly hot — the fifteen-minute dinner our jar room swears by.', minutes: 15, date: '2026-10-02', honey: 'chilli-honey', art: 'toast',
    ingredients: ['250 g paneer, cubed', '2 tbsp Guntur Chilli Honey', '1 tbsp soy sauce', '2 garlic cloves', 'Spring onions & sesame'],
    steps: ['Sear the paneer until golden on two sides.', 'Add the garlic for 30 seconds.', 'Pour in the chilli honey and soy; toss until glazed.', 'Finish with spring onions and sesame.'],
  },
  {
    slug: 'why-real-honey-crystallises', kind: 'guide', title: 'Why real honey crystallises', dek: 'If your jar has turned cloudy and thick, congratulations. Here’s what’s going on.', minutes: 4, date: '2026-09-18', honey: 'mustard-honey', art: 'jar',
    body: ['Honey is a supersaturated sugar solution — more sugar dissolved than water can comfortably hold. Over time, glucose falls out of solution and forms crystals.', 'Honeys rich in glucose, like mustard, sunflower and clover, set within weeks. Honeys rich in fructose, like acacia, can stay runny for years.', 'Heat-treated honey crystallises slowly because the tiny seed crystals and pollen have been removed. That’s why a jar that sets is usually a good sign.', 'To make it runny again, stand the jar in warm water — never boiling — and stir gently.'],
  },
  {
    slug: 'a-morning-at-the-forest-hives', kind: 'story', title: 'A morning at the forest hives', dek: 'Four a.m., a jeep, and two hours on foot into the Eastern Ghats.', minutes: 6, date: '2026-08-30', honey: 'forest-blossom-honey', art: 'forest',
    // TODO: replace — confirm the harvest process with the client
    body: ['We leave before light. Wild colonies are calmer in the cool, and the forest is quiet enough to hear them before we see them.', 'Only the capped, ripe sections are taken. The brood and most of the stores stay, so the colony carries on as if we were never there.', 'By noon the frames are back at the farm, and by evening the first honey is dripping through cloth into steel. No heat, no rush.', 'It is slow work. It is the only way we know how to do it.'],
  },
  {
    slug: 'starting-your-first-bee-box', kind: 'guide', title: 'Starting your first bee box', dek: 'What we tell every new beekeeper who visits the farm.', minutes: 7, date: '2026-07-14', honey: 'pure-natural-honey', art: 'hive',
    body: ['Start with one or two boxes, not ten. You will learn more from watching one colony closely than ten from a distance.', 'Place the box where it gets morning sun and afternoon shade, near water, and away from paths.', 'Plant for your bees: drumstick, karanj, sunflower and tulsi all help through the year.', 'And call us. Every box we supply comes with guidance from our team.'],
  },
]
