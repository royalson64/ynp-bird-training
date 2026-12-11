import { BirdSpecies } from '@/data/birds';

export type BirdTypeFilter = 'raptors' | 'water-birds' | 'woodpeckers' | 'songbirds';

export type ResolvedBirdType = BirdTypeFilter | 'upland-gamebirds';

export const BIRD_TYPE_OPTIONS: { id: BirdTypeFilter; label: string }[] = [
  { id: 'raptors', label: 'Raptors' },
  { id: 'water-birds', label: 'Water Birds' },
  { id: 'woodpeckers', label: 'Woodpeckers' },
  { id: 'songbirds', label: 'Songbirds' },
];

const RAPTOR_IDS = new Set<string>([
  // Common (4)
  'bald-eagle',
  'golden-eagle',
  'great-horned-owl',
  'rough-legged-hawk',
  // Less Common (8)
  'american-goshawk',
  'coopers-hawk',
  'great-gray-owl',
  'northern-harrier',
  'northern-pygmy-owl',
  'prairie-falcon',
  'red-tailed-hawk',
  'sharp-shinned-hawk',
  // Rare (6)
  'american-kestrel',
  'boreal-owl',
  'gyrfalcon',
  'long-eared-owl',
  'merlin',
  'northern-saw-whet-owl',
]);

const WATER_BIRD_IDS = new Set<string>([
  // Common (8)
  'barrows-goldeneye',
  'belted-kingfisher',
  'bufflehead',
  'canada-goose',
  'common-goldeneye',
  'common-merganser',
  'mallard',
  'trumpeter-swan',
  // Less Common (4)
  'american-wigeon',
  'gadwall',
  'green-winged-teal',
  'wilsons-snipe',
  // Rare (8)
  'american-coot',
  'great-blue-heron',
  'hooded-merganser',
  'killdeer',
  'northern-pintail',
  'ring-necked-duck',
  'sandhill-crane',
  'tundra-swan',
]);

const WOODPECKER_IDS = new Set<string>([
  // Common (2)
  'hairy-woodpecker',
  'northern-flicker',
  // Less Common (2)
  'american-three-toed-woodpecker',
  'downy-woodpecker',
  // Rare (2)
  'black-backed-woodpecker',
  'pileated-woodpecker',
]);

const UPLAND_GAMEBIRD_IDS = new Set<string>([
  // Less Common (2) — Galliformes (grouse)
  'dusky-grouse',
  'ruffed-grouse',
]);

export function getBirdType(bird: BirdSpecies): ResolvedBirdType {
  if (RAPTOR_IDS.has(bird.id)) return 'raptors';
  if (WATER_BIRD_IDS.has(bird.id)) return 'water-birds';
  if (WOODPECKER_IDS.has(bird.id)) return 'woodpeckers';
  if (UPLAND_GAMEBIRD_IDS.has(bird.id)) return 'upland-gamebirds';
  return 'songbirds';
}

export function getBirdTypeSingularLabel(bird: BirdSpecies): string {
  const t = getBirdType(bird);
  if (t === 'raptors') return 'Raptor';
  if (t === 'water-birds') return 'Water Bird';
  if (t === 'woodpeckers') return 'Woodpecker';
  if (t === 'upland-gamebirds') return 'Upland Gamebird';
  return 'Songbird';
}
