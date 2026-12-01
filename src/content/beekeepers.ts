import founder from '@/assets/brand/founder.png'

/**
 * The people behind the hives.
 * TODO: replace — only the founder is real. Team cards are role placeholders until
 * the client shares names, portraits and quotes.
 */
export interface Keeper {
  id: string
  name: string
  role: string
  region: string
  quote: string
  photo?: string
  real?: boolean
  art?: 'forest' | 'delta' | 'jar' | 'hive'
}

export const keepers: Keeper[] = [
  {
    id: 'sriramaraju', name: 'K. Sriramaraju', role: 'Founder', region: 'Biccavolu, East Godavari', real: true, photo: founder,
    quote: 'I started with 50 boxes and a promise to never compromise on purity. That promise is still in every jar.',
  },
  { id: 'forest-crew', name: 'The Forest Crew', role: 'Wild harvest', region: 'Eastern Ghats', art: 'forest', quote: 'We climb to the hives at first light, before the forest wakes. Only the ripe frames come home.' },
  { id: 'delta-crew', name: 'The Delta Crew', role: 'Migratory hives', region: 'Godavari delta', art: 'delta', quote: 'When the sesame flowers, we move. When the mango blooms, we move again. The bees lead.' },
  { id: 'jar-room', name: 'The Jar Room', role: 'Straining & packing', region: 'Biccavolu', art: 'jar', quote: 'Cloth strain, cool room, clean jars. We never heat it — you can taste the difference.' },
  { id: 'bee-school', name: 'Bee School', role: 'New beekeepers', region: 'Andhra Pradesh', art: 'hive', quote: 'Every new beekeeper we train is one more village with healthier crops and happier bees.' },
]
