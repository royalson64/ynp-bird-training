import { BirdSpecies } from './types';

export const COMMON_BIRDS: BirdSpecies[] = [
  {
    id: 'american-dipper',
    commonName: 'American Dipper',
    scientificName: 'Cinclus mexicanus',
    nickname: 'The Feathered Submarine',
    abundance: 'common',
    seasonBadge: 'Common Winter Resident',
    winterSpotOdds: 'Common',
    corridors: [
      'Madison & Firehole Thermal Rivers',
      'Old Faithful & Upper Geyser Basin',
      'Mammoth & Northern Range',
    ],
    image: '/birds/american-dipper.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'American_dipper',
    sizeSummary: '7.5 in · chunky, stub-tailed aquatic songbird',
    soundCue: 'Sharp, metallic "zeet!" cutting clean through roaring rapids',
    quickIdMarks: [
      'Uniform slate-gray body with a stubby upturned tail',
      'Does rapid knee-bends ("dipping") on icy mid-stream boulders',
      'Flashes bright white eyelids when blinking',
    ],
    lookalikeTip:
      'No other small gray songbird perches on mid-river boulders and dives underwater into winter rapids.',
    nwWyomingSecret:
      'North America’s ONLY aquatic songbird! On -25°F mornings along the Firehole or Gardner River, Dippers dive straight into steaming rapids and walk along river cobbles flipping stones for caddisfly larvae.',
    guestHook:
      '"Watch that chunky gray bird doing squats on the icy rock—in seconds it’ll jump underwater into freezing rapids! It’s the only swimming songbird on the continent."',
    winterSurvival:
      'Extra oxygen-carrying hemoglobin, sealable nasal flaps, swim-goggle third eyelids, dense down, and a huge preen-oil gland.',
    funFactBadge: 'Walks Underwater at -30°F',
  },
  {
    id: 'bald-eagle',
    commonName: 'Bald Eagle',
    scientificName: 'Haliaeetus leucocephalus',
    nickname: 'Thermal Canyon Sentinel',
    abundance: 'common',
    seasonBadge: 'Common Winter Resident',
    winterSpotOdds: 'Common',
    corridors: [
      'Madison & Firehole Thermal Rivers',
      'Hayden Valley & Yellowstone Lake',
      'Mammoth & Northern Range',
    ],
    image: '/birds/bald-eagle.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Bald_eagle',
    sizeSummary: '32 in · 6.5–7.5 ft wingspan',
    soundCue: 'High, bright chattering whistle (Hollywood dubs Red-tailed Hawk screams over them!)',
    quickIdMarks: [
      'Adult: snowy white head and tail with dark brown body and heavy yellow bill',
      'Soars on plank-flat wings ("flying barn door")',
      'Immatures (years 1–4): messy chocolate-and-white mottling with a dark bill',
    ],
    lookalikeTip:
      'Immature Bald Eagles show messy white belly/underwing blotches and bare yellow lower legs; Golden Eagles have neater white patches and feathered legs to the toes.',
    nwWyomingSecret:
      'On winter runs along the Madison Canyon, tall riverside pines hold Bald Eagles scanning ice-free thermal water for trout, weakened waterfowl, and wolf-killed elk carcasses.',
    guestHook:
      '"Movies lied about Bald Eagles! That fierce scream on TV is actually a Red-tailed Hawk—a real Bald Eagle sounds like a high, squeaky gull chuckle."',
    winterSurvival:
      'Combines live fishing on geothermally warmed rivers with scavenging high-calorie winter carrion.',
    funFactBadge: 'Hollywood Dubbed Its Voice',
  },
  {
    id: 'barrows-goldeneye',
    commonName: "Barrow's Goldeneye",
    scientificName: 'Bucephala islandica',
    nickname: 'Thermal River Moon-Cheek',
    abundance: 'common',
    seasonBadge: 'Common Winter Thermal Duck',
    winterSpotOdds: 'Common',
    corridors: ['Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/barrows-goldeneye.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: "Barrow's_goldeneye",
    sizeSummary: '18 in · steep-foreheaded diving duck',
    soundCue: 'Crisp whistling wingbeats in cold air plus soft courtship grunts',
    quickIdMarks: [
      'Drake shows a WHITE CRESCENT MOON in front of a bright gold eye',
      'Glossy royal-purple head sheen with an abrupt, steep forehead',
      'Row of neat white "piano-key" spots along the black folded wing',
    ],
    lookalikeTip:
      'Barrow’s = Purple head sheen + White Crescent Moon + stubbier bill; Common Goldeneye = Green head sheen + Round White Coin.',
    nwWyomingSecret:
      'Yellowstone’s steaming rivers host a premier interior Rocky Mountain winter concentration of Barrow’s Goldeneyes—and come spring, hens nest high inside tree cavities!',
    guestHook:
      '"Look at that black-and-white diving duck’s face—see the white crescent moon by its gold eye? Right beside it you’ll often spot its cousin with a round white coin instead!"',
    winterSurvival:
      'Dives continuously in ice-free geyser runoff channels for aquatic invertebrates while mountain lakes freeze solid.',
    funFactBadge: 'Crescent Moon vs. Coin Trick',
  },
  {
    id: 'belted-kingfisher',
    commonName: 'Belted Kingfisher',
    scientificName: 'Megaceryle alcyon',
    nickname: 'Rattling River Spear-Fisher',
    abundance: 'common',
    seasonBadge: 'Common Winter Thermal Stream Resident',
    winterSpotOdds: 'Common',
    corridors: ['Madison & Firehole Thermal Rivers', 'Mammoth & Northern Range'],
    image: '/birds/belted-kingfisher.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Belted_kingfisher',
    sizeSummary: '12 in · stocky, big-headed with dagger bill',
    soundCue: 'Loud, dry mechanical rattle echoing up steaming river bends',
    quickIdMarks: [
      'Shaggy powder-blue crest and oversized head with a heavy black spear bill',
      'Crisp white collar above a slate-blue chest band',
      'Reverse sexual dimorphism: females sport an EXTRA rusty belly belt that males lack!',
    ],
    lookalikeTip:
      'Steller’s and Blue Jays stay in trees and never hover over river channels or plunge headfirst for fish.',
    nwWyomingSecret:
      'Most interior northern Kingfishers must migrate south when rivers freeze, but Yellowstone’s geyser-heated Firehole, Madison, and Gardner Rivers let Belted Kingfishers hover and plunge-dive in subzero January steam!',
    guestHook:
      '"Hear that dry fishing-reel rattle over the river? That’s a Belted Kingfisher—and it’s one of the rare birds where the female wears flashier rusty colors than the male!"',
    winterSurvival:
      'Hugs geothermally open trout streams all winter, hovering mid-air before plunging straight into clear riffles.',
    funFactBadge: 'Females Wear the Flashier Belt',
  },
  {
    id: 'black-billed-magpie',
    commonName: 'Black-billed Magpie',
    scientificName: 'Pica hudsonia',
    nickname: 'The Bison’s Spa Attendant',
    abundance: 'common',
    seasonBadge: 'Common Winter Resident',
    winterSpotOdds: 'Common',
    corridors: ['Mammoth & Northern Range', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/black-billed-magpie.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Black-billed_magpie',
    sizeSummary: '19 in (over half of that is tail!)',
    soundCue: 'Rapid, inquisitive "mag-mag-mag" chatter and rising whistles',
    quickIdMarks: [
      'Bold black-and-white tuxedo pattern with a streaming diamond tail',
      'Sunlight reveals iridescent emerald-green and violet on wings and tail',
      'Flashes bright white outer wing patches in flight',
    ],
    lookalikeTip:
      'No other Yellowstone bird pairs black-and-white plumage with a tail longer than its body.',
    nwWyomingSecret:
      'Watch frost-covered bison and elk near Mammoth or West Yellowstone: Magpies perch right on their backs picking winter ticks! Magpies are also among the only non-mammals proven to recognize themselves in a mirror.',
    guestHook:
      '"Spot a flashy long-tailed bird riding on a bison’s snowy hump? That’s a Magpie running a winter tick-removal spa—and it’s smart enough to pass the mirror self-awareness test!"',
    winterSurvival:
      'Roosts inside giant 3-foot domed stick nests to block windchill and forages alongside ungulates and wolf kills.',
    funFactBadge: 'Rides Bison & Passes Mirror Test',
  },
  {
    id: 'black-capped-chickadee',
    commonName: 'Black-capped Chickadee',
    scientificName: 'Poecile atricapillus',
    nickname: 'Willow-Bottom Memory Marvel',
    abundance: 'common',
    seasonBadge: 'Common Winter Resident',
    winterSpotOdds: 'Common',
    corridors: ['Mammoth & Northern Range', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/black-capped-chickadee.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Black-capped_chickadee',
    sizeSummary: '5.1 in · 11 grams (two nickels)',
    soundCue: 'Clear 2-note whistled "fee-bee" and classic "chicka-dee-dee-dee"',
    quickIdMarks: [
      'Solid jet-black cap with NO white eyebrow stripe',
      'Crisp white cheeks framing a neat black throat bib',
      'Warm buffy-peach wash along the flanks',
    ],
    lookalikeTip:
      'Mountain Chickadees (more common in high lodgepole pines) have a distinct white eyebrow stripe cutting through the black cap; Black-capped prefers lower river willows and cottonwoods.',
    nwWyomingSecret:
      'More "dee" notes at the end of its "chicka-dee-dee-dee" alarm literally encode predator danger—a tiny Northern Pygmy-Owl triggers way more "dees" than a clumsy large hawk!',
    guestHook:
      '"Count the ‘dees’ when a Chickadee scolds! Scientists discovered each extra ‘dee-dee-dee’ is an alarm code telling every songbird in the woods how dangerous a nearby owl is."',
    winterSurvival:
      'Enters nightly regulated hypothermia to conserve fat and caches thousands of seeds across riverside willow bottoms.',
    funFactBadge: 'Counts "Dees" to Rate Predators',
  },
  {
    id: 'bufflehead',
    commonName: 'Bufflehead',
    scientificName: 'Bucephala albeola',
    nickname: 'Thermal River Cork-Popper',
    abundance: 'common',
    seasonBadge: 'Common Winter Thermal Duck',
    winterSpotOdds: 'Common',
    corridors: ['Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/bufflehead.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Bufflehead',
    sizeSummary: '13.5 in · North America’s smallest diving duck',
    soundCue: 'Low gravelly chatter and rapid blurry wingbeats inches over the water',
    quickIdMarks: [
      'Drake: puffy dark head with a huge snowy-white bonnet wrapping behind the eye',
      'Iridescent magenta and green head gloss in bright winter light',
      'Hen: petite dark brown duck with a neat horizontal white cheek oval',
    ],
    lookalikeTip:
      'Much tinier than Goldeneyes; Hooded Mergansers have a thin pointed bill and fan crest that lowers flat.',
    nwWyomingSecret:
      'Named "buffalo-head" for its oversized puffy crown, Bufflehead flocks on the Firehole and Madison Rivers dive in near-unison and pop straight back up through the steam like corks!',
    guestHook:
      '"Watch this tiny black-and-white duck—three, two, one, poof! North America’s smallest diving duck vanishes underwater for fifteen seconds and pops back up like a cork."',
    winterSurvival:
      'High metabolism fuels non-stop shallow diving in geyser-warmed channels; pairs unusually stay monogamous across multiple years.',
    funFactBadge: 'Smallest Diving Duck in N. America',
  },
  {
    id: 'canada-goose',
    commonName: 'Canada Goose',
    scientificName: 'Branta canadensis',
    nickname: 'Geothermal Shore Grazer',
    abundance: 'common',
    seasonBadge: 'Common Winter Thermal Resident',
    winterSpotOdds: 'Common',
    corridors: ['Madison & Firehole Thermal Rivers', 'Mammoth & Northern Range', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/canada-goose.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Canada_goose',
    sizeSummary: '38 in · 5 ft wingspan',
    soundCue: 'Rich, musical two-syllable "ah-HONK!" carrying down river valleys',
    quickIdMarks: [
      'Jet-black head and long neck split by a crisp white chinstrap',
      'Warm灰-brown barred body with a bright white U-band at the tail base',
      'Grazes bare, steam-warmed geyser banks alongside bison and elk',
    ],
    lookalikeTip:
      'Unmistakable in Yellowstone—much darker than white Trumpeter Swans and far larger than any duck.',
    nwWyomingSecret:
      'Along the Firehole and Madison Rivers, Canada Geese capitalize on geothermal ground heat that melts snow off shoreline sedges—sharing warm grazing patches with bison while coyotes prowl the edges!',
    guestHook:
      '"Notice where the geese and bison both hang out? Underground geyser heat melts the snow right along the riverbank, creating natural winter salad bars at twenty below!"',
    winterSurvival:
      'Grazes snow-free thermal sedge banks and roosts mid-stream on ice-free sandbars safe from coyotes.',
    funFactBadge: 'Follows Geyser-Heated Grass',
  },
  {
    id: 'canada-jay',
    commonName: 'Canada Jay',
    scientificName: 'Perisoreus canadensis',
    nickname: 'Camp Robber / Whiskey Jack',
    abundance: 'common',
    seasonBadge: 'Common Winter Resident',
    winterSpotOdds: 'Common',
    corridors: ['Old Faithful & Upper Geyser Basin', 'Grand Canyon & Sylvan Pass', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/canada-jay.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Canada_jay',
    sizeSummary: '11.5 in · fluffy, round-headed forest jay',
    soundCue: 'Soft, musical whistles and quiet chucks; glides silently to boardwalk stops',
    quickIdMarks: [
      'Fluffy smoke-gray body with a white forehead, cheeks, and throat',
      'Tiny stubby bill and dark eyes—looks like a giant chickadee',
      'No crest and no black-and-white wing patches',
    ],
    lookalikeTip:
      'Clark’s Nutcracker has a long dagger bill and bold black-and-white wings; Canada Jay is soft gray all over.',
    nwWyomingSecret:
      'Old Wyoming trappers called it the "Camp Robber" or "Whiskey Jack" (from Indigenous Wisakedjak). Using sticky saliva, it glues thousands of food boluses behind spruce bark above the snowline—and lays eggs in late February snow!',
    guestHook:
      '"Wildest lodgepole forest fact: while Yellowstone is buried under five feet of February snow, female Canada Jays are already sitting on eggs at twenty below zero!"',
    winterSurvival:
      'Uses subzero air as a natural freezer for bark-glued food caches so chicks hatch ahead of spring snowmelt.',
    funFactBadge: 'Lays Eggs in February Snow',
  },
  {
    id: 'clarks-nutcracker',
    commonName: "Clark's Nutcracker",
    scientificName: 'Nucifraga columbiana',
    nickname: 'The Whitebark Pine Architect',
    abundance: 'common',
    seasonBadge: 'Common Winter High-Pass Resident',
    winterSpotOdds: 'Common',
    corridors: ['Grand Canyon & Sylvan Pass', 'Mammoth & Northern Range', 'Old Faithful & Upper Geyser Basin'],
    image: '/birds/clarks-nutcracker.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: "Clark's_nutcracker",
    sizeSummary: '12 in · jay-sized with a stout chisel bill',
    soundCue: 'Harsh, nasal "khraaa-khraaa" across windy canyon rims',
    quickIdMarks: [
      'Ash-gray body with glossy black wings and bold white wing & tail flashes',
      'Long, sharp black dagger bill built to pry open pine cones',
      'Strong undulating woodpecker-style flight over high passes',
    ],
    lookalikeTip:
      'Townsend’s Solitaire is much slimmer with a tiny bill, white eye-ring, and buff (not white) wing patches.',
    nwWyomingSecret:
      'One Clark’s Nutcracker carries pine seeds in a throat pouch under its tongue and buries up to 98,000 whitebark pine seeds each fall—remembering thousands of cache sites under deep snow and planting forests that feed Yellowstone’s grizzlies!',
    guestHook:
      '"One Clark’s Nutcracker buries nearly 100,000 pine seeds every autumn and remembers thousands of exact spots under four feet of snow—and its forgotten seeds grow grizzly bear food!"',
    winterSurvival:
      'Triangulates landmarks above the snowpack to tunnel straight down to high-fat whitebark and limber pine seed caches.',
    funFactBadge: 'Caches 98,000 Seeds a Year',
  },
  {
    id: 'common-goldeneye',
    commonName: 'Common Goldeneye',
    scientificName: 'Bucephala clangula',
    nickname: 'Thermal River Coin-Cheek',
    abundance: 'common',
    seasonBadge: 'Common Winter Thermal Duck',
    winterSpotOdds: 'Common',
    corridors: ['Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/common-goldeneye.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Common_goldeneye',
    sizeSummary: '18.5 in · crisp black-and-white diving duck',
    soundCue: 'Loud, musical whistling wingbeats ("The Whistler") and nasal courtship "peent"',
    quickIdMarks: [
      'Drake shows a ROUND WHITE COIN spot between its yellow eye and bill',
      'Iridescent bottle-green head sheen with a sloped, triangular crown',
      'Mostly white flanks and back compared to Barrow’s blacker back',
    ],
    lookalikeTip:
      'Side-by-side with Barrow’s Goldeneye on the Madison: Common = Round White Coin + Green head + whiter body; Barrow’s = White Crescent Moon + Purple head.',
    nwWyomingSecret:
      'In late winter on the Madison and Yellowstone Rivers, watch Common Goldeneye drakes perform comical head-throw displays—snapping their heads all the way back onto their rumps while kicking up rooster-tails of water!',
    guestHook:
      '"Listen when a Goldeneye flies past—those ringing whistles aren’t coming from its throat, they’re made by stiff outer wing feathers slicing subzero air!"',
    winterSurvival:
      'Winters side-by-side with Barrow’s Goldeneyes in ice-free thermal currents, diving up to 20 feet for aquatic insects and small fish.',
    funFactBadge: 'Wings Whistle in Flight',
  },
  {
    id: 'common-merganser',
    commonName: 'Common Merganser',
    scientificName: 'Mergus merganser',
    nickname: 'Saw-Billed Trout Hunter',
    abundance: 'common',
    seasonBadge: 'Common Winter River Diver',
    winterSpotOdds: 'Common',
    corridors: ['Madison & Firehole Thermal Rivers', 'Mammoth & Northern Range', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/common-merganser.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Common_merganser',
    sizeSummary: '25 in · sleek, loon-like fish-eating duck',
    soundCue: 'Low croaks; usually silent while hunting in coordinated lines',
    quickIdMarks: [
      'Long, narrow, serrated bright-red bill ("sawbill") hooked at the tip',
      'Drake: gleaming white torpedo body (often salmon-flushed) with dark green head',
      'Hen: shaggy rusty-cinnamon crest with a razor-sharp white chin patch',
    ],
    lookalikeTip:
      'Red-breasted Merganser (rare migrant) has a messy streaked breast; Common Merganser drakes are clean bright white.',
    nwWyomingSecret:
      'Instead of flat duck bills for straining weeds, Common Mergansers have backward-pointing tooth-like serrations along their bills to grip slippery cutthroat and brown trout in fast Yellowstone currents!',
    guestHook:
      '"That sleek white duck has serrated ‘teeth’ lining its red bill! Watch a group of them swim in a line corralling trout into shallow thermal riffles."',
    winterSurvival:
      'Hunts fish cooperatively in open geothermal rivers and rests in tight flocks along snowy ice shelves.',
    funFactBadge: 'Serrated "Toothed" Bill for Trout',
  },
  {
    id: 'common-raven',
    commonName: 'Common Raven',
    scientificName: 'Corvus corax',
    nickname: 'The Wolf Bird & Sled Bandit',
    abundance: 'common',
    seasonBadge: 'Common Winter Resident',
    winterSpotOdds: 'Common',
    corridors: [
      'Madison & Firehole Thermal Rivers',
      'Old Faithful & Upper Geyser Basin',
      'Hayden Valley & Yellowstone Lake',
      'Grand Canyon & Sylvan Pass',
      'Mammoth & Northern Range',
    ],
    image: '/birds/common-raven.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Common_raven',
    sizeSummary: '24 in · 4 ft wingspan (hawk-sized!)',
    soundCue: 'Deep resonant "kronk-kronk", wooden knocks, and liquid gurgles',
    quickIdMarks: [
      'Huge glossy black corvid with a heavy arched bill and shaggy throat hackles',
      'Diamond/wedge-shaped tail in soaring flight',
      'Performs mid-air barrel rolls and patrols every snowmobile staging lot',
    ],
    lookalikeTip:
      'American Crows are rare in Yellowstone’s deep-snow interior, much smaller, and have squared fan tails rather than wedge tails.',
    nwWyomingSecret:
      'Biologists call Yellowstone’s ravens "wolf-birds" for shadowing wolf packs to carcasses—and guides guard every sled because Old Faithful ravens unzip saddlebags and undo Velcro!',
    guestHook:
      '"Rule #1 before we walk this geyser basin: zip your sled bags tight—Yellowstone ravens know how zippers work! And in Hayden Valley, circling ravens often mark wolves below."',
    winterSurvival:
      'Partners with wolves and coyotes to locate winter kills and hides fat caches in snowbanks (even faking caches when watched!).',
    funFactBadge: 'Unzips Parked Sled Bags',
  },
  {
    id: 'golden-eagle',
    commonName: 'Golden Eagle',
    scientificName: 'Aquila chrysaetos',
    nickname: 'Sovereign of the Rimrock',
    abundance: 'common',
    seasonBadge: 'Common Winter Resident',
    winterSpotOdds: 'Common',
    corridors: ['Mammoth & Northern Range', 'Hayden Valley & Yellowstone Lake', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/golden-eagle.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Golden_eagle',
    sizeSummary: '30 in · up to 7.5 ft wingspan',
    soundCue: 'Mostly silent in winter; occasional sharp yelps near cliffs',
    quickIdMarks: [
      'Dark bronze-brown body with a shimmering golden-honey nape',
      'Soars with wings tilted in a shallow upward V ("dihedral")',
      'Smaller dark bill than Bald Eagle and legs feathered right to the talons',
    ],
    lookalikeTip:
      'Bald Eagles soar on dead-flat wings; immature Golden Eagles show neat, clean-edged white wing patches and tail base.',
    nwWyomingSecret:
      'While Bald Eagles hug Yellowstone’s rivers, Golden Eagles patrol windswept rimrock cliffs and sage valleys—capable of 150+ mph dives after jackrabbits and bold enough to stand off coyotes at elk carcasses.',
    guestHook:
      '"Guide trick when a dark eagle glides high overhead: if the wings tilt slightly upward in a shallow V and sunlight catches a golden neck, that’s a Golden Eagle!"',
    winterSurvival:
      'Feathered legs to the toes, 750-psi grip strength, and wide soaring across wind-scoured northern ridges.',
    funFactBadge: '750 PSI Talon Grip',
  },
  {
    id: 'golden-crowned-kinglet',
    commonName: 'Golden-crowned Kinglet',
    scientificName: 'Regulus satrapa',
    nickname: 'Subzero Tiny Dynamo',
    abundance: 'common',
    seasonBadge: 'Common Winter Conifer Resident',
    winterSpotOdds: 'Common',
    corridors: ['Old Faithful & Upper Geyser Basin', 'Grand Canyon & Sylvan Pass', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/golden-crowned-kinglet.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Golden-crowned_kinglet',
    sizeSummary: '3.9 in · weighs just 6 grams (two pennies!)',
    soundCue: 'Ultra-high, wiry "tsee-tsee-tsee" from high spruce needles',
    quickIdMarks: [
      'Tiny olive-gray puffball—smaller than a chickadee—constantly flicking its wings',
      'Bright yellow crown bordered in black (males flash a fiery orange center!)',
      'Bold white eyebrow stripe and black mustache',
    ],
    lookalikeTip:
      'Ruby-crowned Kinglets migrate south out of Yellowstone in winter and lack the black-and-white striped face.',
    nwWyomingSecret:
      'One of the greatest cold-endurance miracles on Earth: weighing barely as much as two pennies (6 grams), Golden-crowned Kinglets survive -40°F Yellowstone spruce nights without migrating!',
    guestHook:
      '"This bird weighs as much as two pennies—just six grams—yet survives forty-below Yellowstone nights by huddling in tight feather-ball piles on spruce branches!"',
    winterSurvival:
      'Forages non-stop for dormant bark spiders and insect eggs by day, then huddles belly-to-shoulder with flockmates at night.',
    funFactBadge: 'Survives -40°F Weighing 2 Pennies',
  },
  {
    id: 'gray-crowned-rosy-finch',
    commonName: 'Gray-crowned Rosy-Finch',
    scientificName: 'Leucosticte tephrocotis',
    nickname: 'Summit Snowfield Nomad',
    abundance: 'common',
    seasonBadge: 'Common Winter Flock Visitor',
    winterSpotOdds: 'Common',
    corridors: ['Mammoth & Northern Range', 'Grand Canyon & Sylvan Pass'],
    image: '/birds/gray-crowned-rosy-finch.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Gray-crowned_rosy-finch',
    sizeSummary: '6 in · stocky alpine finch',
    soundCue: 'Dry, conversational "chew-chew" notes from swirling winter flocks',
    quickIdMarks: [
      'Warm cinnamon-brown body washed in bubblegum-pink across wings and belly',
      'Silver-gray hood wrapping the back of the head behind a black forehead',
      'Swirls in tight, shimmering flocks of 50–300 birds along snowy roadsides and cliffs',
    ],
    lookalikeTip:
      'Compare closely inside winter rosy-finch flocks for rarer Black Rosy-Finches—which look charcoal-black instead of cinnamon-brown!',
    nwWyomingSecret:
      'Breeding above 11,000 feet on vertical glacier cliffs where almost no other bird nests, Gray-crowned Rosy-Finches descend only as "low" as Mammoth Hot Springs and Gardiner when winter blizzards bury alpine passes.',
    guestHook:
      '"In summer this pink-and-chocolate finch nests higher than almost any bird in North America—picking frozen insects straight off mountain glaciers—and drops down to Mammoth for winter!"',
    winterSurvival:
      'Roosts communally inside cliff crevices, mine shafts, and thermal-vented rock ledges while feeding on windblown seeds.',
    funFactBadge: 'Glacier-Cliff Breeder in Winter Flocks',
  },
  {
    id: 'great-horned-owl',
    commonName: 'Great Horned Owl',
    scientificName: 'Bubo virginianus',
    nickname: 'The Tiger with Wings',
    abundance: 'common',
    seasonBadge: 'Common Winter Resident',
    winterSpotOdds: 'Common',
    corridors: ['Mammoth & Northern Range', 'Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/great-horned-owl.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Great_horned_owl',
    sizeSummary: '22 in · 4.5 ft wingspan · heaviest Yellowstone resident owl',
    soundCue: 'Classic resonant 5-note "hoo-h’HOO-hoo-hoo" echoing at dusk in January',
    quickIdMarks: [
      'Prominent wide-set feather "ear" tufts ("horns") and fierce yellow eyes',
      'Rusty-ochre facial disc above a bright white throat patch',
      'Heavily barred dark-and-buff chest with massive feathered talons',
    ],
    lookalikeTip:
      'Great Gray Owls are taller and smooth-headed with NO ear tufts; Long-eared Owls are much slimmer with vertical chest streaks.',
    nwWyomingSecret:
      'In mid-January and February, Great Horned Owls are already duetting and claiming old Red-tailed Hawk or Raven nests—incubating eggs right through midwinter blizzards!',
    guestHook:
      '"Nicknamed the ‘tiger of the woods,’ Great Horned Owls start hooting for mates in January and sit on frozen nests at twenty below—and they’re the one predator that happily eats skunks!"',
    winterSurvival:
      'Serrated silent flight feathers and crushing talon grip let it take snowshoe hares, ducks on open rivers, and voles.',
    funFactBadge: 'Nests in Midwinter Blizzards',
  },
  {
    id: 'hairy-woodpecker',
    commonName: 'Hairy Woodpecker',
    scientificName: 'Dryobates villosus',
    nickname: 'Lodgepole Bark Chisel',
    abundance: 'common',
    seasonBadge: 'Common Winter Conifer Resident',
    winterSpotOdds: 'Common',
    corridors: ['Old Faithful & Upper Geyser Basin', 'Madison & Firehole Thermal Rivers', 'Grand Canyon & Sylvan Pass'],
    image: '/birds/hairy-woodpecker.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Hairy_woodpecker',
    sizeSummary: '9.3 in · robin-sized woodpecker with long chisel bill',
    soundCue: 'Explosive, sharp "PEEK!" and fast rolling territorial drums',
    quickIdMarks: [
      'Crisp black-and-white checkered wings with a pure white vertical back stripe',
      'Heavy chisel bill nearly as long as its head (males show a red nape patch)',
      'Clean, UNSPOTTED pure white outer tail feathers',
    ],
    lookalikeTip:
      'Downy Woodpecker looks like a 2/3-scale miniature with a tiny stubby bill (< half head length) and black spots on its white outer tail feathers.',
    nwWyomingSecret:
      'Inside Yellowstone’s lodgepole and burned forest stands, Hairy Woodpeckers far outnumber Downy Woodpeckers—drilling deep into beetle-killed snags while chickadees and nuthatches follow behind to glean scraps!',
    guestHook:
      '"Tell Hairy from Downy Woodpecker in one glance at the bill: Hairy carries a long railroad spike almost as long as its head, while Downy carries a tiny thumbtack!"',
    winterSurvival:
      'Excavates insulated roost cavities inside dead snags and chisels out dormant bark-beetle larvae all winter.',
    funFactBadge: 'Railroad-Spike Bill vs. Downy',
  },
  {
    id: 'mallard',
    commonName: 'Mallard',
    scientificName: 'Anas platyrhynchos',
    nickname: 'Geyser-Runoff Dabbler',
    abundance: 'common',
    seasonBadge: 'Common Winter Thermal Duck',
    winterSpotOdds: 'Common',
    corridors: ['Madison & Firehole Thermal Rivers', 'Old Faithful & Upper Geyser Basin', 'Mammoth & Northern Range'],
    image: '/birds/mallard.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Mallard',
    sizeSummary: '23 in · classic large dabbling duck',
    soundCue: 'Hens give the classic loud "quack-quack-quack"; drakes give raspy "kwek"',
    quickIdMarks: [
      'Drake: iridescent emerald-green head, narrow white neck ring, chestnut breast, curled black tail feather',
      'Hen: mottled buff-brown with an orange-and-black saddled bill',
      'Flashes metallic violet-blue wing speculum bordered by two white bars',
    ],
    lookalikeTip:
      'Tips tail-up ("dabbles") in shallow water rather than diving completely underwater like Goldeneyes and Buffleheads.',
    nwWyomingSecret:
      'You can spot Mallards paddling in warm geyser runoff creeks right beside Upper Geyser Basin boardwalks when surrounding air is -25°F—their counter-current leg blood vessels keep bare orange feet just above freezing without losing body heat!',
    guestHook:
      '"Ever wonder why a duck’s bare orange feet don’t freeze solid on snow? Warm arteries wrap right around cold veins in their legs like a heat exchanger!"',
    winterSurvival:
      'Uses counter-current heat exchange in its legs and feeds in shallow, geothermally heated creek mouths.',
    funFactBadge: 'Heat-Exchanger Legs on Ice',
  },
  {
    id: 'mountain-chickadee',
    commonName: 'Mountain Chickadee',
    scientificName: 'Poecile gambeli',
    nickname: 'Ski-Goggle Songbird',
    abundance: 'common',
    seasonBadge: 'Common Winter Conifer Resident',
    winterSpotOdds: 'Common',
    corridors: [
      'Old Faithful & Upper Geyser Basin',
      'Madison & Firehole Thermal Rivers',
      'Grand Canyon & Sylvan Pass',
      'Mammoth & Northern Range',
    ],
    image: '/birds/mountain-chickadee.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Mountain_chickadee',
    sizeSummary: '5.2 in · 11 grams (two nickels)',
    soundCue: 'Hoarse, buzzy "chicka-dee-dee" and sweet 3-note descending whistle ("cheeseburger!")',
    quickIdMarks: [
      'Crisp WHITE EYEBROW STRIPE slicing above the eye through the black cap',
      'Black throat bib and cool smoky-gray flanks (no warm buff wash)',
      'Acrobatically hangs upside down in lodgepole pine needle clusters',
    ],
    lookalikeTip:
      'Black-capped Chickadees have a solid black cap with zero white eyebrow stripe.',
    nwWyomingSecret:
      'Yellowstone’s signature high-elevation chickadee survives -35°F nights via controlled nocturnal hypothermia AND physically expands its brain’s hippocampus every fall to remember tens of thousands of hidden pine seeds!',
    guestHook:
      '"Look for the white ski-goggle stripe over its eye! Every autumn this tiny bird literally grows extra memory neurons to remember thousands of seed stashes under bark."',
    winterSurvival:
      'Drops body temperature ~18°F overnight inside tree cavities and retrieves thousands of cached conifer seeds.',
    funFactBadge: 'Grows Extra Brain Cells in Fall',
  },
  {
    id: 'northern-flicker',
    commonName: 'Northern Flicker',
    scientificName: 'Colaptes auratus',
    nickname: 'Red-Shafted Flash',
    abundance: 'common',
    seasonBadge: 'Common Winter Low-Elevation Resident',
    winterSpotOdds: 'Common',
    corridors: ['Mammoth & Northern Range', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/northern-flicker.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Northern_flicker',
    sizeSummary: '12.5 in · large, brown-barred woodpecker',
    soundCue: 'Loud, ringing "wick-wick-wick-wick" and sharp single "kyeer!"',
    quickIdMarks: [
      'Spotted beige breast with a bold black crescent bib and bright white rump in flight',
      'Western "Red-shafted" form flashes coral-salmon underwings and undertail!',
      'Males wear a bright red mustache stripe on a gray face',
    ],
    lookalikeTip:
      'The only brown-backed woodpecker in Yellowstone; flashes a unmistakable white rump patch as it bounds away.',
    nwWyomingSecret:
      'Yellowstone sits near the Rocky Mountain hybrid zone, though nearly all park Flickers are handsome Western "Red-shafted" birds that hop right onto bare thermal ground and Mammoth junipers in winter!',
    guestHook:
      '"When that big brown woodpecker flies, watch underneath its wings—Western Northern Flickers flash bright salmon-red feather shafts colored by pigments in winter berries!"',
    winterSurvival:
      'Switches from summer ants on warm bare ground to juniper berries and dormant bark larvae around Mammoth and river corridors.',
    funFactBadge: 'Flashes Coral-Red Underwings',
  },
  {
    id: 'pine-grosbeak',
    commonName: 'Pine Grosbeak',
    scientificName: 'Pinicola enucleator',
    nickname: 'Subalpine Snow Berry',
    abundance: 'common',
    seasonBadge: 'Common Winter Subalpine Resident',
    winterSpotOdds: 'Common',
    corridors: ['Grand Canyon & Sylvan Pass', 'Old Faithful & Upper Geyser Basin', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/pine-grosbeak.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Pine_grosbeak',
    sizeSummary: '9 in · plump, robin-sized finch',
    soundCue: 'Sweet, mellow whistled "tee-tee-tew" from snowy spruce tops',
    quickIdMarks: [
      'Adult male: dusty raspberry-rose head and breast against dark wings',
      'Female & young male: gray body washed with warm saffron-olive gold on crown and rump',
      'Stubby curved dark bill (NOT crossed!) and two crisp white wing bars',
    ],
    lookalikeTip:
      'White-winged Crossbills are much smaller with crossed bill tips; Cassin’s and House Finches are sparrow-sized and heavily streaked.',
    nwWyomingSecret:
      'Old Wyoming mountain guides called them "Mope Robins" because subalpine Pine Grosbeaks have almost zero fear of humans—calmly nibbling spruce buds right above snowy trail pullouts!',
    guestHook:
      '"Nothing pops against deep Yellowstone snow like raspberry-red and golden Pine Grosbeaks—and because they live in remote spruce woods, they calmly watch us right back!"',
    winterSurvival:
      'Packs extra spruce buds and seeds into seasonal throat pouches before roosting in dense conifers.',
    funFactBadge: 'Fearless Raspberry-Red Finch',
  },
  {
    id: 'red-breasted-nuthatch',
    commonName: 'Red-breasted Nuthatch',
    scientificName: 'Sitta canadensis',
    nickname: 'Upside-Down Tin-Horn',
    abundance: 'common',
    seasonBadge: 'Common Winter Conifer Resident',
    winterSpotOdds: 'Common',
    corridors: [
      'Old Faithful & Upper Geyser Basin',
      'Grand Canyon & Sylvan Pass',
      'Madison & Firehole Thermal Rivers',
      'Mammoth & Northern Range',
    ],
    image: '/birds/red-breasted-nuthatch.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Red-breasted_nuthatch',
    sizeSummary: '4.5 in · compact, short-tailed tree walker',
    soundCue: 'Nasal, tin-horn "yank-yank-yank" from lodgepole and spruce trunks',
    quickIdMarks: [
      'Walks HEADFIRST DOWN tree trunks (woodpeckers and creepers only go up!)',
      'Blue-gray back, warm rusty-cinnamon belly, and bold black stripe through the eye',
      'Short stubby tail and slightly upturned chisel bill',
    ],
    lookalikeTip:
      'White-breasted Nuthatch is larger with a pure white belly and lacks the bold black bandit stripe through the eye.',
    nwWyomingSecret:
      'Listen for a tiny toy tin-horn beep at any forest stop! Red-breasted Nuthatches smear sticky pine pitch all around their tree-cavity doorways to glue shut any predator or rival bird trying to sneak in—diving straight through the hole without touching the sap!',
    guestHook:
      '"Watch how that rusty-bellied bird walks headfirst DOWN the pine trunk—walking downward lets it spot cached seeds hidden under bark scales that upward-climbing birds miss!"',
    winterSurvival:
      'Caches thousands of conifer seeds under bark and joins mixed winter flocks with Mountain Chickadees and Kinglets.',
    funFactBadge: 'Walks Headfirst Down Trunks',
  },
  {
    id: 'rough-legged-hawk',
    commonName: 'Rough-legged Hawk',
    scientificName: 'Buteo lagopus',
    nickname: 'The Arctic Vacationer',
    abundance: 'common',
    seasonBadge: 'Common Winter Visitor from the Arctic',
    winterSpotOdds: 'Common',
    corridors: ['Hayden Valley & Yellowstone Lake', 'Mammoth & Northern Range', 'Madison & Firehole Thermal Rivers'],
    image: '/birds/rough-legged-hawk.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Rough-legged_hawk',
    sizeSummary: '21 in · 4.5 ft wingspan',
    soundCue: 'Occasional descending cat-like mewing whistle; mostly silent in winter',
    quickIdMarks: [
      'Hovers stationary in mid-air ("kiting") into valley winds over open snow',
      'Bold dark "wrist" patches under pale wings and white tail base with dark terminal band',
      'Feathered legs all the way to the toes like furry winter snow boots',
    ],
    lookalikeTip:
      'Red-tailed Hawks rarely hover stationary over deep interior snowfields and lack the bold dark wrist squares + white tail base.',
    nwWyomingSecret:
      'While guests bundle up in five layers, tell them this: Rough-legged Hawks breed high on treeless Arctic tundra and fly SOUTH to northwest Wyoming in January as their warm winter getaway!',
    guestHook:
      '"Think Yellowstone feels cold today? That hawk hovering in the wind lives in the High Arctic—wintering in Wyoming in January is basically Cancun for a Rough-legged Hawk!"',
    winterSurvival:
      'Feathered tarsi, small rodent-specialized talons, and wind-hovering let it hunt voles across treeless snow valleys.',
    funFactBadge: 'Yellowstone Is Its "Warm Winter"',
  },
  {
    id: 'stellers-jay',
    commonName: "Steller's Jay",
    scientificName: 'Cyanocitta stelleri',
    nickname: 'Mohawk of the Pines',
    abundance: 'common',
    seasonBadge: 'Common Winter Forest Resident',
    winterSpotOdds: 'Common',
    corridors: ['Mammoth & Northern Range', 'Madison & Firehole Thermal Rivers', 'Old Faithful & Upper Geyser Basin'],
    image: '/birds/stellers-jay.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: "Steller's_jay",
    sizeSummary: '12 in · bold crested forest jay',
    soundCue: 'Harsh "shack-shack-shack" scolds plus dead-on Red-tailed Hawk & Eagle impressions!',
    quickIdMarks: [
      'Charcoal-black head and tall pointed mohawk crest fading into deep cobalt-blue body',
      'Interior Rocky Mountain birds sport crisp WHITE V-STRIPES on the forehead!',
      'Barred electric-blue wings and tail',
    ],
    lookalikeTip:
      'The only dark-crested blue bird in Yellowstone (Blue Jays don’t occur in the park’s conifer interior).',
    nwWyomingSecret:
      'Yellowstone’s interior Rocky Mountain subspecies shows striking white "eyebrow/forehead" streaks that Pacific Coast Steller’s Jays lack—and they’re master vocal mimics that scream like hawks to scare other birds away from food!',
    guestHook:
      '"Hear a hawk scream right inside the pines? Check the branches first—Steller’s Jays do spot-on hawk impressions to trick other birds into dropping their food!"',
    winterSurvival:
      'Caches pine seeds in fall and patrols thermal edges, picnic shelters, and gateway conifers all winter.',
    funFactBadge: 'Fakes Hawk Screams to Steal Food',
  },
  {
    id: 'townsends-solitaire',
    commonName: "Townsend's Solitaire",
    scientificName: 'Myadestes townsendi',
    nickname: 'Guardian of the Juniper Berries',
    abundance: 'common',
    seasonBadge: 'Common Winter Juniper Specialist',
    winterSpotOdds: 'Common',
    corridors: ['Mammoth & Northern Range'],
    image: '/birds/townsends-solitaire.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: "Townsend's_solitaire",
    sizeSummary: '8.5 in · slim, upright gray thrush relative',
    soundCue: 'Rich, cascading flute-like warble echoing over winter travertine terraces',
    quickIdMarks: [
      'Sleek dove-gray body with a bold white eye-ring',
      'Warm buff-gold wing patches flashing in flight',
      'Perches bolt-upright on the top spire of a juniper tree',
    ],
    lookalikeTip:
      'Clark’s Nutcracker is bulkier with a long dagger bill and stark black-and-white wings.',
    nwWyomingSecret:
      'At Mammoth Hot Springs in January, BOTH male and female Townsend’s Solitaires sing lush spring-like flute songs—not to court mates, but to fiercely guard private winter pantries of 40,000–80,000 Rocky Mountain juniper berries!',
    guestHook:
      '"Hear that rich flute song over Mammoth’s snowy terraces? Both males and females sing all winter to tell rival waxwings and robins: hands off my 50,000 juniper berries!"',
    winterSurvival:
      'Survives almost 100% on waxy blue Rocky Mountain juniper cones from November through March.',
    funFactBadge: 'Defends 50,000 Berries All Winter',
  },
  {
    id: 'trumpeter-swan',
    commonName: 'Trumpeter Swan',
    scientificName: 'Cygnus buccinator',
    nickname: 'Giant of the Steaming Rivers',
    abundance: 'common',
    seasonBadge: 'Common NW Wyoming Year-Round & Winter Icon',
    winterSpotOdds: 'Common',
    corridors: ['Madison & Firehole Thermal Rivers', 'Hayden Valley & Yellowstone Lake'],
    image: '/birds/trumpeter-swan.jpg',
    photoCredit: 'Wikimedia Commons',
    wikiTitle: 'Trumpeter_swan',
    sizeSummary: '6 ft long · nearly 8 ft wingspan · up to 30 lbs',
    soundCue: 'Deep, resonant brass French-horn "oh-OH" carrying through river mist',
    quickIdMarks: [
      'Snow-white plumage with a heavy, straight, all-black bill',
      'Black facial skin meets the eye in a broad V-wedge (no yellow spot)',
      'Needs a 100-yard open-water "runway" to slap into flight',
    ],
    lookalikeTip:
      'Rare Tundra Swans are noticeably smaller with a more scooped bill profile and usually a small yellow spot in front of the eye.',
    nwWyomingSecret:
      'Trumpeter Swans live in northwest Wyoming year-round—and Yellowstone’s population surges in winter as hundreds of Canadian swans fly SOUTH into the park! By 1932, fewer than 70 survived in the entire Lower 48, saved by Greater Yellowstone’s warm springs.',
    guestHook:
      '"People assume swans fly to warm southern marshes for winter, right? Trumpeter Swans live in northwest Wyoming year-round—and hundreds more fly down from Canada to winter on our geyser-warmed rivers!"',
    winterSurvival:
      'Uses ice-free geothermal stretches of the Madison, Firehole, and Yellowstone Rivers to uproot submerged pondweeds all winter.',
    funFactBadge: 'Saved from Extinction in GYE',
  },
];
