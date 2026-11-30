export interface ScenarioOption {
  id: string;
  label: string;
  rating: 'master-host' | 'close-but-dry' | 'common-myth';
  feedback: string;
}

export interface TrailScenario {
  id: string;
  birdId: string;
  tourStop: string;
  weatherMood: string;
  guestPrompt: string;
  options: ScenarioOption[];
  pocketTakeaway: string;
}

export const TRAIL_SCENARIOS: TrailScenario[] = [
  {
    id: 'madison-swans',
    birdId: 'trumpeter-swan',
    tourStop: 'Seven Mile Bridge · Madison River',
    weatherMood: '-14°F · Thick geothermal mist rising off open water',
    guestPrompt:
      'A guest flips up their helmet visor and points at four massive white swans feeding in the river: "Wait—did those poor swans get injured and miss migration south?!"',
    options: [
      {
        id: 'a',
        rating: 'master-host',
        label:
          '"Not stuck at all! Trumpeter Swans live in northwest Wyoming year-round—and hundreds more actually fly SOUTH from Canada to winter right here on our geyser-warmed rivers. In the 1930s, fewer than 70 survived in the Lower 48, saved by Greater Yellowstone’s warm springs!"',
        feedback:
          'Spot-on Master Guide storytelling! You flip their assumption, connect the geyser geology right in front of them to the wildlife, and land an unforgettable conservation comeback.',
      },
      {
        id: 'b',
        rating: 'common-myth',
        label:
          '"Yeah, early October blizzards sometimes trap Tundra Swans in the park, so rangers leave grain out along the riverbanks until spring thaw."',
        feedback:
          'Careful—two myths here! First, Yellowstone never supplemental-feeds wildlife; second, these are year-round/wintering Trumpeter Swans intentionally using ice-free thermal water.',
      },
      {
        id: 'c',
        rating: 'close-but-dry',
        label:
          '"Those are Cygnus buccinator, the largest North American waterfowl species. They eat aquatic vegetation where water remains unfrozen."',
        feedback:
          'Factually true, totally chemistry-class! Guests remember stories—give them the Canadian winter influx and the 1930s Greater Yellowstone survival story.',
      },
    ],
    pocketTakeaway:
      'Trumpeter Swans = year-round NW Wyoming locals + winter Canadian guests; saved from <70 birds in the Lower 48 by GYE warm springs.',
  },
  {
    id: 'old-faithful-sled-bags',
    birdId: 'common-raven',
    tourStop: 'Old Faithful Snowmobile Staging Lot',
    weatherMood: '18°F · Light snow flurries before geyser walk',
    guestPrompt:
      'Two huge glossy black birds hop onto the handlebars of a parked sled as a guest leaves their saddlebag half-zipped: "Aw, look at the big crows—are they friendly?"',
    options: [
      {
        id: 'a',
        rating: 'common-myth',
        label:
          '"Those are mountain crows! Leave a cracker on your seat and they’ll pose for a great close-up photo while Old Faithful erupts."',
        feedback:
          'Big park violation! Feeding wildlife is illegal and teaches ravens dangerous habits (which can cause habituated birds to be destroyed), and these are Common Ravens, not crows.',
      },
      {
        id: 'b',
        rating: 'master-host',
        label:
          '"Zip that bag tight! Those are Common Ravens—smart enough to pull zippers and Velcro on parked sleds! Out in the valleys we call them ‘wolf-birds’ because they shadow wolf packs from the sky and lead us straight to wildlife sightings."',
        feedback:
          'Nailed it! Protects your guests’ gear and park rules immediately, then pivots into cool Yellowstone wolf-raven ecology they can watch for all afternoon.',
      },
      {
        id: 'c',
        rating: 'close-but-dry',
        label:
          '"Please close your bag. Those are Common Ravens, not crows, identifiable by their larger bill and wedge-shaped tail."',
        feedback:
          'Good rule reminder and ID tip, but adding the zipper-pulling sled trick and "wolf-bird" symbiosis makes guests genuinely excited to watch ravens.',
      },
    ],
    pocketTakeaway:
      'Ravens open zippers/Velcro at staging areas AND act as aerial spotters over wolves and coyotes.',
  },
  {
    id: 'firehole-submarine',
    birdId: 'american-dipper',
    tourStop: 'Firehole Cascades Pullout',
    weatherMood: '-8°F · Frost-rimmed boulders over rushing rapids',
    guestPrompt:
      'A guest watching the rapids gasps: "Did a little gray songbird on that icy rock seriously just jump underwater?! Won’t it drown or freeze?"',
    options: [
      {
        id: 'a',
        rating: 'master-host',
        label:
          '"Keep watching—it’ll pop right back up! That’s an American Dipper, North America’s ONLY aquatic songbird. It has sealable nostrils, built-in swim-goggle eyelids, and extra oxygen in its blood so it can walk underwater hunting river bugs at thirty below!"',
        feedback:
          'Pure tour gold! Guests are blown away learning a normal-looking gray songbird is engineered like a miniature submarine.',
      },
      {
        id: 'b',
        rating: 'common-myth',
        label:
          '"That’s a baby duckling—the thermal springs trick waterfowl into nesting in mid-winter along the Firehole River."',
        feedback:
          'Definitely not! Even on warm thermal rivers, ducks don’t hatch winter broods—that chunky slate-gray diver doing knee-bends is an adult American Dipper.',
      },
      {
        id: 'c',
        rating: 'close-but-dry',
        label:
          '"No, that is an American Dipper. It eats aquatic insect larvae in fast-moving streams throughout the Rocky Mountains."',
        feedback:
          'Accurate, but sharing HOW it pulls off diving at -30°F (nasal flaps, white-blinking third eyelids, extra blood hemoglobin) turns a 3-second sighting into a highlight of the trip.',
      },
    ],
    pocketTakeaway:
      'American Dipper = North America’s only aquatic songbird; look for rapid "knee-bends" and bright white blinking eyelids.',
  },
  {
    id: 'goldeneye-cheek-puzzle',
    birdId: 'barrows-goldeneye',
    tourStop: 'Fountain Flat Drive · Firehole Bend',
    weatherMood: '8°F · Crisp bluebird morning',
    guestPrompt:
      'A keen birder in your group peers through binoculars at diving ducks in the river: "I see golden eyes and black-and-white wings—how do you guides tell Barrow’s Goldeneye from Common Goldeneye out here?"',
    options: [
      {
        id: 'a',
        rating: 'close-but-dry',
        label:
          '"Barrow’s Goldeneye has Bucephala islandica head proportions with a steeper frontal angle than Bucephala clangula."',
        feedback:
          'True in a taxonomy textbook, tough for cold guests squinting through river steam!',
      },
      {
        id: 'b',
        rating: 'master-host',
        label:
          '"Use our Moon vs. Coin guide shortcut! Barrow’s Goldeneye has a white CRESCENT MOON on a royal-purple head, while Common Goldeneye has a round white COIN on a green head—and on the Firehole you can often spot both side by side!"',
        feedback:
          'Boom—"Crescent Moon + Purple vs. Round Coin + Green" sticks in every guest’s head for life!',
      },
      {
        id: 'c',
        rating: 'common-myth',
        label:
          '"Only Barrow’s Goldeneyes stay in Yellowstone during winter; Common Goldeneyes all migrate to the Gulf Coast until May."',
        feedback:
          'Watch out—both goldeneye species winter right alongside each other on Yellowstone’s thermal rivers, which is why the Moon vs. Coin trick is so useful!',
      },
    ],
    pocketTakeaway:
      'Barrow’s Goldeneye = White Crescent Moon + Purple sheen; Common Goldeneye = Round White Coin + Green sheen.',
  },
  {
    id: 'canyon-pinnacle-nest',
    birdId: 'osprey',
    tourStop: 'Lookout Point · Grand Canyon of the Yellowstone',
    weatherMood: '5°F · Sparkling rime ice on yellow canyon walls',
    guestPrompt:
      'Pointing down at a razor-sharp yellow rock spire topped with a massive snow-covered pile of sticks, a guest asks: "Whoa, is an eagle sleeping under the snow in that giant canyon nest right now?"',
    options: [
      {
        id: 'a',
        rating: 'master-host',
        label:
          '"That’s actually a multi-generation Osprey penthouse! Right now the owners are fishing down in Mexico or South America—and every April the exact same pair flies thousands of miles back to remodel that spire nest and dive for cutthroat trout."',
        feedback:
          'Fantastic answer! Even though Ospreys aren’t here in January, their dramatic canyon spire nests are right in front of every winter tour.',
      },
      {
        id: 'b',
        rating: 'common-myth',
        label:
          '"Yep, Bald Eagles burrow down inside those stick nests to hibernate through the coldest January weeks."',
        feedback:
          'No bird hibernates under snow in stick nests (and Bald Eagles typically nest in big trees here, while Ospreys love open rock pinnacles—and migrate south for winter!).',
      },
      {
        id: 'c',
        rating: 'close-but-dry',
        label:
          '"No, that nest belongs to an Osprey, which is migratory and only present from April through September."',
        feedback:
          'Correct, just needs the vivid storytelling—centuries-old rhyolite spires, 400-pound remodeled stick penthouses, and flying back from Latin America every spring!',
      },
    ],
    pocketTakeaway:
      'Canyon spire stick nests = Osprey eyries! Empty in winter while Ospreys fish in Latin America; reused every April.',
  },
  {
    id: 'hayden-hovering-hawk',
    birdId: 'rough-legged-hawk',
    tourStop: 'Hayden Valley Overlook',
    weatherMood: '-5°F · Brisk wind sweeping across open snowdrifts',
    guestPrompt:
      'A large hawk hangs completely motionless in mid-air twenty feet over the snow, facing into the wind: "How is a hawk surviving out here in subzero Wyoming?!"',
    options: [
      {
        id: 'a',
        rating: 'common-myth',
        label:
          '"That’s a Red-tailed Hawk—geyser steam heats the whole valley floor enough to keep reptiles and frogs active for them."',
        feedback:
          'Nope! Reptiles aren’t out on Hayden snowdrifts, and Red-tailed Hawks mostly leave Yellowstone’s deep-snow interior in winter.',
      },
      {
        id: 'b',
        rating: 'master-host',
        label:
          '"Ready for a laugh? That’s a Rough-legged Hawk from the High Arctic tundra—for that bird, coming down to Yellowstone in January IS flying south to Cancun! Look through binoculars and you’ll see feathers all the way to its toes like furry snow boots."',
        feedback:
          'Guests LOVE the "Yellowstone is Cancun for an Arctic hawk" line—and pointing out the wind-hovering ("kiting") plus feathered snow-boot legs makes them feel like pro naturalists.',
      },
      {
        id: 'c',
        rating: 'close-but-dry',
        label:
          '"That is a Rough-legged Hawk, an Arctic-breeding Buteo that winters in open valleys and hovers while hunting rodents."',
        feedback:
          'Solid biology, but framing NW Wyoming as its "warm southern vacation" plus the furry snow-boot legs gets smiles under every helmet.',
      },
    ],
    pocketTakeaway:
      'Rough-legged Hawk breeds in the Arctic -> winters in Yellowstone; hovers in wind ("kiting") with feathered legs to the toes.',
  },
  {
    id: 'sylvan-memory-champion',
    birdId: 'clarks-nutcracker',
    tourStop: 'Canyon Rim · Whitebark Pine Pullout',
    weatherMood: '12°F · Crisp mountain air at 8,000 ft',
    guestPrompt:
      'A bold gray bird with sharp black-and-white wings hammers at a pine branch overhead: "Is that a gray woodpecker? What could it possibly find to eat up this high in winter?"',
    options: [
      {
        id: 'a',
        rating: 'master-host',
        label:
          '"Explorer William Clark made that exact guess in 1805—he thought it was a woodpecker too! It’s a Clark’s Nutcracker: every fall one bird buries up to 98,000 pine seeds and remembers thousands of exact spots under deep snow. Unfound seeds grow the forests that feed our grizzlies!"',
        feedback:
          'Incredible connection! You validate the guest’s observation using Lewis & Clark history, drop a jaw-dropping memory stat, and tie a 12-inch bird directly to grizzly bears.',
      },
      {
        id: 'b',
        rating: 'common-myth',
        label:
          '"That’s a Northern Mockingbird eating pine needles until insects hatch in June."',
        feedback:
          'Mockingbirds don’t winter on high Yellowstone passes (or eat pine needles!)—black-and-white wings + dagger bill on a gray mountain bird = Clark’s Nutcracker.',
      },
      {
        id: 'c',
        rating: 'close-but-dry',
        label:
          '"No, it’s a Clark’s Nutcracker, a member of the corvid family that eats cached whitebark pine seeds."',
        feedback:
          'True, but don’t leave out William Clark’s exact same woodpecker mix-up and the 98,000-seed memory feat!',
      },
    ],
    pocketTakeaway:
      'Clark’s Nutcracker = caches up to 98,000 whitebark pine seeds/year, planting vital grizzly habitat.',
  },
  {
    id: 'meadow-snow-plunger',
    birdId: 'great-gray-owl',
    tourStop: 'Canyon Junction Meadow Edge',
    weatherMood: '2°F · Soft twilight glow over four feet of snow',
    guestPrompt:
      'Whispering excitedly, your group spots a huge, round-headed silver owl perched ten feet up a pine tree staring down at blank, unbroken snow: "Why is it staring at empty snow when there’s nothing moving?"',
    options: [
      {
        id: 'a',
        rating: 'close-but-dry',
        label:
          '"That is a Great Gray Owl. It hunts small mammals beneath the snowpack using directional hearing."',
        feedback:
          'Accurate, just bring out the drama—satellite-dish face, offset ears, punching feet-first through crust strong enough to hold a person!',
      },
      {
        id: 'b',
        rating: 'master-host',
        label:
          '"Keep quiet and watch closely! That’s a Great Gray Owl—North America’s tallest owl. Its round face acts like a radar dish that hears a vole squeaking TWO FEET under solid snow, and it can punch talons-first straight through icy crust strong enough for us to stand on!"',
        feedback:
          'Unforgettable moment! Quiet etiquette + 3D acoustic snow-plunging creates a memory guests will talk about for ten years.',
      },
      {
        id: 'c',
        rating: 'common-myth',
        label:
          '"Owls are totally blind in daylight, so it’s just sleeping with its eyes open until midnight."',
        feedback:
          'Total myth! Owls see very well in daylight—and Great Gray Owls actively hunt snow meadows at dawn, dusk, and overcast winter afternoons.',
      },
    ],
    pocketTakeaway:
      'Great Gray Owl = tallest N. American owl (yet under 3 lbs!); facial disc hears voles 2 ft under crusted snow.',
  },
  {
    id: 'february-nester',
    birdId: 'canada-jay',
    tourStop: 'West Thumb Geyser Basin Trailhead',
    weatherMood: '9°F · Deep lodgepole pine snowbanks',
    guestPrompt:
      'A round, fluffy smoke-gray bird with a tiny bill glides silently onto a branch right beside the boardwalk: "What a cute fluffy bird! How do little forest birds raise babies with such a short summer here?"',
    options: [
      {
        id: 'a',
        rating: 'master-host',
        label:
          '"Meet the Canada Jay—old trappers called it the ‘Camp Robber’ or ‘Whiskey Jack.’ Instead of waiting for summer, it glues thousands of food stashes behind tree bark with sticky saliva and actually lays and incubates eggs in FEBRUARY while snow is still five feet deep!"',
        feedback:
          'Mind-blowing fact! Guests can hardly believe any bird sits on eggs in February in Yellowstone.',
      },
      {
        id: 'b',
        rating: 'common-myth',
        label:
          '"They skip nesting most years and only lay eggs near hot springs where ground steam incubates the nest for them."',
        feedback:
          'Fun imagination, totally made up! Canada Jays insulate thick twig-and-lichen nests with cocoons, feathers, and fur high in conifers away from steam vents.',
      },
      {
        id: 'c',
        rating: 'close-but-dry',
        label:
          '"That is a Canada Jay. It caches perishable food items in bark crevices and nests earlier than most passerines."',
        feedback:
          'True, but saying "sits on eggs in February at twenty below using bark-glued food pantries" hits 10x harder!',
      },
    ],
    pocketTakeaway:
      'Canada Jay ("Camp Robber") glues food caches under bark above the snowline and nests in February–March!',
  },
  {
    id: 'mammoth-winter-singer',
    birdId: 'townsends-solitaire',
    tourStop: 'Mammoth Hot Springs Upper Terrace',
    weatherMood: '19°F · Crisp sunshine over white travertine & junipers',
    guestPrompt:
      'Clear, cascading flute notes ring out from the top of a gnarled juniper tree: "Wait—why is a songbird singing a full spring love song in the middle of winter?!"',
    options: [
      {
        id: 'a',
        rating: 'common-myth',
        label:
          '"Warm sulfur steam from Mammoth confuses robins into thinking April arrived three months early."',
        feedback:
          'Not confused at all! That’s a strategic winter survival song from a Townsend’s Solitaire.',
      },
      {
        id: 'b',
        rating: 'master-host',
        label:
          '"That’s no love song—it’s a ‘keep out of my pantry’ warning! Both male and female Townsend’s Solitaires sing all winter at Mammoth to guard a personal stash of ~50,000 juniper berries that keeps them alive until spring."',
        feedback:
          'Brilliant! Turns an unexpected sound at Mammoth into a vivid story of winter berry turf wars.',
      },
      {
        id: 'c',
        rating: 'close-but-dry',
        label:
          '"That’s a Townsend’s Solitaire vocalizing to defend its winter feeding territory of Rocky Mountain juniper cones."',
        feedback:
          'Accurate, and adding "both males and females sing to guard 50,000 berries" makes it unforgettable!',
      },
    ],
    pocketTakeaway:
      'Townsend’s Solitaire = sings in dead of winter (males & females!) to guard ~40,000–80,000 juniper berries.',
  },
];
