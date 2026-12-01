import { BirdSpecies } from '@/data/birds';

export type TaxonBucket =
  | 'waterfowl'
  | 'raptors'
  | 'owls'
  | 'corvids'
  | 'woodpeckers-bark'
  | 'finches-flocks'
  | 'songbirds'
  | 'shore-marsh-grouse';

const BUCKET_PATTERNS: [TaxonBucket, RegExp][] = [
  [
    'waterfowl',
    /\b(swan|goose|mallard|goldeneye|bufflehead|merganser|wigeon|gadwall|teal|pintail|duck|coot)\b/i,
  ],
  ['owls', /\bowl\b/i],
  ['raptors', /\b(eagle|hawk|goshawk|falcon|gyrfalcon|merlin|kestrel|harrier)\b/i],
  ['corvids', /\b(raven|crow|magpie|nutcracker|jay)\b/i],
  ['woodpeckers-bark', /\b(woodpecker|flicker|nuthatch|creeper)\b/i],
  [
    'finches-flocks',
    /\b(finch|grosbeak|crossbill|redpoll|siskin|waxwing|bunting|longspur|lark)\b/i,
  ],
  ['shore-marsh-grouse', /\b(kingfisher|grouse|snipe|killdeer|crane|heron)\b/i],
];

export function getTaxonBucket(bird: BirdSpecies): TaxonBucket {
  for (const [bucket, regex] of BUCKET_PATTERNS) {
    if (regex.test(bird.commonName)) return bucket;
  }
  return 'songbirds';
}

const GENERIC_DESCRIPTOR_WORDS = new Set([
  'american',
  'common',
  'northern',
  'western',
  'mountain',
  'great',
  'black',
  'white',
  'gray',
  'red',
  'golden',
  'blue',
  'brown',
  'green',
  'dark',
  'snow',
  'ring',
  'long',
  'short',
  'rough',
  'sharp',
  'pine',
  'house',
  'tree',
  'evening',
  'boreal',
  'prairie',
  'cedar',
  'dusky',
  'late',
  'march',
  'crowned',
  'winged',
  'breasted',
  'billed',
  'tailed',
  'legged',
  'backed',
  'necked',
  'eared',
  'eyed',
  'toed',
  'capped',
  'horned',
  'three',
  'saw',
  'whet',
  'rosy',
]);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function flexPhrasePattern(phrase: string): string {
  return phrase
    .trim()
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((part) => escapeRegex(part).replace(/(?:’|'|\\')/g, "[’']"))
    .join('[\\s-]+');
}

function pluralizePattern(wordPat: string): string {
  if (/goose$/i.test(wordPat)) {
    return `(?:${wordPat.slice(0, -5)}[Gg]eese|${wordPat}s?)`;
  }
  if (/y$/i.test(wordPat)) {
    return `(?:${wordPat.slice(0, -1)}ies|${wordPat}s?)`;
  }
  if (/(?:ch|sh|x|s|z)$/i.test(wordPat)) {
    return `${wordPat}(?:es)?`;
  }
  return `${wordPat}s?`;
}

