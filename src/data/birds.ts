import { AbundanceGroup, BirdSpecies, ParkCorridor } from './types';
import { COMMON_BIRDS } from './birds-common';
import { LESS_COMMON_BIRDS_A } from './birds-less-common-a';
import { LESS_COMMON_BIRDS_B } from './birds-less-common-b';
import { RARE_BIRDS } from './birds-rare';

export type { AbundanceGroup, BirdSpecies, ParkCorridor };

export const ABUNDANCE_GROUPS: {
  id: AbundanceGroup;
  label: string;
  shortLabel: string;
  count: number;
}[] = [
  { id: 'common', label: 'Common', shortLabel: 'Common', count: COMMON_BIRDS.length },
  {
    id: 'less-common',
    label: 'Less Common',
    shortLabel: 'Less Common',
    count: LESS_COMMON_BIRDS_A.length + LESS_COMMON_BIRDS_B.length,
  },
  { id: 'rare', label: 'Rare', shortLabel: 'Rare', count: RARE_BIRDS.length },
];

export const CORRIDORS: { id: ParkCorridor; shortName: string; routeNote: string }[] = [
  {
    id: 'Madison & Firehole Thermal Rivers',
    shortName: 'Madison & Firehole',
    routeNote: 'West Entrance -> Seven Mile Bridge -> Madison Jct -> Fountain Paint Pot',
  },
  {
    id: 'Old Faithful & Upper Geyser Basin',
    shortName: 'Old Faithful',
    routeNote: 'Boardwalks, lodgepole edges, and steaming Firehole runoffs',
  },
  {
    id: 'Hayden Valley & Yellowstone Lake',
    shortName: 'Hayden & Lake',
    routeNote: 'Mud Volcano, Alum Creek, LeHardy’s Rapids, West Thumb',
  },
  {
    id: 'Grand Canyon & Sylvan Pass',
    shortName: 'Canyon & Passes',
    routeNote: 'Artist Point, Lookout Point, Dunraven & East Entrance subalpine',
  },
  {
    id: 'Mammoth & Northern Range',
    shortName: 'Mammoth & North',
    routeNote: 'Swan Lake Flats, Travertine Terraces, Gardner & Lamar cliffs',
  },
];

export const BIRDS: BirdSpecies[] = [
  ...COMMON_BIRDS,
  ...LESS_COMMON_BIRDS_A,
  ...LESS_COMMON_BIRDS_B,
  ...RARE_BIRDS,
];
