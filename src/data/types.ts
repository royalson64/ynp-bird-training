export type AbundanceGroup = 'common' | 'less-common' | 'rare';

export type ParkCorridor =
  | 'Madison & Firehole Thermal Rivers'
  | 'Old Faithful & Upper Geyser Basin'
  | 'Grand Canyon & Sylvan Pass'
  | 'Hayden Valley & Yellowstone Lake'
  | 'Mammoth & Northern Range';

export interface BirdSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  nickname: string;
  abundance: AbundanceGroup;
  seasonBadge: string;
  winterSpotOdds: string;
  corridors: ParkCorridor[];
  image: string;
  photoCredit: string;
  wikiTitle: string;
  sizeSummary: string;
  soundCue: string;
  quickIdMarks: [string, string, string];
  lookalikeTip: string;
  nwWyomingSecret: string;
  guestHook: string;
  winterSurvival: string;
  funFactBadge: string;
}