function isPluralMatch(matched: string): boolean {
  if (/[’']s$/i.test(matched)) return false;
  if (/grouse$/i.test(matched)) return false;
  return /(?:s|es|geese)$/i.test(matched);
}

/**
 * Redacts the target species name (full, partial taxon noun, plural, possessive,
 * scientific name, and phonetic folk giveaways) as well as sibling lookalike
 * species names so Spotter clues never leak the answer.
 */
export function redactBirdClue(
  rawText: string,
  target: BirdSpecies,
  allBirds: BirdSpecies[]
): string {
  let out = rawText;

  // 1. Replace mentions of OTHER Yellowstone bird species first (e.g. "Bald Eagles" inside Golden Eagle lore)
  const sortedOthers = allBirds
    .filter((b) => b.id !== target.id)
    .map((b) => b.commonName.replace(/\s*\([^)]*\)/g, '').trim())
    .sort((a, b) => b.length - a.length);

  for (const otherName of sortedOthers) {
    const pat = pluralizePattern(flexPhrasePattern(otherName));
    out = out.replace(new RegExp(`\\b${pat}\\b`, 'gi'), (m) =>
      isPluralMatch(m) ? 'closely related cousins' : 'a closely related cousin'
    );
  }

  const cleanCommon = target.commonName.replace(/\s*\([^)]*\)/g, '').trim();

  // 2. Replace full target common name (plus optional preceding determiner/adjective hooks)
  const fullPat = pluralizePattern(flexPhrasePattern(cleanCommon));
  out = out.replace(new RegExp(`\\b${fullPat}\\b`, 'gi'), (m, offset, str) => {
    const before = str.slice(Math.max(0, offset - 28), offset);
    const afterDeterminer =
      /\b(?:a|an|the|one|single|male|female|adult|young|park|subalpine|coastal|coast|canadian|northern|western|mountain)\s+$/i.test(
        before
      ) || /[’']s\s+$/i.test(before);
    if (isPluralMatch(m)) {
      return afterDeterminer ? 'individuals' : 'these park birds';
    }
    return afterDeterminer ? 'mystery bird' : 'this park bird';
  });

  // 3. Replace multi-word tail suffixes (e.g. "Tree Sparrow", "Rosy-Finch", "Pygmy-Owl", "Great Gray")
  const spaceTokens = cleanCommon.split(/\s+/);
  if (spaceTokens.length >= 2) {
    const tailTwo = spaceTokens.slice(-2).join(' ');
    const tailPat = pluralizePattern(flexPhrasePattern(tailTwo));
    out = out.replace(new RegExp(`\\b${tailPat}\\b`, 'gi'), (m, offset, str) => {
      const before = str.slice(Math.max(0, offset - 20), offset);
      const afterDet = /\b(?:a|an|the|one|park)\s+$/i.test(before) || /[’']s\s+$/i.test(before);
      if (isPluralMatch(m)) return afterDet ? 'individuals' : 'these park birds';
      return afterDet ? 'mystery bird' : 'this park bird';
    });
  }

  // 4. Replace scientific name & phonetic/etymological giveaways
  if (target.scientificName) {
    out = out.replace(
      new RegExp(`\\b${flexPhrasePattern(target.scientificName)}\\b`, 'gi'),
      'this species'
    );
  }
  out = out
    .replace(/["“]buffalo-head["”]/gi, '"oversized-crown"')
    .replace(/["“]Mope Robins?["”]/gi, '"tame winter perchers"')
    .replace(/["“]Whistling Swan,?["”]/gi, '"whistling flyer"')
    .replace(/["“]snipe hunts?["”]/gi, '"impossible marsh chases"')
    .replace(/["“]mag-mag(?:-mag)*["”]/gi, 'staccato')
    .replace(/chicka-dee(?:-dee)*/gi, 'multi-note scold')
    .replace(/["“]?kill-deer!?(?:\s*kill-deer!?)*["”]?/gi, '"piercing two-syllable call"');

  // 5. Replace any remaining distinctive single words from target.commonName (Magpies, Dippers, Ravens, etc.)
  const rawWords = cleanCommon.split(/[\s-]+/).filter(Boolean);
  for (const word of rawWords) {
    const norm = word.toLowerCase().replace(/[’']s$/g, '');
    if (norm.length < 3 || GENERIC_DESCRIPTOR_WORDS.has(norm)) continue;
    if (norm === 'canada') {
      // Redact "Canada" / "Canadian" only when referring to the bird itself
      out = out.replace(/\bCanadian\s+(?:swans|geese|jays|birds)\b/gi, 'northern migrants');
      continue;
    }

    const basePat = escapeRegex(word).replace(/(?:’|'|\\')/g, "[’']");
    const pat = /[’']s$/i.test(word) ? basePat : pluralizePattern(basePat);
    out = out.replace(new RegExp(`\\b${pat}\\b`, 'gi'), (m, offset, str) => {
      if (/[’']s$/i.test(m)) return 'this bird’s';
      const before = str.slice(Math.max(0, offset - 24), offset);
      const afterMod =
        /\b(?:a|an|the|one|other|many|most|all|northern|western|park|faithful|canadian|elevation|mountain|other)\s+$/i.test(
          before
        ) || /[’']s\s+$/i.test(before);
      if (isPluralMatch(m)) {
        return afterMod ? 'mystery birds' : 'these birds';
      }
      return afterMod ? 'mystery bird' : 'this bird';
    });
  }

  // 6. Smooth grammar and capitalize sentence openings
  out = out
    .replace(/\bthis (?:park )?bird\s+(drakes|hens|flocks|pairs)\b/gi, '$1 of this species')
    .replace(/\bOne\s+this (park )?bird\b/g, 'A single $1bird')
    .replace(/(^|[.!?]\s+["“]?)this\b/g, (_, p1: string) => `${p1}This`)
    .replace(/(^|[.!?]\s+["“]?)these\b/g, (_, p1: string) => `${p1}These`)
    .replace(/(^|[.!?]\s+["“]?)flocks\b/g, (_, p1: string) => `${p1}Flocks`);

  return out;
}

export interface SpotterCluePayload {
  heading: string;
  clueText: string;
}

/**
 * Generates one of 3 distinct clue angles for a bird so repeat encounters across
 * later quiz sessions stay fresh and varied.
 */
export function buildSpotterClue(
  target: BirdSpecies,
  allBirds: BirdSpecies[],
  variantIndex: number
): SpotterCluePayload {
  const mode = Math.abs(variantIndex) % 3;

  if (mode === 1) {
    return {
      heading: 'Match the Winter Survival Strategy to the Bird',
      clueText: redactBirdClue(target.winterSurvival, target, allBirds),
    };
  }

  if (mode === 2) {
    const combined = `${target.quickIdMarks[1]}. Vocal cue: ${target.soundCue}.`;
    return {
      heading: 'Match the Field & Call Clue to the Bird',
      clueText: redactBirdClue(combined, target, allBirds),
    };
  }

  return {
    heading: 'Match the Park Lore to the Bird',
    clueText: redactBirdClue(target.nwWyomingSecret, target, allBirds),
  };
}
