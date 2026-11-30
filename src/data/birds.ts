export type SeasonCategory = 'winter-resident' | 'winter-visitor' | 'warm-season-icon';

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
  seasonCategory: SeasonCategory;
  seasonBadge: string;
  winterSpotOdds: 'Guaranteed' | 'High' | 'Good' | 'Rare Gem' | 'Nest / Lore Only in Winter';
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
  {
    id: 'trumpeter-swan',
    commonName: 'Trumpeter Swan',
    scientificName: 'Cygnus buccinator',
    nickname: 'Giant of the Steaming Rivers',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round in NW Wyoming (+ Winter Influx)',
    winterSpotOdds: 'High',
    corridors: ['Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/trumpeter-swan.jpg',
    photoCredit: 'Wikimedia Commons (Public Domain / CC)',
    wikiTitle: 'Trumpeter_swan',
    sizeSummary: '6 ft long · nearly 8 ft wingspan · up to 30 lbs (heaviest North American flying bird)',
    soundCue: 'Deep, resonant brass French-horn "oh-OH" carrying across river steam',
    quickIdMarks: [
      'Snow-white plumage with a heavy, straight, all-black bill',
      'Black facial skin meets the eye in a sleek V-wedge (no yellow spot)',
      'Holds long neck bolt-upright or gracefully curved while dabbling in shallow weeds',
    ],
    lookalikeTip:
      'Tundra Swans (occasional migrants) are noticeably smaller, have a more scooped bill profile, and usually show a tiny yellow teardrop spot in front of the eye.',
    nwWyomingSecret:
      'Unlike most waterfowl that flee south, Trumpeter Swans are true year-round residents of northwest Wyoming—and Yellowstone’s numbers actually jump in winter as Canadian flocks fly south into the park to use ice-free geothermal rivers! By 1932, fewer than 70 Trumpeter Swans survived in the entire Lower 48, saved almost single-handedly by hidden warm springs in the Greater Yellowstone Ecosystem.',
    guestHook:
      '"People assume swans fly to warm southern marshes for winter, right? Trumpeter Swans live in northwest Wyoming all year—and hundreds more fly down from Canada because geyser runoff keeps the Madison River open at thirty below!"',
    winterSurvival:
      'Needs a 100-yard open-water "runway" to slap its huge webbed feet and get airborne, making geothermal river stretches between Seven Mile Bridge and Madison Junction critical winter habitat.',
    funFactBadge: 'Saved from Extinction in GYE',
  },
  {
    id: 'american-dipper',
    commonName: 'American Dipper',
    scientificName: 'Cinclus mexicanus',
    nickname: 'The Feathered Submarine',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Resident',
    winterSpotOdds: 'High',
    corridors: [
      'Madison & Firehole Thermal Rivers',
      'Old Faithful & Upper Geyser Basin',
      'Mammoth & Northern Range',
    ],
    image: '/birds/american-dipper.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'American_dipper',
    sizeSummary: '7.5 in · chunky, stub-tailed songbird',
    soundCue: 'Sharp, metallic "zeet!" cutting clean through roaring waterfall noise',
    quickIdMarks: [
      'Uniform slate-gray body with a slightly warmer chocolate-tinged head',
      'Constantly does rapid knee-bends ("dipping" up and down) on mid-stream boulders',
      'Flashes bright white eyelids when it blinks!',
    ],
    lookalikeTip:
      'No other small gray songbird stands on icy mid-river rocks and literally dives headfirst into rushing rapids.',
    nwWyomingSecret:
      'North America’s ONLY aquatic songbird! On -25°F mornings along the Firehole or Gardner River, watch boulders at cascade edges: the Dipper dives straight into rushing water, "flies" underwater with half-open wings, and walks along river cobbles flipping pebbles for stonefly and caddisfly larvae.',
    guestHook:
      '"Keep your eyes on that little gray bird doing squats on the icy boulder—in about five seconds it’s going to jump straight underwater into freezing rapids! It’s the only swimming songbird on the continent."',
    winterSurvival:
      'Packed with extra oxygen-carrying hemoglobin in its blood, sealable nasal flaps, transparent "swim-goggle" third eyelids, extra-dense down, and a huge preen-oil gland to waterproof its coat.',
    funFactBadge: 'Walks Underwater at -30°F',
  },
  {
    id: 'common-raven',
    commonName: 'Common Raven',
    scientificName: 'Corvus corax',
    nickname: 'The Wolf Bird & Sled Bandit',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Resident',
    winterSpotOdds: 'Guaranteed',
    corridors: [
      'Madison & Firehole Thermal Rivers',
      'Old Faithful & Upper Geyser Basin',
      'Hayden Valley & Yellowstone Lake',
      'Grand Canyon & Sylvan Pass',
      'Mammoth & Northern Range',
    ],
    image: '/birds/common-raven.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Common_raven',
    sizeSummary: '24 in · 4 ft wingspan (hawk-sized!)',
    soundCue: 'Deep, hollow "kronk-kronk", wooden knocking clicks, and liquid gurgles',
    quickIdMarks: [
      'Glossy jet-black from heavy Roman-nose bill to shaggy throat hackles',
      'Diamond/wedge-shaped tail in flight (American Crows have a squared fan tail)',
      'Soars on flat wings and even performs mid-air barrel rolls for fun',
    ],
    lookalikeTip:
      'American Crows are scarce inside Yellowstone’s high winter interior—if you see a big black corvid at Old Faithful or Hayden Valley in January, it’s virtually always a Common Raven.',
    nwWyomingSecret:
      'Biologists dub Yellowstone’s ravens "wolf-birds": they shadow wolf packs, alert predators to injured elk, and arrive at kills within minutes. Equally critical for snowmobile guides: Old Faithful ravens have learned how to pull zippers, undo Velcro, and unhook bungees on parked snowmobiles to raid trail mix!',
    guestHook:
      '"Rule #1 before we walk this boardwalk: lock your sled bags—Yellowstone ravens know how zippers work! And out in Hayden Valley, if you spot ravens circling one snowy patch, scan right underneath for wolves or coyotes."',
    winterSurvival:
      'Master problem-solver and social scavenger that caches extra meat and fat in snowbanks—and even fakes caching when rival ravens are watching!',
    funFactBadge: 'Unzips Parked Sled Bags',
  },
  {
    id: 'barrows-goldeneye',
    commonName: "Barrow's Goldeneye",
    scientificName: 'Bucephala islandica',
    nickname: 'Thermal River Moon-Cheek',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round / Winter Thermal Specialist',
    winterSpotOdds: 'High',
    corridors: ['Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/barrows-goldeneye.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: "Barrow's_goldeneye",
    sizeSummary: '18 in · compact, steep-foreheaded diving duck',
    soundCue: 'Whistling wingbeats in cold air (earning goldeneyes the old name "Whistler")',
    quickIdMarks: [
      'Drake shows a crisp WHITE CRESCENT MOON in front of a bright golden-yellow eye',
      'Iridescent royal-purple head sheen (looks black in flat light) with steep forehead',
      'Black-and-white piano-key spots along the folded wing',
    ],
    lookalikeTip:
      'Shares exact thermal river bends with Common Goldeneye! Remember: Barrow’s = Purple sheen + White Crescent Moon; Common = Green sheen + Round White Coin.',
    nwWyomingSecret:
      'Yellowstone’s geothermally heated rivers host one of the great interior Rocky Mountain winter gatherings of Barrow’s Goldeneyes. In spring, unlike ground-nesting Mallards, female Goldeneyes nest high up inside abandoned Pileated Woodpecker tree cavities!',
    guestHook:
      '"Look closely through the river steam at that black-and-white duck’s face—see the white crescent moon by its gold eye? Right beside it you can sometimes spot its cousin with a round white coin instead!"',
    winterSurvival:
      'Dives continuously in ice-free geyser runoff channels for aquatic insect larvae, snails, and crayfish while surrounding lakes freeze under three feet of ice.',
    funFactBadge: 'Crescent Moon vs. Coin Trick',
  },
  {
    id: 'bald-eagle',
    commonName: 'Bald Eagle',
    scientificName: 'Haliaeetus leucocephalus',
    nickname: 'Thermal Canyon Sentinel',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Resident',
    winterSpotOdds: 'High',
    corridors: ['Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake', 'Mammoth & Northern Range'],
    image: '/birds/bald-eagle.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Bald_eagle',
    sizeSummary: '32 in · 6.5 to 7.5 ft wingspan',
    soundCue: 'Surprisingly high, bright, chattering whistle—movies dub Red-tailed Hawk screams over them!',
    quickIdMarks: [
      'Adult: snowy white head and tail contrasting dark chocolate body and massive yellow hooked bill',
      'Soars on plank-flat wings ("flying barn door")',
      'Juveniles (years 1–4): messy dark-and-white mottling with dark bill—no white head yet!',
    ],
    lookalikeTip:
      'Don’t get fooled by dark juveniles! Look for messy white armpit/belly blotches and unfeathered yellow lower legs (Golden Eagles have neater plumage and feathers right down to their toes).',
    nwWyomingSecret:
      'On winter morning runs from West Yellowstone along the Madison River, scan the tallest riverside lodgepole snags: Bald Eagles line up over warm river bends to snatch trout, mountain whitefish, and coots—and readily join ravens and coyotes on winter-killed bison carcasses.',
    guestHook:
      '"Movies lied to us about how Bald Eagles sound! That fierce scream you hear on TV is actually a Red-tailed Hawk—a real Bald Eagle sounds more like a squeaky gull chuckle."',
    winterSurvival:
      'Opportunistic hunter-pirate-scavenger: snatches live fish from steaming open rivers, steals catches from mergansers, and feasts on high-calorie winter carrion.',
    funFactBadge: 'Hollywood Dubbed Its Voice',
  },
  {
    id: 'clarks-nutcracker',
    commonName: "Clark's Nutcracker",
    scientificName: 'Nucifraga columbiana',
    nickname: 'The Whitebark Pine Architect',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round High-Pass Resident',
    winterSpotOdds: 'High',
    corridors: ['Grand Canyon & Sylvan Pass', 'Mammoth & Northern Range', 'Old Faithful & Upper Geyser Basin'],
    image: '/birds/clarks-nutcracker.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: "Clark's_nutcracker",
    sizeSummary: '12 in · jay-sized with a long dagger bill',
    soundCue: 'Harsh, nasal, drawn-out "khraaa-khraaa" across windy canyon rims',
    quickIdMarks: [
      'Pale ash-gray body with jet-black wings and bold white wing patches + outer tail edges',
      'Long, stout, chisel-sharp black bill built to pry open pine cones',
      'Undulating woodpecker-like flight over mountain passes (William Clark first mistook it for a woodpecker!)',
    ],
    lookalikeTip:
      'Canada Jays are softer gray with stubby bills and NO flashy black-and-white wings; Nutcrackers look crisp and tuxedo-winged in flight.',
    nwWyomingSecret:
      'Yellowstone’s high-country ecosystem literally depends on this bird’s memory! Every autumn, a single Clark’s Nutcracker packs seeds into a specialized pouch under its tongue (up to 150 seeds per trip!) and buries up to 98,000 whitebark pine seeds across miles of mountain slopes—remembering thousands of cache spots under winter snow. Forgotten seeds grow the whitebark forests that feed Yellowstone’s grizzlies.',
    guestHook:
      '"This bird has better spatial memory than any of us—one Clark’s Nutcracker buries nearly 100,000 pine seeds each fall and remembers thousands of exact hiding spots even under four feet of snow!"',
    winterSurvival:
      'Uses trees, rocks, and ridge angles like GPS triangulation to dig snow tunnels straight down to high-fat pine seeds it buried months earlier.',
    funFactBadge: 'Caches 98,000 Seeds a Year',
  },
  {
    id: 'canada-jay',
    commonName: 'Canada Jay',
    scientificName: 'Perisoreus canadensis',
    nickname: 'Camp Robber / Whiskey Jack',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Lodgepole Resident',
    winterSpotOdds: 'High',
    corridors: ['Old Faithful & Upper Geyser Basin', 'Grand Canyon & Sylvan Pass', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/canada-jay.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Canada_jay',
    sizeSummary: '11.5 in · fluffy, round-headed forest jay',
    soundCue: 'Soft, musical whistles and quiet chucks—often glides up completely silently!',
    quickIdMarks: [
      'Fluffy smoke-gray plumage with a bright white forehead, cheeks, and throat',
      'Tiny stubby bill and soulful dark eyes (looks like an oversized chickadee!)',
      'Glides noiselessly from branch to branch right beside snowcoach and boardwalk stops',
    ],
    lookalikeTip:
      'Much softer and rounder than Clark’s Nutcracker, with a tiny bill and zero black-and-white wing flashes (and no crest like a Steller’s Jay).',
    nwWyomingSecret:
      'Known to old Wyoming trappers and rangers as the "Camp Robber" or "Whiskey Jack" (an anglicization of the Cree/Algonquian trickster spirit Wisakedjak). Enlarged salivary glands let it coat thousands of food bits—berries, insects, carrion scraps—in sticky saliva and glue them high up under spruce bark above the deep snowline!',
    guestHook:
      '"Wildest winter fact in the lodgepole forest: while Yellowstone is still buried in five feet of snow in late February and March, female Canada Jays are already sitting on eggs at twenty below zero!"',
    winterSurvival:
      'Relies on perishable food naturally "refrigerated" by subzero winter air—and nests in late winter so chicks hatch right as early snowmelt exposes spring food.',
    funFactBadge: 'Lays Eggs in February Snow',
  },
  {
    id: 'black-billed-magpie',
    commonName: 'Black-billed Magpie',
    scientificName: 'Pica hudsonia',
    nickname: 'The Bison’s Spa Attendant',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Resident',
    winterSpotOdds: 'High',
    corridors: ['Mammoth & Northern Range', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/black-billed-magpie.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Black-billed_magpie',
    sizeSummary: '19 in (over half of that is tail!)',
    soundCue: 'Rapid, raspy chatter "mag-mag-mag-mag" and inquisitive whistles',
    quickIdMarks: [
      'Unmistakable tuxedo pattern with a streaming diamond tail longer than its body',
      'Sunlight turns "black" wings and tail into shimmering emerald green and royal violet',
      'Flashes bold white wing patches with every wingbeat',
    ],
    lookalikeTip:
      'Nothing else in Yellowstone combines crisp black-and-white plumage with a sweeping iridescent tail.',
    nwWyomingSecret:
      'Watch any frost-covered bison or elk near West Yellowstone or Mammoth: Black-billed Magpies regularly hitch rides right on a bison’s hump, grooming away winter ticks! Magpies are also among the only non-mammals ever proven to pass the mirror self-recognition test, and sometimes hold "grief gatherings" around fallen flockmates.',
    guestHook:
      '"If you see a flashy long-tailed bird riding on a bison’s snowy back like a hood ornament, that’s a Magpie running a winter tick-removal spa—and it’s smart enough to recognize itself in a mirror!"',
    winterSurvival:
      'Builds massive, domed stick fortresses up to 3 feet tall that shelter birds from windchill, while foraging alongside bison, elk, wolves, and gateway towns.',
    funFactBadge: 'Rides Bison & Passes Mirror Test',
  },
  {
    id: 'great-gray-owl',
    commonName: 'Great Gray Owl',
    scientificName: 'Strix nebulosa',
    nickname: 'Phantom of the Snow Meadows',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Resident',
    winterSpotOdds: 'Rare Gem',
    corridors: ['Grand Canyon & Sylvan Pass', 'Hayden Valley & Yellowstone Lake', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/great-gray-owl.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Great_gray_owl',
    sizeSummary: 'Up to 33 in tall · 5 ft wingspan · yet weighs only ~2.5 lbs!',
    soundCue: 'Very deep, slow, booming "hoo... hoo... hoo" mostly late winter nights',
    quickIdMarks: [
      'Huge round head (no ear tufts!) with concentric silver-gray radar rings',
      'Piercing lemon-yellow eyes above a crisp white "bow tie" under the chin',
      'Perches low on meadow-edge lodgepoles scanning the snow at dawn, dusk, or overcast afternoons',
    ],
    lookalikeTip:
      'Great Horned Owls have prominent "horn" tufts and warm rusty/barred bellies; Great Gray Owl is smooth-headed, silvery, and sports a white bow tie.',
    nwWyomingSecret:
      'Tallest owl in North America, yet mostly insulating feathers—a Great Horned Owl is shorter but heavier! Its giant facial disc works like an asymmetrical parabolic dish (one ear hole sits higher in its skull than the other), pinpointing a vole squeaking under TWO FEET of crusted snow so accurately the owl plunges talons-first straight through snow crust holding up a grown person’s weight!',
    guestHook:
      '"If we spot one on a meadow edge, whisper and enjoy a bucket-list Yellowstone moment—it’s North America’s tallest owl, and its face is a radar dish that hears mice tunneling two feet under solid snow!"',
    winterSurvival:
      'Supreme cold-weather insulation and 3D acoustic hunting let it thrive in deep-snow subalpine meadows without ever seeing its prey until talons close.',
    funFactBadge: 'Punches Through 2 Ft of Snow by Sound',
  },
  {
    id: 'rough-legged-hawk',
    commonName: 'Rough-legged Hawk',
    scientificName: 'Buteo lagopus',
    nickname: 'The Arctic Vacationer',
    seasonCategory: 'winter-visitor',
    seasonBadge: 'Winter Visitor from the Arctic!',
    winterSpotOdds: 'Good',
    corridors: ['Hayden Valley & Yellowstone Lake', 'Mammoth & Northern Range', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/rough-legged-hawk.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Rough-legged_hawk',
    sizeSummary: '21 in · 4.5 ft wingspan',
    soundCue: 'Mostly silent in winter; occasional descending mewing whistle',
    quickIdMarks: [
      'Hovers stationary in mid-air ("kiting") facing into valley winds over open snow',
      'Bold dark "wrist" patches under pale wings and a white tail base with dark band',
      'Feathered legs all the way down to the toes like furry winter mukluks!',
    ],
    lookalikeTip:
      'Red-tailed Hawks mostly vacate Yellowstone’s deep-snow interior in mid-winter; a large hawk hovering stationary over Hayden Valley snowdrifts with dark carpal wrist patches is a Rough-legged Hawk.',
    nwWyomingSecret:
      'Guests crack up at this perspective shift: while people bundle up in five layers thinking Yellowstone is the coldest place on Earth, the Rough-legged Hawk breeds high in the treeless Arctic tundra and flies SOUTH to northwest Wyoming in winter as its cozy tropical getaway!',
    guestHook:
      '"Think Yellowstone feels cold today? That hawk hovering over the snow lives in the High Arctic—for a Rough-legged Hawk, wintering in Wyoming in January is basically going to Cancun!"',
    winterSurvival:
      'Feathered "snow-boot" tarsi, tiny talons specialized for snow-burrowing voles and lemmings, and agile wind-hovering let it hunt open valleys without high perches.',
    funFactBadge: 'Yellowstone Is Its "Warm Winter"',
  },
  {
    id: 'golden-eagle',
    commonName: 'Golden Eagle',
    scientificName: 'Aquila chrysaetos',
    nickname: 'Sovereign of the Rimrock',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Resident',
    winterSpotOdds: 'Good',
    corridors: ['Mammoth & Northern Range', 'Hayden Valley & Yellowstone Lake', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/golden-eagle.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Golden_eagle',
    sizeSummary: '30 in · up to 7.5 ft wingspan',
    soundCue: 'Quiet in winter; occasional sharp yelps near cliff eyries',
    quickIdMarks: [
      'Rich dark chocolate body with a gleaming golden-honey wash across the back of the neck',
      'Soars with wings held in a slight upward V ("dihedral"), unlike Bald Eagle’s flat plank',
      'Smaller, sleeker dark-tipped bill than Bald Eagle and legs feathered to the talons',
    ],
    lookalikeTip:
      'Immature Golden Eagles show neat, clean-edged white patches at the wing bases and tail base—whereas immature Bald Eagles look splotchy like someone flicked white paint on their belly.',
    nwWyomingSecret:
      'While Bald Eagles hug Yellowstone’s steaming fishing rivers, Golden Eagles rule the windy sagebrush ridges, rimrock cliffs, and open valleys—capable of diving past 150 mph after snowshoe hares and jackrabbits, and bold enough to stand off coyotes at winter elk carcasses.',
    guestHook:
      '"Quick guide trick when a dark eagle glides overhead: if the wings tilt slightly upward in a shallow V instead of totally flat—and the sunlight catches a bronze-gold neck—you’re looking at a Golden Eagle!"',
    winterSurvival:
      'Fully feathered legs, massive grip strength (~750 psi), and wide-ranging soaring over wind-scoured ridges keep it fed all winter.',
    funFactBadge: '750 PSI Talon Grip',
  },
  {
    id: 'mountain-chickadee',
    commonName: 'Mountain Chickadee',
    scientificName: 'Poecile gambeli',
    nickname: 'Ski-Goggle Songbird',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Conifer Resident',
    winterSpotOdds: 'Guaranteed',
    corridors: [
      'Old Faithful & Upper Geyser Basin',
      'Madison & Firehole Thermal Rivers',
      'Grand Canyon & Sylvan Pass',
      'Mammoth & Northern Range',
    ],
    image: '/birds/mountain-chickadee.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Mountain_chickadee',
    sizeSummary: '5.2 in · weighs just 11 grams (two nickels!)',
    soundCue: 'Raspy "chicka-dee-dee-dee" and a sweet 3-note descending whistle ("cheeseburger!")',
    quickIdMarks: [
      'Black cap and bib split by a crisp WHITE EYEBROW STRIPE above the eye',
      'Cool smoky-gray sides (unlike Black-capped Chickadee’s warm buffy flanks)',
      'Hangs upside down on snowy lodgepole pine needles and cones in lively flocks',
    ],
    lookalikeTip:
      'Look for the white eyebrow stripe cutting through the black cap—guides tell guests it looks like frost on the top rim of ski goggles!',
    nwWyomingSecret:
      'How does an 11-gram bird survive a -35°F Yellowstone night? Two superpowers: every night it enters controlled hypothermia, dropping its body temperature by ~18°F to save energy; and every fall its brain’s hippocampus physically expands by ~30% to store a mental map of tens of thousands of hidden pine seeds and frozen spiders!',
    guestHook:
      '"This bird weighs as much as two nickels! To survive thirty-below Yellowstone nights, it drops its own body temperature nearly twenty degrees while sleeping—and literally grows a bigger memory center in its brain every autumn!"',
    winterSurvival:
      'Roosts inside tight tree cavities, uses nightly regulated hypothermia, and retrieves thousands of bark-crevice seed caches.',
    funFactBadge: 'Grows Extra Brain Cells in Fall',
  },
  {
    id: 'townsends-solitaire',
    commonName: "Townsend's Solitaire",
    scientificName: 'Myadestes townsendi',
    nickname: 'Guardian of the Juniper Berries',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round (Winter Juniper Specialist)',
    winterSpotOdds: 'Good',
    corridors: ['Mammoth & Northern Range'],
    image: '/birds/townsends-solitaire.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: "Townsend's_solitaire",
    sizeSummary: '8.5 in · slender, upright thrush cousin',
    soundCue: 'Rich, cascading, flute-like warble echoing across winter travertine terraces!',
    quickIdMarks: [
      'Sleek dove-gray posture with a crisp white eye-ring',
      'Warm buffy-gold wing bars that flash in flight',
      'Perches upright on the very tip of a juniper tree scanning for berry thieves',
    ],
    lookalikeTip:
      'Can remind guests of a slim Northern Mockingbird (which doesn’t winter in Yellowstone), but the bold white eye-ring and buff wing patch seal it.',
    nwWyomingSecret:
      'At Mammoth Hot Springs in dead of winter, guests are stunned to hear lush spring-like birdsong over the steaming terraces! That’s because BOTH male and female Townsend’s Solitaires stake out private territories of Rocky Mountain juniper trees all winter—a single territory must hold ~40,000 to 80,000 juniper berries to keep one bird alive until spring.',
    guestHook:
      '"Hear that flute song in the middle of winter at Mammoth? That bird isn’t looking for a mate—male and female Solitaires sing all winter to tell every other bird: hands off my 50,000 juniper berries!"',
    winterSurvival:
      'Subsists almost 100% on waxy blue Rocky Mountain juniper cones ("berries") from November through March, aggressively chasing off waxwings and robins.',
    funFactBadge: 'Defends 50,000 Berries All Winter',
  },
  {
    id: 'bufflehead',
    commonName: 'Bufflehead',
    scientificName: 'Bucephala albeola',
    nickname: 'Thermal River Cork-Popper',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round / Winter Thermal Duck',
    winterSpotOdds: 'High',
    corridors: ['Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/bufflehead.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Bufflehead',
    sizeSummary: '13.5 in · North America’s smallest diving duck',
    soundCue: 'Quiet growls and squeaky whistles; fast blurry wingbeats inches off the water',
    quickIdMarks: [
      'Drake: puffy dark head wrapped in a huge snowy-white bonnet from eye to eye',
      'Sunlight reveals electric magenta-purple and emerald sheen on the dark face',
      'Hen: petite charcoal-brown duck with a neat horizontal white cheek oval',
    ],
    lookalikeTip:
      'Half the size of Goldeneyes! Hooded Merganser also shows a white head patch, but has a long thin sawbill and spiky fan crest rather than Bufflehead’s cute stubby bill.',
    nwWyomingSecret:
      'Named "buffalo-head" for its adorably oversized head shape, Buffleheads thrive on geyser-warmed stretches of the Firehole and Madison Rivers. Watch a small flock together: they synchronize dives, vanishing beneath the steam simultaneously for 12–20 seconds and popping straight back up like champagne corks!',
    guestHook:
      '"Watch this tiny black-and-white duck—three, two, one, poof! North America’s smallest diving duck spends twelve seconds underwater in geyser-warmed river bends and pops back up like a cork."',
    winterSurvival:
      'High metabolism means it spends nearly all daylight hours diving in shallow ice-free thermal waters—and unlike most ducks, pairs often stay monogamous with the same partner for multiple years!',
    funFactBadge: 'Smallest Diving Duck in N. America',
  },
  {
    id: 'pine-grosbeak',
    commonName: 'Pine Grosbeak',
    scientificName: 'Pinicola enucleator',
    nickname: 'Subalpine Snow Berry',
    seasonCategory: 'winter-resident',
    seasonBadge: 'Year-Round Subalpine & Winter Flock Star',
    winterSpotOdds: 'Good',
    corridors: ['Grand Canyon & Sylvan Pass', 'Old Faithful & Upper Geyser Basin', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/pine-grosbeak.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Pine_grosbeak',
    sizeSummary: '9 in · plump, robin-sized finch (largest grosbeak in the North)',
    soundCue: 'Sweet, mellow, whistled "tee-tee-tew" from snowy spruce tops',
    quickIdMarks: [
      'Adult male: vivid dusty raspberry-rose head, breast, and rump against white snow',
      'Female & young male: gray body washed with warm saffron-olive gold on head and rump',
      'Stubby, curved dark seed-cracking bill + two bright white wing bars (unlike Crossbills)',
    ],
    lookalikeTip:
      'White-winged Crossbills are much smaller with crossed bill tips; Cassin’s Finches leave high snowpack in winter and have streaked bellies.',
    nwWyomingSecret:
      'Old-timers in northwest Wyoming called them "Mope Robins" because Pine Grosbeaks live in such remote subalpine spruce-fir forests that they have almost zero fear of people—calmly nibbling Engelmann spruce buds right above snowy trail pullouts near Craig Pass or Canyon!',
    guestHook:
      '"Against pure white snow and dark pines, nothing pops like a flock of raspberry-red and golden Pine Grosbeaks—and because they live high in remote subalpine woods, they’re remarkably unbothered by us watching!"',
    winterSurvival:
      'Develops specialized throat pouches in winter to pack extra spruce buds, pine seeds, and frozen berries before retreating to dense conifers before dusk.',
    funFactBadge: 'Fearless Raspberry-Red Snow Finch',
  },
  {
    id: 'osprey',
    commonName: 'Osprey',
    scientificName: 'Pandion haliaetus',
    nickname: 'Builder of the Canyon Pinnacle Nests',
    seasonCategory: 'warm-season-icon',
    seasonBadge: 'Spring–Fall Icon (Apr–Sep) · Nests Visible All Winter!',
    winterSpotOdds: 'Nest / Lore Only in Winter',
    corridors: ['Grand Canyon & Sylvan Pass', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/osprey.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Osprey',
    sizeSummary: '23 in · 5.5 ft wingspan · nests reach 5 ft wide & 400 lbs!',
    soundCue: 'Piercing, urgent whistled "cheep-cheep-cheep" echoing through the Canyon in summer',
    quickIdMarks: [
      'Crisp white head and belly with a bold dark highwayman mask through the eye',
      'Flies with a sharp M-shaped kink in the wrists',
      'In winter: look for their massive stick-pile eyries balanced on Grand Canyon rock spires!',
    ],
    lookalikeTip:
      'In winter, if guests swear they see an "Osprey" on the Madison River, gently check for an adult or subadult Bald Eagle—true Ospreys winter in Latin America and return in April!',
    nwWyomingSecret:
      'Every single snowmobile tour to Artist Point or Lookout Point gets the question: "What built that giant pile of sticks on top of that needle rock spire?!" Those are Osprey eyries reused for decades! Ospreys return in April to dive feet-first for Yellowstone fishes, rotating an outer toe backward so they carry slippery trout nose-forward like an aerodynamic torpedo.',
    guestHook:
      '"Look down onto that sharp yellow rock spire in the Grand Canyon—see the huge stick nest capped in snow? That’s a multi-generation Osprey penthouse! Right now the owners are wintering in Colombia or Mexico, and they’ll fly thousands of miles back to that exact pinnacle in April."',
    winterSurvival:
      'Solves Yellowstone winter the smart way—migrates 3,000+ miles south to warm fishing waters while leaving its snow-covered canyon architecture behind!',
    funFactBadge: 'Canyon Spire Penthouse Builder',
  },
  {
    id: 'sandhill-crane',
    commonName: 'Sandhill Crane',
    scientificName: 'Antigone canadensis',
    nickname: 'Voice of Prehistoric Yellowstone',
    seasonCategory: 'warm-season-icon',
    seasonBadge: 'Early Spring–Fall Icon (Late Mar–Oct)',
    winterSpotOdds: 'Nest / Lore Only in Winter',
    corridors: ['Hayden Valley & Yellowstone Lake', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/sandhill-crane.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Sandhill_crane',
    sizeSummary: '4 ft tall · 6.5 ft wingspan',
    soundCue: 'Rolling, prehistoric rattling bugle "gar-ooo-ooo" heard 2 miles away!',
    quickIdMarks: [
      'Tall slate-gray wader (stains feathers rusty-ochre with iron-rich Yellowstone mud in summer)',
      'Bright crimson-red skin patch on forehead above white cheeks',
      'Flies with long neck and legs stretched straight out (herons fold their necks in an S)',
    ],
    lookalikeTip:
      'Great Blue Herons have no red crown cap and tuck their necks into a tight S-curve in flight.',
    nwWyomingSecret:
      'On late-season March snowmobile tours, lucky guides sometimes hear the very first returning Sandhill Cranes bugling over still-frozen Gibbon Meadows and Hayden Valley! Their coiled windpipe loops right inside their breastbone like a brass French horn, amplifying a call unchanged since fossil cranes walked alongside ancient mammals millions of years ago.',
    guestHook:
      '"Come late March when snow is still deep in Hayden Valley, our earliest spring sound is a rattling crane bugle you can hear two miles away—made by a windpipe coiled inside its chest like a French horn!"',
    winterSurvival:
      'Rocky Mountain Greater Sandhill Cranes winter in New Mexico’s Bosque del Apache and southwestern valleys before racing back to Yellowstone marshes on the heels of March snowstorms.',
    funFactBadge: 'Coiled Brass-Horn Windpipe',
  },
  {
    id: 'american-white-pelican',
    commonName: 'American White Pelican',
    scientificName: 'Pelecanus erythrorhynchos',
    nickname: 'Yellowstone Lake’s 9-Foot Glider',
    seasonCategory: 'warm-season-icon',
    seasonBadge: 'Spring–Summer Icon (Apr–Sep)',
    winterSpotOdds: 'Nest / Lore Only in Winter',
    corridors: ['Hayden Valley & Yellowstone Lake'],
    image: '/birds/american-white-pelican.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'American_white_pelican',
    sizeSummary: '5.3 ft long · 9 ft wingspan (2nd widest in North America!)',
    soundCue: 'Silent in flight; low grunts at nesting colonies',
    quickIdMarks: [
      'Brilliant white body with jet-black outer flight feathers visible in soaring flocks',
      'Enormous bright orange-yellow pouch bill (grows a vertical "horn" plate during breeding!)',
      'Swims in coordinated teams rather than diving from the sky',
    ],
    lookalikeTip:
      'Resting on distant river bends in spring/fall, tell Pelicans from Trumpeter Swans by the massive orange bill and shorter neck (and in mid-winter Dec–Feb, large white birds on rivers are Swans!).',
    nwWyomingSecret:
      'When your snowmobile tour stops along frozen Yellowstone Lake or Hayden Valley, drop this trivia bomb: in summer, inland Wyoming hosts giant white pelicans with 9-foot wingspans! Remote Molly Islands on Yellowstone Lake hold one of North America’s oldest protected interior pelican colonies—closed even to boats and kayaks to protect their ground nests.',
    guestHook:
      '"Quiz for the group while we look out over frozen Yellowstone Lake: did you know giant white pelicans with nine-foot wingspans breed on secret protected islands right out on this mountain lake every summer?"',
    winterSurvival:
      'Winters along the Gulf of Mexico, California, and Mexican coasts before riding thermal updrafts back across the Rockies as Yellowstone Lake ice breaks up.',
    funFactBadge: '9-Foot Wingspan on Mountain Lakes',
  },
  {
    id: 'harlequin-duck',
    commonName: 'Harlequin Duck',
    scientificName: 'Histrionicus histrionicus',
    nickname: 'The Whitewater Kayaker',
    seasonCategory: 'warm-season-icon',
    seasonBadge: 'Spring Whitewater Star (May–Jul)',
    winterSpotOdds: 'Nest / Lore Only in Winter',
    corridors: ['Hayden Valley & Yellowstone Lake', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/harlequin-duck.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Harlequin_duck',
    sizeSummary: '16.5 in · muscular sea duck built for Class IV rapids',
    soundCue: 'High, mouse-like squeaks (nicknamed "sea mice")',
    quickIdMarks: [
      'Drake: slate-blue body painted with bold white stripes, spots, and rich chestnut flanks',
      'Hen: dusky brown with three clean white facial spots',
      'Rides churning whitewater rapids at LeHardy’s Rapids like a tiny kayak',
    ],
    lookalikeTip:
      'In winter rapids, Buffleheads and Goldeneyes fill the river—Harlequins spend winter out in crashing Pacific Ocean surf!',
    nwWyomingSecret:
      'A classic guide story when passing LeHardy’s Rapids on the Yellowstone River: right now in winter, Yellowstone’s Harlequin Ducks are riding 15-foot ocean waves off the rocky coasts of Washington and British Columbia! Every May they fly hundreds of miles inland specifically to court and nest in Yellowstone’s most violent mountain whitewater—leading such extreme lives that wild adults frequently carry multiple healed bone fractures.',
    guestHook:
      '"Right now our Harlequin Ducks are surfing rocky Pacific Ocean waves off Washington—then every May they fly all the way here to LeHardy’s Rapids because calm ponds bore them!"',
    winterSurvival:
      'Trades frozen high-mountain rapids for salty, ice-free Pacific surf zones all winter before returning to fast-flowing Rocky Mountain streams.',
    funFactBadge: 'Pacific Ocean Surfer in Winter',
  },
  {
    id: 'peregrine-falcon',
    commonName: 'Peregrine Falcon',
    scientificName: 'Falco peregrinus',
    nickname: '200-MPH Canyon Rocket',
    seasonCategory: 'warm-season-icon',
    seasonBadge: 'Spring–Fall Cliff Icon (Mar–Oct)',
    winterSpotOdds: 'Nest / Lore Only in Winter',
    corridors: ['Grand Canyon & Sylvan Pass', 'Mammoth & Northern Range'],
    image: '/birds/peregrine-falcon.jpg',
    photoCredit: 'Wikimedia Commons (CC)',
    wikiTitle: 'Peregrine_falcon',
    sizeSummary: '16–19 in · 3.5 ft pointed wingspan',
    soundCue: 'Fierce, rapid "kak-kak-kak-kak" echoing off canyon walls',
    quickIdMarks: [
      'Blue-slate back, finely barred pale belly, and bold black "helmet" + sideburn mustache',
      'Razor-pointed swept-back wings built for supersonic dives',
      'Nests on sheer volcanic cliff ledges rather than building stick nests',
    ],
    lookalikeTip:
      'Prairie Falcons (occasionally seen in Northern Range) are sandy-brown rather than slate-blue and flash dark armpits underneath pale wings.',
    nwWyomingSecret:
      'Standing on the snowy rim of the Grand Canyon of the Yellowstone, share one of conservation’s greatest comebacks: DDT wiped out nesting Peregrines in Yellowstone by the 1970s. In the 1980s, Greater Yellowstone cliffs served as premier "hack box" release sites for young falcons—helping restore the fastest animal on Earth (200+ mph stoops!) across the Northern Rockies.',
    guestHook:
      '"Imagine dropping off this canyon rim at over 200 miles per hour! Peregrine Falcons disappeared here in the 1970s, and Yellowstone’s cliffs helped bring the fastest animal on Earth back from the brink."',
    winterSurvival:
      'Follows migrating shorebirds and waterfowl south for winter, returning to Yellowstone cliff ledges as early as March.',
    funFactBadge: '200+ MPH Yellowstone Comeback',
  },
];
