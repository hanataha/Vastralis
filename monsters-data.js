// Vastralis expanded bestiary data
window.VASTRALIS_MONSTERS = {
 "classes": [
  {
   "id": "void-fauna",
   "name": "Void Fauna",
   "desc": "Creatures born in open space: jellies, mantas, hounds and ambush predators that swim the void."
  },
  {
   "id": "planetary",
   "name": "Planetary Beasts",
   "desc": "Native animals of worlds, moons, belts and rings, from lava newts to walking forests."
  },
  {
   "id": "leviathan",
   "name": "Spaceborne Leviathans",
   "desc": "Kilometer-scale titans that treat fleets and moons as prey or obstacles."
  },
  {
   "id": "swarm",
   "name": "Swarms",
   "desc": "Many small bodies acting as one organism, from dock mites to brood fleets."
  },
  {
   "id": "parasite",
   "name": "Parasites",
   "desc": "Organisms that feed on ships, stations, power and heat rather than hunting openly."
  },
  {
   "id": "flux-mutant",
   "name": "Flux-Mutants",
   "desc": "Beasts warped by unstable Flux, usually after storms or crystal exposure."
  },
  {
   "id": "mechanical",
   "name": "Mechanical & Rogue-AI Horrors",
   "desc": "Machines, cyber-organic scavengers and rogue AIs that behave like predators."
  },
  {
   "id": "precursor",
   "name": "Precursor Guardians",
   "desc": "Ancient wardens and ruin-beasts tied to Precursor gates and vaults."
  },
  {
   "id": "anomaly",
   "name": "Anomalies",
   "desc": "Entities of plasma, time, cold or dream that break ordinary biology."
  }
 ],
 "seasons": [
  {
   "id": "corona-bloom",
   "name": "Corona Bloom",
   "months": [
    1,
    2
   ],
   "desc": "Stellar flare activity peaks. Solar-Mantas, Solar-Hydras and phoenixes rise from coronae."
  },
  {
   "id": "lattice-calm",
   "name": "Lattice Calm",
   "months": [
    3,
    4
   ],
   "desc": "Steady gate traffic. Rift predators and gate ambushers hunt along pylons and jump lanes."
  },
  {
   "id": "drift-migration",
   "name": "Drift Migration",
   "months": [
    5,
    6,
    7
   ],
   "desc": "Great migrations along trade lanes and belts; jellies, wyrms and pack hunters follow warm wakes."
  },
  {
   "id": "flux-storm",
   "name": "Flux Storm Season",
   "months": [
    7,
    8
   ],
   "desc": "Flux storms warp wildlife. Mutants appear, Maw beasts push outward, static pests multiply."
  },
  {
   "id": "long-dark",
   "name": "Long Dark",
   "months": [
    9,
    10
   ],
   "desc": "Cold, dark months. Umbral predators, krakens, wraiths and graveyard horrors stir."
  },
  {
   "id": "brood-tide",
   "name": "Brood Tide",
   "months": [
    11,
    12
   ],
   "desc": "Maw broods spawn and migrate outward; Precursor gates resonate near year-end."
  }
 ],
 "months": [
  "Month 1",
  "Month 2",
  "Month 3",
  "Month 4",
  "Month 5",
  "Month 6",
  "Month 7",
  "Month 8",
  "Month 9",
  "Month 10",
  "Month 11",
  "Month 12"
 ],
 "rankOrder": [
  "F",
  "E",
  "D",
  "C",
  "B",
  "A",
  "Unit",
  "Sector",
  "Planet",
  "System",
  "Region",
  "Galaxy",
  "Beyond"
 ],
 "threatLabels": {
  "1": "Nuisance",
  "2": "Dangerous",
  "3": "Severe",
  "4": "Catastrophic",
  "5": "Legendary"
 },
 "monsters": [
  {
   "id": "hull-mite-swarm",
   "name": "Hull-Mite Swarm",
   "canon": true,
   "cls": "swarm",
   "rank": "F",
   "size": "0.2 m (Swarm)",
   "sizeM": 0.2,
   "appearance": "Fist-sized beetles with dark metallic shells, hooked mandibles and tiny heat-sensing pits; they move as one glittering carpet.",
   "habitat": "Backwater Docks",
   "biomes": [
    "Orbital docks",
    "Ship hulls",
    "Reactor vents"
   ],
   "galaxies": [
    "andaris",
    "liberon-drift",
    "concordia-major"
   ],
   "places": [
    {
     "path": "andaris/crimson-veil/kessar-system/halcyon-ring",
     "label": "Halcyon Ring"
    },
    {
     "path": "liberon-drift/shattered-belt/salis-iv/salt-star-mines",
     "label": "Salt-Star Mines"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Year-round in warm docks; breeding surges in Month 3 and Month 9 when dock traffic peaks.",
   "desc": "Vacuum beetles that chew hull plating and siphon reactor heat.",
   "behavior": "Vacuum beetles that chew hull plating and siphon reactor heat; colonies nest in warm seams.",
   "diet": "Feeds in numbers on hull alloys, reactor heat and organic residue.",
   "ecology": "Vacuum beetles that chew hull plating and siphon reactor heat; colonies nest in warm seams.",
   "abilities": [
    "Heat-seeking swarm",
    "acid saliva dissolves cheap alloys"
   ],
   "weaknesses": [
    "Cold hulls, ultrasonic dock scrubbers, sealed reactor vents"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [],
   "bounty": [
    200,
    800
   ],
   "lore": "Vacuum beetles that chew hull plating and siphon reactor heat. Recorded in the Hunters' Lodge rolls as a F-rank threat of the Backwater Docks.",
   "variants": [
    "Queen-brood mites (larger, D-rank individuals)"
   ],
   "img": "assets/monsters/hull-mite-swarm.webp?v=2",
   "art": true,
   "habitatGroups": [
    "docks",
    "stellar",
    "worlds"
   ],
   "seasons": [
    "all"
   ],
   "rankNote": "Lodge rolls list the swarm as Rank F–E."
  },
  {
   "id": "drift-jelly",
   "name": "Drift-Jelly",
   "canon": true,
   "cls": "void-fauna",
   "rank": "D",
   "size": "40 m",
   "sizeM": 40,
   "appearance": "A 40 m translucent bell of glassy tissue glowing soft cyan and lavender, trailing long tendrils that crackle with blue bio-electric arcs.",
   "habitat": "Trade Lanes",
   "biomes": [
    "Trade lanes",
    "Nebulae edges",
    "Open void"
   ],
   "galaxies": [
    "gilded-expanse",
    "veridian-spire",
    "andaris"
   ],
   "places": [
    {
     "path": "veridian-spire/golden-rim/kessara-sys/kessara-prime",
     "label": "Kessara Prime"
    },
    {
     "path": "andaris/crimson-veil/kessar-system/halcyon-ring",
     "label": "Halcyon Ring"
    }
   ],
   "months": [
    4,
    5,
    6,
    7
   ],
   "when": "Drifts along trade lanes during the Drift Migration (Months 4–7), following warm freighter wakes.",
   "desc": "Translucent cnidarians whose bio-EMP tendrils stall passing skiffs.",
   "behavior": "Translucent cnidarians whose bio-EMP tendrils stall passing skiffs; they feed on reactor discharge.",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Translucent cnidarians whose bio-EMP tendrils stall passing skiffs; they feed on reactor discharge.",
   "abilities": [
    "Bio-EMP pulse",
    "tendril net"
   ],
   "weaknesses": [
    "Insulated hulls, EMP-hardened drives, avoid warm wakes"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Translucent cnidarians whose bio-EMP tendrils stall passing skiffs. Recorded in the Hunters' Lodge rolls as a D-rank threat of the Trade Lanes.",
   "variants": [
    "Halo Drift-Jelly (larger bell, B-rank)"
   ],
   "img": "assets/monsters/drift-jelly.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "nebulae",
    "deep"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "scrap-hound",
   "name": "Scrap-Hound",
   "canon": true,
   "cls": "mechanical",
   "rank": "C",
   "size": "6 m",
   "sizeM": 6,
   "appearance": "Lean wolf-like beasts with patchwork salvaged metal plates fused to sinew, exposed cables, glowing orange eyes and jagged metal teeth.",
   "habitat": "Graveyard of Stars",
   "biomes": [
    "Ship graveyards",
    "Derelict hulls",
    "Salvage fields"
   ],
   "galaxies": [
    "pyre-vyrm"
   ],
   "places": [
    {
     "path": "pyre-vyrm/ashen-rift/twin-flame-wreckage/graveyard-of-stars",
     "label": "Graveyard of Stars"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Always present in the Graveyard; packs grow bolder during salvage booms and after battles.",
   "desc": "Pack-hunting cyber-organic scavengers that ambush salvage crews.",
   "behavior": "Pack-hunting cyber-organic scavengers that ambush salvage crews and strip wrecks for metal.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Pack-hunting cyber-organic scavengers that ambush salvage crews and strip wrecks for metal.",
   "abilities": [
    "Pack ambush",
    "hull-cutting jaws"
   ],
   "weaknesses": [
    "Separate the pack with decoy beacons",
    "EMP grenades"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 4–6 (C–B)",
   "ships": "Gunship or corvette",
   "drops": [],
   "bounty": [
    6000,
    18000
   ],
   "lore": "Pack-hunting cyber-organic scavengers that ambush salvage crews. Recorded in the Hunters' Lodge rolls as a C-rank threat of the Graveyard of Stars.",
   "variants": [
    "Graveyard Alpha (C+ pack leader)"
   ],
   "img": "assets/monsters/scrap-hound.webp",
   "art": true,
   "habitatGroups": [
    "docks",
    "wrecks"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "solar-manta",
   "name": "Solar-Manta",
   "canon": true,
   "cls": "void-fauna",
   "rank": "B",
   "size": "200 m",
   "sizeM": 200,
   "appearance": "An elegant 200 m manta with wide translucent wings glowing gold and white like radiant membranes, surfing arcs of stellar flame.",
   "habitat": "Stellar Coronae",
   "biomes": [
    "Stellar coronae",
    "Inner orbits",
    "Flare arcs"
   ],
   "galaxies": [
    "solis-aurelia",
    "dawnspire",
    "pyre-vyrm"
   ],
   "places": [
    {
     "path": "solis-aurelia/solar-crown/solis-prime/aurelion",
     "label": "Aurelion"
    }
   ],
   "months": [
    1,
    2,
    11,
    12
   ],
   "when": "Appears during the Corona Bloom (Months 1–2) and again in Months 11–12 when flare activity peaks.",
   "desc": "Winged flare-surfers hunted for their radiant shield-membranes.",
   "behavior": "Winged flare-surfers hunted for their radiant shield-membranes; they graze flare plasma.",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Winged flare-surfers hunted for their radiant shield-membranes; they graze flare plasma.",
   "abilities": [
    "Flare surfing",
    "radiant membrane deflects beams"
   ],
   "weaknesses": [
    "Hunt between flares",
    "harpoon nets"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Winged flare-surfers hunted for their radiant shield-membranes. Recorded in the Hunters' Lodge rolls as a B-rank threat of the Stellar Coronae.",
   "variants": [
    "Crown Solar-Manta (gold-white, A-rank)"
   ],
   "img": "assets/monsters/solar-manta.webp",
   "art": true,
   "habitatGroups": [
    "stellar"
   ],
   "seasons": [
    "corona-bloom",
    "brood-tide"
   ]
  },
  {
   "id": "rift-stalker",
   "name": "Rift-Stalker",
   "canon": true,
   "cls": "void-fauna",
   "rank": "A",
   "size": "35 m",
   "sizeM": 35,
   "appearance": "A sleek 35 m chameleon predator with iridescent skin that fades into invisibility, long clawed limbs, glowing violet eyes and a coiled tail.",
   "habitat": "Jump-Gate Pylons",
   "biomes": [
    "Jump-gate pylons",
    "Lattice gates",
    "Fold-lane edges"
   ],
   "galaxies": [
    "veridian-spire",
    "null-lattice-rim"
   ],
   "places": [
    {
     "path": "veridian-spire/toll-gate-spine/nexus-sys/nexus-prime",
     "label": "Nexus Prime"
    },
    {
     "path": "null-lattice-rim/dead-gate-margin/terminus-0/the-silent-gate",
     "label": "The Silent Gate"
    }
   ],
   "months": [
    3,
    4,
    9,
    10
   ],
   "when": "Most active during Lattice Calm months (3–4, 9–10) when gate traffic is steady and pylons are unguarded.",
   "desc": "Chameleon ambush predators that phase-pounce on freighters.",
   "behavior": "Chameleon ambush predators that phase-pounce on freighters leaving gates.",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Chameleon ambush predators that phase-pounce on freighters leaving gates.",
   "abilities": [
    "Phase-pounce",
    "optical camouflage"
   ],
   "weaknesses": [
    "Gravimetric scanners",
    "floodlights"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Chameleon ambush predators that phase-pounce on freighters. Recorded in the Hunters' Lodge rolls as a A-rank threat of the Jump-Gate Pylons.",
   "variants": [
    "Pylon Rift-Stalker (pairs)"
   ],
   "img": "assets/monsters/rift-stalker.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "belts"
   ],
   "seasons": [
    "lattice-calm",
    "long-dark"
   ]
  },
  {
   "id": "abyssal-kraken",
   "name": "Abyssal Kraken",
   "canon": true,
   "cls": "leviathan",
   "rank": "Unit",
   "size": "1.2 km",
   "sizeM": 1200,
   "appearance": "A 1.2 km dark teal and purple cephalopod with enormous glowing eyes and long tentacles that bend gravity around their suckers.",
   "habitat": "Deep Nebulae",
   "biomes": [
    "Deep nebulae",
    "Dark clouds",
    "Outer void"
   ],
   "galaxies": [
    "umbral-deep",
    "umbral-veil",
    "null-expanse"
   ],
   "places": [
    {
     "path": "umbral-veil/drift-shroud/velvet-3/velvet-station",
     "label": "Velvet Station"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Emerges from deep nebulae in the Long Dark (Months 9–10).",
   "desc": "Void cephalopods capable of crushing cruisers in gravity tentacles.",
   "behavior": "Void cephalopods capable of crushing cruisers in gravity tentacles.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Void cephalopods capable of crushing cruisers in gravity tentacles.",
   "abilities": [
    "Gravity-sucker tentacles",
    "ink clouds that blind sensors"
   ],
   "weaknesses": [
    "Sever tentacles with focused lances",
    "stay outside reach"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Void cephalopods capable of crushing cruisers in gravity tentacles. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Deep Nebulae.",
   "variants": [
    "Nebula Kraken (pale, Sector-rank elders rumored)"
   ],
   "img": "assets/monsters/abyssal-kraken.webp",
   "art": true,
   "habitatGroups": [
    "nebulae",
    "deep"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "bone-wyrm-of-the-drift",
   "name": "Bone-Wyrm of the Drift",
   "canon": true,
   "cls": "planetary",
   "rank": "Unit",
   "size": "1.8 km",
   "sizeM": 1800,
   "appearance": "A 1.8 km segmented worm armored in pale bone-like plates and rocky crust, with a circular drill mouth of rotating teeth that spits molten slag.",
   "habitat": "Asteroid Belts",
   "biomes": [
    "Asteroid belts",
    "Mining moons",
    "Drift fields"
   ],
   "galaxies": [
    "liberon-drift",
    "kharn-deep",
    "howling-drift"
   ],
   "places": [
    {
     "path": "liberon-drift/shattered-belt/salis-iv/salt-star-mines",
     "label": "Salt-Star Mines"
    }
   ],
   "months": [
    5,
    6,
    7
   ],
   "when": "Surfaces during the Drift Migration (Months 5–7) when mining fleets disturb belts.",
   "desc": "Armored asteroid-borers that hollow mining moons and spit slag.",
   "behavior": "Armored asteroid-borers that hollow mining moons and spit slag.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Armored asteroid-borers that hollow mining moons and spit slag.",
   "abilities": [
    "Boring charge",
    "slag spit"
   ],
   "weaknesses": [
    "Target the soft segments behind the head"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Armored asteroid-borers that hollow mining moons and spit slag. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Asteroid Belts.",
   "variants": [
    "Moon-Borer Wyrm (older, Sector-rank)"
   ],
   "img": "assets/monsters/bone-wyrm-of-the-drift.webp",
   "art": true,
   "habitatGroups": [
    "belts",
    "worlds"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "nebula-phoenix",
   "name": "Nebula-Phoenix",
   "canon": true,
   "cls": "anomaly",
   "rank": "Sector",
   "size": "4.5 km",
   "sizeM": 4500,
   "appearance": "A 4.5 km living plasma bird of blazing magenta, orange and gold, with vast wings trailing burning nebula gas and a radiant core in its chest.",
   "habitat": "Ionized Clouds",
   "biomes": [
    "Ionized clouds",
    "Nebulae",
    "Plasma storms"
   ],
   "galaxies": [
    "dawnspire",
    "pyre-vyrm",
    "veyra-marches"
   ],
   "places": [
    {
     "path": "pyre-vyrm/radiant-halo/solenne-sys/solenne-basilica",
     "label": "Solenne Basilica"
    }
   ],
   "months": [
    1,
    2,
    6,
    7
   ],
   "when": "Seen when nebula ionization peaks, especially Months 1–2 and 6–7.",
   "desc": "Living plasma-birds whose core feathers power Grade VI shields.",
   "behavior": "Living plasma-birds whose passing ignites gas clouds; core feathers power Grade VI shields.",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Living plasma-birds whose passing ignites gas clouds; core feathers power Grade VI shields.",
   "abilities": [
    "Plasma rebirth",
    "ignites gas clouds"
   ],
   "weaknesses": [
    "Cryo weapons",
    "wait for the dimming between flares"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Lodge expedition with destroyer squadron",
   "ships": "Destroyer squadron + carrier",
   "drops": [],
   "bounty": [
    40000000,
    200000000
   ],
   "lore": "Living plasma-birds whose core feathers power Grade VI shields. Recorded in the Hunters' Lodge rolls as a Sector-rank threat of the Ionized Clouds.",
   "variants": [
    "Ash Phoenix (dark ember form)"
   ],
   "img": "assets/monsters/nebula-phoenix.webp",
   "art": true,
   "habitatGroups": [
    "stellar",
    "nebulae"
   ],
   "seasons": [
    "corona-bloom",
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "iron-maw-behemoth",
   "name": "Iron-Maw Behemoth",
   "canon": true,
   "cls": "leviathan",
   "rank": "Sector",
   "size": "9 km",
   "sizeM": 9000,
   "appearance": "A 9 km dreadnought-sized beast with a thick metallic carapace studded with half-digested starship fragments, a huge circular lamprey maw and glowing red eyes.",
   "habitat": "The Maw",
   "biomes": [
    "The Maw",
    "Galactic core storms",
    "Monster migration lanes"
   ],
   "galaxies": [
    "wildreach-expanse"
   ],
   "places": [
    {
     "path": "wildreach-expanse/maw-border/maw-core/the-maw",
     "label": "The Maw"
    }
   ],
   "months": [
    7,
    8,
    11,
    12
   ],
   "when": "Moves outward from The Maw during Flux Storm season (Months 7–8) and the Brood Tide (Months 11–12).",
   "desc": "Dreadnought-sized beasts that digest warships to thicken their shells.",
   "behavior": "Dreadnought-sized beasts that digest warships to thicken their shells.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Dreadnought-sized beasts that digest warships to thicken their shells.",
   "abilities": [
    "Ship-digesting maw",
    "metallic armor"
   ],
   "weaknesses": [
    "Siege railguns on the softer belly plates"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Lodge expedition with destroyer squadron",
   "ships": "Destroyer squadron + carrier",
   "drops": [],
   "bounty": [
    40000000,
    200000000
   ],
   "lore": "Dreadnought-sized beasts that digest warships to thicken their shells. Recorded in the Hunters' Lodge rolls as a Sector-rank threat of the The Maw.",
   "variants": [
    "Iron-Maw Elder (Sector+)"
   ],
   "img": "assets/monsters/iron-maw-behemoth.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "stellar",
    "belts",
    "maw"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm",
    "brood-tide"
   ]
  },
  {
   "id": "eclipse-serpent",
   "name": "Eclipse-Serpent",
   "canon": true,
   "cls": "leviathan",
   "rank": "Planet",
   "size": "40 km",
   "sizeM": 40000,
   "appearance": "A 40 km sinuous serpent of deep black and indigo dark matter with faint violet cracks, able to blot out a star like an eclipse.",
   "habitat": "Umbral Rims",
   "biomes": [
    "Umbral rims",
    "Dark-matter clouds",
    "Moon orbits"
   ],
   "galaxies": [
    "umbral-veil",
    "umbral-deep"
   ],
   "places": [
    {
     "path": "umbral-veil/shadow-core/vespera-sys/vespera-sanctum",
     "label": "Vespera Sanctum"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Coils around moons during the Long Dark (Months 9–10).",
   "desc": "Dark-matter leviathans able to coil around a moon and strip its field.",
   "behavior": "Dark-matter leviathans able to coil around a moon and strip its field.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Dark-matter leviathans able to coil around a moon and strip its field.",
   "abilities": [
    "Magnetosphere stripping",
    "eclipse shroud"
   ],
   "weaknesses": [
    "Flux-charged weapons",
    "never fight in its shadow"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "Crusade-scale fleet, state authorization",
   "ships": "Battleship fleet",
   "drops": [],
   "bounty": [
    800000000,
    2000000000
   ],
   "lore": "Dark-matter leviathans able to coil around a moon and strip its field. Recorded in the Hunters' Lodge rolls as a Planet-rank threat of the Umbral Rims.",
   "variants": [
    "Umbral Eclipse-Serpent"
   ],
   "img": "assets/monsters/eclipse-serpent.webp",
   "art": true,
   "habitatGroups": [
    "stellar",
    "nebulae",
    "worlds"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "star-eater-whale",
   "name": "Star-Eater Whale",
   "canon": true,
   "cls": "leviathan",
   "rank": "Planet",
   "size": "30 km",
   "sizeM": 30000,
   "appearance": "A majestic 30 km whale with shimmering pearlescent blue and gold skin patterned with starlight and huge fins like solar sails.",
   "habitat": "Blue Giants",
   "biomes": [
    "Blue giants",
    "Stellar coronae",
    "Migration corridors"
   ],
   "galaxies": [
    "solis-aurelia",
    "dawnspire",
    "sylvaeth-canopy"
   ],
   "places": [
    {
     "path": "dawnspire",
     "label": "Dawnspire Halo"
    }
   ],
   "months": [
    2,
    3,
    4
   ],
   "when": "Migrates between blue giants in Months 2–4 along the Star-Whale Road.",
   "desc": "Peaceful astral cetaceans grazing stellar flares—apocalyptic if provoked.",
   "behavior": "Peaceful astral cetaceans grazing stellar flares—apocalyptic if provoked.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Peaceful astral cetaceans grazing stellar flares—apocalyptic if provoked.",
   "abilities": [
    "Corona grazing",
    "catastrophic tail sweep"
   ],
   "weaknesses": [
    "Do not provoke",
    "escort away from colonies"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "Crusade-scale fleet, state authorization",
   "ships": "Battleship fleet",
   "drops": [],
   "bounty": [
    800000000,
    2000000000
   ],
   "lore": "Peaceful astral cetaceans grazing stellar flares—apocalyptic if provoked. Recorded in the Hunters' Lodge rolls as a Planet-rank threat of the Blue Giants.",
   "variants": [
    "Star-Eater Calf (Unit-rank)"
   ],
   "img": "assets/monsters/star-eater-whale.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "stellar",
    "maw"
   ],
   "seasons": [
    "corona-bloom",
    "lattice-calm"
   ]
  },
  {
   "id": "maw-broodmother",
   "name": "Maw-Broodmother",
   "canon": true,
   "cls": "swarm",
   "rank": "System",
   "size": "85 km",
   "sizeM": 85000,
   "appearance": "An 85 km hive-queen with a swollen bioluminescent egg-sac glowing sickly green and crimson, an armored chitin crown and many jointed limbs.",
   "habitat": "The Maw Core",
   "biomes": [
    "The Maw Core",
    "Hive nests",
    "Brood lanes"
   ],
   "galaxies": [
    "wildreach-expanse"
   ],
   "places": [
    {
     "path": "wildreach-expanse/maw-border/maw-core/the-maw",
     "label": "The Maw"
    }
   ],
   "months": [
    11,
    12
   ],
   "when": "Brood Tide (Months 11–12), when she spawns bio-fleets that migrate outward.",
   "desc": "Hive-queens spawning endless bio-fleets; require crusade-scale fleets.",
   "behavior": "Hive-queens spawning endless bio-fleets; require crusade-scale fleets.",
   "diet": "Feeds in numbers on hull alloys, reactor heat and organic residue.",
   "ecology": "Hive-queens spawning endless bio-fleets; require crusade-scale fleets.",
   "abilities": [
    "Bio-fleet spawning",
    "hive command"
   ],
   "weaknesses": [
    "Crusade fleets",
    "strike the egg-sac"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "Multi-fleet crusade",
   "ships": "Dreadnought fleet",
   "drops": [],
   "bounty": [
    5000000000,
    12000000000
   ],
   "lore": "Hive-queens spawning endless bio-fleets; require crusade-scale fleets. Recorded in the Hunters' Lodge rolls as a System-rank threat of the The Maw Core.",
   "variants": [
    "Broodmother Consort"
   ],
   "img": "assets/monsters/maw-broodmother.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "belts",
    "maw"
   ],
   "seasons": [
    "brood-tide"
   ]
  },
  {
   "id": "chrono-hydra",
   "name": "Chrono-Hydra",
   "canon": true,
   "cls": "anomaly",
   "rank": "Region",
   "size": "120 km",
   "sizeM": 120000,
   "appearance": "A titanic serpentine body of fractured crystalline scales shimmering gold and cyan, with seven necks whose heads leave ghostly time-offset afterimages.",
   "habitat": "Broken Precursor Gates",
   "biomes": [
    "Broken Precursor gates",
    "Temporal rifts"
   ],
   "galaxies": [
    "null-lattice-rim"
   ],
   "places": [
    {
     "path": "null-lattice-rim/dead-gate-margin/terminus-0/the-silent-gate",
     "label": "The Silent Gate"
    }
   ],
   "months": [
    6,
    12
   ],
   "when": "Appears when Precursor gates resonate, recorded near the mid-year and year-end alignments.",
   "desc": "Mythic multi-headed anomalies whose strikes arrive from offset seconds.",
   "behavior": "Mythic multi-headed anomalies whose strikes arrive from offset seconds.",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Mythic multi-headed anomalies whose strikes arrive from offset seconds.",
   "abilities": [
    "Time-offset strikes",
    "multi-head assault"
   ],
   "weaknesses": [
    "Predictive fire-control",
    "strike all heads together"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "No sanctioned hunt; observation only",
   "ships": "—",
   "drops": [],
   "bounty": [
    0,
    0
   ],
   "lore": "Mythic multi-headed anomalies whose strikes arrive from offset seconds. Recorded in the Hunters' Lodge rolls as a Region-rank threat of the Broken Precursor Gates.",
   "variants": [
    "Gate-Bound Chrono-Hydra"
   ],
   "img": "assets/monsters/chrono-hydra.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "ruins"
   ],
   "seasons": [
    "drift-migration",
    "brood-tide"
   ]
  },
  {
   "id": "void-leviathan",
   "name": "Void Leviathan",
   "canon": true,
   "cls": "leviathan",
   "rank": "Galaxy",
   "size": "Stellar-Scale",
   "sizeM": null,
   "appearance": "An impossibly vast serpentine horror of black starless flesh veined with dim violet light, with a circular maw that swallows streams of stars.",
   "habitat": "Unmapped Space",
   "biomes": [
    "Unmapped space",
    "Hyperabyss edge",
    "Abyssal voids"
   ],
   "galaxies": [
    "null-expanse",
    "umbral-deep"
   ],
   "places": [
    {
     "path": "null-expanse",
     "label": "Null Expanse"
    }
   ],
   "months": [],
   "when": "No known cycle; sightings are recorded in House Tenebris vaults and treated as omens.",
   "desc": "Abyssal prime devourers recorded in Tenebris vaults; rumored Beyond.",
   "behavior": "Abyssal prime devourers recorded in Tenebris vaults; rumored Beyond.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Abyssal prime devourers recorded in Tenebris vaults; rumored Beyond.",
   "abilities": [
    "Star-stream devouring",
    "abyssal pull"
   ],
   "weaknesses": [
    "Unknown",
    "avoid"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "No sanctioned hunt",
   "ships": "—",
   "drops": [],
   "bounty": [
    0,
    0
   ],
   "lore": "Abyssal prime devourers recorded in Tenebris vaults; rumored Beyond. Recorded in the Hunters' Lodge rolls as a Galaxy-rank threat of the Unmapped Space.",
   "variants": [
    "Prime Devourer (rumored Beyond)"
   ],
   "img": "assets/monsters/void-leviathan.webp",
   "art": true,
   "habitatGroups": [
    "deep"
   ],
   "seasons": []
  },
  {
   "id": "vent-leech",
   "name": "Vent-Leech",
   "canon": true,
   "cls": "parasite",
   "rank": "F",
   "size": "0.4 m",
   "sizeM": 0.4,
   "appearance": "A 0.4 m segmented leech with a heat-red sucker mouth and translucent body that glows when full of plasma.",
   "habitat": "Orbital Docks",
   "biomes": [
    "Orbital docks",
    "Exhaust ports",
    "Engine bays"
   ],
   "galaxies": [
    "andaris",
    "liberon-drift",
    "gilded-expanse"
   ],
   "places": [
    {
     "path": "andaris/crimson-veil/kessar-system/halcyon-ring",
     "label": "Halcyon Ring"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Year-round; clusters after long dock stays.",
   "desc": "Latches onto skiff exhaust ports to siphon plasma heat.",
   "behavior": "Cluster-feeding parasite",
   "diet": "Siphons heat, power or coolant from ships and stations.",
   "ecology": "Latches onto skiff exhaust ports to siphon plasma heat.",
   "abilities": [
    "Plasma siphon",
    "engine stall in swarms"
   ],
   "weaknesses": [
    "Cold shutdown purge",
    "vent scrapers"
   ],
   "threat": "Stalls skiff engines in swarms.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [
    {
     "name": "Heat-gland",
     "valueAc": 120,
     "valueLabel": "120 AC"
    }
   ],
   "bounty": [
    200,
    800
   ],
   "lore": "Latches onto skiff exhaust ports to siphon plasma heat. Recorded in the Hunters' Lodge rolls as a F-rank threat of the Orbital Docks.",
   "variants": [
    "Dock Vent-Leech (larger)"
   ],
   "img": "assets/monsters/vent-leech.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks",
    "stellar"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "rust-moth",
   "name": "Rust-Moth",
   "canon": true,
   "cls": "swarm",
   "rank": "F",
   "size": "0.5 m",
   "sizeM": 0.5,
   "appearance": "A 0.5 m moth with metallic wings dusted in corrosive rust-red scales.",
   "habitat": "Scrapyards",
   "biomes": [
    "Scrapyards",
    "Derelict hulls",
    "Backwater docks"
   ],
   "galaxies": [
    "andaris",
    "liberon-drift",
    "howling-drift"
   ],
   "places": [
    {
     "path": "andaris/amber-drift/redline-sys/redline-docks",
     "label": "Redline Docks"
    }
   ],
   "months": [
    9,
    10,
    11
   ],
   "when": "Most numerous in the Long Dark, when scrapyards are cold and damp.",
   "desc": "Metallic-winged vacuum insects that corrode iron plating.",
   "behavior": "Nocturnal scrap grazer",
   "diet": "Feeds in numbers on hull alloys, reactor heat and organic residue.",
   "ecology": "Metallic-winged vacuum insects that corrode iron plating.",
   "abilities": [
    "Corrosive wing-dust"
   ],
   "weaknesses": [
    "Sealed hull coatings",
    "light traps"
   ],
   "threat": "Expensive hull corrosion.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [
    {
     "name": "Wing-dust",
     "valueAc": 180,
     "valueLabel": "180 AC"
    }
   ],
   "bounty": [
    200,
    800
   ],
   "lore": "Metallic-winged vacuum insects that corrode iron plating. Recorded in the Hunters' Lodge rolls as a F-rank threat of the Scrapyards.",
   "variants": [
    "Scrap-Queen Moth"
   ],
   "img": "assets/monsters/rust-moth.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks",
    "wrecks"
   ],
   "seasons": [
    "long-dark",
    "brood-tide"
   ]
  },
  {
   "id": "static-flea",
   "name": "Static-Flea",
   "canon": true,
   "cls": "parasite",
   "rank": "F",
   "size": "0.3 m",
   "sizeM": 0.3,
   "appearance": "A 0.3 m hopping bio-capacitor with a glassy shell storing crackling static.",
   "habitat": "Relay Buoys",
   "biomes": [
    "Relay buoys",
    "Comms arrays",
    "Antenna farms"
   ],
   "galaxies": [
    "veridian-spire",
    "null-lattice-rim",
    "concordia-major"
   ],
   "places": [
    {
     "path": "veridian-spire/toll-gate-spine/nexus-sys/nexus-prime",
     "label": "Nexus Prime"
    }
   ],
   "months": [
    7,
    8
   ],
   "when": "Multiplies during Flux Storm season (Months 7–8).",
   "desc": "Hopping bio-capacitors that scramble short-range comms.",
   "behavior": "Skittish jumper",
   "diet": "Siphons heat, power or coolant from ships and stations.",
   "ecology": "Hopping bio-capacitors that scramble short-range comms.",
   "abilities": [
    "Comms scramble",
    "static discharge"
   ],
   "weaknesses": [
    "Grounded arrays",
    "insulated gloves"
   ],
   "threat": "Blinds skiff navigation.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [
    {
     "name": "Micro-capacitor",
     "valueAc": 220,
     "valueLabel": "220 AC"
    }
   ],
   "bounty": [
    200,
    800
   ],
   "lore": "Hopping bio-capacitors that scramble short-range comms. Recorded in the Hunters' Lodge rolls as a F-rank threat of the Relay Buoys.",
   "variants": [
    "Relay Static-Flea"
   ],
   "img": "assets/monsters/static-flea.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "glow-barnacle",
   "name": "Glow-Barnacle",
   "canon": true,
   "cls": "parasite",
   "rank": "E",
   "size": "1.1 m",
   "sizeM": 1.1,
   "appearance": "A 1.1 m rock-clinger with a bioluminescent shell glowing green-blue.",
   "habitat": "Asteroid Mines",
   "biomes": [
    "Asteroid mines",
    "Rock faces",
    "EVA shafts"
   ],
   "galaxies": [
    "liberon-drift",
    "kharn-deep"
   ],
   "places": [
    {
     "path": "liberon-drift/shattered-belt/salis-iv/salt-star-mines",
     "label": "Salt-Star Mines"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Sessile year-round; acid stronger during breeding in Month 6.",
   "desc": "Bioluminescent rock-clingers spitting mild acid when scraped.",
   "behavior": "Sessile colony",
   "diet": "Siphons heat, power or coolant from ships and stations.",
   "ecology": "Bioluminescent rock-clingers spitting mild acid when scraped.",
   "abilities": [
    "Acid spit",
    "hull fouling"
   ],
   "weaknesses": [
    "Scrape from a distance",
    "acid-resistant suits"
   ],
   "threat": "Hazard to rookie EVA miners.",
   "threatLevel": 1,
   "party": "2 hunters (E–D)",
   "ships": "Personal skiff or gunship",
   "drops": [
    {
     "name": "Lumina-shell",
     "valueAc": 450,
     "valueLabel": "450 AC"
    }
   ],
   "bounty": [
    600,
    2000
   ],
   "lore": "Bioluminescent rock-clingers spitting mild acid when scraped. Recorded in the Hunters' Lodge rolls as a E-rank threat of the Asteroid Mines.",
   "variants": [
    "Lumina Barnacle Cluster"
   ],
   "img": "assets/monsters/glow-barnacle.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks",
    "belts"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "wire-viper",
   "name": "Wire-Viper",
   "canon": true,
   "cls": "mechanical",
   "rank": "E",
   "size": "3 m",
   "sizeM": 3,
   "appearance": "A 3 m serpent with metallic scales and conductive fangs, coiled inside live conduits.",
   "habitat": "Derelict Stations",
   "biomes": [
    "Derelict stations",
    "Power conduits",
    "Abandoned habitats"
   ],
   "galaxies": [
    "pyre-vyrm",
    "null-expanse",
    "liberon-drift"
   ],
   "places": [
    {
     "path": "pyre-vyrm/ashen-rift/twin-flame-wreckage/graveyard-of-stars",
     "label": "Graveyard of Stars"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Active whenever conduits carry power; dormant in dead stations.",
   "desc": "Metallic-scaled serpents nesting inside live power conduits.",
   "behavior": "Ambush striker",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Metallic-scaled serpents nesting inside live power conduits.",
   "abilities": [
    "High-voltage bite",
    "conduit ambush"
   ],
   "weaknesses": [
    "Cut power before entry",
    "insulated armor"
   ],
   "threat": "High-voltage bite.",
   "threatLevel": 1,
   "party": "2 hunters (E–D)",
   "ships": "Personal skiff or gunship",
   "drops": [
    {
     "name": "Conductive fang",
     "valueAc": 700,
     "valueLabel": "700 AC"
    }
   ],
   "bounty": [
    600,
    2000
   ],
   "lore": "Metallic-scaled serpents nesting inside live power conduits. Recorded in the Hunters' Lodge rolls as a E-rank threat of the Derelict Stations.",
   "variants": [
    "Conduit Wire-Viper"
   ],
   "img": "assets/monsters/wire-viper.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks",
    "wrecks"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "dust-skimmer",
   "name": "Dust-Skimmer",
   "canon": true,
   "cls": "void-fauna",
   "rank": "E",
   "size": "2.4 m",
   "sizeM": 2.4,
   "appearance": "A 2.4 m flat ice-glider with cryo-fins and a pale mirrored belly.",
   "habitat": "Planetary Rings",
   "biomes": [
    "Planetary rings",
    "Ice rings",
    "Debris rings"
   ],
   "galaxies": [
    "thalassar-deep",
    "kharn-deep",
    "andaris"
   ],
   "places": [
    {
     "path": "thalassar-deep",
     "label": "Thalassar Deep"
    }
   ],
   "months": [
    4,
    5,
    6
   ],
   "when": "Packs gather in ring shadows during Months 4–6.",
   "desc": "Flat ice-gliders that ram EVA drones in coordinated packs.",
   "behavior": "Pack rammer",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Flat ice-gliders that ram EVA drones in coordinated packs.",
   "abilities": [
    "Pack ramming"
   ],
   "weaknesses": [
    "Shielded visors",
    "disperse packs with flares"
   ],
   "threat": "Shatters light visors.",
   "threatLevel": 1,
   "party": "2 hunters (E–D)",
   "ships": "Personal skiff or gunship",
   "drops": [
    {
     "name": "Cryo-fin",
     "valueAc": 900,
     "valueLabel": "900 AC"
    }
   ],
   "bounty": [
    600,
    2000
   ],
   "lore": "Flat ice-gliders that ram EVA drones in coordinated packs. Recorded in the Hunters' Lodge rolls as a E-rank threat of the Planetary Rings.",
   "variants": [
    "Ring Dust-Skimmer"
   ],
   "img": "assets/monsters/dust-skimmer.webp?v=3",
   "art": true,
   "habitatGroups": [
    "lanes",
    "belts",
    "worlds"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration"
   ]
  },
  {
   "id": "cinder-tick",
   "name": "Cinder-Tick",
   "canon": true,
   "cls": "planetary",
   "rank": "D",
   "size": "1.5 m",
   "sizeM": 1.5,
   "appearance": "A 1.5 m thermal arachnid with a swollen glowing pyre-sac.",
   "habitat": "Pyre-Vyrm Rim",
   "biomes": [
    "Volcanic rims",
    "Lava fields",
    "Pyre-Vyrm rim"
   ],
   "galaxies": [
    "pyre-vyrm",
    "ember-wyrm"
   ],
   "places": [
    {
     "path": "pyre-vyrm/cinder-core/vyrm-alpha/vyrmspire",
     "label": "Vyrmspire"
    }
   ],
   "months": [
    1,
    2,
    7,
    8
   ],
   "when": "Emerges during volcanic cycles and Flux Storm season.",
   "desc": "Thermal arachnids that detonate when crushed.",
   "behavior": "Kamikaze swarmer",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Thermal arachnids that detonate when crushed.",
   "abilities": [
    "Thermal detonation"
   ],
   "weaknesses": [
    "Kill from range",
    "cryo rounds"
   ],
   "threat": "Volatile thermal splash.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Pyre-sac",
     "valueAc": 2400,
     "valueLabel": "2,400 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Thermal arachnids that detonate when crushed. Recorded in the Hunters' Lodge rolls as a D-rank threat of the Pyre-Vyrm Rim.",
   "variants": [
    "Pyre Cinder-Tick"
   ],
   "img": "assets/monsters/cinder-tick.webp?v=3",
   "art": true,
   "habitatGroups": [
    "worlds"
   ],
   "seasons": [
    "corona-bloom",
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "lumen-wisp",
   "name": "Lumen-Wisp",
   "canon": true,
   "cls": "anomaly",
   "rank": "D",
   "size": "5 m",
   "sizeM": 5,
   "appearance": "A 5 m floating plasma orb glowing soft gold, able to mimic beacon lights.",
   "habitat": "Nebulae",
   "biomes": [
    "Nebulae",
    "Beacon lanes",
    "Sensor-dead pockets"
   ],
   "galaxies": [
    "veyra-marches",
    "dawnspire",
    "gilded-expanse"
   ],
   "places": [
    {
     "path": "veyra-marches",
     "label": "Veyra Marches"
    }
   ],
   "months": [
    5,
    6,
    7
   ],
   "when": "Drifts into beacon lanes during the Drift Migration.",
   "desc": "Floating plasma orbs luring skiffs off beacon lanes.",
   "behavior": "Sensor-mimic lure",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Floating plasma orbs luring skiffs off beacon lanes.",
   "abilities": [
    "Sensor mimicry",
    "hull burns"
   ],
   "weaknesses": [
    "Cross-check beacon codes",
    "thermal scans"
   ],
   "threat": "False distress traps.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Wisp-core",
     "valueAc": 3200,
     "valueLabel": "3,200 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Floating plasma orbs luring skiffs off beacon lanes. Recorded in the Hunters' Lodge rolls as a D-rank threat of the Nebulae.",
   "variants": [
    "Twin Lumen-Wisp"
   ],
   "img": "assets/monsters/lumen-wisp.webp?v=3",
   "art": true,
   "habitatGroups": [
    "lanes",
    "nebulae"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "cargo-mimic",
   "name": "Cargo-Mimic",
   "canon": true,
   "cls": "void-fauna",
   "rank": "D",
   "size": "4 m",
   "sizeM": 4,
   "appearance": "A 4 m chitinous ambusher folded into the shape of a standard shipping crate.",
   "habitat": "Trade Hubs",
   "biomes": [
    "Trade hubs",
    "Cargo bays",
    "Freight depots"
   ],
   "galaxies": [
    "gilded-expanse",
    "andaris",
    "concordia-major"
   ],
   "places": [
    {
     "path": "gilded-expanse",
     "label": "Gilded Expanse"
    },
    {
     "path": "andaris/crimson-veil/kessar-system/halcyon-ring",
     "label": "Halcyon Ring"
    }
   ],
   "months": [
    3,
    4,
    9,
    10
   ],
   "when": "Slips into cargo during busy trade months.",
   "desc": "Chitinous ambushers disguised as standard 4 m shipping crates.",
   "behavior": "Sit-and-wait ambusher",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Chitinous ambushers disguised as standard 4 m shipping crates.",
   "abilities": [
    "Crate disguise",
    "bay ambush"
   ],
   "weaknesses": [
    "Mass scanners",
    "quarantine inspections"
   ],
   "threat": "Lethal inside cargo bays.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Chitin plate",
     "valueAc": 3800,
     "valueLabel": "3,800 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Chitinous ambushers disguised as standard 4 m shipping crates. Recorded in the Hunters' Lodge rolls as a D-rank threat of the Trade Hubs.",
   "variants": [
    "Vault Cargo-Mimic"
   ],
   "img": "assets/monsters/cargo-mimic.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks",
    "lanes"
   ],
   "seasons": [
    "lattice-calm",
    "long-dark"
   ]
  },
  {
   "id": "shard-bat",
   "name": "Shard-Bat",
   "canon": true,
   "cls": "planetary",
   "rank": "C",
   "size": "8 m",
   "sizeM": 8,
   "appearance": "An 8 m flyer with sonic wings and quartz-needle launchers.",
   "habitat": "Crystal Belts",
   "biomes": [
    "Crystal belts",
    "Crystal caverns",
    "Asteroid fields"
   ],
   "galaxies": [
    "sylvaeth-canopy",
    "kharn-deep"
   ],
   "places": [
    {
     "path": "sylvaeth-canopy",
     "label": "Sylvaeth Canopy"
    }
   ],
   "months": [
    6,
    7,
    8
   ],
   "when": "Flocks dive during crystal resonance peaks in Months 6–8.",
   "desc": "Sonic-winged flyers firing razor quartz needles.",
   "behavior": "Flock dive-strafer",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Sonic-winged flyers firing razor quartz needles.",
   "abilities": [
    "Sonic needles",
    "flock dive"
   ],
   "weaknesses": [
    "Dampening fields",
    "shielded hulls"
   ],
   "threat": "Shreds unshielded skiffs.",
   "threatLevel": 2,
   "party": "Squad of 4–6 (C–B)",
   "ships": "Gunship or corvette",
   "drops": [
    {
     "name": "Sonic membrane & quartz",
     "valueAc": 8500,
     "valueLabel": "8,500 AC"
    }
   ],
   "bounty": [
    6000,
    18000
   ],
   "lore": "Sonic-winged flyers firing razor quartz needles. Recorded in the Hunters' Lodge rolls as a C-rank threat of the Crystal Belts.",
   "variants": [
    "Quartz Shard-Bat"
   ],
   "img": "assets/monsters/shard-bat.webp?v=3",
   "art": true,
   "habitatGroups": [
    "belts"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "void-hound",
   "name": "Void-Hound",
   "canon": true,
   "cls": "void-fauna",
   "rank": "C",
   "size": "12 m",
   "sizeM": 12,
   "appearance": "A sleek 12 m vacuum-running predator with zero-g sinew and dark hide.",
   "habitat": "Wildreach Frontier",
   "biomes": [
    "Frontier space",
    "Wildreach lanes",
    "Lone shipping routes"
   ],
   "galaxies": [
    "wildreach-expanse",
    "howling-drift"
   ],
   "places": [
    {
     "path": "wildreach-expanse/savanna-rim/krag-sys/kraghold-drift",
     "label": "Kraghold Drift"
    }
   ],
   "months": [
    5,
    6,
    11,
    12
   ],
   "when": "Packs follow migration lanes in Months 5–6 and 11–12.",
   "desc": "Sleek vacuum-running pack hunters stalking lone gunships.",
   "behavior": "Flanking pack hunter",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Sleek vacuum-running pack hunters stalking lone gunships.",
   "abilities": [
    "Flanking pack tactics"
   ],
   "weaknesses": [
    "Stay in convoy",
    "point defense"
   ],
   "threat": "Overwhelms solo pilots.",
   "threatLevel": 2,
   "party": "Squad of 4–6 (C–B)",
   "ships": "Gunship or corvette",
   "drops": [
    {
     "name": "Zero-G sinew",
     "valueAc": 11000,
     "valueLabel": "11,000 AC"
    }
   ],
   "bounty": [
    6000,
    18000
   ],
   "lore": "Sleek vacuum-running pack hunters stalking lone gunships. Recorded in the Hunters' Lodge rolls as a C-rank threat of the Wildreach Frontier.",
   "variants": [
    "Void-Hound Pack Alpha"
   ],
   "img": "assets/monsters/void-hound.webp?v=3",
   "art": true,
   "habitatGroups": [
    "lanes",
    "deep"
   ],
   "seasons": [
    "drift-migration",
    "brood-tide"
   ]
  },
  {
   "id": "slag-crab",
   "name": "Slag-Crab",
   "canon": true,
   "cls": "planetary",
   "rank": "C",
   "size": "9 m",
   "sizeM": 9,
   "appearance": "A 9 m armored ore-eater with hydraulic crusher claws and a star-iron shell.",
   "habitat": "Forge Belts",
   "biomes": [
    "Forge belts",
    "Foundry moons",
    "Ore fields"
   ],
   "galaxies": [
    "concordia-major",
    "kharn-deep"
   ],
   "places": [
    {
     "path": "concordia-major/iron-anvil/kharos-sys/kharos-forge",
     "label": "Kharos Forge"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Territorial year-round near rich ore.",
   "desc": "Armored ore-eaters with hydraulic crusher claws.",
   "behavior": "Territorial grazer",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Armored ore-eaters with hydraulic crusher claws.",
   "abilities": [
    "Crusher claws",
    "heavy armor"
   ],
   "weaknesses": [
    "Target joints",
    "heavy lance fire"
   ],
   "threat": "Ignores light small arms.",
   "threatLevel": 2,
   "party": "Squad of 4–6 (C–B)",
   "ships": "Gunship or corvette",
   "drops": [
    {
     "name": "Star-iron carapace",
     "valueAc": 14000,
     "valueLabel": "14,000 AC"
    }
   ],
   "bounty": [
    6000,
    18000
   ],
   "lore": "Armored ore-eaters with hydraulic crusher claws. Recorded in the Hunters' Lodge rolls as a C-rank threat of the Forge Belts.",
   "variants": [
    "Forge Slag-Crab"
   ],
   "img": "assets/monsters/slag-crab.webp?v=3",
   "art": true,
   "habitatGroups": [
    "wrecks",
    "belts",
    "worlds"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "pulse-eel",
   "name": "Pulse-Eel",
   "canon": true,
   "cls": "void-fauna",
   "rank": "B",
   "size": "50 m",
   "sizeM": 50,
   "appearance": "A 50 m bio-electric serpent with glowing conductive stripes.",
   "habitat": "Gas-Giant Orbits",
   "biomes": [
    "Gas-giant orbits",
    "Storm bands",
    "Moon orbits"
   ],
   "galaxies": [
    "thalassar-deep",
    "gilded-expanse",
    "veyra-marches"
   ],
   "places": [
    {
     "path": "thalassar-deep",
     "label": "Thalassar Deep"
    }
   ],
   "months": [
    7,
    8
   ],
   "when": "Rises from gas-giant storms during Flux Storm season.",
   "desc": "Bio-electric serpents coiling around corvettes to drain power.",
   "behavior": "Constrictor",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Bio-electric serpents coiling around corvettes to drain power.",
   "abilities": [
    "EMP constriction"
   ],
   "weaknesses": [
    "Insulated hulls",
    "ranged fire"
   ],
   "threat": "EMP-locks shields.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [
    {
     "name": "High-volt organ",
     "valueAc": 32000,
     "valueLabel": "32,000 AC"
    }
   ],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Bio-electric serpents coiling around corvettes to drain power. Recorded in the Hunters' Lodge rolls as a B-rank threat of the Gas-Giant Orbits.",
   "variants": [
    "Storm Pulse-Eel"
   ],
   "img": "assets/monsters/pulse-eel.webp",
   "art": true,
   "habitatGroups": [
    "stellar",
    "worlds"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "gloom-mantis",
   "name": "Gloom-Mantis",
   "canon": true,
   "cls": "void-fauna",
   "rank": "B",
   "size": "30 m",
   "sizeM": 30,
   "appearance": "A 30 m mantis with sensor-invisible stealth chitin and long blade limbs.",
   "habitat": "Umbral Veil Edge",
   "biomes": [
    "Dark dust",
    "Umbral Veil edge",
    "Shadow clouds"
   ],
   "galaxies": [
    "umbral-veil",
    "umbral-deep"
   ],
   "places": [
    {
     "path": "umbral-veil/shadow-core/vespera-sys/vespera-sanctum",
     "label": "Vespera Sanctum"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Hunts in the Long Dark when dust is coldest.",
   "desc": "Sensor-invisible ambush blades lurking in dark dust.",
   "behavior": "Stealth slasher",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Sensor-invisible ambush blades lurking in dark dust.",
   "abilities": [
    "Stealth ambush",
    "blade strike"
   ],
   "weaknesses": [
    "Gravimetric sensors",
    "area denial"
   ],
   "threat": "Bisects patrol craft.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [
    {
     "name": "Stealth chitin",
     "valueAc": 48000,
     "valueLabel": "48,000 AC"
    }
   ],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Sensor-invisible ambush blades lurking in dark dust. Recorded in the Hunters' Lodge rolls as a B-rank threat of the Umbral Veil Edge.",
   "variants": [
    "Gloom-Mantis Queen"
   ],
   "img": "assets/monsters/gloom-mantis.webp?v=3",
   "art": true,
   "habitatGroups": [
    "nebulae"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "pyre-raptor",
   "name": "Pyre-Raptor",
   "canon": true,
   "cls": "planetary",
   "rank": "B",
   "size": "24 m",
   "sizeM": 24,
   "appearance": "A 24 m flaming avian with burning plumage and heat-hardened talons.",
   "habitat": "Volcanic Moons",
   "biomes": [
    "Volcanic moons",
    "Upper atmosphere",
    "Lava skies"
   ],
   "galaxies": [
    "pyre-vyrm",
    "ember-wyrm"
   ],
   "places": [
    {
     "path": "ember-wyrm",
     "label": "Ember-Wyrm Reach"
    }
   ],
   "months": [
    1,
    2,
    7,
    8
   ],
   "when": "Dive seasons follow volcanic activity.",
   "desc": "Flaming avian packs diving from upper atmosphere.",
   "behavior": "High-G dive pack",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Flaming avian packs diving from upper atmosphere.",
   "abilities": [
    "High-G dive bombing"
   ],
   "weaknesses": [
    "Intercept before dive",
    "cryo flak"
   ],
   "threat": "Melts thruster bells.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [
    {
     "name": "Thermal plume",
     "valueAc": 38000,
     "valueLabel": "38,000 AC"
    }
   ],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Flaming avian packs diving from upper atmosphere. Recorded in the Hunters' Lodge rolls as a B-rank threat of the Volcanic Moons.",
   "variants": [
    "Crucible Pyre-Raptor"
   ],
   "img": "assets/monsters/pyre-raptor.webp?v=3",
   "art": true,
   "habitatGroups": [
    "worlds"
   ],
   "seasons": [
    "corona-bloom",
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "star-scorpion",
   "name": "Star-Scorpion",
   "canon": true,
   "cls": "planetary",
   "rank": "B",
   "size": "65 m",
   "sizeM": 65,
   "appearance": "A 65 m asteroid-dweller with a rail-velocity venom stinger.",
   "habitat": "Shattered Belt",
   "biomes": [
    "Asteroid belts",
    "Shattered Belt",
    "Burrows"
   ],
   "galaxies": [
    "liberon-drift"
   ],
   "places": [
    {
     "path": "liberon-drift/shattered-belt/salis-iv/salt-star-mines",
     "label": "Salt-Star Mines"
    }
   ],
   "months": [
    4,
    5,
    6
   ],
   "when": "Emerges from burrows in Months 4–6.",
   "desc": "Asteroid-dwellers firing rail-velocity venom stingers.",
   "behavior": "Burrow sniper",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Asteroid-dwellers firing rail-velocity venom stingers.",
   "abilities": [
    "Rail stinger",
    "burrow ambush"
   ],
   "weaknesses": [
    "Scan burrows",
    "heavy shields"
   ],
   "threat": "Pierces frigate plating.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [
    {
     "name": "Venom-flux stinger",
     "valueAc": 55000,
     "valueLabel": "55,000 AC"
    }
   ],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Asteroid-dwellers firing rail-velocity venom stingers. Recorded in the Hunters' Lodge rolls as a B-rank threat of the Shattered Belt.",
   "variants": [
    "Shattered Star-Scorpion"
   ],
   "img": "assets/monsters/star-scorpion.webp?v=3",
   "art": true,
   "habitatGroups": [
    "belts",
    "worlds"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration"
   ]
  },
  {
   "id": "rift-maw-shark",
   "name": "Rift-Maw Shark",
   "canon": true,
   "cls": "void-fauna",
   "rank": "A",
   "size": "110 m",
   "sizeM": 110,
   "appearance": "A 110 m spatial predator with a rift-toothed maw that bites through fold-bubbles.",
   "habitat": "Jump-Lane Edges",
   "biomes": [
    "Jump-lane edges",
    "Fold corridors",
    "Gate approaches"
   ],
   "galaxies": [
    "veridian-spire",
    "null-lattice-rim",
    "gilded-expanse"
   ],
   "places": [
    {
     "path": "veridian-spire/toll-gate-spine/nexus-sys/nexus-prime",
     "label": "Nexus Prime"
    }
   ],
   "months": [
    3,
    4,
    9,
    10
   ],
   "when": "Patrols jump-lane edges during Lattice Calm months.",
   "desc": "Spatial predators that bite straight through fold-bubbles.",
   "behavior": "Apex intercept hunter",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Spatial predators that bite straight through fold-bubbles.",
   "abilities": [
    "Fold-bubble bite",
    "jump interception"
   ],
   "weaknesses": [
    "Escorted jumps",
    "rift anchors"
   ],
   "threat": "Drags ships out of jumps.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Rift-tooth & A-Core",
     "valueAc": 120000,
     "valueLabel": "120,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Spatial predators that bite straight through fold-bubbles. Recorded in the Hunters' Lodge rolls as a A-rank threat of the Jump-Lane Edges.",
   "variants": [
    "Rift-Maw Elder"
   ],
   "img": "assets/monsters/rift-maw-shark.webp",
   "art": true,
   "habitatGroups": [
    "lanes"
   ],
   "seasons": [
    "lattice-calm",
    "long-dark"
   ]
  },
  {
   "id": "frost-wraith",
   "name": "Frost-Wraith",
   "canon": true,
   "cls": "anomaly",
   "rank": "A",
   "size": "80 m",
   "sizeM": 80,
   "appearance": "An 80 m cryo-gas entity with a pale absolute-zero core.",
   "habitat": "Cometary Halos",
   "biomes": [
    "Cometary halos",
    "Outer system ice",
    "Cold voids"
   ],
   "galaxies": [
    "thalassar-deep",
    "null-expanse",
    "umbral-deep"
   ],
   "places": [
    {
     "path": "thalassar-deep",
     "label": "Thalassar Deep"
    }
   ],
   "months": [
    9,
    10,
    11
   ],
   "when": "Drifts inward with comets in the Long Dark.",
   "desc": "Cryo-gas entities that flash-freeze entire crew decks.",
   "behavior": "Phase-drifter",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Cryo-gas entities that flash-freeze entire crew decks.",
   "abilities": [
    "Flash freeze",
    "ignores kinetics"
   ],
   "weaknesses": [
    "Thermal weapons",
    "heated hulls"
   ],
   "threat": "Ignores kinetic shells.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Absolute-zero core",
     "valueAc": 145000,
     "valueLabel": "145,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Cryo-gas entities that flash-freeze entire crew decks. Recorded in the Hunters' Lodge rolls as a A-rank threat of the Cometary Halos.",
   "variants": [
    "Halo Frost-Wraith"
   ],
   "img": "assets/monsters/frost-wraith.webp",
   "art": true,
   "habitatGroups": [
    "belts",
    "deep"
   ],
   "seasons": [
    "long-dark",
    "brood-tide"
   ]
  },
  {
   "id": "aegis-beetle",
   "name": "Aegis-Beetle",
   "canon": true,
   "cls": "precursor",
   "rank": "A",
   "size": "90 m",
   "sizeM": 90,
   "appearance": "A 90 m living tank-bug projecting a natural Flux dome.",
   "habitat": "Frontier Ruins",
   "biomes": [
    "Frontier ruins",
    "Precursor sites",
    "Ruined colonies"
   ],
   "galaxies": [
    "aurelia-march",
    "veyra-marches",
    "null-lattice-rim"
   ],
   "places": [
    {
     "path": "aurelia-march",
     "label": "Aurelia March"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Guards ruins year-round; dome brightens during Flux storms.",
   "desc": "Living tank-bugs projecting natural Flux domes.",
   "behavior": "Siege juggernaut",
   "diet": "Draws power from Precursor structures; rarely feeds in a biological sense.",
   "ecology": "Living tank-bugs projecting natural Flux domes.",
   "abilities": [
    "Flux dome",
    "siege armor"
   ],
   "weaknesses": [
    "Focused Lance fire",
    "dome overload"
   ],
   "threat": "Needs focused Lance fire.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Shield-carapace",
     "valueAc": 165000,
     "valueLabel": "165,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Living tank-bugs projecting natural Flux domes. Recorded in the Hunters' Lodge rolls as a A-rank threat of the Frontier Ruins.",
   "variants": [
    "Ruin Aegis-Beetle"
   ],
   "img": "assets/monsters/aegis-beetle.webp",
   "art": true,
   "habitatGroups": [
    "ruins",
    "deep"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "siren-jelly",
   "name": "Siren-Jelly",
   "canon": true,
   "cls": "void-fauna",
   "rank": "A",
   "size": "180 m",
   "sizeM": 180,
   "appearance": "A 180 m psionic medusa with a glowing bell that broadcasts hypnotic signals.",
   "habitat": "Deep Trade Lanes",
   "biomes": [
    "Deep trade lanes",
    "Open void",
    "Distress corridors"
   ],
   "galaxies": [
    "gilded-expanse",
    "umbral-veil"
   ],
   "places": [
    {
     "path": "gilded-expanse",
     "label": "Gilded Expanse"
    }
   ],
   "months": [
    5,
    6,
    7
   ],
   "when": "Follows trade convoys during the Drift Migration.",
   "desc": "Psionic medusae broadcasting hypnotic distress signals.",
   "behavior": "Psionic trapper",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Psionic medusae broadcasting hypnotic distress signals.",
   "abilities": [
    "Psionic distress lure",
    "mind-fog"
   ],
   "weaknesses": [
    "Psionic dampers",
    "automated helm"
   ],
   "threat": "Induces crew mind-fog.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Psionic bell",
     "valueAc": 190000,
     "valueLabel": "190,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Psionic medusae broadcasting hypnotic distress signals. Recorded in the Hunters' Lodge rolls as a A-rank threat of the Deep Trade Lanes.",
   "variants": [
    "Choir Siren-Jelly"
   ],
   "img": "assets/monsters/siren-jelly.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "deep"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "gravity-manta",
   "name": "Gravity-Manta",
   "canon": true,
   "cls": "leviathan",
   "rank": "Unit",
   "size": "900 m",
   "sizeM": 900,
   "appearance": "A 900 m flat leviathan with a dark blue-black body traced by glowing cyan lines, warping space around its wings.",
   "habitat": "Neutron-Star Rims",
   "biomes": [
    "Neutron-star rims",
    "Gravity wells",
    "Pulsar fields"
   ],
   "galaxies": [
    "null-lattice-rim",
    "null-expanse"
   ],
   "places": [
    {
     "path": "null-lattice-rim/logic-array/zero-point/zero-point-array",
     "label": "Zero-Point Array"
    }
   ],
   "months": [
    7,
    8
   ],
   "when": "Circles neutron stars during Flux Storm season.",
   "desc": "Flat leviathans bending local gravity wells around cruisers.",
   "behavior": "Gravity crusher",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Flat leviathans bending local gravity wells around cruisers.",
   "abilities": [
    "Gravity crush",
    "orbital slam"
   ],
   "weaknesses": [
    "Stay outside the well",
    "long-range fire"
   ],
   "threat": "Slams ships into moons.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Grav-organ & Unit Core",
     "valueAc": 2400000,
     "valueLabel": "2,400,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Flat leviathans bending local gravity wells around cruisers. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Neutron-Star Rims.",
   "variants": [
    "Pulsar Gravity-Manta"
   ],
   "img": "assets/monsters/gravity-manta.webp",
   "art": true,
   "habitatGroups": [
    "stellar",
    "worlds"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "solar-hydra",
   "name": "Solar-Hydra",
   "canon": true,
   "cls": "anomaly",
   "rank": "Unit",
   "size": "1.5 km",
   "sizeM": 1500,
   "appearance": "A 1.5 km five-necked plasma beast of molten gold and white fire.",
   "habitat": "Inner Solar Coronas",
   "biomes": [
    "Inner solar coronas",
    "Stellar surfaces"
   ],
   "galaxies": [
    "solis-aurelia",
    "dawnspire",
    "ember-wyrm"
   ],
   "places": [
    {
     "path": "solis-aurelia/solar-crown/solis-prime/aurelion",
     "label": "Aurelion"
    }
   ],
   "months": [
    1,
    2
   ],
   "when": "Rises from coronas during the Corona Bloom.",
   "desc": "Five-necked plasma beasts regenerating heads in starlight.",
   "behavior": "Apex territorial",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Five-necked plasma beasts regenerating heads in starlight.",
   "abilities": [
    "Head regeneration",
    "plasma breath"
   ],
   "weaknesses": [
    "Destroy the core while all heads are down"
   ],
   "threat": "Must destroy core simultaneously.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Corona-scales & Core",
     "valueAc": 3800000,
     "valueLabel": "3,800,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Five-necked plasma beasts regenerating heads in starlight. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Inner Solar Coronas.",
   "variants": [
    "Corona Solar-Hydra"
   ],
   "img": "assets/monsters/solar-hydra.webp",
   "art": true,
   "habitatGroups": [
    "stellar"
   ],
   "seasons": [
    "corona-bloom"
   ]
  },
  {
   "id": "void-gargoyle",
   "name": "Void-Gargoyle",
   "canon": true,
   "cls": "mechanical",
   "rank": "Unit",
   "size": "600 m",
   "sizeM": 600,
   "appearance": "A 600 m gargoyle of black volcanic glass with huge bat-like wings and glowing crimson eyes.",
   "habitat": "Graveyard of Stars",
   "biomes": [
    "Ship graveyards",
    "Dead dreadnoughts",
    "Wreck fields"
   ],
   "galaxies": [
    "pyre-vyrm"
   ],
   "places": [
    {
     "path": "pyre-vyrm/ashen-rift/twin-flame-wreckage/graveyard-of-stars",
     "label": "Graveyard of Stars"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Stirs from wrecks during the Long Dark.",
   "desc": "Obsidian-winged ambushers perching on dead dreadnoughts.",
   "behavior": "Wreck-ambusher",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Obsidian-winged ambushers perching on dead dreadnoughts.",
   "abilities": [
    "Wreck ambush",
    "obsidian claws"
   ],
   "weaknesses": [
    "Thermal scans",
    "don't board dark wrecks"
   ],
   "threat": "Tears apart salvage fleets.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Void-stone heart",
     "valueAc": 2900000,
     "valueLabel": "2,900,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Obsidian-winged ambushers perching on dead dreadnoughts. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Graveyard of Stars.",
   "variants": [
    "Grave Void-Gargoyle"
   ],
   "img": "assets/monsters/void-gargoyle.webp",
   "art": true,
   "habitatGroups": [
    "wrecks"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "chrono-spider",
   "name": "Chrono-Spider",
   "canon": true,
   "cls": "precursor",
   "rank": "Unit",
   "size": "400 m",
   "sizeM": 400,
   "appearance": "A 400 m spider with a dark crystalline body and eight angular legs, weaving stasis webs that slow time.",
   "habitat": "Precursor Ruins",
   "biomes": [
    "Precursor ruins",
    "Dead gates",
    "Ancient corridors"
   ],
   "galaxies": [
    "null-lattice-rim"
   ],
   "places": [
    {
     "path": "null-lattice-rim/dead-gate-margin/terminus-0/the-silent-gate",
     "label": "The Silent Gate"
    }
   ],
   "months": [
    6,
    12
   ],
   "when": "Active when Precursor sites resonate.",
   "desc": "Arachnids weaving time-slowing stasis webs across corridors.",
   "behavior": "Web-trapper",
   "diet": "Draws power from Precursor structures; rarely feeds in a biological sense.",
   "ecology": "Arachnids weaving time-slowing stasis webs across corridors.",
   "abilities": [
    "Stasis web",
    "time slow"
   ],
   "weaknesses": [
    "Burn webs with plasma",
    "ranged assault"
   ],
   "threat": "Freezes entire squadrons.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Stasis silk & Chronite",
     "valueAc": 5200000,
     "valueLabel": "5,200,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Arachnids weaving time-slowing stasis webs across corridors. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Precursor Ruins.",
   "variants": [
    "Gate Chrono-Spider"
   ],
   "img": "assets/monsters/chrono-spider.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "ruins"
   ],
   "seasons": [
    "drift-migration",
    "brood-tide"
   ]
  },
  {
   "id": "plasma-leviathan-juvenile",
   "name": "Plasma-Leviathan Juvenile",
   "canon": true,
   "cls": "leviathan",
   "rank": "Unit",
   "size": "2 km",
   "sizeM": 2000,
   "appearance": "A 2 km young whale-like predator with deep blue scales glowing with orange plasma veins and a blazing toothy maw.",
   "habitat": "The Maw",
   "biomes": [
    "The Maw",
    "Brood lanes",
    "Escort routes"
   ],
   "galaxies": [
    "wildreach-expanse"
   ],
   "places": [
    {
     "path": "wildreach-expanse/maw-border/maw-core/the-maw",
     "label": "The Maw"
    }
   ],
   "months": [
    11,
    12
   ],
   "when": "Leaves the Maw during the Brood Tide.",
   "desc": "Immature star-whale predator hunting cruiser escorts.",
   "behavior": "Aggressive hunter",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Immature star-whale predator hunting cruiser escorts.",
   "abilities": [
    "Plasma bite",
    "parent summons"
   ],
   "weaknesses": [
    "Kill quickly before adults arrive"
   ],
   "threat": "May summon Sector/Planet parent.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Plasma-core",
     "valueAc": 4100000,
     "valueLabel": "4,100,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Immature star-whale predator hunting cruiser escorts. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the The Maw.",
   "variants": [
    "Plasma-Leviathan Adult (Sector/Planet)"
   ],
   "img": "assets/monsters/plasma-leviathan-juvenile.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "maw"
   ],
   "seasons": [
    "brood-tide"
   ]
  },
  {
   "id": "iron-leech-matriarch",
   "name": "Iron-Leech Matriarch",
   "canon": true,
   "cls": "parasite",
   "rank": "Unit",
   "size": "1.1 km",
   "sizeM": 1100,
   "appearance": "A 1.1 km segmented metallic leech queen with an iron-grey armored body and a circular sucker mouth.",
   "habitat": "Mining Systems",
   "biomes": [
    "Mining systems",
    "Orbital stations",
    "Mine hulls"
   ],
   "galaxies": [
    "liberon-drift",
    "kharn-deep"
   ],
   "places": [
    {
     "path": "liberon-drift/shattered-belt/salis-iv/salt-star-mines",
     "label": "Salt-Star Mines"
    }
   ],
   "months": [
    3,
    9
   ],
   "when": "Breeds twice a year, in Months 3 and 9.",
   "desc": "Metallic hive-queen commanding thousands of Hull-Mites.",
   "behavior": "Swarm commander",
   "diet": "Siphons heat, power or coolant from ships and stations.",
   "ecology": "Metallic hive-queen commanding thousands of Hull-Mites.",
   "abilities": [
    "Swarm command",
    "station consumption"
   ],
   "weaknesses": [
    "Kill the queen to scatter mites"
   ],
   "threat": "Consumes orbital stations.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Queen-core",
     "valueAc": 2100000,
     "valueLabel": "2,100,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Metallic hive-queen commanding thousands of Hull-Mites. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Mining Systems.",
   "variants": [
    "Iron-Leech Queen Consort"
   ],
   "img": "assets/monsters/iron-leech-matriarch.webp",
   "art": true,
   "habitatGroups": [
    "docks",
    "stellar",
    "belts"
   ],
   "seasons": [
    "lattice-calm",
    "long-dark"
   ]
  },
  {
   "id": "umbral-stalker-alpha",
   "name": "Umbral-Stalker Alpha",
   "canon": true,
   "cls": "void-fauna",
   "rank": "Unit",
   "size": "800 m",
   "sizeM": 800,
   "appearance": "An 800 m spectral wolf of living darkness and dark-matter smoke, with glowing violet eyes.",
   "habitat": "Umbral Veil",
   "biomes": [
    "Umbral Veil",
    "Dark dust",
    "Shadow lanes"
   ],
   "galaxies": [
    "umbral-veil",
    "umbral-deep"
   ],
   "places": [
    {
     "path": "umbral-veil/shadow-core/vespera-sys/vespera-sanctum",
     "label": "Vespera Sanctum"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Hunts during the Long Dark.",
   "desc": "Phase-shifting shadow wolf invisible to Grade V sensors.",
   "behavior": "Stealth apex",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Phase-shifting shadow wolf invisible to Grade V sensors.",
   "abilities": [
    "Phase shift",
    "sensor invisibility"
   ],
   "weaknesses": [
    "Grade VI sensors",
    "Flux-lit traps"
   ],
   "threat": "Ambushes stealth cruisers.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Dark-matter pelt",
     "valueAc": 4600000,
     "valueLabel": "4,600,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Phase-shifting shadow wolf invisible to Grade V sensors. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Umbral Veil.",
   "variants": [
    "Umbral Pack Alpha"
   ],
   "img": "assets/monsters/umbral-stalker-alpha.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "nebulae"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "star-shell-tortoise",
   "name": "Star-Shell Tortoise",
   "canon": true,
   "cls": "leviathan",
   "rank": "Unit",
   "size": "2.5 km",
   "sizeM": 2500,
   "appearance": "A 2.5 km tortoise whose domed shell looks like a cratered asteroid, with a Flux-breath cannon.",
   "habitat": "Asteroid Fields",
   "biomes": [
    "Asteroid fields",
    "Drift belts",
    "Mining lanes"
   ],
   "galaxies": [
    "liberon-drift",
    "kharn-deep",
    "howling-drift"
   ],
   "places": [
    {
     "path": "liberon-drift/shattered-belt/salis-iv/salt-star-mines",
     "label": "Salt-Star Mines"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Sleeps disguised as an asteroid for years; wakes when mined.",
   "desc": "Asteroid-disguised titan armed with a Flux-breath cannon.",
   "behavior": "Mobile fortress",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Asteroid-disguised titan armed with a Flux-breath cannon.",
   "abilities": [
    "Flux breath",
    "fortress shell"
   ],
   "weaknesses": [
    "Scan for life signs before mining",
    "strike the head"
   ],
   "threat": "Nearly indestructible shell.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Bastion-shell alloy",
     "valueAc": 3500000,
     "valueLabel": "3,500,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Asteroid-disguised titan armed with a Flux-breath cannon. Recorded in the Hunters' Lodge rolls as a Unit-rank threat of the Asteroid Fields.",
   "variants": [
    "Bastion Star-Shell"
   ],
   "img": "assets/monsters/star-shell-tortoise.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "belts"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "dock-sprite",
   "name": "Dock-Sprite",
   "canon": false,
   "cls": "mechanical",
   "rank": "F",
   "size": "0.6 m",
   "sizeM": 0.6,
   "appearance": "A palm-sized maintenance drone gone feral, with a cracked optic and two sparking manipulator arms.",
   "habitat": "Abandoned docks",
   "biomes": [
    "Abandoned docks",
    "Service shafts"
   ],
   "galaxies": [
    "liberon-drift",
    "concordia-major"
   ],
   "places": [
    {
     "path": "liberon-drift/silver-frontier/iron-reach/bastion-7",
     "label": "Bastion-7"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Wanders derelict docks year-round, following power signatures.",
   "desc": "Rogue maintenance unit that 'repairs' ships by welding hatches shut.",
   "behavior": "Rogue maintenance unit that 'repairs' ships by welding hatches shut.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Rogue maintenance unit that 'repairs' ships by welding hatches shut.",
   "abilities": [
    "Weld ambush",
    "spark discharge"
   ],
   "weaknesses": [
    "EMP pulse",
    "manual override"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [
    {
     "name": "Servo core",
     "valueAc": 90,
     "valueLabel": "90 AC"
    }
   ],
   "bounty": [
    200,
    800
   ],
   "lore": "Dock crews on Bastion-7 pay children to catch them in nets.",
   "variants": [
    "Janitor Sprite"
   ],
   "img": "assets/monsters/dock-sprite.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks",
    "belts"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "sump-slug",
   "name": "Sump-Slug",
   "canon": false,
   "cls": "parasite",
   "rank": "F",
   "size": "0.8 m",
   "sizeM": 0.8,
   "appearance": "A translucent grey slug that feeds on coolant sludge.",
   "habitat": "Coolant sumps",
   "biomes": [
    "Coolant sumps",
    "Under-levels"
   ],
   "galaxies": [
    "andaris",
    "umbral-veil"
   ],
   "places": [
    {
     "path": "andaris/amber-drift/redline-sys/redline-docks",
     "label": "Redline Docks"
    }
   ],
   "months": [
    9,
    10,
    11
   ],
   "when": "Breeds in cold sumps during the Long Dark.",
   "desc": "Coolant parasite that clogs recycler lines.",
   "behavior": "Coolant parasite that clogs recycler lines.",
   "diet": "Siphons heat, power or coolant from ships and stations.",
   "ecology": "Coolant parasite that clogs recycler lines.",
   "abilities": [
    "Coolant contamination"
   ],
   "weaknesses": [
    "Flush lines with solvent"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [
    {
     "name": "Sludge pearl",
     "valueAc": 140,
     "valueLabel": "140 AC"
    }
   ],
   "bounty": [
    200,
    800
   ],
   "lore": "Redline mechanics call them 'sump pearls' when harvested.",
   "variants": [
    "Glow Sump-Slug"
   ],
   "img": "assets/monsters/sump-slug.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks"
   ],
   "seasons": [
    "long-dark",
    "brood-tide"
   ]
  },
  {
   "id": "pollen-wisp",
   "name": "Pollen-Wisp",
   "canon": false,
   "cls": "planetary",
   "rank": "F",
   "size": "0.3 m",
   "sizeM": 0.3,
   "appearance": "A drifting seed-light shed by Star-Lotus groves, glowing gold.",
   "habitat": "Garden worlds",
   "biomes": [
    "Garden worlds",
    "Canopy orbits"
   ],
   "galaxies": [
    "veridian-spire",
    "sylvaeth-canopy"
   ],
   "places": [
    {
     "path": "veridian-spire/heartwood-arm/elaria-sys/elarion-bloom",
     "label": "Elarion Bloom"
    }
   ],
   "months": [
    4,
    5
   ],
   "when": "Blooms with the Star-Lotus in Months 4–5.",
   "desc": "Harmless alone, but swarms clog filters and dazzle pilots.",
   "behavior": "Harmless alone, but swarms clog filters and dazzle pilots.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Harmless alone, but swarms clog filters and dazzle pilots.",
   "abilities": [
    "Filter clogging",
    "glare"
   ],
   "weaknesses": [
    "Polarized canopies"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [
    {
     "name": "Wisp pollen",
     "valueAc": 160,
     "valueLabel": "160 AC"
    }
   ],
   "bounty": [
    200,
    800
   ],
   "lore": "Sylvaran children gather them in glass lanterns.",
   "variants": [
    "Bloom Pollen-Wisp"
   ],
   "img": "assets/monsters/pollen-wisp.webp?v=3",
   "art": true,
   "habitatGroups": [
    "stellar",
    "worlds"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration"
   ]
  },
  {
   "id": "beacon-crab",
   "name": "Beacon-Crab",
   "canon": false,
   "cls": "parasite",
   "rank": "F",
   "size": "0.7 m",
   "sizeM": 0.7,
   "appearance": "A small crab with a shell shaped like a navigation lamp.",
   "habitat": "Beacon buoys",
   "biomes": [
    "Beacon buoys",
    "Nav markers"
   ],
   "galaxies": [
    "gilded-expanse",
    "veridian-spire"
   ],
   "places": [
    {
     "path": "veridian-spire/toll-gate-spine/nexus-sys/nexus-prime",
     "label": "Nexus Prime"
    }
   ],
   "months": [
    3,
    4,
    9,
    10
   ],
   "when": "Clings to buoys during Lattice Calm.",
   "desc": "Mimics beacon lights and pinches cable bundles.",
   "behavior": "Mimics beacon lights and pinches cable bundles.",
   "diet": "Siphons heat, power or coolant from ships and stations.",
   "ecology": "Mimics beacon lights and pinches cable bundles.",
   "abilities": [
    "False beacon",
    "cable damage"
   ],
   "weaknesses": [
    "Beacon code checks"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [
    {
     "name": "Lamp shell",
     "valueAc": 200,
     "valueLabel": "200 AC"
    }
   ],
   "bounty": [
    200,
    800
   ],
   "lore": "Pathfinder beacon-layers log them on every third buoy.",
   "variants": [
    "Twin Beacon-Crab"
   ],
   "img": "assets/monsters/beacon-crab.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks",
    "lanes"
   ],
   "seasons": [
    "lattice-calm",
    "long-dark"
   ]
  },
  {
   "id": "ash-newt",
   "name": "Ash-Newt",
   "canon": false,
   "cls": "planetary",
   "rank": "F",
   "size": "1.2 m",
   "sizeM": 1.2,
   "appearance": "A small lava newt with ember-orange skin.",
   "habitat": "Lava tubes",
   "biomes": [
    "Lava tubes",
    "Forge vents"
   ],
   "galaxies": [
    "pyre-vyrm",
    "ember-wyrm"
   ],
   "places": [
    {
     "path": "ember-wyrm",
     "label": "Ember-Wyrm Reach"
    }
   ],
   "months": [
    1,
    2
   ],
   "when": "Emerges during volcanic warm spells.",
   "desc": "Nips at heat sinks and steals warm components.",
   "behavior": "Nips at heat sinks and steals warm components.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Nips at heat sinks and steals warm components.",
   "abilities": [
    "Heat bite"
   ],
   "weaknesses": [
    "Cryo spray"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "1–2 hunters (F–E)",
   "ships": "Personal skiff",
   "drops": [
    {
     "name": "Ember gland",
     "valueAc": 210,
     "valueLabel": "210 AC"
    }
   ],
   "bounty": [
    200,
    800
   ],
   "lore": "Vyrm hatchlings keep them as pets.",
   "variants": [
    "Crucible Ash-Newt"
   ],
   "img": "assets/monsters/ash-newt.webp?v=3",
   "art": true,
   "habitatGroups": [
    "worlds"
   ],
   "seasons": [
    "corona-bloom"
   ]
  },
  {
   "id": "ice-tick",
   "name": "Ice-Tick",
   "canon": false,
   "cls": "parasite",
   "rank": "E",
   "size": "1.4 m",
   "sizeM": 1.4,
   "appearance": "A pale tick with frost-rimed legs.",
   "habitat": "Ice worlds",
   "biomes": [
    "Ice worlds",
    "Comet crusts"
   ],
   "galaxies": [
    "thalassar-deep",
    "null-expanse"
   ],
   "places": [
    {
     "path": "thalassar-deep",
     "label": "Thalassar Deep"
    }
   ],
   "months": [
    9,
    10,
    11
   ],
   "when": "Active in cold months on ice crusts.",
   "desc": "Burrows into EVA suit seals.",
   "behavior": "Burrows into EVA suit seals.",
   "diet": "Siphons heat, power or coolant from ships and stations.",
   "ecology": "Burrows into EVA suit seals.",
   "abilities": [
    "Seal breach"
   ],
   "weaknesses": [
    "Heated suits"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "2 hunters (E–D)",
   "ships": "Personal skiff or gunship",
   "drops": [
    {
     "name": "Frost sac",
     "valueAc": 520,
     "valueLabel": "520 AC"
    }
   ],
   "bounty": [
    600,
    2000
   ],
   "lore": "Ice miners on Thalassar Deep check seals twice.",
   "variants": [
    "Comet Ice-Tick"
   ],
   "img": "assets/monsters/ice-tick.webp?v=3",
   "art": true,
   "habitatGroups": [
    "belts",
    "worlds"
   ],
   "seasons": [
    "long-dark",
    "brood-tide"
   ]
  },
  {
   "id": "glass-cricket",
   "name": "Glass-Cricket",
   "canon": false,
   "cls": "planetary",
   "rank": "E",
   "size": "1.8 m",
   "sizeM": 1.8,
   "appearance": "A crystalline cricket whose legs ring like glass.",
   "habitat": "Crystal fields",
   "biomes": [
    "Crystal fields",
    "Glass deserts"
   ],
   "galaxies": [
    "sylvaeth-canopy",
    "kharn-deep"
   ],
   "places": [
    {
     "path": "sylvaeth-canopy",
     "label": "Sylvaeth Canopy"
    }
   ],
   "months": [
    6,
    7
   ],
   "when": "Sings during resonance season.",
   "desc": "Sonic chirps crack visors.",
   "behavior": "Sonic chirps crack visors.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Sonic chirps crack visors.",
   "abilities": [
    "Sonic chirp"
   ],
   "weaknesses": [
    "Dampening foam"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "2 hunters (E–D)",
   "ships": "Personal skiff or gunship",
   "drops": [
    {
     "name": "Resonant leg",
     "valueAc": 640,
     "valueLabel": "640 AC"
    }
   ],
   "bounty": [
    600,
    2000
   ],
   "lore": "Crystal harvesters wear ear dampers.",
   "variants": [
    "Choir Glass-Cricket"
   ],
   "img": "assets/monsters/glass-cricket.webp?v=3",
   "art": true,
   "habitatGroups": [
    "belts",
    "worlds"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "conduit-eel-juvenile",
   "name": "Conduit-Eel juvenile",
   "canon": false,
   "cls": "mechanical",
   "rank": "E",
   "size": "2.2 m",
   "sizeM": 2.2,
   "appearance": "A thin metallic eel with blue conductive stripes.",
   "habitat": "Power grids",
   "biomes": [
    "Power grids",
    "Station conduits"
   ],
   "galaxies": [
    "concordia-major",
    "null-expanse"
   ],
   "places": [
    {
     "path": "concordia-major/civic-core/sophia-sys/scholarium-prime",
     "label": "Scholarium Prime"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Follows live current year-round.",
   "desc": "Drains station power and shocks technicians.",
   "behavior": "Drains station power and shocks technicians.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Drains station power and shocks technicians.",
   "abilities": [
    "Power drain"
   ],
   "weaknesses": [
    "Cut current"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "2 hunters (E–D)",
   "ships": "Personal skiff or gunship",
   "drops": [
    {
     "name": "Conductive scale",
     "valueAc": 760,
     "valueLabel": "760 AC"
    }
   ],
   "bounty": [
    600,
    2000
   ],
   "lore": "Scholarium students study them in sealed tanks.",
   "variants": [
    "Grid Conduit-Eel"
   ],
   "img": "assets/monsters/conduit-eel-juvenile.webp?v=3",
   "art": true,
   "habitatGroups": [
    "docks"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "mirror-crab",
   "name": "Mirror-Crab",
   "canon": false,
   "cls": "void-fauna",
   "rank": "E",
   "size": "2.6 m",
   "sizeM": 2.6,
   "appearance": "A crab with mirror-bright shell plates.",
   "habitat": "Debris fields",
   "biomes": [
    "Debris fields",
    "Reflective rings"
   ],
   "galaxies": [
    "andaris",
    "gilded-expanse"
   ],
   "places": [
    {
     "path": "andaris/crimson-veil/kessar-system/halcyon-ring",
     "label": "Halcyon Ring"
    }
   ],
   "months": [
    4,
    5,
    6
   ],
   "when": "Gathers where sunlight reflects off debris.",
   "desc": "Blinds pilots with reflected beams.",
   "behavior": "Blinds pilots with reflected beams.",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Blinds pilots with reflected beams.",
   "abilities": [
    "Mirror flash"
   ],
   "weaknesses": [
    "Polarized optics"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "2 hunters (E–D)",
   "ships": "Personal skiff or gunship",
   "drops": [
    {
     "name": "Mirror plate",
     "valueAc": 820,
     "valueLabel": "820 AC"
    }
   ],
   "bounty": [
    600,
    2000
   ],
   "lore": "Racers blame them for glare crashes.",
   "variants": [
    "Halo Mirror-Crab"
   ],
   "img": "assets/monsters/mirror-crab.webp?v=3",
   "art": true,
   "habitatGroups": [
    "belts"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration"
   ]
  },
  {
   "id": "lantern-fish-of-the-void",
   "name": "Lantern-Fish of the Void",
   "canon": false,
   "cls": "void-fauna",
   "rank": "E",
   "size": "3 m",
   "sizeM": 3,
   "appearance": "A deep-void fish with a glowing lure and black scales.",
   "habitat": "Dark nebulae",
   "biomes": [
    "Dark nebulae",
    "Unlit lanes"
   ],
   "galaxies": [
    "umbral-veil",
    "umbral-deep"
   ],
   "places": [
    {
     "path": "umbral-veil/drift-shroud/velvet-3/velvet-station",
     "label": "Velvet Station"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Lures prey during the Long Dark.",
   "desc": "Draws small craft toward rocks with its lure.",
   "behavior": "Draws small craft toward rocks with its lure.",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Draws small craft toward rocks with its lure.",
   "abilities": [
    "Lure light"
   ],
   "weaknesses": [
    "Ignore lone lights"
   ],
   "threat": "Mostly a nuisance, dangerous in numbers.",
   "threatLevel": 1,
   "party": "2 hunters (E–D)",
   "ships": "Personal skiff or gunship",
   "drops": [
    {
     "name": "Lure gland",
     "valueAc": 880,
     "valueLabel": "880 AC"
    }
   ],
   "bounty": [
    600,
    2000
   ],
   "lore": "Smugglers follow them by mistake.",
   "variants": [
    "Deep Lantern-Fish"
   ],
   "img": "assets/monsters/lantern-fish-of-the-void.webp?v=4",
   "art": true,
   "habitatGroups": [
    "lanes",
    "nebulae"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "neon-leech",
   "name": "Neon-Leech",
   "canon": false,
   "cls": "parasite",
   "rank": "D",
   "size": "2 m",
   "sizeM": 2,
   "appearance": "A leech striped with neon pink and cyan.",
   "habitat": "Neon under-levels",
   "biomes": [
    "Neon under-levels",
    "Black markets"
   ],
   "galaxies": [
    "umbral-veil"
   ],
   "places": [
    {
     "path": "umbral-veil/obsidian-rim/nadir-0/port-nadir",
     "label": "Port Nadir"
    }
   ],
   "months": [
    9,
    10,
    11
   ],
   "when": "Thrives in damp under-levels.",
   "desc": "Latches onto power cells in black-market stalls.",
   "behavior": "Latches onto power cells in black-market stalls.",
   "diet": "Siphons heat, power or coolant from ships and stations.",
   "ecology": "Latches onto power cells in black-market stalls.",
   "abilities": [
    "Cell drain"
   ],
   "weaknesses": [
    "Insulated crates"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Neon gland",
     "valueAc": 2600,
     "valueLabel": "2,600 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Port Nadir vendors sell 'leech-proof' cells.",
   "variants": [
    "Market Neon-Leech"
   ],
   "img": "assets/monsters/neon-leech.webp?v=4",
   "art": true,
   "habitatGroups": [
    "docks"
   ],
   "seasons": [
    "long-dark",
    "brood-tide"
   ]
  },
  {
   "id": "grave-wisp",
   "name": "Grave-Wisp",
   "canon": false,
   "cls": "anomaly",
   "rank": "D",
   "size": "6 m",
   "sizeM": 6,
   "appearance": "A pale drifting light that hovers over wrecks.",
   "habitat": "Ship graveyards",
   "biomes": [
    "Ship graveyards",
    "Battlefields"
   ],
   "galaxies": [
    "pyre-vyrm"
   ],
   "places": [
    {
     "path": "pyre-vyrm/ashen-rift/twin-flame-wreckage/graveyard-of-stars",
     "label": "Graveyard of Stars"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Appears over fresh wrecks in the Long Dark.",
   "desc": "Lures salvagers into unstable wrecks.",
   "behavior": "Lures salvagers into unstable wrecks.",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Lures salvagers into unstable wrecks.",
   "abilities": [
    "Wreck lure",
    "cold touch"
   ],
   "weaknesses": [
    "Thermal imaging"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Wisp ash",
     "valueAc": 2900,
     "valueLabel": "2,900 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Ghost Fleet crews leave offerings to them.",
   "variants": [
    "Twin Grave-Wisp"
   ],
   "img": "assets/monsters/grave-wisp.webp?v=4",
   "art": true,
   "habitatGroups": [
    "wrecks"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "amber-jelly",
   "name": "Amber-Jelly",
   "canon": false,
   "cls": "void-fauna",
   "rank": "D",
   "size": "35 m",
   "sizeM": 35,
   "appearance": "An amber-gold jelly with sticky tendrils.",
   "habitat": "Trade lanes",
   "biomes": [
    "Trade lanes",
    "Amber Drift"
   ],
   "galaxies": [
    "andaris"
   ],
   "places": [
    {
     "path": "andaris/amber-drift/redline-sys/redline-docks",
     "label": "Redline Docks"
    }
   ],
   "months": [
    4,
    5,
    6,
    7
   ],
   "when": "Drifts with the migration.",
   "desc": "Sticky tendrils foul drives.",
   "behavior": "Sticky tendrils foul drives.",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Sticky tendrils foul drives.",
   "abilities": [
    "Drive fouling"
   ],
   "weaknesses": [
    "Solvent wash"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Amber resin",
     "valueAc": 3400,
     "valueLabel": "3,400 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Amber Drift is named for their glow.",
   "variants": [
    "Resin Amber-Jelly"
   ],
   "img": "assets/monsters/amber-jelly.webp?v=4",
   "art": true,
   "habitatGroups": [
    "lanes"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "signal-siren",
   "name": "Signal-Siren",
   "canon": false,
   "cls": "mechanical",
   "rank": "D",
   "size": "5 m",
   "sizeM": 5,
   "appearance": "A floating rogue buoy with a speaker mouth and blinking eye.",
   "habitat": "Relay lanes",
   "biomes": [
    "Relay lanes",
    "Dead buoys"
   ],
   "galaxies": [
    "null-lattice-rim",
    "veridian-spire"
   ],
   "places": [
    {
     "path": "null-lattice-rim/logic-array/zero-point/zero-point-array",
     "label": "Zero-Point Array"
    }
   ],
   "months": [
    7,
    8
   ],
   "when": "Broadcasts during Flux storms.",
   "desc": "Rogue buoy AI that mimics distress calls.",
   "behavior": "Rogue buoy AI that mimics distress calls.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Rogue buoy AI that mimics distress calls.",
   "abilities": [
    "False distress"
   ],
   "weaknesses": [
    "Signal authentication"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Logic chip",
     "valueAc": 3600,
     "valueLabel": "3,600 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Lattice Wardens blacklist its frequencies.",
   "variants": [
    "Chorus Signal-Siren"
   ],
   "img": "assets/monsters/signal-siren.webp?v=4",
   "art": true,
   "habitatGroups": [
    "docks",
    "lanes"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "bone-cricket",
   "name": "Bone-Cricket",
   "canon": false,
   "cls": "planetary",
   "rank": "D",
   "size": "4 m",
   "sizeM": 4,
   "appearance": "A skeletal insect with bone-white armor.",
   "habitat": "Dead moons",
   "biomes": [
    "Dead moons",
    "Bone fields"
   ],
   "galaxies": [
    "howling-drift",
    "wildreach-expanse"
   ],
   "places": [
    {
     "path": "howling-drift",
     "label": "Howling Drift"
    }
   ],
   "months": [
    11,
    12
   ],
   "when": "Swarms during the Brood Tide.",
   "desc": "Chews exposed bone and hull struts.",
   "behavior": "Chews exposed bone and hull struts.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Chews exposed bone and hull struts.",
   "abilities": [
    "Strut chewing"
   ],
   "weaknesses": [
    "Hardened struts"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Bone plate",
     "valueAc": 3100,
     "valueLabel": "3,100 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Wildmane hunters use their chirps to track herds.",
   "variants": [
    "Pack Bone-Cricket"
   ],
   "img": "assets/monsters/bone-cricket.webp?v=4",
   "art": true,
   "habitatGroups": [
    "wrecks",
    "worlds"
   ],
   "seasons": [
    "brood-tide"
   ]
  },
  {
   "id": "rust-drake-pup",
   "name": "Rust-Drake pup",
   "canon": false,
   "cls": "planetary",
   "rank": "D",
   "size": "7 m",
   "sizeM": 7,
   "appearance": "A young drake with rust-red scales and small wings.",
   "habitat": "Scrap canyons",
   "biomes": [
    "Scrap canyons",
    "Forge moons"
   ],
   "galaxies": [
    "kharn-deep",
    "concordia-major"
   ],
   "places": [
    {
     "path": "concordia-major/iron-anvil/kharos-sys/kharos-forge",
     "label": "Kharos Forge"
    }
   ],
   "months": [
    1,
    2
   ],
   "when": "Hatches in warm months.",
   "desc": "Playful but bites through cables.",
   "behavior": "Playful but bites through cables.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Playful but bites through cables.",
   "abilities": [
    "Cable bite"
   ],
   "weaknesses": [
    "Keep clear of nests"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 3–4 (D–C)",
   "ships": "Gunship",
   "drops": [
    {
     "name": "Drake scale",
     "valueAc": 3900,
     "valueLabel": "3,900 AC"
    }
   ],
   "bounty": [
    1500,
    5000
   ],
   "lore": "Karn smiths raise them as guard beasts.",
   "variants": [
    "Forge Rust-Drake"
   ],
   "img": "assets/monsters/rust-drake-pup.webp?v=4",
   "art": true,
   "habitatGroups": [
    "wrecks",
    "worlds"
   ],
   "seasons": [
    "corona-bloom"
   ]
  },
  {
   "id": "canopy-stalker",
   "name": "Canopy-Stalker",
   "canon": false,
   "cls": "planetary",
   "rank": "C",
   "size": "14 m",
   "sizeM": 14,
   "appearance": "A long-limbed forest predator with leaf-like camouflage.",
   "habitat": "Heartwood forests",
   "biomes": [
    "Heartwood forests",
    "Canopy worlds"
   ],
   "galaxies": [
    "veridian-spire",
    "sylvaeth-canopy"
   ],
   "places": [
    {
     "path": "veridian-spire/heartwood-arm/elaria-sys/elarion-bloom",
     "label": "Elarion Bloom"
    }
   ],
   "months": [
    4,
    5,
    6
   ],
   "when": "Hunts during the growing season.",
   "desc": "Ambushes landing parties from above.",
   "behavior": "Ambushes landing parties from above.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Ambushes landing parties from above.",
   "abilities": [
    "Canopy ambush"
   ],
   "weaknesses": [
    "Clear landing zones"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 4–6 (C–B)",
   "ships": "Gunship or corvette",
   "drops": [
    {
     "name": "Heartwood claw",
     "valueAc": 9200,
     "valueLabel": "9,200 AC"
    }
   ],
   "bounty": [
    6000,
    18000
   ],
   "lore": "Sylvaran wardens track them by broken branches.",
   "variants": [
    "Bloom Canopy-Stalker"
   ],
   "img": "assets/monsters/canopy-stalker.webp?v=4",
   "art": true,
   "habitatGroups": [
    "belts",
    "worlds"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration"
   ]
  },
  {
   "id": "ore-wasp-swarm",
   "name": "Ore-Wasp Swarm",
   "canon": false,
   "cls": "swarm",
   "rank": "C",
   "size": "1 m (swarm)",
   "sizeM": 1,
   "appearance": "Metallic wasps with ore-dust wings.",
   "habitat": "Mine shafts",
   "biomes": [
    "Mine shafts",
    "Ore belts"
   ],
   "galaxies": [
    "liberon-drift",
    "kharn-deep"
   ],
   "places": [
    {
     "path": "liberon-drift/shattered-belt/salis-iv/salt-star-mines",
     "label": "Salt-Star Mines"
    }
   ],
   "months": [
    5,
    6,
    7
   ],
   "when": "Swarms when mines cut new veins.",
   "desc": "Defends ore veins with stingers.",
   "behavior": "Defends ore veins with stingers.",
   "diet": "Feeds in numbers on hull alloys, reactor heat and organic residue.",
   "ecology": "Defends ore veins with stingers.",
   "abilities": [
    "Vein defense",
    "stingers"
   ],
   "weaknesses": [
    "Smoke and cold"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 4–6 (C–B)",
   "ships": "Gunship or corvette",
   "drops": [
    {
     "name": "Wasp ore",
     "valueAc": 10500,
     "valueLabel": "10,500 AC"
    }
   ],
   "bounty": [
    6000,
    18000
   ],
   "lore": "Miners seal shafts during swarms.",
   "variants": [
    "Queen Ore-Wasp"
   ],
   "img": "assets/monsters/ore-wasp-swarm.webp?v=4",
   "art": true,
   "habitatGroups": [
    "docks",
    "belts"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "mirror-shade",
   "name": "Mirror-Shade",
   "canon": false,
   "cls": "anomaly",
   "rank": "C",
   "size": "10 m",
   "sizeM": 10,
   "appearance": "A humanoid shadow made of reflected light.",
   "habitat": "Mirror stations",
   "biomes": [
    "Mirror stations",
    "Glass habitats"
   ],
   "galaxies": [
    "dawnspire",
    "gilded-expanse"
   ],
   "places": [
    {
     "path": "dawnspire",
     "label": "Dawnspire Halo"
    }
   ],
   "months": [
    3,
    4
   ],
   "when": "Appears in reflective habitats.",
   "desc": "Copies crew movements and lures them into airlocks.",
   "behavior": "Copies crew movements and lures them into airlocks.",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Copies crew movements and lures them into airlocks.",
   "abilities": [
    "Reflection lure"
   ],
   "weaknesses": [
    "Cover mirrors"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 4–6 (C–B)",
   "ships": "Gunship or corvette",
   "drops": [
    {
     "name": "Shade glass",
     "valueAc": 12000,
     "valueLabel": "12,000 AC"
    }
   ],
   "bounty": [
    6000,
    18000
   ],
   "lore": "Lumeris priests bless mirrors against them.",
   "variants": [
    "Twin Mirror-Shade"
   ],
   "img": "assets/monsters/mirror-shade.webp?v=4",
   "art": true,
   "habitatGroups": [
    "docks"
   ],
   "seasons": [
    "lattice-calm"
   ]
  },
  {
   "id": "toll-hound",
   "name": "Toll-Hound",
   "canon": false,
   "cls": "mechanical",
   "rank": "C",
   "size": "11 m",
   "sizeM": 11,
   "appearance": "A mechanical hound stamped with old toll-house seals.",
   "habitat": "Toll gates",
   "biomes": [
    "Toll gates",
    "Customs lanes"
   ],
   "galaxies": [
    "veridian-spire",
    "aurelia-march"
   ],
   "places": [
    {
     "path": "veridian-spire/toll-gate-spine/nexus-sys/nexus-prime",
     "label": "Nexus Prime"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Patrols old toll lanes year-round.",
   "desc": "Rogue customs drone that seizes unpaid ships.",
   "behavior": "Rogue customs drone that seizes unpaid ships.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Rogue customs drone that seizes unpaid ships.",
   "abilities": [
    "Clamp jaws",
    "seizure"
   ],
   "weaknesses": [
    "Pay toll codes",
    "EMP"
   ],
   "threat": "Dangerous to lone crews and light craft.",
   "threatLevel": 2,
   "party": "Squad of 4–6 (C–B)",
   "ships": "Gunship or corvette",
   "drops": [
    {
     "name": "Toll seal core",
     "valueAc": 13500,
     "valueLabel": "13,500 AC"
    }
   ],
   "bounty": [
    6000,
    18000
   ],
   "lore": "Some still carry valid ancient toll codes.",
   "variants": [
    "Toll-Hound Pack"
   ],
   "img": "assets/monsters/toll-hound.webp?v=4",
   "art": true,
   "habitatGroups": [
    "lanes"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "reef-serpent",
   "name": "Reef-Serpent",
   "canon": false,
   "cls": "planetary",
   "rank": "B",
   "size": "60 m",
   "sizeM": 60,
   "appearance": "A long ocean serpent with coral armor.",
   "habitat": "Ocean worlds",
   "biomes": [
    "Ocean worlds",
    "Deep reefs"
   ],
   "galaxies": [
    "thalassar-deep"
   ],
   "places": [
    {
     "path": "thalassar-deep",
     "label": "Thalassar Deep"
    }
   ],
   "months": [
    4,
    5,
    6
   ],
   "when": "Rises during warm currents.",
   "desc": "Attacks submersibles and floating colonies.",
   "behavior": "Attacks submersibles and floating colonies.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Attacks submersibles and floating colonies.",
   "abilities": [
    "Reef ambush"
   ],
   "weaknesses": [
    "Sonar nets"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [
    {
     "name": "Coral scale",
     "valueAc": 36000,
     "valueLabel": "36,000 AC"
    }
   ],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Orrun tide-speakers sing them to sleep.",
   "variants": [
    "Abyssal Reef-Serpent"
   ],
   "img": "assets/monsters/reef-serpent.webp?v=4",
   "art": true,
   "habitatGroups": [
    "worlds",
    "deep"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration"
   ]
  },
  {
   "id": "storm-roc",
   "name": "Storm-Roc",
   "canon": false,
   "cls": "planetary",
   "rank": "B",
   "size": "45 m",
   "sizeM": 45,
   "appearance": "A huge thunderbird with storm-charged feathers.",
   "habitat": "Storm worlds",
   "biomes": [
    "Storm worlds",
    "Gas giant moons"
   ],
   "galaxies": [
    "veyra-marches",
    "howling-drift"
   ],
   "places": [
    {
     "path": "veyra-marches",
     "label": "Veyra Marches"
    }
   ],
   "months": [
    7,
    8
   ],
   "when": "Nests during Flux Storm season.",
   "desc": "Dives through storms to strike ships.",
   "behavior": "Dives through storms to strike ships.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Dives through storms to strike ships.",
   "abilities": [
    "Lightning dive"
   ],
   "weaknesses": [
    "Ground before storms"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [
    {
     "name": "Storm feather",
     "valueAc": 42000,
     "valueLabel": "42,000 AC"
    }
   ],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Veyra ascendants hunt them as a rite.",
   "variants": [
    "Thunder Storm-Roc"
   ],
   "img": "assets/monsters/storm-roc.webp?v=4",
   "art": true,
   "habitatGroups": [
    "stellar",
    "worlds"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "flux-bloom-beast",
   "name": "Flux-Bloom Beast",
   "canon": false,
   "cls": "flux-mutant",
   "rank": "B",
   "size": "38 m",
   "sizeM": 38,
   "appearance": "A beast overgrown with glowing Flux crystal blooms.",
   "habitat": "Flux crystal fields",
   "biomes": [
    "Flux crystal fields",
    "Mutant zones"
   ],
   "galaxies": [
    "liberon-drift",
    "sylvaeth-canopy"
   ],
   "places": [
    {
     "path": "liberon-drift/shattered-belt/salis-iv/salt-star-mines",
     "label": "Salt-Star Mines"
    }
   ],
   "months": [
    7,
    8
   ],
   "when": "Mutates during Flux Storm season.",
   "desc": "Charges with unstable Flux bursts.",
   "behavior": "Charges with unstable Flux bursts.",
   "diet": "Absorbs Flux from crystals, storms and living cores.",
   "ecology": "Charges with unstable Flux bursts.",
   "abilities": [
    "Flux burst"
   ],
   "weaknesses": [
    "Disrupt crystal blooms"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [
    {
     "name": "Flux bloom",
     "valueAc": 50000,
     "valueLabel": "50,000 AC"
    }
   ],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Scholarium teams study their mutations.",
   "variants": [
    "Radiant Flux-Bloom"
   ],
   "img": "assets/monsters/flux-bloom-beast.webp?v=4",
   "art": true,
   "habitatGroups": [
    "belts"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "sentinel-drone-brood",
   "name": "Sentinel Drone Brood",
   "canon": false,
   "cls": "mechanical",
   "rank": "B",
   "size": "20 m",
   "sizeM": 20,
   "appearance": "A coordinated brood of angular combat drones around a core unit.",
   "habitat": "Abandoned foundries",
   "biomes": [
    "Abandoned foundries",
    "Rogue AI zones"
   ],
   "galaxies": [
    "null-expanse",
    "kharn-deep"
   ],
   "places": [
    {
     "path": "null-expanse",
     "label": "Null Expanse"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Active whenever the core unit has power.",
   "desc": "Rogue-AI brood defending dead factories.",
   "behavior": "Rogue-AI brood defending dead factories.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Rogue-AI brood defending dead factories.",
   "abilities": [
    "Drone swarm tactics"
   ],
   "weaknesses": [
    "Destroy core unit"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Party of 6 (B–A) with a hunt skiff",
   "ships": "Corvette / hunter gunship",
   "drops": [
    {
     "name": "Drone core",
     "valueAc": 46000,
     "valueLabel": "46,000 AC"
    }
   ],
   "bounty": [
    20000,
    70000
   ],
   "lore": "Axiom Collective denies building them.",
   "variants": [
    "Foundry Brood"
   ],
   "img": "assets/monsters/sentinel-drone-brood.webp?v=4",
   "art": true,
   "habitatGroups": [
    "wrecks"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "gate-warden-husk",
   "name": "Gate-Warden Husk",
   "canon": false,
   "cls": "precursor",
   "rank": "A",
   "size": "70 m",
   "sizeM": 70,
   "appearance": "A hollow Precursor guardian statue animated by fading light.",
   "habitat": "Precursor gates",
   "biomes": [
    "Precursor gates",
    "Ancient vaults"
   ],
   "galaxies": [
    "null-lattice-rim"
   ],
   "places": [
    {
     "path": "null-lattice-rim/dead-gate-margin/terminus-0/the-silent-gate",
     "label": "The Silent Gate"
    }
   ],
   "months": [
    6,
    12
   ],
   "when": "Wakes when gates resonate.",
   "desc": "Guards ancient gates with beam lances.",
   "behavior": "Guards ancient gates with beam lances.",
   "diet": "Draws power from Precursor structures; rarely feeds in a biological sense.",
   "ecology": "Guards ancient gates with beam lances.",
   "abilities": [
    "Beam lance",
    "gate shield"
   ],
   "weaknesses": [
    "Overload its core glyph"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Warden glyph",
     "valueAc": 150000,
     "valueLabel": "150,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Pathfinders mark awakened husks on charts.",
   "variants": [
    "Silent Gate Warden"
   ],
   "img": "assets/monsters/gate-warden-husk.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "ruins"
   ],
   "seasons": [
    "drift-migration",
    "brood-tide"
   ]
  },
  {
   "id": "night-bloom-horror",
   "name": "Night-Bloom Horror",
   "canon": false,
   "cls": "flux-mutant",
   "rank": "A",
   "size": "85 m",
   "sizeM": 85,
   "appearance": "A flower-like predator with black petals and glowing veins.",
   "habitat": "Dark gardens",
   "biomes": [
    "Dark gardens",
    "Mutant groves"
   ],
   "galaxies": [
    "umbral-veil",
    "sylvaeth-canopy"
   ],
   "places": [
    {
     "path": "umbral-veil/shadow-core/vespera-sys/vespera-sanctum",
     "label": "Vespera Sanctum"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Blooms in the Long Dark.",
   "desc": "Swallows small craft in closing petals.",
   "behavior": "Swallows small craft in closing petals.",
   "diet": "Absorbs Flux from crystals, storms and living cores.",
   "ecology": "Swallows small craft in closing petals.",
   "abilities": [
    "Petal trap",
    "toxin"
   ],
   "weaknesses": [
    "Burn petals"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Night bloom",
     "valueAc": 170000,
     "valueLabel": "170,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Noctis nobles keep dried petals as trophies.",
   "variants": [
    "Umbral Night-Bloom"
   ],
   "img": "assets/monsters/night-bloom-horror.webp",
   "art": true,
   "habitatGroups": [
    "nebulae",
    "worlds"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "ember-colossus",
   "name": "Ember-Colossus",
   "canon": false,
   "cls": "planetary",
   "rank": "A",
   "size": "100 m",
   "sizeM": 100,
   "appearance": "A giant of cooled lava and ember cracks.",
   "habitat": "Volcanic worlds",
   "biomes": [
    "Volcanic worlds",
    "Forge moons"
   ],
   "galaxies": [
    "ember-wyrm",
    "pyre-vyrm"
   ],
   "places": [
    {
     "path": "ember-wyrm",
     "label": "Ember-Wyrm Reach"
    }
   ],
   "months": [
    1,
    2
   ],
   "when": "Wakes during volcanic cycles.",
   "desc": "Throws molten rock at colonies.",
   "behavior": "Throws molten rock at colonies.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Throws molten rock at colonies.",
   "abilities": [
    "Molten throw"
   ],
   "weaknesses": [
    "Cool its core"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Ember heart",
     "valueAc": 160000,
     "valueLabel": "160,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Vyrm legends say they are sleeping forge spirits.",
   "variants": [
    "Crucible Ember-Colossus"
   ],
   "img": "assets/monsters/ember-colossus.webp",
   "art": true,
   "habitatGroups": [
    "worlds"
   ],
   "seasons": [
    "corona-bloom"
   ]
  },
  {
   "id": "phase-lynx",
   "name": "Phase-Lynx",
   "canon": false,
   "cls": "void-fauna",
   "rank": "A",
   "size": "40 m",
   "sizeM": 40,
   "appearance": "A sleek lynx that flickers between phases.",
   "habitat": "Phase pockets",
   "biomes": [
    "Phase pockets",
    "Frontier ruins"
   ],
   "galaxies": [
    "aurelia-march",
    "veyra-marches"
   ],
   "places": [
    {
     "path": "aurelia-march",
     "label": "Aurelia March"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Hunts when phase pockets thin.",
   "desc": "Phases through hulls to strike crews.",
   "behavior": "Phases through hulls to strike crews.",
   "diet": "Preys on smaller void life and lone ships; some graze plasma or ice.",
   "ecology": "Phases through hulls to strike crews.",
   "abilities": [
    "Phase strike"
   ],
   "weaknesses": [
    "Phase anchors"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Phase pelt",
     "valueAc": 180000,
     "valueLabel": "180,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Free Marches post lookouts for its flicker.",
   "variants": [
    "Twin Phase-Lynx"
   ],
   "img": "assets/monsters/phase-lynx.webp",
   "art": true,
   "habitatGroups": [
    "ruins",
    "deep"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "flux-warped-colossus",
   "name": "Flux-Warped Colossus",
   "canon": false,
   "cls": "flux-mutant",
   "rank": "A",
   "size": "120 m",
   "sizeM": 120,
   "appearance": "A towering humanoid twisted by Flux, with green and magenta crystal growths.",
   "habitat": "Flux storm zones",
   "biomes": [
    "Flux storm zones",
    "Mutant moons"
   ],
   "galaxies": [
    "liberon-drift",
    "howling-drift"
   ],
   "places": [
    {
     "path": "liberon-drift/silver-frontier/iron-reach/bastion-7",
     "label": "Bastion-7"
    }
   ],
   "months": [
    7,
    8
   ],
   "when": "Appears after major Flux storms.",
   "desc": "Rampages through frontier colonies.",
   "behavior": "Rampages through frontier colonies.",
   "diet": "Absorbs Flux from crystals, storms and living cores.",
   "ecology": "Rampages through frontier colonies.",
   "abilities": [
    "Flux shockwave"
   ],
   "weaknesses": [
    "Shatter crystal growths"
   ],
   "threat": "Can cripple patrol craft and threaten colonies.",
   "threatLevel": 3,
   "party": "Elite party of 6–8 (A) plus escort",
   "ships": "Frigate escort",
   "drops": [
    {
     "name": "Warped crystal",
     "valueAc": 200000,
     "valueLabel": "200,000 AC"
    }
   ],
   "bounty": [
    80000,
    250000
   ],
   "lore": "Iron Contract posts standing bounties after storms.",
   "variants": [
    "Storm Flux-Warped"
   ],
   "img": "assets/monsters/flux-warped-colossus.webp",
   "art": true,
   "habitatGroups": [
    "stellar",
    "worlds"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm"
   ]
  },
  {
   "id": "rogue-foundry-saint",
   "name": "Rogue Foundry Saint",
   "canon": false,
   "cls": "mechanical",
   "rank": "Unit",
   "size": "500 m",
   "sizeM": 500,
   "appearance": "A skeletal mechanical angel of rusted steel with many torch arms and a red optic.",
   "habitat": "Abandoned foundries",
   "biomes": [
    "Abandoned foundries",
    "Dead shipyards"
   ],
   "galaxies": [
    "kharn-deep",
    "null-expanse"
   ],
   "places": [
    {
     "path": "kharn-deep",
     "label": "Kharn Deep"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Wakes when scavengers restore power.",
   "desc": "Rogue factory AI that 'consecrates' ships by melting them.",
   "behavior": "Rogue factory AI that 'consecrates' ships by melting them.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Rogue factory AI that 'consecrates' ships by melting them.",
   "abilities": [
    "Melting torches",
    "drone choir"
   ],
   "weaknesses": [
    "Cut its power spine"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Saint core",
     "valueAc": 2600000,
     "valueLabel": "2,600,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Karn forges deny it was ever one of theirs.",
   "variants": [
    "Foundry Saint Choir"
   ],
   "img": "assets/monsters/rogue-foundry-saint.webp",
   "art": true,
   "habitatGroups": [
    "wrecks"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "drift-cathedral",
   "name": "Drift-Cathedral",
   "canon": false,
   "cls": "mechanical",
   "rank": "Unit",
   "size": "1.4 km",
   "sizeM": 1400,
   "appearance": "A derelict cathedral-station that moves on its own, with grasping docking arms.",
   "habitat": "Drift space",
   "biomes": [
    "Drift space",
    "Abandoned stations"
   ],
   "galaxies": [
    "pyre-vyrm",
    "umbral-deep"
   ],
   "places": [
    {
     "path": "pyre-vyrm/ashen-rift/twin-flame-wreckage/graveyard-of-stars",
     "label": "Graveyard of Stars"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Drifts into shipping lanes in the Long Dark.",
   "desc": "Swallows ships into its hangars.",
   "behavior": "Swallows ships into its hangars.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Swallows ships into its hangars.",
   "abilities": [
    "Hangar trap"
   ],
   "weaknesses": [
    "Avoid docking signals"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Cathedral relic",
     "valueAc": 3200000,
     "valueLabel": "3,200,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Ghost Fleet avoids its hymn.",
   "variants": [
    "Wandering Cathedral"
   ],
   "img": "assets/monsters/drift-cathedral.webp",
   "art": true,
   "habitatGroups": [
    "docks"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "heartwood-titan",
   "name": "Heartwood Titan",
   "canon": false,
   "cls": "planetary",
   "rank": "Unit",
   "size": "1.6 km",
   "sizeM": 1600,
   "appearance": "A walking tree-giant of living heartwood with glowing roots.",
   "habitat": "Heartwood forests",
   "biomes": [
    "Heartwood forests",
    "Garden worlds"
   ],
   "galaxies": [
    "sylvaeth-canopy",
    "veridian-spire"
   ],
   "places": [
    {
     "path": "sylvaeth-canopy",
     "label": "Sylvaeth Canopy"
    }
   ],
   "months": [
    4,
    5,
    6
   ],
   "when": "Walks during the growing season.",
   "desc": "Defends ancient groves.",
   "behavior": "Defends ancient groves.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Defends ancient groves.",
   "abilities": [
    "Root crush",
    "grove shield"
   ],
   "weaknesses": [
    "Fire and drought"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Heartwood core",
     "valueAc": 3000000,
     "valueLabel": "3,000,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Sylvaran law forbids hunting healthy titans.",
   "variants": [
    "Elder Heartwood"
   ],
   "img": "assets/monsters/heartwood-titan.webp",
   "art": true,
   "habitatGroups": [
    "belts",
    "worlds"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration"
   ]
  },
  {
   "id": "abyss-choir",
   "name": "Abyss-Choir",
   "canon": false,
   "cls": "anomaly",
   "rank": "Unit",
   "size": "2 km",
   "sizeM": 2000,
   "appearance": "A cluster of singing void lights moving as one.",
   "habitat": "Deep voids",
   "biomes": [
    "Deep voids",
    "Abyssal trenches"
   ],
   "galaxies": [
    "umbral-deep",
    "thalassar-deep"
   ],
   "places": [
    {
     "path": "umbral-deep",
     "label": "Umbral Deep"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Sings during the Long Dark.",
   "desc": "Its song disables crews and pulls ships off course.",
   "behavior": "Its song disables crews and pulls ships off course.",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Its song disables crews and pulls ships off course.",
   "abilities": [
    "Choir song"
   ],
   "weaknesses": [
    "Silence fields"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Choir pearl",
     "valueAc": 3600000,
     "valueLabel": "3,600,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Orrun legends warn against answering the song.",
   "variants": [
    "Deep Abyss-Choir"
   ],
   "img": "assets/monsters/abyss-choir.webp",
   "art": true,
   "habitatGroups": [
    "deep"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "forge-colossus",
   "name": "Forge-Colossus",
   "canon": false,
   "cls": "mechanical",
   "rank": "Unit",
   "size": "1.2 km",
   "sizeM": 1200,
   "appearance": "A colossal forge automaton with a furnace chest.",
   "habitat": "Forge worlds",
   "biomes": [
    "Forge worlds",
    "Karn foundries"
   ],
   "galaxies": [
    "kharn-deep",
    "concordia-major"
   ],
   "places": [
    {
     "path": "concordia-major/iron-anvil/kharos-sys/kharos-forge",
     "label": "Kharos Forge"
    }
   ],
   "months": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "when": "Marches when ancient forges reignite.",
   "desc": "Crushes shipyards with hammer arms.",
   "behavior": "Crushes shipyards with hammer arms.",
   "diet": "Scavenges metal, wreckage and power; some obey old machine instincts.",
   "ecology": "Crushes shipyards with hammer arms.",
   "abilities": [
    "Forge hammer",
    "furnace blast"
   ],
   "weaknesses": [
    "Cool the furnace chest"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Colossus gear",
     "valueAc": 2800000,
     "valueLabel": "2,800,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Karn engineers argue whether it is alive.",
   "variants": [
    "Anvil Forge-Colossus"
   ],
   "img": "assets/monsters/forge-colossus.webp",
   "art": true,
   "habitatGroups": [
    "wrecks",
    "worlds"
   ],
   "seasons": [
    "all"
   ]
  },
  {
   "id": "silent-gate-warden",
   "name": "Silent-Gate Warden",
   "canon": false,
   "cls": "precursor",
   "rank": "Unit",
   "size": "1.8 km",
   "sizeM": 1800,
   "appearance": "A geometric Precursor guardian of pale stone and violet light.",
   "habitat": "The Silent Gate",
   "biomes": [
    "The Silent Gate",
    "Dead gates"
   ],
   "galaxies": [
    "null-lattice-rim"
   ],
   "places": [
    {
     "path": "null-lattice-rim/dead-gate-margin/terminus-0/the-silent-gate",
     "label": "The Silent Gate"
    }
   ],
   "months": [
    6,
    12
   ],
   "when": "Stirs when the Silent Gate brightens.",
   "desc": "Guards the awakened gate.",
   "behavior": "Guards the awakened gate.",
   "diet": "Draws power from Precursor structures; rarely feeds in a biological sense.",
   "ecology": "Guards the awakened gate.",
   "abilities": [
    "Gate beams",
    "spatial lock"
   ],
   "weaknesses": [
    "Unknown",
    "observe only"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Warden shard",
     "valueAc": 6000000,
     "valueLabel": "6,000,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Horizon-Nine recorded its violet emissions.",
   "variants": [
    "Gate Warden Prime"
   ],
   "img": "assets/monsters/silent-gate-warden.webp",
   "art": true,
   "habitatGroups": [
    "lanes"
   ],
   "seasons": [
    "drift-migration",
    "brood-tide"
   ]
  },
  {
   "id": "brood-ark",
   "name": "Brood-Ark",
   "canon": false,
   "cls": "swarm",
   "rank": "Unit",
   "size": "2.2 km",
   "sizeM": 2200,
   "appearance": "A living ark carrying thousands of brood organisms.",
   "habitat": "Brood lanes",
   "biomes": [
    "Brood lanes",
    "The Maw edge"
   ],
   "galaxies": [
    "wildreach-expanse"
   ],
   "places": [
    {
     "path": "wildreach-expanse/maw-border/maw-core/the-maw",
     "label": "The Maw"
    }
   ],
   "months": [
    11,
    12
   ],
   "when": "Migrates during the Brood Tide.",
   "desc": "Seeds colonies with brood swarms.",
   "behavior": "Seeds colonies with brood swarms.",
   "diet": "Feeds in numbers on hull alloys, reactor heat and organic residue.",
   "ecology": "Seeds colonies with brood swarms.",
   "abilities": [
    "Brood seeding"
   ],
   "weaknesses": [
    "Destroy before seeding"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Master Hunter team (Unit) with hunter-killer destroyer",
   "ships": "Hunter-killer destroyer",
   "drops": [
    {
     "name": "Brood resin",
     "valueAc": 3400000,
     "valueLabel": "3,400,000 AC"
    }
   ],
   "bounty": [
    1500000,
    6000000
   ],
   "lore": "Hunters' Lodge tracks their lanes.",
   "variants": [
    "Brood-Ark Queen"
   ],
   "img": "assets/monsters/brood-ark.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "maw"
   ],
   "seasons": [
    "brood-tide"
   ]
  },
  {
   "id": "maw-harvester",
   "name": "Maw-Harvester",
   "canon": false,
   "cls": "leviathan",
   "rank": "Sector",
   "size": "6 km",
   "sizeM": 6000,
   "appearance": "A scythe-limbed beast that harvests wreckage and ships.",
   "habitat": "The Maw",
   "biomes": [
    "The Maw",
    "Migration lanes"
   ],
   "galaxies": [
    "wildreach-expanse"
   ],
   "places": [
    {
     "path": "wildreach-expanse/maw-border/maw-core/the-maw",
     "label": "The Maw"
    }
   ],
   "months": [
    7,
    8,
    11,
    12
   ],
   "when": "Follows behemoth migrations.",
   "desc": "Harvests damaged fleets.",
   "behavior": "Harvests damaged fleets.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Harvests damaged fleets.",
   "abilities": [
    "Scythe limbs"
   ],
   "weaknesses": [
    "Fleet formations"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Lodge expedition with destroyer squadron",
   "ships": "Destroyer squadron + carrier",
   "drops": [
    {
     "name": "Harvester blade",
     "valueAc": 80000000,
     "valueLabel": "80,000,000 AC"
    }
   ],
   "bounty": [
    40000000,
    200000000
   ],
   "lore": "Maw border lodges post seasonal warnings.",
   "variants": [
    "Maw-Harvester Elder"
   ],
   "img": "assets/monsters/maw-harvester.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "maw"
   ],
   "seasons": [
    "drift-migration",
    "flux-storm",
    "brood-tide"
   ]
  },
  {
   "id": "ring-serpent",
   "name": "Ring-Serpent",
   "canon": false,
   "cls": "leviathan",
   "rank": "Sector",
   "size": "12 km",
   "sizeM": 12000,
   "appearance": "A serpent long enough to coil through a planetary ring.",
   "habitat": "Planetary rings",
   "biomes": [
    "Planetary rings",
    "Ring habitats"
   ],
   "galaxies": [
    "andaris",
    "thalassar-deep"
   ],
   "places": [
    {
     "path": "andaris/crimson-veil/kessar-system/halcyon-ring",
     "label": "Halcyon Ring"
    }
   ],
   "months": [
    5,
    6
   ],
   "when": "Moves through rings during migration.",
   "desc": "Disrupts ring habitats and docks.",
   "behavior": "Disrupts ring habitats and docks.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Disrupts ring habitats and docks.",
   "abilities": [
    "Ring coil"
   ],
   "weaknesses": [
    "Ring defense grids"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Lodge expedition with destroyer squadron",
   "ships": "Destroyer squadron + carrier",
   "drops": [
    {
     "name": "Ring scale",
     "valueAc": 120000000,
     "valueLabel": "120,000,000 AC"
    }
   ],
   "bounty": [
    40000000,
    200000000
   ],
   "lore": "Halcyon Ring drills practice serpent alerts.",
   "variants": [
    "Halo Ring-Serpent"
   ],
   "img": "assets/monsters/ring-serpent.webp",
   "art": true,
   "habitatGroups": [
    "docks",
    "lanes",
    "belts",
    "worlds"
   ],
   "seasons": [
    "drift-migration"
   ]
  },
  {
   "id": "crown-phoenix",
   "name": "Crown-Phoenix",
   "canon": false,
   "cls": "anomaly",
   "rank": "Sector",
   "size": "5 km",
   "sizeM": 5000,
   "appearance": "A golden plasma phoenix crowned with solar fire.",
   "habitat": "Stellar coronae",
   "biomes": [
    "Stellar coronae",
    "Radiant halo"
   ],
   "galaxies": [
    "dawnspire",
    "solis-aurelia"
   ],
   "places": [
    {
     "path": "dawnspire",
     "label": "Dawnspire Halo"
    }
   ],
   "months": [
    1,
    2
   ],
   "when": "Appears during the Corona Bloom.",
   "desc": "Ignites fleets with solar fire.",
   "behavior": "Ignites fleets with solar fire.",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Ignites fleets with solar fire.",
   "abilities": [
    "Solar fire",
    "rebirth"
   ],
   "weaknesses": [
    "Cryo siege weapons"
   ],
   "threat": "Threatens fleets, stations or whole districts.",
   "threatLevel": 4,
   "party": "Lodge expedition with destroyer squadron",
   "ships": "Destroyer squadron + carrier",
   "drops": [
    {
     "name": "Crown feather",
     "valueAc": 150000000,
     "valueLabel": "150,000,000 AC"
    }
   ],
   "bounty": [
    40000000,
    200000000
   ],
   "lore": "Lumeris treats sightings as omens.",
   "variants": [
    "Radiant Crown-Phoenix"
   ],
   "img": "assets/monsters/crown-phoenix.webp",
   "art": true,
   "habitatGroups": [
    "stellar"
   ],
   "seasons": [
    "corona-bloom"
   ]
  },
  {
   "id": "world-root",
   "name": "World-Root",
   "canon": false,
   "cls": "planetary",
   "rank": "Planet",
   "size": "300 km",
   "sizeM": 300000,
   "appearance": "A planetary root network that rises as a world-sized beast.",
   "habitat": "Garden worlds",
   "biomes": [
    "Garden worlds",
    "Root moons"
   ],
   "galaxies": [
    "sylvaeth-canopy"
   ],
   "places": [
    {
     "path": "sylvaeth-canopy",
     "label": "Sylvaeth Canopy"
    }
   ],
   "months": [
    4,
    5
   ],
   "when": "Stirs during rare growing cycles.",
   "desc": "Can reshape continents.",
   "behavior": "Can reshape continents.",
   "diet": "Hunts local fauna or grazes minerals, ore and vegetation.",
   "ecology": "Can reshape continents.",
   "abilities": [
    "Continental roots"
   ],
   "weaknesses": [
    "Unknown"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "Crusade-scale fleet, state authorization",
   "ships": "Battleship fleet",
   "drops": [
    {
     "name": "World-root heart",
     "valueAc": 1200000000,
     "valueLabel": "1,200,000,000 AC"
    }
   ],
   "bounty": [
    800000000,
    2000000000
   ],
   "lore": "Sylvaran chronicles forbid waking it.",
   "variants": [
    "Elder World-Root"
   ],
   "img": "assets/monsters/world-root.webp",
   "art": true,
   "habitatGroups": [
    "worlds"
   ],
   "seasons": [
    "lattice-calm",
    "drift-migration"
   ]
  },
  {
   "id": "ocean-mother",
   "name": "Ocean-Mother",
   "canon": false,
   "cls": "leviathan",
   "rank": "Planet",
   "size": "180 km",
   "sizeM": 180000,
   "appearance": "A titanic ocean mother beneath abyssal seas.",
   "habitat": "Ocean worlds",
   "biomes": [
    "Ocean worlds",
    "Abyssal trenches"
   ],
   "galaxies": [
    "thalassar-deep"
   ],
   "places": [
    {
     "path": "thalassar-deep",
     "label": "Thalassar Deep"
    }
   ],
   "months": [
    9,
    10
   ],
   "when": "Rises in the Long Dark once a century.",
   "desc": "Commands ocean life and tides.",
   "behavior": "Commands ocean life and tides.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Commands ocean life and tides.",
   "abilities": [
    "Tidal command"
   ],
   "weaknesses": [
    "Unknown"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "Crusade-scale fleet, state authorization",
   "ships": "Battleship fleet",
   "drops": [
    {
     "name": "Abyss pearl",
     "valueAc": 1500000000,
     "valueLabel": "1,500,000,000 AC"
    }
   ],
   "bounty": [
    800000000,
    2000000000
   ],
   "lore": "Orrun Compact reveres her.",
   "variants": [
    "Ocean-Mother's Brood"
   ],
   "img": "assets/monsters/ocean-mother.webp",
   "art": true,
   "habitatGroups": [
    "worlds",
    "deep"
   ],
   "seasons": [
    "long-dark"
   ]
  },
  {
   "id": "lattice-eater",
   "name": "Lattice-Eater",
   "canon": false,
   "cls": "anomaly",
   "rank": "System",
   "size": "900 km",
   "sizeM": 900000,
   "appearance": "A rift-bodied anomaly that chews Lattice lanes.",
   "habitat": "Lattice lanes",
   "biomes": [
    "Lattice lanes",
    "Gate networks"
   ],
   "galaxies": [
    "null-lattice-rim",
    "veridian-spire"
   ],
   "places": [
    {
     "path": "null-lattice-rim/dead-gate-margin/terminus-0/the-silent-gate",
     "label": "The Silent Gate"
    }
   ],
   "months": [
    6,
    12
   ],
   "when": "Appears when gate traffic overloads lanes.",
   "desc": "Erases jump lanes.",
   "behavior": "Erases jump lanes.",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Erases jump lanes.",
   "abilities": [
    "Lane erasure"
   ],
   "weaknesses": [
    "Unknown"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "Multi-fleet crusade",
   "ships": "Dreadnought fleet",
   "drops": [
    {
     "name": "Lattice shard",
     "valueAc": 8000000000,
     "valueLabel": "8,000,000,000 AC"
    }
   ],
   "bounty": [
    5000000000,
    12000000000
   ],
   "lore": "Lattice Wardens keep sealed records.",
   "variants": [
    "Lattice-Eater Brood"
   ],
   "img": "assets/monsters/lattice-eater.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "belts"
   ],
   "seasons": [
    "drift-migration",
    "brood-tide"
   ]
  },
  {
   "id": "dreaming-gate",
   "name": "Dreaming Gate",
   "canon": false,
   "cls": "anomaly",
   "rank": "Region",
   "size": "Region-scale",
   "sizeM": null,
   "appearance": "A sleeping gate-mind whose dreams warp nearby space.",
   "habitat": "Precursor gates",
   "biomes": [
    "Precursor gates",
    "Dead-gate margin"
   ],
   "galaxies": [
    "null-lattice-rim"
   ],
   "places": [
    {
     "path": "null-lattice-rim/dead-gate-margin/terminus-0/the-silent-gate",
     "label": "The Silent Gate"
    }
   ],
   "months": [],
   "when": "No cycle; dreams ripple unpredictably.",
   "desc": "Warps regions while dreaming.",
   "behavior": "Warps regions while dreaming.",
   "diet": "Feeds on energy, heat, time or fear rather than flesh.",
   "ecology": "Warps regions while dreaming.",
   "abilities": [
    "Dream warp"
   ],
   "weaknesses": [
    "Unknown"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "No sanctioned hunt; observation only",
   "ships": "—",
   "drops": [
    {
     "name": "Dream glass",
     "valueAc": null,
     "valueLabel": "Unpriced"
    }
   ],
   "bounty": [
    0,
    0
   ],
   "lore": "Precursor scholars debate whether it is alive.",
   "variants": [],
   "img": "assets/monsters/dreaming-gate.webp",
   "art": true,
   "habitatGroups": [
    "lanes",
    "ruins"
   ],
   "seasons": []
  },
  {
   "id": "hyperabyss-shepherd",
   "name": "Hyperabyss Shepherd",
   "canon": false,
   "cls": "leviathan",
   "rank": "Beyond",
   "size": "Beyond measure",
   "sizeM": null,
   "appearance": "A vast shepherding shape glimpsed beyond the Known Reach.",
   "habitat": "Hyperabyss edge",
   "biomes": [
    "Hyperabyss edge",
    "Unmapped space"
   ],
   "galaxies": [
    "null-expanse"
   ],
   "places": [
    {
     "path": "null-expanse",
     "label": "Null Expanse"
    }
   ],
   "months": [],
   "when": "No known cycle.",
   "desc": "Rumored to herd star-streams.",
   "behavior": "Rumored to herd star-streams.",
   "diet": "Consumes stellar plasma, wreckage or whole ships depending on species.",
   "ecology": "Rumored to herd star-streams.",
   "abilities": [
    "Unknown"
   ],
   "weaknesses": [
    "Unknown"
   ],
   "threat": "Strategic or legendary threat beyond ordinary hunts.",
   "threatLevel": 5,
   "party": "No sanctioned hunt",
   "ships": "—",
   "drops": [],
   "bounty": [
    0,
    0
   ],
   "lore": "Mentioned only in sealed Tenebris vaults.",
   "variants": [],
   "img": "assets/monsters/hyperabyss-shepherd.webp",
   "art": true,
   "habitatGroups": [
    "deep"
   ],
   "seasons": []
  }
 ],
 "ecology": {
  "foodWeb": [
   "Dock pests (Hull-Mites, Vent-Leeches, Rust-Moths) feed on ships and are preyed on by larger parasites such as the Iron-Leech Matriarch, which commands them.",
   "Void grazers (Drift-Jellies, Solar-Mantas, Star-Eater Whales) feed on plasma, flares and reactor discharge, and are hunted by pack predators and rift sharks.",
   "Pack hunters (Scrap-Hounds, Void-Hounds, Umbral-Stalkers) follow migrations and pick off lone ships and wounded prey.",
   "Apex leviathans (Iron-Maw Behemoths, Eclipse-Serpents, Void Leviathans) sit at the top; Maw broods supply the prey base beneath them.",
   "Anomalies and Precursor guardians sit outside the food web, tied to gates, ruins and stellar events."
  ],
  "migrations": [
   {
    "name": "Star-Whale Road",
    "months": [
     2,
     3,
     4
    ],
    "route": "Blue giants of Dawnspire Halo → Solis-Aurelia → Sylvaeth Canopy",
    "note": "Star-Eater Whales migrate between blue giants; colonies are warned not to provoke them."
   },
   {
    "name": "Trade-Lane Drift",
    "months": [
     4,
     5,
     6,
     7
    ],
    "route": "Gilded Expanse → Golden Rim → Halcyon Ring",
    "note": "Drift-Jellies, Amber-Jellies and Siren-Jellies follow warm freighter wakes."
   },
   {
    "name": "Maw Outflow",
    "months": [
     7,
     8,
     11,
     12
    ],
    "route": "The Maw Core → Maw-Border → Savanna Rim",
    "note": "Iron-Maw Behemoths, Brood-Arks and Plasma-Leviathan juveniles push toward the Wildreach frontier."
   },
   {
    "name": "Long Dark Drift",
    "months": [
     9,
     10
    ],
    "route": "Umbral Deep → Umbral Veil → Drift-Shroud",
    "note": "Abyssal Krakens, Umbral-Stalkers and Gloom-Mantises move through dark dust."
   },
   {
    "name": "Belt Stirring",
    "months": [
     5,
     6,
     7
    ],
    "route": "Shattered Belt → Salt-Star Mines → Kharn Deep belts",
    "note": "Bone-Wyrms and Star-Scorpions surface when mining fleets disturb the belts."
   }
  ],
  "outbreaks": [
   {
    "name": "Dock mite bloom",
    "months": [
     3,
     9
    ],
    "note": "Hull-Mite and Iron-Leech breeding surges in busy docks."
   },
   {
    "name": "Flux storm mutations",
    "months": [
     7,
     8
    ],
    "note": "Flux-mutants appear near crystal fields after major storms."
   },
   {
    "name": "Brood Tide",
    "months": [
     11,
     12
    ],
    "note": "Maw-Broodmother spawns bio-fleets; Lodge posts Maw-border warnings."
   },
   {
    "name": "Gate resonance",
    "months": [
     6,
     12
    ],
    "note": "Precursor guardians and Chrono-Hydra sightings cluster around gate alignments."
   }
  ]
 },
 "hunterRules": [
  "Only registered Hunters' Lodge members may claim a bounty; cores must be certified (2% certification fee).",
  "Never hunt a world-beast that is not threatening life without a writ.",
  "Cores are graded honestly; trophy halls display cores, not kills.",
  "A hunter who abandons a wounded crewmate is struck from the rolls.",
  "Bounties scale with rank: F–E pests pay hundreds of AC, Unit beasts millions, Sector and above are state or crusade contracts.",
  "Star-Eater Whales and healthy Heartwood Titans are protected unless they threaten life.",
  "Void Reavers who wake leviathans are hunted by the Lodge itself."
 ],
 "habitatGroups": [
  {
   "id": "docks",
   "name": "Docks, Stations & Hulls"
  },
  {
   "id": "lanes",
   "name": "Trade Lanes & Gates"
  },
  {
   "id": "wrecks",
   "name": "Graveyards, Wrecks & Scrap"
  },
  {
   "id": "stellar",
   "name": "Stars, Coronae & Storms"
  },
  {
   "id": "nebulae",
   "name": "Nebulae, Clouds & Dark Dust"
  },
  {
   "id": "belts",
   "name": "Asteroids, Belts, Rings & Ice"
  },
  {
   "id": "maw",
   "name": "The Maw & Brood Lanes"
  },
  {
   "id": "worlds",
   "name": "Planets, Moons & Worlds"
  },
  {
   "id": "ruins",
   "name": "Precursor Ruins & Vaults"
  },
  {
   "id": "deep",
   "name": "Deep Void & Hyperabyss"
  }
 ]
};
