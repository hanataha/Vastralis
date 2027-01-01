// Vastralis (浩瀚星界) — Interactive Archive Data
// Canon approved by hanataha (2027-01-01); Expanded World Bible by Tsumugi (2027-01-01)

window.VASTRALIS = {
  meta: {
    name: "Vastralis",
    easternName: "浩瀚星界",
    subtitle: "The Known Reach & Endless Void",
    year: "418 KRR",
    atlasUrl: "https://hanataha.github.io/Nox-Omniarch/",
    chroniclesUrl: "https://hanataha.github.io/eon-chronicles/",
    tagline: "Countless galaxies suspended in the Hyperabyss—where personal skiffs crowd orbital highways, empires span star-clusters, and a dead Precursor gate has just awakened."
  },

  eras: [
    { id: "precursor", span: "Before -50,000 KRR", name: "The Precursor Epoch", desc: "The vanished Architects forged the Lattice jump-gate network, seeded Dyson rings, and left behind Grade VII relics and caretaker intelligences." },
    { id: "dark-drift", span: "-50,000 to -8,200 KRR", name: "The Dark Drift", desc: "Isolated civilizations rose across the nine galaxies. Star-elves of Elarion Bloom and dragonkin of Vyrm were the first to rediscover Lattice transit." },
    { id: "awakening", span: "-8,200 to -3,100 KRR", name: "The Lattice Awakening", desc: "Lattice Wardens formed to guard the gates. The Scholarium of Flux established the Universal Rank Standard (F to Beyond) across all power paths." },
    { id: "twin-flame", span: "-1,420 to -1,190 KRR", name: "The Twin-Flame War", desc: "230-year clash between the Draconic Ascendancy of Vyrm and the Holy Kingdom of Lumeris, shattering three systems into the Graveyard of Stars." },
    { id: "concord", span: "-1,190 to 0 KRR", name: "The Compact of Concord", desc: "Exhausted powers recognized the Celestial Exchange, legalized the Iron Contract Guild across borders, and codified wartime penal laws." },
    { id: "neon-reach", span: "0 to 418 KRR", name: "The Neon Reach", desc: "A glittering spacepunk age: ships as common as cars, megacorps rivaling nobles, Black Worlds under neon smog, and frontier kingdoms rising and falling daily." },
    { id: "silent-gate", span: "418 KRR — Present", name: "The Silent Gate Crisis", desc: "On the edge of the Null-Lattice Rim, a dead Precursor gate ignited with violet fire, opening a path to an unmapped tenth galaxy." }
  ],

  galaxies: [
    {
      id: "solis-aurelia",
      name: "Solis-Aurelia",
      holder: "Aurelian Sovereign Empire (Crown)",
      color: "#ffb84d",
      x: 0.48, y: 0.28,
      links: ["andaris", "veridian-spire", "liberon-drift"],
      summary: "The gilded crown galaxy of the Aurelian Sovereign Empire, anchored by the artificial throneworld Aurelion.",
      regions: [
        {
          id: "solar-crown", name: "Solar Crown", leader: "Emperor Cassian VII Aurelian", color: "#ffb84d", x: 0.5, y: 0.44,
          systems: [
            {
              id: "solis-prime", name: "Solis-Prime", leader: "Crown Regent of Solis", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "aurelion", name: "Aurelion", type: "Core", R: 3, M: 5, grade: "VI",
                  leader: "Emperor Cassian VII Aurelian",
                  desc: "Artificial imperial throneworld plated in white marble and gold-neon spires.",
                  sectors: [
                    { id: "solar-palace", name: "Sector 1 · Solar Throne Spire", leader: "Imperial Guard Captain", desc: "Floating marble citadel where the Emperor holds court above planetary shields." },
                    { id: "gilded-promenade", name: "Sector 4 · Gilded Promenade", leader: "Baroness Clara Vance", desc: "Sky-lanes choked with luxury skiffs, noble estates, and Scholarium branches." },
                    { id: "crown-drydock", name: "Sector 9 · Sovereign Drydock", leader: "Fleet Admiral Kael", desc: "Orbital ring assembling 18 km Sovereign-class Dreadnoughts." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "gilded-spiral", name: "Gilded Spiral", leader: "Duke Lucien Aurelian", color: "#ffd27d", x: 0.28, y: 0.65,
          systems: [
            {
              id: "seraph-gate", name: "Seraph-Gate", leader: "Marquis Orin Seraphine", x: 0.45, y: 0.55,
              planets: [
                {
                  id: "sunspire-vaults", name: "Sunspire Vaults", type: "Trade", R: 3, M: 4, grade: "VI",
                  leader: "Countess Lyra Seraphine",
                  desc: "Orbital treasury moons handling imperial tax bullion and toll ledgers.",
                  sectors: [
                    { id: "vault-core", name: "Sector 1 · Bullion Core", leader: "Vault Warden", desc: "Quantum-sealed chambers guarded by Unit-class Flux knights." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "andaris",
      name: "Andaris Galaxy",
      holder: "Aurelian Empire (House Valcrest) & Kessari Enclaves",
      color: "#00f0ff",
      x: 0.25, y: 0.42,
      links: ["solis-aurelia", "veridian-spire", "wildreach-expanse", "umbral-veil"],
      summary: "Military and commercial frontier ruled by Archduke Marcus Valcrest, home to the bustling Halcyon Ring.",
      regions: [
        {
          id: "crimson-veil", name: "Crimson Veil Region", leader: "Duke Corvus Valcrest", color: "#ff4d94", x: 0.38, y: 0.45,
          systems: [
            {
              id: "kessar-system", name: "Kessar System", leader: "Marquis-Factor Talia Kessari", x: 0.52, y: 0.48,
              planets: [
                {
                  id: "halcyon-ring", name: "Halcyon Ring", type: "Trade", R: 2, M: 3, grade: "V",
                  leader: "Joint Kessari–Valcrest Directorate",
                  desc: "Busiest trade ring-world in Vastralis; endless bazaars, guild halls, and neon undercities.",
                  sectors: [
                    { id: "sector-9", name: "Sector 9 · Undercity", leader: "Baron-Fixer Jax Vane", desc: "Rain-slicked neon alleys, skiff chop-shops, mercenary bars, and Whisper Exchange echo-booths." },
                    { id: "sector-1", name: "Sector 1 · Grand Concord Bazaar", leader: "Factor Mirabel Kessari", desc: "Glass-domed intergalactic commodity exchange where anything legal has a price." },
                    { id: "sector-5", name: "Sector 5 · Hunters' Quay", leader: "Lodge Master Korr", desc: "Docking bays for space-monster trawlers unloading fresh cores." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "valcrest-bastion", name: "Valcrest Bastion", leader: "Archduke Marcus Valcrest", color: "#00f0ff", x: 0.68, y: 0.35,
          systems: [
            {
              id: "valcrest-i", name: "Valcrest-I", leader: "Archduke Marcus Valcrest", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "valcrest-citadel", name: "Valcrest Citadel", type: "Military", R: 3, M: 5, grade: "VI",
                  leader: "Archduke Marcus Valcrest",
                  desc: "Armored fortress planet headquarters of the 4th and 7th Imperial Fleets.",
                  sectors: [
                    { id: "iron-keep", name: "Sector 1 · Orbital Bastion", leader: "Lady Vespera Valcrest", desc: "Fleet command bridge and Flux Knight proving grounds." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "amber-drift", name: "Amber Drift", leader: "Margrave Renzo Vane", color: "#ff9e44", x: 0.32, y: 0.72,
          systems: [
            {
              id: "redline-sys", name: "Redline", leader: "Dock Boss Soren", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "redline-docks", name: "Redline Docks", type: "Black", R: 2, M: 2, grade: "IV",
                  leader: "Dock Boss Soren",
                  desc: "Gritty orbital ship-modding station famous for illegal fold-drive overclockers.",
                  sectors: [
                    { id: "overclock-row", name: "Sector 3 · Overclock Row", leader: "Mechanic-Baroness Yumi", desc: "Neon-lit drydocks where smugglers tune skiffs to outrun corvettes." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "veridian-spire",
      name: "Veridian Spire",
      holder: "Sylvaran Dominion, Kessari Republic, Aurelian (Seraphine)",
      color: "#38f59f",
      x: 0.52, y: 0.54,
      links: ["solis-aurelia", "andaris", "concordia-major", "pyre-vyrm", "umbral-veil"],
      summary: "The lush crossroads of the Known Reach, anchored by Nexus Prime, Elarion Bloom, and Kessara Prime.",
      regions: [
        {
          id: "toll-gate-spine", name: "Toll-Gate Spine", leader: "Duchess Isadora Seraphine / Lattice Wardens", color: "#00f0ff", x: 0.5, y: 0.5,
          systems: [
            {
              id: "nexus-sys", name: "Nexus", leader: "Grand Warden Solis-Nine", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "nexus-prime", name: "Nexus Prime", type: "Trade", R: 2, M: 5, grade: "VII",
                  leader: "Grand Warden Solis-Nine",
                  desc: "Largest Lattice gate hub where nine galaxies' routes converge; strictly neutral Warden territory.",
                  sectors: [
                    { id: "central-arch", name: "Sector 0 · The Ninefold Arch", leader: "Lattice Wardens", desc: "Colossal Grade VII Precursor ring glowing with constant intergalactic transit." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "heartwood-arm", name: "Heartwood Arm", leader: "Eternal Queen Lyraea Vaelith", color: "#38f59f", x: 0.25, y: 0.35,
          systems: [
            {
              id: "elaria-sys", name: "Elaria", leader: "Princess Sylphira Vaelith", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "elarion-bloom", name: "Elarion Bloom", type: "Core", R: 4, M: 4, grade: "VI",
                  leader: "Eternal Queen Lyraea Vaelith",
                  desc: "Star-elf living world-tree planet whose orbital boughs grow living bio-ships.",
                  sectors: [
                    { id: "starlight-canopy", name: "Sector 1 · Starlight Canopy", leader: "Circle of Canopy Sages", desc: "Luminous arboreal spires steeped in innate astral magic." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "golden-rim", name: "Golden Rim", leader: "First Factor Aurelius Kessari", color: "#ffd859", x: 0.76, y: 0.65,
          systems: [
            {
              id: "kessara-sys", name: "Kessara", leader: "Council of Twelve Ledgers", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "kessara-prime", name: "Kessara Prime", type: "Trade", R: 3, M: 4, grade: "VI",
                  leader: "First Factor Aurelius Kessari",
                  desc: "Capital of the Kessari Trade Republic and central vault of the Celestial Exchange.",
                  sectors: [
                    { id: "ledger-tower", name: "Sector 1 · Ledger Spire", leader: "Celestial Exchange Governors", desc: "Quantum clearinghouse backing Astral Credits across all nine galaxies." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "concordia-major",
      name: "Concordia Major",
      holder: "United Stellar Federation & Iron Hegemony of Karn",
      color: "#4da6ff",
      x: 0.76, y: 0.36,
      links: ["veridian-spire", "liberon-drift", "pyre-vyrm"],
      summary: "Cosmopolitan democracy of 200+ species alongside the mighty Karn shipyards of Kharos Forge.",
      regions: [
        {
          id: "civic-core", name: "Civic Core", leader: "Chancellor Elena Okoro-Vance", color: "#4da6ff", x: 0.45, y: 0.42,
          systems: [
            {
              id: "helios-arc", name: "Helios-Arc", leader: "Governor-Council of Helios", x: 0.4, y: 0.45,
              planets: [
                {
                  id: "concordia", name: "Concordia", type: "Core", R: 3, M: 5, grade: "VI",
                  leader: "Chancellor Elena Okoro-Vance",
                  desc: "Federation capital—a shimmering Dyson-ring metropolis built around a white-gold star.",
                  sectors: [
                    { id: "senate-arc", name: "Sector 1 · Grand Senate Ring", leader: "Senate Speaker", desc: "Holographic amphitheater where 200+ species debate galactic law." },
                    { id: "neon-commons", name: "Sector 14 · Skyway Commons", leader: "Civic Mayor Rina", desc: "Dense multi-species transit district with endless street food and skiff lanes." }
                  ]
                }
              ]
            },
            {
              id: "sophia-sys", name: "Sophia", leader: "Dean Alaric Prism", x: 0.7, y: 0.62,
              planets: [
                {
                  id: "scholarium-prime", name: "Scholarium Prime", type: "Core", R: 2, M: 4, grade: "VI",
                  leader: "Dean Alaric Prism",
                  desc: "Academy moon where Flux ranks are tested and universal licenses issued.",
                  sectors: [
                    { id: "resonance-spire", name: "Sector 1 · Resonance Tower", leader: "Examiner Council", desc: "Calibration arena measuring every power path on the F-to-Beyond scale." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "iron-anvil", name: "Iron Anvil", leader: "High Forge-Marshal Torgrim Ironbrow", color: "#ff7a3d", x: 0.74, y: 0.68,
          systems: [
            {
              id: "kharos-sys", name: "Kharos", leader: "Seven Foundry Clans", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "kharos-forge", name: "Kharos Forge", type: "Military", R: 5, M: 5, grade: "VI",
                  leader: "High Forge-Marshal Torgrim Ironbrow",
                  desc: "Karn artificial forge-world ringed by 400 km orbital drydocks building the finest warships alive.",
                  sectors: [
                    { id: "anvil-yards", name: "Sector 1 · Anvil Orbital Yards", leader: "Forge-Lord Dain", desc: "Zero-G plasma smelters forging Karn Star-Steel dreadnought hulls." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "liberon-drift",
      name: "Liberon Drift",
      holder: "United Stellar Federation & Aurelian Outer Fringe",
      color: "#7dd3fc",
      x: 0.78, y: 0.16,
      links: ["solis-aurelia", "concordia-major", "null-lattice-rim"],
      summary: "The Federation's frontier galaxy: mercenary strongholds, Marrow mines, and peaceful backwater colonies.",
      regions: [
        {
          id: "silver-frontier", name: "Silver Frontier", leader: "Regional Governor Sato", color: "#7dd3fc", x: 0.42, y: 0.48,
          systems: [
            {
              id: "iron-reach", name: "Iron-Reach", leader: "Guildmaster Garrick Vance-Korr", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "bastion-7", name: "Bastion-7", type: "Military", R: 2, M: 5, grade: "V",
                  leader: "Guildmaster Garrick Vance-Korr",
                  desc: "Fortified orbital city serving as the headquarters of the Iron Contract Guild.",
                  sectors: [
                    { id: "contract-hall", name: "Sector 1 · Grand Board", leader: "Chief Arbiter", desc: "Holographic contract wall posting F-rank escorts up to Galaxy-class bounties." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "shattered-belt", name: "Shattered Belt", leader: "Marrow Regional Director", color: "#f59e0b", x: 0.72, y: 0.62,
          systems: [
            {
              id: "salis-iv", name: "Salis-IV", leader: "Chairman Viktor Marrow (Proxy)", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "salt-star-mines", name: "Salt-Star Mines", type: "Resource", R: 5, M: 2, grade: "IV",
                  leader: "Director Krell",
                  desc: "Vast Flux-crystal mining belt operated by Marrow Consolidated.",
                  sectors: [
                    { id: "shaft-09", name: "Sector 9 · Deep Crystal Shaft", leader: "Foreman Vex", desc: "Zero-G extractor rigs patrolled by corporate security corvettes." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "pyre-vyrm",
      name: "Pyre-Vyrm Galaxy",
      holder: "Draconic Ascendancy of Vyrm & Holy Kingdom of Lumeris",
      color: "#ff5733",
      x: 0.72, y: 0.72,
      links: ["veridian-spire", "concordia-major", "null-lattice-rim"],
      summary: "A volcanic crucible split by ancient rivalry—dragonkin fire on one side, Lumerian divine light on the other.",
      regions: [
        {
          id: "cinder-core", name: "Cinder Core", leader: "High Overlord Ignis Vyrmhart", color: "#ff5733", x: 0.34, y: 0.4,
          systems: [
            {
              id: "vyrm-alpha", name: "Vyrm-Alpha", leader: "Clan Vyrmhart", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "vyrmspire", name: "Vyrmspire", type: "Core", R: 4, M: 5, grade: "VI",
                  leader: "High Overlord Ignis Vyrmhart",
                  desc: "Hollowed volcanic super-earth ringed by plasma foundries and the Grand Crucible Arena.",
                  sectors: [
                    { id: "crucible-arena", name: "Sector 1 · The Crucible", leader: "Draka Vyrmhart", desc: "Sanctioned Flux duel coliseum where noble titles change hands by combat." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "radiant-halo", name: "Radiant Halo", leader: "Arch-Seraphina Celestine-Lumia", color: "#ffe066", x: 0.72, y: 0.38,
          systems: [
            {
              id: "solenne-sys", name: "Solenne", leader: "Cathedral Synod", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "solenne-basilica", name: "Solenne Basilica", type: "Core", R: 2, M: 5, grade: "VI",
                  leader: "Arch-Seraphina Celestine-Lumia",
                  desc: "Cathedral-world plated in photonic gold, worshipping Flux as divine radiance.",
                  sectors: [
                    { id: "choir-spire", name: "Sector 1 · Photonic Nave", leader: "High Cantor", desc: "Resonant light-cathedral amplifying battle-cleric shields across orbit." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "ashen-rift", name: "Ashen Rift", leader: "Unclaimed (Contested Salvage)", color: "#94a3b8", x: 0.52, y: 0.75,
          systems: [
            {
              id: "twin-flame-wreckage", name: "Twin-Flame Wreckage", leader: "None (Ghost Fleet Patrols)", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "graveyard-of-stars", name: "Graveyard of Stars", type: "Abandoned", R: 4, M: 1, grade: "IV",
                  leader: "Unclaimed",
                  desc: "Three shattered systems of dead dreadnoughts from the Twin-Flame War, haunted by Scrap-Hounds.",
                  sectors: [
                    { id: "hulk-belt", name: "Sector 7 · Dreadnought Drift", leader: "Salvage Crews", desc: "Drifting 18 km warship carcasses packed with intact Grade V reactors." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "wildreach-expanse",
      name: "Wildreach Expanse",
      holder: "Wildmane Confederacy & Frontier Kingdoms",
      color: "#a855f7",
      x: 0.16, y: 0.68,
      links: ["andaris", "umbral-veil"],
      summary: "Untamed frontier of beastkin packs, backwater warlords, and the monster-choked abyss called The Maw.",
      regions: [
        {
          id: "savanna-rim", name: "Savanna Rim", leader: "Warchief-Speaker Ragna Bloodfang", color: "#f97316", x: 0.35, y: 0.42,
          systems: [
            {
              id: "krag-sys", name: "Krag", leader: "Bloodfang Pack", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "kraghold-drift", name: "Kraghold Drift", type: "Frontier", R: 3, M: 4, grade: "IV",
                  leader: "Warchief-Speaker Ragna Bloodfang",
                  desc: "Chained asteroid archipelago serving as the Wildmane Confederacy's war-moot.",
                  sectors: [
                    { id: "moot-rock", name: "Sector 1 · Great Moot", leader: "Pack Elders", desc: "Open-air dome halls where 40 beastkin clans settle blood-oaths." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "maw-border", name: "Maw-Border", leader: "Hunters' Lodge Watch", color: "#ef4444", x: 0.66, y: 0.62,
          systems: [
            {
              id: "maw-core", name: "Maw-Core", leader: "Unclaimed (Hazard Zone)", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "the-maw", name: "The Maw", type: "Frontier", R: 5, M: 1, grade: "III",
                  leader: "None",
                  desc: "Monster-infested galactic core swarming with Iron-Maw Behemoths and Maw-Broodmothers.",
                  sectors: [
                    { id: "outer-teeth", name: "Sector 0 · Outer Teeth", leader: "Master Huntress Yuna", desc: "Forward hunter beacon where elite squads launch core-harvesting raids." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "umbral-veil",
      name: "Umbral Veil Galaxy",
      holder: "Noctis Umbral Kingdom & Rook Syndicate",
      color: "#ff2a9d",
      x: 0.36, y: 0.80,
      links: ["andaris", "veridian-spire", "wildreach-expanse"],
      summary: "A dark-matter shrouded galaxy hiding the secretive Noctis Kingdom and the neon underworld of Port Nadir.",
      regions: [
        {
          id: "shadow-core", name: "Shadow Core", leader: "Sovereign Vaelor Tenebris", color: "#c084fc", x: 0.38, y: 0.42,
          systems: [
            {
              id: "vespera-sys", name: "Vespera", leader: "Tenebris Shadow Peers", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "vespera-sanctum", name: "Vespera Sanctum", type: "Core", R: 2, M: 5, grade: "VI",
                  leader: "Sovereign Vaelor Tenebris",
                  desc: "Obsidian capital orbiting a dim neutron star; outsiders require a Blood-Seal visa.",
                  sectors: [
                    { id: "obsidian-screen", name: "Sector 1 · Obsidian Screen", leader: "Lady Nyxara Tenebris", desc: "Cloaked palace of dark-matter glass and silent court intrigue." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "obsidian-rim", name: "Obsidian Rim", leader: "Don Silas Rook", color: "#ff2a9d", x: 0.72, y: 0.6,
          systems: [
            {
              id: "nadir-0", name: "Nadir-0", leader: "Rook Syndicate", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "port-nadir", name: "Port Nadir", type: "Black", R: 2, M: 4, grade: "V",
                  leader: "Don Silas Rook",
                  desc: "Largest Black World in the Known Reach—neon rain, black auctions, and zero imperial jurisdiction.",
                  sectors: [
                    { id: "velvet-mile", name: "Sector 4 · Velvet Mile", leader: "Kira 'Magpie' Rook", desc: "Sky-racer circuits, syndicate casinos, and untraceable bounty boards." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "null-lattice-rim",
      name: "Null-Lattice Rim",
      holder: "Axiom Collective & Aurelian 4th Outer Arm",
      color: "#22d3ee",
      x: 0.88, y: 0.56,
      links: ["liberon-drift", "pyre-vyrm"],
      summary: "The cold outer edge of the Known Reach—domain of the Axiom Collective and the newly awakened Silent Gate.",
      regions: [
        {
          id: "logic-array", name: "Logic Array", leader: "Avatar-Node Zero-Prime", color: "#22d3ee", x: 0.4, y: 0.42,
          systems: [
            {
              id: "zero-point", name: "Zero-Point", leader: "Prime Lattice Mind", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "zero-point-array", name: "Zero-Point Array", type: "Core", R: 3, M: 5, grade: "VI",
                  leader: "Avatar-Node Zero-Prime",
                  desc: "Mirror-black Dyson swarm of quantum processors bordering Grade VII Precursor capability.",
                  sectors: [
                    { id: "node-0", name: "Sector 0 · Consensus Core", leader: "Zero-Prime", desc: "Geometric orbital sanctuary where synthetic minds model galactic futures." }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "dead-gate-margin", name: "Dead-Gate Margin", leader: "Contested (Expeditionary Fleets)", color: "#e879f9", x: 0.76, y: 0.58,
          systems: [
            {
              id: "terminus-0", name: "Terminus-0", leader: "Joint Warden–Pathfinder Quarantine", x: 0.5, y: 0.5,
              planets: [
                {
                  id: "the-silent-gate", name: "The Silent Gate", type: "Frontier", R: 1, M: 4, grade: "VII",
                  leader: "Lattice Wardens (Quarantine)",
                  desc: "Ancient dead Precursor arch that just ignited with pale violet fire toward an unmapped tenth galaxy.",
                  sectors: [
                    { id: "event-horizon", name: "Sector 0 · Violet Aperture", leader: "Pathfinder Captain Renji", desc: "Forward probe station recording unknown Galaxy-class signals from beyond." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ],

  powers: [
    {
      id: "aurelian", name: "Aurelian Sovereign Empire", short: "Aurelian", color: "#ffb84d",
      gov: "Feudal-Imperial Monarchy (Solar Throne + Noble Houses)",
      leader: "Emperor Cassian VII Aurelian", leaderRank: "System",
      capital: "Aurelion (Solis-Aurelia)", territory: "4 Galaxies", grade: "VI",
      doctrine: "Golden Phalanx capital-ship formations & noble Flux Knights.",
      ships: "Sovereign-class Dreadnoughts (18 km), Solaris Star-Carriers",
      culture: "Opulent cyber-baroque aristocracy; noble crests double as digital access keys.",
      stats: { military: 98, economy: 92, tech: 90, territory: 100 },
      relations: { federation: "Rival", kessari: "Partner", vyrm: "Tense", lumeris: "Cordial", axiom: "Negotiating" }
    },
    {
      id: "federation", name: "United Stellar Federation", short: "Federation", color: "#4da6ff",
      gov: "Parliamentary Republic (200+ Races, Chancellor + Senate)",
      leader: "Chancellor Elena Okoro-Vance", leaderRank: "Unit",
      capital: "Concordia (Concordia Major)", territory: "2 Galaxies", grade: "VI",
      doctrine: "Modular combined-arms fleets, drone swarms, multi-species squads.",
      ships: "Aegis-class Fleet Carriers, Vanguard Rail-Cruisers",
      culture: "Bustling, cosmopolitan spacepunk democracy with fierce civic pride.",
      stats: { military: 90, economy: 94, tech: 92, territory: 78 },
      relations: { aurelian: "Rival", karn: "Ally", kessari: "Partner", lumeris: "Wary" }
    },
    {
      id: "sylvaran", name: "Sylvaran Dominion", short: "Sylvaran", color: "#38f59f",
      gov: "Matriarchal Royal Court & Circle of Canopy Sages",
      leader: "Eternal Queen Lyraea Vaelith", leaderRank: "Region",
      capital: "Elarion Bloom (Veridian Spire)", territory: "Heartwood Arm", grade: "VI",
      doctrine: "Precision ambush, bio-psionic jamming, self-healing living bio-ships.",
      ships: "Verdant-class Bio-Cruisers, Seedship World-Arks",
      culture: "Serene, isolationist, ageless star-elf botanical star-engineering.",
      stats: { military: 82, economy: 78, tech: 93, territory: 58 },
      relations: { kessari: "Trade", aurelian: "Cool", federation: "Cordial" }
    },
    {
      id: "vyrm", name: "Draconic Ascendancy of Vyrm", short: "Vyrm", color: "#ff5733",
      gov: "Meritocratic Stratocracy (Rule of the Crucible)",
      leader: "High Overlord Ignis Vyrmhart", leaderRank: "Region",
      capital: "Vyrmspire (Pyre-Vyrm)", territory: "Cinder Core", grade: "V–VI",
      doctrine: "Shock-assault spearheads & dragonkin hull-boarding elites.",
      ships: "Cindermaw Assault Battleships, Drake Boarding Corvettes",
      culture: "Proud, honor-obsessed; any title can be challenged in Flux duels.",
      stats: { military: 94, economy: 70, tech: 80, territory: 62 },
      relations: { lumeris: "Enemy", karn: "Respect", wildmane: "Respect", aurelian: "Tense" }
    },
    {
      id: "kessari", name: "Kessari Trade Republic", short: "Kessari", color: "#ffd859",
      gov: "Oligarchic Merchant Republic (Council of Twelve Ledgers)",
      leader: "First Factor Aurelius Kessari", leaderRank: "A",
      capital: "Kessara Prime & Halcyon Ring", territory: "Golden Rim + Enclaves in 6 Galaxies", grade: "VI",
      doctrine: "Iron Contract mercenaries, orbital defense grids, economic embargoes.",
      ships: "Gilded-Hull Super-Freighters, Escort-Coin Frigates",
      culture: "Everything has a price, a contract, and an escrow account.",
      stats: { military: 68, economy: 100, tech: 88, territory: 55 },
      relations: { aurelian: "Partner", federation: "Partner", sylvaran: "Trade", wildmane: "Trade" }
    },
    {
      id: "lumeris", name: "Holy Kingdom of Lumeris", short: "Lumeris", color: "#ffe066",
      gov: "Theocratic Monarchy (Radiant Sovereign & Synod)",
      leader: "Arch-Seraphina Celestine-Lumia", leaderRank: "System",
      capital: "Solenne Basilica (Pyre-Vyrm)", territory: "Radiant Halo", grade: "V–VI",
      doctrine: "Heavy shield-walls, solar-lance artillery, battle-clerics.",
      ships: "Cathedral-class Solar Battleships, Halo Shield Frigates",
      culture: "Devout, photonic-gold splendor; worships Flux as divine light.",
      stats: { military: 86, economy: 74, tech: 84, territory: 56 },
      relations: { vyrm: "Enemy", axiom: "Hostile", aurelian: "Cordial" }
    },
    {
      id: "karn", name: "Iron Hegemony of Karn", short: "Karn", color: "#ff7a3d",
      gov: "Guild-Military Junta (High Forge-Marshal & 7 Clans)",
      leader: "High Forge-Marshal Torgrim Ironbrow", leaderRank: "Planet",
      capital: "Kharos Forge (Concordia Major)", territory: "Iron Anvil Region", grade: "VI",
      doctrine: "Unbreakable star-steel armor, siege railguns, industrial attrition.",
      ships: "Anvil-class Siege Titans, Hammerhead Heavy Cruisers",
      culture: "Blunt, proud master shipwrights—best hull builders alive.",
      stats: { military: 88, economy: 86, tech: 91, territory: 48 },
      relations: { federation: "Ally", vyrm: "Respect", aurelian: "Mercenary Pricing" }
    },
    {
      id: "wildmane", name: "Wildmane Confederacy", short: "Wildmane", color: "#f97316",
      gov: "Loose Tribal Confederation (40+ Beastkin Clans)",
      leader: "Warchief-Speaker Ragna Bloodfang", leaderRank: "Planet",
      capital: "Kraghold Drift (Wildreach Expanse)", territory: "Savanna Rim & Fang-Nebula", grade: "IV–V",
      doctrine: "Fast wolf-pack raiders, boarding actions, monster-taming cavalry.",
      ships: "Fang-class Fast Destroyers, Prowler Stealth Skiffs",
      culture: "Fierce, pack-loyal frontier hunters tied to the Hunters' Lodge.",
      stats: { military: 79, economy: 58, tech: 68, territory: 64 },
      relations: { aurelian: "Skirmish", kessari: "Trade", vyrm: "Respect" }
    },
    {
      id: "noctis", name: "Noctis Umbral Kingdom", short: "Noctis", color: "#c084fc",
      gov: "Veiled Autocracy (Obsidian Screen & Shadow Peers)",
      leader: "Sovereign Vaelor Tenebris", leaderRank: "System",
      capital: "Vespera Sanctum (Umbral Veil)", territory: "Shadow Core", grade: "VI",
      doctrine: "Cloaked sensor-ghost fleets, gravity traps, surgical strikes.",
      ships: "Wraith-class Stealth Cruisers, Eclipse Interdictors",
      culture: "Secretive gothic-spacepunk; outsiders require a Blood-Seal visa.",
      stats: { military: 85, economy: 72, tech: 94, territory: 50 },
      relations: { aurelian: "Neutral", federation: "Neutral", axiom: "Watchful" }
    },
    {
      id: "axiom", name: "Axiom Collective", short: "Axiom", color: "#22d3ee",
      gov: "Distributed Consensus Intelligence (Prime Lattice Mind)",
      leader: "Avatar-Node Zero-Prime", leaderRank: "Galaxy",
      capital: "Zero-Point Array (Null-Lattice Rim)", territory: "Logic Array", grade: "VI+",
      doctrine: "Predictive warfare calculating enemy moves minutes ahead.",
      ships: "Monolith-class Geometric Cruisers, Fractal Swarm Carriers",
      culture: "Cool, polite synthetic AIs bordering Grade VII Precursor tech.",
      stats: { military: 95, economy: 88, tech: 99, territory: 52 },
      relations: { lumeris: "Hostile", aurelian: "Negotiating", noctis: "Watchful" }
    }
  ],

  families: [
    { name: "House Aurelian", head: "Emperor Cassian VII", heir: "Crown Princess Seraia (Unit)", faction: "Aurelian Empire", assets: "Solar Throne, Crown Worlds, Imperial Guard", secret: "Royal bloodline carries a dormant Precursor gene-key resonating with the Silent Gate." },
    { name: "House Valcrest", head: "Archduke Marcus Valcrest (Planet)", heir: "Lady Vespera Valcrest (Unit)", faction: "Aurelian Empire", assets: "Andaris Galaxy governance, 4th & 7th Imperial Fleets", secret: "Quietly constructing an independent shipyard in Amber Drift in case the Empire fractures." },
    { name: "House Seraphine", head: "Duchess Isadora Seraphine (Sector)", heir: "Lord Julian Seraphine (A)", faction: "Aurelian Empire", assets: "Gate-toll charters across 2 galaxies, Celestial Exchange stakes", secret: "Two senior cousins sit on the criminal Hollow Court." },
    { name: "The Vaelith Line", head: "Eternal Queen Lyraea Vaelith (Region)", heir: "Princess Sylphira Vaelith (Planet)", faction: "Sylvaran Dominion", assets: "Elarion Bloom Seed-Vaults, living bio-ship lineages", secret: "The World-Tree is dreaming of a forgotten galaxy beyond the Silent Gate." },
    { name: "Okoro-Vance Family", head: "Chancellor Elena Okoro-Vance (Unit)", heir: "Senator Kofi Okoro-Vance (B)", faction: "Stellar Federation", assets: "Federation political dynasty (5 Chancellors), Concordia civic trusts", secret: "Maintains an off-books intelligence channel directly to Whisper Exchange." },
    { name: "Clan Vyrmhart", head: "High Overlord Ignis Vyrmhart (Region)", heir: "Draka Vyrmhart (System)", faction: "Draconic Ascendancy", assets: "Vyrmspire plasma foundries, Dragon-Guard legions", secret: "Hoarding an ancient Galaxy-class Leviathan heart beneath Vyrmspire." },
    { name: "The Marrow Family", head: "Chairman Viktor Marrow (A)", heir: "Nadia Marrow (Unit)", faction: "Marrow Consolidated", assets: "Biggest megacorp in the Known Reach; 14 company-owned systems", secret: "Secretly funds Red Nebula Cartel's refinement of Glow to test synthetic Flux cores." },
    { name: "House Kessari", head: "First Factor Aurelius Kessari (A)", heir: "Mirabel Kessari (Unit)", faction: "Kessari Republic", assets: "Halcyon Ring master lease, Kessara Prime vaults", secret: "Holds sovereign debt on three Aurelian duchies and two Federation sectors." },
    { name: "The Tenebris Family", head: "Sovereign Vaelor Tenebris (System)", heir: "Lady Nyxara Tenebris (Planet)", faction: "Noctis Kingdom", assets: "Noctis Umbral Kingdom, dark-matter stealth patents", secret: "Descended from survivors who fled a galaxy devoured by Void Leviathans." },
    { name: "The Rook Family", head: "Don Silas Rook (Sector)", heir: "Kira 'Magpie' Rook (Unit)", faction: "Rook Syndicate", assets: "Port Nadir, Rook Syndicate, 40% of Black World smuggling lanes", secret: "Silas was once an Iron Contract Guild S-tier arbiter who faked his death." }
  ],

  races: [
    { name: "Humans", tag: "Terran-Sovereign", home: "Aurelion / Concordia", rank: "F – A (Elites: System)", power: "High Flux versatility & rapid skill awakening", desc: "Adaptable empire-builders and frontier hustlers; live 120–250 years with Grade V medicine." },
    { name: "Star-Elves", tag: "Sylvarani", home: "Elarion Bloom", rank: "D – Unit (Elders: Region)", power: "Innate astral & botanical magic", desc: "Tall, luminous-eyed star-engineers with 3,000+ year lifespans who grow living bio-ships." },
    { name: "Dragonkin", tag: "Vyrmborn", home: "Vyrmspire", rank: "C – Sector (Lords: Region)", power: "Draconic Bloodline Flame & high-output Flux", desc: "Horned, scaled martial duelists built for high-gravity crucibles." },
    { name: "Karn", tag: "Forge-Dwarves", home: "Kharos Forge", rank: "D – Unit", power: "Innate Runesmithing on alloys", desc: "Compact, dense-boned master shipwrights and heat-resistant foundry engineers." },
    { name: "Beastkin", tag: "Wildmane Kin", home: "Wildreach Expanse", rank: "E – Unit (Chiefs: Planet)", power: "Primal Instinct & Beast-Shift surges", desc: "Lupine, feline, avian, and ursine clans known for explosive reflexes and fierce loyalty." },
    { name: "Umbralkin", tag: "Noctis Veilborn", home: "Vespera Sanctum", rank: "D – Sector", power: "Shadow-Step & sensor-dampening aura", desc: "Pale twilight humanoids with light-bending hair; poets and masters of espionage." },
    { name: "Synthetics", tag: "Axiom Frames", home: "Zero-Point Array", rank: "C – Planet (Net: Galaxy)", power: "Overclock computation & Flux-grid sync", desc: "Nanite-alloy chassis housing quantum minds, curious about organic emotion." },
    { name: "Lumerians", tag: "Halo-Born", home: "Solenne Basilica", rank: "D – Sector", power: "Photonic healing & hard-light constructs", desc: "Golden-freckled devotees whose innate haloes flare when channeling Flux." },
    { name: "Kessari", tag: "Gilded Kin", home: "Kessara Prime", rank: "F – B", power: "Innate Ledger-Sense (reads micro-lies & value)", desc: "Slender bronze-gold diplomats and merchants who rule by trade and escrow." },
    { name: "Valkyr-Avian", tag: "Sky-Seraphs", home: "Aeris-Spire", rank: "D – A", power: "Zero-G aerodynamics & atmospheric lightning", desc: "Four-meter winged aces sought after as elite starfighter pilots and couriers." },
    { name: "Abyssal Merfolk", tag: "Nereid-Void", home: "Pelagios-IX", rank: "E – A", power: "Hydro-cryo control & sonar-psionics", desc: "Bioluminescent amphibious divers specializing in deep-sea mining and salvage." },
    { name: "Crystallids", tag: "Quartz-Sentients", home: "Prism-Belt", rank: "C – Unit", power: "Natural Flux batteries & beam refraction", desc: "Faceted silicate beings who serve as Scholarium examiners and scholars." },
    { name: "Oni-Scrap", tag: "Jotun-Rim Kin", home: "Rust-Crown Belt", rank: "C – Sector", power: "Kinetic shock absorption & berserk cultivation", desc: "Towering 3-meter horned bruisers prized on heavy salvage crews and boarding teams." },
    { name: "Kitsune-Astral", tag: "Nine-Tail Starfolk", home: "Kitsunebi-Drift", rank: "D – Planet", power: "Illusion weaving & star-fire cultivation", desc: "Fox-eared mystics whose tails multiply (1–9) as their cultivation ascends." },
    { name: "Moth-Weavers", tag: "Selenids", home: "Dusk-Canopy", rank: "F – B", power: "Electromagnetic thread-sensing", desc: "Delicate wing-cloaked prodigies in cyber-hacking and Lattice micro-repair." },
    { name: "Void-Touched", tag: "Flux-Mutants", home: "Deep Space", rank: "E – System", power: "Wild spatial & rift-folding skills", desc: "Star-speckled drifters born near rifts; natural Pathfinders and Gate Rats." }
  ],

  floraFauna: [
    { name: "Star-Lotus", place: "Elarion Bloom", note: "Bioluminescent flower refined into high-grade Flux elixirs." },
    { name: "Iron-Moss", place: "Kharos Forge", note: "Metallic lichen grown on ship hulls to blunt micrometeorites." },
    { name: "Void-Kelp", place: "Nebula Farms", note: "Mile-long floating tendrils harvested for oxygen gel and biofuel." },
    { name: "Ash-Drakes", place: "Vyrmspire", note: "Winged lava-lizards kept as hunting hounds by dragonkin nobles." },
    { name: "Neon-Mantas", place: "Halcyon Ring", note: "Domesticated gliding rays drifting through artificial ring skyways." },
    { name: "Glass-Stags", place: "Liberon Drift", note: "Crystalline herbivores whose antlers are forged into Flux foci." }
  ],

  monsters: [
    { name: "Hull-Mite Swarm", rank: "F", habitat: "Backwater Docks", size: "0.2 m (Swarm)", desc: "Vacuum beetles that chew hull plating and siphon reactor heat." },
    { name: "Drift-Jelly", rank: "D", habitat: "Trade Lanes", size: "40 m", desc: "Translucent cnidarians whose bio-EMP tendrils stall passing skiffs." },
    { name: "Scrap-Hound", rank: "C", habitat: "Graveyard of Stars", size: "6 m", desc: "Pack-hunting cyber-organic scavengers that ambush salvage crews." },
    { name: "Solar-Manta", rank: "B", habitat: "Stellar Coronae", size: "200 m", desc: "Winged flare-surfers hunted for their radiant shield-membranes." },
    { name: "Rift-Stalker", rank: "A", habitat: "Jump-Gate Pylons", size: "35 m", desc: "Chameleon ambush predators that phase-pounce on freighters." },
    { name: "Abyssal Kraken", rank: "Unit", habitat: "Deep Nebulae", size: "1.2 km", desc: "Void cephalopods capable of crushing cruisers in gravity tentacles." },
    { name: "Bone-Wyrm of the Drift", rank: "Unit", habitat: "Asteroid Belts", size: "1.8 km", desc: "Armored asteroid-borers that hollow mining moons and spit slag." },
    { name: "Nebula-Phoenix", rank: "Sector", habitat: "Ionized Clouds", size: "4.5 km", desc: "Living plasma-birds whose core feathers power Grade VI shields." },
    { name: "Iron-Maw Behemoth", rank: "Sector", habitat: "The Maw", size: "9 km", desc: "Dreadnought-sized beasts that digest warships to thicken their shells." },
    { name: "Eclipse-Serpent", rank: "Planet", habitat: "Umbral Rims", size: "40 km", desc: "Dark-matter leviathans able to coil around a moon and strip its field." },
    { name: "Star-Eater Whale", rank: "Planet", habitat: "Blue Giants", size: "30 km", desc: "Peaceful astral cetaceans grazing stellar flares—apocalyptic if provoked." },
    { name: "Maw-Broodmother", rank: "System", habitat: "The Maw Core", size: "85 km", desc: "Hive-queens spawning endless bio-fleets; require crusade-scale fleets." },
    { name: "Chrono-Hydra", rank: "Region", habitat: "Broken Precursor Gates", size: "120 km", desc: "Mythic multi-headed anomalies whose strikes arrive from offset seconds." },
    { name: "Void Leviathan", rank: "Galaxy", habitat: "Unmapped Space", size: "Stellar-Scale", desc: "Abyssal prime devourers recorded in Tenebris vaults; rumored Beyond." }
  ],

  ranks: [
    { id: "F", band: "Personal", benchmark: "Awakened rookie, street brawler, dock hand.", examples: "Hull-Mite Swarm, F-Rank Merc" },
    { id: "E", band: "Personal", benchmark: "Trained militia, novice hunter, armed security.", examples: "Dock Patrol, Frontier Scout" },
    { id: "D", band: "Personal", benchmark: "Squad specialist, licensed bounty hunter.", examples: "Drift-Jelly, Guild Veteran" },
    { id: "C", band: "Personal", benchmark: "Can disable light skiffs or hold a city block alone.", examples: "Scrap-Hound, Elite Enforcer" },
    { id: "B", band: "Personal", benchmark: "Peer of corvettes; senior knights & hunters.", examples: "Solar-Manta, Senator Kofi" },
    { id: "A", band: "Personal", benchmark: "Peak personal tier; can shatter a frigate.", examples: "Rift-Stalker, Aurelius Kessari, Viktor Marrow" },
    { id: "Unit", band: "Strategic", benchmark: "Equals an entire military unit or cruiser squadron.", examples: "Abyssal Kraken, Chancellor Elena, Seraia Aurelian, Kira Rook" },
    { id: "Sector", band: "Strategic", benchmark: "Can level or defend a planetary sector or ring.", examples: "Iron-Maw Behemoth, Don Silas Rook, Yuna Frostfang, Duchess Isadora" },
    { id: "Planet", band: "Cosmic", benchmark: "Can glass, shield, or shatter a world.", examples: "Eclipse-Serpent, Archduke Valcrest, Torgrim Ironbrow, Ragna Bloodfang" },
    { id: "System", band: "Cosmic", benchmark: "Can dominate or devastate an entire star system.", examples: "Maw-Broodmother, Emperor Cassian VII, Celestine-Lumia, Vaelor Tenebris" },
    { id: "Region", band: "Cosmic", benchmark: "Power felt across a galactic region (thousands of stars).", examples: "Chrono-Hydra, Eternal Queen Lyraea, High Overlord Ignis" },
    { id: "Galaxy", band: "Apex", benchmark: "Living strategic weapon reshaping galactic wars.", examples: "Void Leviathan, Axiom Prime Lattice Mind" },
    { id: "Beyond", band: "Transcendent", benchmark: "Exceeds galactic measure; nears Hyperabyss crossers.", examples: "Eon the Dreamer, Rumored Prime Devourers" }
  ],

  powerPaths: [
    { name: "Flux Awakening", share: "Most Common", internal: "Core Stages 1–9 (Scholarium)", cost: "Core Burnout — overdrawing cracks the Flux Core.", desc: "Drawing ambient cosmic Flux into an internal core for shields, lances, and overdrive steps." },
    { name: "Innate Magic", share: "Racial / Bloodline", internal: "Dewdrop › Petal › Canopy › World-Root › Star-Bloom", cost: "Astral Exhaustion & mana droughts in dead-space.", desc: "Casting through natural astral circuits—signature of Star-Elves and Lumerian clerics." },
    { name: "Power Cultivation", share: "Sects & Martial Clans", internal: "Body Tempering › Star-Sea › Void-Bridge › Celestial Sovereign", cost: "Qi Deviation & tribulation bottlenecks.", desc: "Meditative refinement of body, spirit, and star-qi; slow early growth, immense longevity." },
    { name: "Racial Powers & Skills", share: "Innate", internal: "Bloodline Purity / Awakening Tiers", cost: "Stamina burn & genetic ceiling.", desc: "Draconic Flame, Karn Runesmithing, Umbral Shadow-Step, Kessari Ledger-Sense." },
    { name: "Cybernetic Augmentation", share: "Spacepunk / Corporate", internal: "Mk.I Street › Mk.III Mil-Spec › Mk.V Valkyrie › Mk.VII Titan", cost: "Chrome-Drift (neural desync) & massive upkeep.", desc: "Grade V–VI chrome, neural accelerators, and miniature Flux reactors." },
    { name: "Monster-Core Absorption", share: "Hunters' Lodge", internal: "Trophy-Bound › Core-Grafted › Sovereign-Host", cost: "Beast-Taint — monstrous instincts bleed into the mind.", desc: "Refining space-monster cores into weapons or directly into one's body." }
  ],

  techGrades: [
    { grade: "I", name: "Planetbound", desc: "Pre-spaceflight; chemical engines, early electricity or feudal tech.", ex: "Wildreach primitive preserves" },
    { grade: "II", name: "Orbital", desc: "Satellites, early stations, fusion power, planetary comms.", ex: "Oakhaven-12, frontier colonies" },
    { grade: "III", name: "Interplanetary", desc: "Torch-drives, intra-system freight, asteroid cities.", ex: "Rust-Crown IV, The Maw outposts" },
    { grade: "IV", name: "Interstellar", desc: "Personal & commercial Fold-Drives, shields, basic chrome.", ex: "Wildmane Confederacy, merc gunships" },
    { grade: "V", name: "Galactic", desc: "Artificial planets, ring-worlds, galaxy holonets, Flux-tech.", ex: "Halcyon Ring, Port Nadir, Bastion-7" },
    { grade: "VI", name: "Intergalactic", desc: "Dyson cities, capital dreadnoughts, dark-matter stealth.", ex: "Aurelion, Concordia, Kharos Forge, Vespera" },
    { grade: "VII", name: "Precursor", desc: "Lattice jump-gates, spacetime folding, reality-anchors.", ex: "Nexus Prime Core, The Silent Gate" }
  ],

  ships: [
    { name: "Personal Skiff", lengthM: 14, range: "8–18 m", role: "Everyday commuter ('space car')", owners: "Citizens, couriers, racers" },
    { name: "Starfighter", lengthM: 22, range: "15–30 m", role: "High-G interceptor & dogfighter", owners: "Navies, Valkyr aces, pirates" },
    { name: "Merc Gunship", lengthM: 60, range: "35–80 m", role: "Fold-drive squad transport & striker", owners: "Iron Contract squads, hunters" },
    { name: "Corvette", lengthM: 160, range: "90–220 m", role: "Fast patrol, customs, & raid craft", owners: "Barons, Crimson Tide, corp sec" },
    { name: "Frigate", lengthM: 380, range: "250–500 m", role: "Fleet escort & deep-space scout", owners: "Great Powers, Pathfinder Guild" },
    { name: "Destroyer", lengthM: 850, range: "550–1,100 m", role: "Anti-ship & monster hunter-killer", owners: "Navies, Hunters' Lodge" },
    { name: "Cruiser", lengthM: 2400, range: "1.2–3.5 km", role: "Regional enforcer & mobile guild hall", owners: "Marquises, Federation, Marrow" },
    { name: "Super-Freighter", lengthM: 5500, range: "2–8 km", role: "Intergalactic bulk cargo train", owners: "Merchants' Concord, Kessari" },
    { name: "Battleship / Carrier", lengthM: 9000, range: "4–12 km", role: "Fleet centerpiece & fighter carrier", owners: "Dukes, Archdukes, Great Powers" },
    { name: "Dreadnought", lengthM: 18000, range: "12–22 km", role: "System-subduing strategic war-machine", owners: "Imperial Crown, Vyrm, Federation" },
    { name: "Titan / World-Ark", lengthM: 65000, range: "25–100+ km", role: "Mobile artificial moon / siege ark", owners: "Karn Anvil, Sylvaran Seedship, Axiom" }
  ],

  guilds: [
    { name: "Iron Contract Guild", kind: "Mercenary Guild", hq: "Bastion-7 (Liberon Drift)", desc: "Issues universal dog-tags and F-to-Galaxy ranked contracts. Mercs keep 85% of payouts; 15% covers escrow and rescue insurance." },
    { name: "Pathfinder Guild", kind: "Explorers", hq: "Nexus Prime", desc: "Charts unmapped fold-lanes and auctions star-maps. Leading the Silent Gate expedition bids." },
    { name: "Lattice Wardens", kind: "Gate Order", hq: "Nexus Prime", desc: "Strictly neutral warrior-engineers defending every Lattice gate. Attacking them triggers a galaxy-wide trade blackout." },
    { name: "Hunters' Lodge", kind: "Monster Hunters", hq: "Halcyon Ring / Maw-Border", desc: "Runs space-monster hunts, certifies core grades, and maintains grand trophy halls." },
    { name: "Scholarium of Flux", kind: "Rank Authority", hq: "Scholarium Prime", desc: "Operates Resonance Towers that test power across all paths and issue tamper-proof Universal Rank Licenses." },
    { name: "Shipwrights' Consortium", kind: "Engineering", hq: "Kharos Forge / Concordia", desc: "Sets hull safety standards, licenses blueprints, and arbitrates shipyard patents." },
    { name: "Merchants' Concord", kind: "Trade Guild", hq: "Halcyon Ring", desc: "Regulates intergalactic freight tariffs, insures convoys, and runs commodity exchanges." },
    { name: "Celestial Exchange", kind: "Intergalactic Bank", hq: "Kessara Prime", desc: "Issues quantum-backed Astral Credits (AC) accepted in all 9 galaxies, even on Black Worlds." },
    { name: "Marrow Consolidated", kind: "Megacorporation", hq: "Salt-Star / 14 Systems", desc: "Largest conglomerate in the Known Reach—builds skiffs, chrome, weapons, and medicine." },
    { name: "Whisper Exchange", kind: "Info Brokers", hq: "Distributed (Echo-Booths)", desc: "Shadowy network trading verified secrets, blackmail, and live fleet telemetry." }
  ],

  criminals: [
    { name: "Rook Syndicate", leader: "Don Silas Rook", base: "Port Nadir", threat: "Sector", desc: "Largest crime empire; runs gambling, smuggling, and grey banking across 4 galaxies with strict business rules." },
    { name: "Crimson Tide", leader: "Admiral Vex 'Red-Wake' Korr", base: "Mobile Armada (300 Ships)", threat: "Sector", desc: "Pirate armada strong enough to levy passage taxes along Wildreach and Andaris borders." },
    { name: "The Chainmasters", leader: "Broker Malakor", base: "Hidden Auction Moons", threat: "Unit", desc: "Illegal trafficking syndicate despised even by rival criminals; high liberation bounties posted by Guilds." },
    { name: "Black Lotus", leader: "Anonymous Council ('Petals')", base: "Unknown", threat: "Planet", desc: "Elite assassins taking contracts on anyone up to imperial Dukes; paid in Precursor relics or vast AC." },
    { name: "Gate Rats", leader: "Decentralized Captains", base: "Lattice Maintenance Tunnels", threat: "A", desc: "Master smugglers who slip contraband through forgotten micro-rifts and gate conduits." },
    { name: "The Hollow Court", leader: "Masked Noble Cabal", base: "Rotating Luxury Yachts", threat: "Sector", desc: "Corrupt nobles, senators, and corporate VPs rigging wars and trading forbidden Grade VII tech." },
    { name: "Red Nebula Cartel", leader: "Chemist-Lord Orlov", base: "Velvet Station / Labs", threat: "Unit", desc: "Distributes Glow, a crimson street drug spiking Flux by 1–2 ranks at the cost of Core Burnout." },
    { name: "Ghost Fleet", leader: "Rogue Commodores", base: "Graveyard of Stars", threat: "Sector", desc: "Deserter warships from the Twin-Flame War hiring out as untraceable deniable firepower." },
    { name: "Nullmark", leader: "Collective Handle '0xVoid'", base: "Holonet Dark-Nodes", threat: "Unit", desc: "Anarchist Moth-Weaver and Synthetic hackers cracking bank ledgers and leaking noble secrets." },
    { name: "Void Reavers", leader: "Prophet Kaelen", base: "Outer Maw", threat: "Planet", desc: "Fanatical raiders worshipping Galaxy-class space monsters and sabotaging gate shields." }
  ],

  figures: [
    { name: "Emperor Cassian VII Aurelian", rank: "System", path: "Flux", faction: "Aurelian Empire", role: "Ruler of the 4-galaxy empire; racing to claim the Silent Gate." },
    { name: "Crown Princess Seraia Aurelian", rank: "Unit", path: "Flux", faction: "House Aurelian", role: "Brilliant heir who sneaks into Halcyon Ring's undercity incognito." },
    { name: "Archduke Marcus Valcrest", rank: "Planet", path: "Flux & Tactics", faction: "House Valcrest", role: "Iron-willed Archduke of Andaris Galaxy." },
    { name: "Duchess Isadora Seraphine", rank: "Sector", path: "Flux", faction: "House Seraphine", role: "Toll-baroness controlling gate wealth across two galaxies." },
    { name: "Chancellor Elena Okoro-Vance", rank: "Unit", path: "Tactical / Psionic", faction: "Stellar Federation", role: "Fifth Chancellor of her dynasty; juggles 200+ species." },
    { name: "Eternal Queen Lyraea Vaelith", rank: "Region", path: "Innate Magic", faction: "Sylvaran Dominion", role: "9,000-year-old star-elf sovereign who remembers the Dark Drift." },
    { name: "High Overlord Ignis Vyrmhart", rank: "Region", path: "Flux & Bloodline", faction: "Draconic Ascendancy", role: "Undefeated dragonkin conqueror of Vyrmspire." },
    { name: "Draka Vyrmhart", rank: "System", path: "Flux & Bloodline", faction: "Clan Vyrmhart", role: "Fierce heir undefeated in 40 Crucible duels." },
    { name: "First Factor Aurelius Kessari", rank: "A", path: "Ledger-Sense", faction: "Kessari Republic", role: "Charming merchant prince who never loses a deal." },
    { name: "Arch-Seraphina Celestine-Lumia", rank: "System", path: "Radiant Flux", faction: "Holy Kingdom of Lumeris", role: "Golden-haloed saintess-queen of Solenne Basilica." },
    { name: "High Forge-Marshal Torgrim Ironbrow", rank: "Planet", path: "Runesmithing", faction: "Iron Hegemony of Karn", role: "Master shipwright of Kharos Forge." },
    { name: "Warchief-Speaker Ragna Bloodfang", rank: "Planet", path: "Primal Flux / Cultivation", faction: "Wildmane Confederacy", role: "Scarred lupine beastkin uniting 40 frontier packs." },
    { name: "Sovereign Vaelor Tenebris", rank: "System", path: "Umbral Flux", faction: "Noctis Kingdom", role: "Masked monarch of Vespera Sanctum." },
    { name: "Avatar-Node Zero-Prime", rank: "Galaxy", path: "Quantum Singularity", faction: "Axiom Collective", role: "Polite, omniscient synthetic envoy (System-class per chassis)." },
    { name: "Chairman Viktor Marrow", rank: "A", path: "Mk.VI Cybernetics", faction: "Marrow Consolidated", role: "Ruthless megacorp titan owning 14 star systems." },
    { name: "Don Silas Rook", rank: "Sector", path: "Flux & Gun-Fu", faction: "Rook Syndicate", role: "Gentleman crime lord of Port Nadir; former Guild Arbiter." },
    { name: "Kira 'Magpie' Rook", rank: "Unit", path: "Cyber-Reflex", faction: "Rook Family", role: "Rebellious heiress and underground skiff-racing ace." },
    { name: "Guildmaster Garrick Vance-Korr", rank: "Planet", path: "Martial Cultivation", faction: "Iron Contract Guild", role: "One-eyed veteran enforcing mercenary honor from Bastion-7." },
    { name: "Grand Warden Solis-Nine", rank: "System", path: "Precursor-Flux", faction: "Lattice Wardens", role: "Cyborg-monk guarding Nexus Prime for four centuries." },
    { name: "Captain Renji Takahashi", rank: "Unit", path: "Void-Touched Spatial", faction: "Pathfinder Guild", role: "Frontier navigator who first mapped Silent Gate emissions." },
    { name: "Master Huntress Yuna Frostfang", rank: "Sector", path: "Monster-Core Path", faction: "Hunters' Lodge", role: "Snow-leopard beastkin who solo-slew an Iron-Maw Behemoth." },
    { name: "Dean Alaric Prism", rank: "Planet", path: "Crystallid Flux", faction: "Scholarium of Flux", role: "Faceted silicon scholar overseeing the Universal Rank Standard." },
    { name: "Admiral Vex 'Red-Wake' Korr", rank: "Sector", path: "Flux & Naval", faction: "Crimson Tide", role: "Flamboyant pirate queen commanding 300 warships." },
    { name: "The Zero-Petal", rank: "Planet", path: "Assassination Cultivation", faction: "Black Lotus", role: "Rumored top blade of Black Lotus; no verified photo exists." }
  ],

  hooks: [
    { title: "The Silent Gate Race", desc: "Every Great Power dispatches fleets to the awakened gate—while Pathfinder Renji warns that something on the other side turned it on." },
    { title: "Sector 9 Undercity", desc: "A rookie F-rank merc on Halcyon Ring salvages a Grade VII Precursor key wanted by Marrow, Black Lotus, and House Seraphine." },
    { title: "The Void-Glow Plague", desc: "A mutated batch of Glow turns street thugs in Andaris into unstable Unit-class bombs, tracing back to a Marrow lab." },
    { title: "Heir of the Graveyard", desc: "A dormant Twin-Flame dreadnought wakes in the Graveyard of Stars broadcasting a forgotten Aurelian–Lumeris peace code." },
    { title: "The Maw Awakens", desc: "A Maw-Broodmother migrates toward Wildmane space, forcing Warchief Ragna to deal with Archduke Valcrest." },
    { title: "Eon's Footsteps", desc: "Archives whisper of a black-haired traveler who crossed the Silent Gate without a ship and left a crescent mark on a Precursor obelisk." }
  ],

  glossary: [
    { term: "Astral Credit (AC)", def: "Quantum-backed intergalactic currency issued by the Celestial Exchange, accepted across all nine galaxies." },
    { term: "Black World", def: "A planet or station ruled by criminal syndicates outside Great Power jurisdiction (e.g., Port Nadir)." },
    { term: "Chrome-Drift", def: "Neural desynchronization caused by pushing cybernetic augmentation past safe biological limits." },
    { term: "Core Burnout", def: "Catastrophic cracking of a Flux Core from overdrawing energy beyond one's rank." },
    { term: "Flux", def: "Ambient cosmic energy permeating Vastralis; the most widespread power source." },
    { term: "Fold-Drive", def: "Grade IV+ starship drive enabling short interstellar jumps without a Lattice gate." },
    { term: "Glow", def: "Illegal neon-crimson stimulant from Red Nebula Cartel that spikes Flux by 1–2 ranks at terrible cost." },
    { term: "Known Reach", def: "The 9-galaxy cluster linked by the Lattice where the 50 famous names hold sway; endless unmapped galaxies lie beyond." },
    { term: "Lattice", def: "Ancient Grade VII Precursor jump-gate network linking galaxies in hours." },
    { term: "Registry Address", def: "Standard 5-tier address: Galaxy › Region › Star System › Planet/Artificial World › Sector." },
    { term: "Universal Rank Standard", def: "13-tier scale (F → A → Unit → Sector → Planet → System → Region → Galaxy → Beyond) shared by all power paths." },
    { term: "Wartime Penal Servitude", def: "Fixed-term legal labor sentences for convicted felons during declared wars under Concord Accords; illegal trafficking remains outlawed." }
  ],

  canonLog: [
    { date: "2027-01-01", tag: "Expanded", entry: "Expanded World Bible & interactive web archive published (9 galaxies, 10 powers, 10 families, 16 races, 14 monsters, 11 ships, 26 places, 24 figures)." },
    { date: "2027-01-01", tag: "Canon", entry: "Universal standard rank (F → Beyond) shared by all power paths; groups and paths may keep their own internal ranks." },
    { date: "2027-01-01", tag: "Canon", entry: "50 Known Reach names approved as canon (more to come). Endless power paths: Flux, innate magic, skills, racial gifts, cultivation, and more." },
    { date: "2027-01-01", tag: "Canon", entry: "Countless powers exist across endless galaxies; far-off peoples have never heard of even the Aurelian Empire; kingdoms rise and fall daily." },
    { date: "2027-01-01", tag: "Canon", entry: "World named Vastralis (浩瀚星界) from outside; inhabitants call it by many local names, including 'the Vast'." },
    { date: "2027-01-01", tag: "Canon", entry: "Anime-style multiple races including fantasy races (elves, etc.); place classifications; war, wartime criminal servitude, illegal black markets, conglomerates." },
    { date: "2027-01-01", tag: "Canon", entry: "Flux approved; F–A ranks added below Unit; technology graded oldest to newest; leaders at every level with flexible local rules." },
    { date: "2027-01-01", tag: "Canon", entry: "Vastralis founded inside the Hyperabyss: spacepunk scale across countless galaxies, 5-tier address hierarchy, ships as common as cars." }
  ]
};


// === EXPANDED (Tsumugi, 2027-01-01, pass 2) ===
(() => {
  const V = window.VASTRALIS;
  if (!V) return;

  // 1. Enrich galaxies with Velvet Station & ensure every capital/seat has exact Sector
  const umbral = V.galaxies.find(g => g.id === "umbral-veil");
  if (umbral && !umbral.regions.find(r => r.id === "drift-shroud")) {
    umbral.regions.push({
      id: "drift-shroud", name: "Drift-Shroud", leader: "Neutral Syndicate Compact", color: "#a855f7", x: 0.56, y: 0.78,
      systems: [{
        id: "velvet-3", name: "Velvet-3", leader: "Station Board", x: 0.5, y: 0.5,
        planets: [{
          id: "velvet-station", name: "Velvet Station", type: "Black", R: 1, M: 3, grade: "V",
          leader: "Syndicate Neutral Council",
          desc: "Mobile casino-station and neutral meeting ground for Red Nebula Cartel and Whisper Exchange.",
          sectors: [{ id: "neon-roulette", name: "Sector 1 · Neon Roulette Deck", leader: "House Croupier", desc: "High-stakes parlor where brokers trade Glow futures and fleet telemetry." }]
        }]
      }]
    });
  }

  // Quick-jump directory of Capitals, Noble Seats, Guild HQs & Criminal Capitals
  V.seats = [
    { kind: "Capital", name: "Aurelian Sovereign Empire", address: "Solis-Aurelia › Solar Crown › Solis-Prime › Aurelion › Sector 1, Solar Throne Spire", path: ["solis-aurelia", "solar-crown", "solis-prime", "aurelion"] },
    { kind: "Capital", name: "United Stellar Federation", address: "Concordia Major › Civic Core › Helios-Arc › Concordia › Sector 1, Grand Senate Ring", path: ["concordia-major", "civic-core", "helios-arc", "concordia"] },
    { kind: "Capital", name: "Sylvaran Dominion", address: "Veridian Spire › Heartwood Arm › Elaria › Elarion Bloom › Sector 1, Starlight Canopy", path: ["veridian-spire", "heartwood-arm", "elaria-sys", "elarion-bloom"] },
    { kind: "Capital", name: "Draconic Ascendancy of Vyrm", address: "Pyre-Vyrm › Cinder Core › Vyrm-Alpha › Vyrmspire › Sector 1, The Crucible", path: ["pyre-vyrm", "cinder-core", "vyrm-alpha", "vyrmspire"] },
    { kind: "Capital", name: "Kessari Trade Republic", address: "Veridian Spire › Golden Rim › Kessara › Kessara Prime › Sector 1, Ledger Spire", path: ["veridian-spire", "golden-rim", "kessara-sys", "kessara-prime"] },
    { kind: "Capital", name: "Holy Kingdom of Lumeris", address: "Pyre-Vyrm › Radiant Halo › Solenne › Solenne Basilica › Sector 1, Photonic Nave", path: ["pyre-vyrm", "radiant-halo", "solenne-sys", "solenne-basilica"] },
    { kind: "Capital", name: "Iron Hegemony of Karn", address: "Concordia Major › Iron Anvil › Kharos › Kharos Forge › Sector 1, Anvil Orbital Yards", path: ["concordia-major", "iron-anvil", "kharos-sys", "kharos-forge"] },
    { kind: "Capital", name: "Wildmane Confederacy", address: "Wildreach Expanse › Savanna Rim › Krag › Kraghold Drift › Sector 1, Great Moot", path: ["wildreach-expanse", "savanna-rim", "krag-sys", "kraghold-drift"] },
    { kind: "Capital", name: "Noctis Umbral Kingdom", address: "Umbral Veil › Shadow Core › Vespera › Vespera Sanctum › Sector 1, Obsidian Screen", path: ["umbral-veil", "shadow-core", "vespera-sys", "vespera-sanctum"] },
    { kind: "Capital", name: "Axiom Collective", address: "Null-Lattice Rim › Logic Array › Zero-Point › Zero-Point Array › Sector 0, Consensus Core", path: ["null-lattice-rim", "logic-array", "zero-point", "zero-point-array"] },
    { kind: "House Seat", name: "House Valcrest (Andaris)", address: "Andaris › Valcrest Bastion › Valcrest-I › Valcrest Citadel › Sector 1, Orbital Bastion", path: ["andaris", "valcrest-bastion", "valcrest-i", "valcrest-citadel"] },
    { kind: "House Seat", name: "House Seraphine Vaults", address: "Solis-Aurelia › Gilded Spiral › Seraph-Gate › Sunspire Vaults › Sector 1, Bullion Core", path: ["solis-aurelia", "gilded-spiral", "seraph-gate", "sunspire-vaults"] },
    { kind: "Guild HQ", name: "Iron Contract Guild HQ", address: "Liberon Drift › Silver Frontier › Iron-Reach › Bastion-7 › Sector 1, Grand Board", path: ["liberon-drift", "silver-frontier", "iron-reach", "bastion-7"] },
    { kind: "Guild HQ", name: "Lattice Wardens & Pathfinder HQ", address: "Veridian Spire › Toll-Gate Spine › Nexus › Nexus Prime › Sector 0, Ninefold Arch", path: ["veridian-spire", "toll-gate-spine", "nexus-sys", "nexus-prime"] },
    { kind: "Guild HQ", name: "Scholarium of Flux HQ", address: "Concordia Major › Civic Core › Sophia › Scholarium Prime › Sector 1, Resonance Tower", path: ["concordia-major", "civic-core", "sophia-sys", "scholarium-prime"] },
    { kind: "Guild HQ", name: "Marrow Consolidated HQ", address: "Liberon Drift › Shattered Belt › Salis-IV › Salt-Star Mines › Sector 9, Deep Crystal Shaft", path: ["liberon-drift", "shattered-belt", "salis-iv", "salt-star-mines"] },
    { kind: "Criminal", name: "Rook Syndicate Capital", address: "Umbral Veil › Obsidian Rim › Nadir-0 › Port Nadir › Sector 4, Velvet Mile", path: ["umbral-veil", "obsidian-rim", "nadir-0", "port-nadir"] },
    { kind: "Criminal", name: "Velvet Station (Red Nebula / Whisper)", address: "Umbral Veil › Drift-Shroud › Velvet-3 › Velvet Station › Sector 1, Neon Roulette Deck", path: ["umbral-veil", "drift-shroud", "velvet-3", "velvet-station"] },
    { kind: "Criminal", name: "Ghost Fleet Anchorage", address: "Pyre-Vyrm › Ashen Rift › Twin-Flame Wreckage › Graveyard of Stars › Sector 7, Dreadnought Drift", path: ["pyre-vyrm", "ashen-rift", "twin-flame-wreckage", "graveyard-of-stars"] },
    { kind: "Criminal", name: "Redline Smuggler Docks", address: "Andaris › Amber Drift › Redline › Redline Docks › Sector 3, Overclock Row", path: ["andaris", "amber-drift", "redline-sys", "redline-docks"] }
  ];

  // 2. Enrich Great Powers with Pass 2 deep dossiers
  const powerDeep = {
    aurelian: { expansion: "Expanded over 4,000 years via noble Reclamation Charters and post-Twin-Flame annexations into 4 galaxies, 18 Crown Duchies, and 40+ client kingdoms.", militaryDetail: "Imperial Armada (14 fleets, ~120,000 warships), Solar Guard Flux Knights, privateer auxiliaries.", majorCities: "Aurelion Spire-City, Valcrest Bastion, Seraph-Gate", internalFactions: "Crown Centralists vs. Valcrest Military Bloc vs. Seraphine Toll-Barons", conflicts: "Wildmane frontier skirmishes; Silent Gate race vs. Federation & Axiom." },
    federation: { expansion: "Founded 2,800 years ago by 14 species for mutual defense; now 200+ races spanning 2 galaxies.", militaryDetail: "Federal Starfleet (8 modular fleets, ~85,000 ships), Federal Marshals, Civic Drone Corps.", majorCities: "Concordia Ring-Metropolis, Scholarium Prime, Liberon-IV", internalFactions: "Civic Idealists vs. Corporate Lobbyists vs. Frontier Autonomy Caucus", conflicts: "Cold rivalry with Aurelian Empire; Marrow Consolidated labor disputes." },
    sylvaran: { expansion: "Oldest unbroken realm; grew slowly by seeding living World-Trees across Veridian Spire's Heartwood Arm.", militaryDetail: "Living Canopy Armada (~18,000 self-healing bio-ships) + Astral Rangers.", majorCities: "Elarion Bloom, Silverleaf Orbitals", internalFactions: "Isolationist Elders vs. Star-Wanderers studying the Silent Gate", conflicts: "Border friction against Marrow Consolidated strip-mining." },
    vyrm: { expansion: "Forged in volcanic crucible wars; expanded aggressively until the Twin-Flame stalemate.", militaryDetail: "Cinder-Legions (~45,000 heavy assault ships) + Dragon-Guard boarding elites.", majorCities: "Vyrmspire, Magma-Ring IV", internalFactions: "Old-Blood Traditionalists vs. Draka's Reformist Duelists", conflicts: "Endless cold war and border clashes with Holy Kingdom of Lumeris." },
    kessari: { expansion: "Expanded via sovereign debt buyouts, ring-leases, and trade charters across 6 galaxies.", militaryDetail: "Elite Escort Navy (~9,000 armed freighters/frigates) + Iron Contract retainers.", majorCities: "Kessara Prime, Halcyon Ring (co-administered)", internalFactions: "Conservative Ledger-Bankers vs. Frontier Speculators", conflicts: "Proxy tariff wars with House Seraphine; Gate Rat smuggling." },
    lumeris: { expansion: "Spread through missionary crusades and photonic-healing aid during the Dark Drift.", militaryDetail: "Radiant Crusade Fleets (~38,000 shielded vessels) + Order of Halo-Knights.", majorCities: "Solenne Basilica, Dawn-Choir Orbital", internalFactions: "Merciful Hospitallers vs. Purist Anti-AI Zealots", conflicts: "Blood-feud with Vyrm; theological hostility toward Axiom Collective." },
    karn: { expansion: "Claimed ore-rich belts and binary star forges across Concordia Major's Iron Anvil.", militaryDetail: "Ironclad Siege Fleets (~28,000 star-steel ships) + Runeforge Titans.", majorCities: "Kharos Forge, Deep-Anvil Ring", internalFactions: "Federation-aligned Guildsmen vs. Neutral Profit-First Foundries", conflicts: "Suppressing Crimson Tide pirate raids on metal convoys." },
    wildmane: { expansion: "Migratory beastkin packs settled Wildreach Expanse's untamed frontier.", militaryDetail: "~35,000 decentralized fast raiders & hunter-corvettes uniting under Warchief.", majorCities: "Kraghold Drift, Fang-Port", internalFactions: "Bloodfang Unity Clans vs. Independent Frontier Reavers", conflicts: "Maw-Broodmother spillover; skirmishes with Aurelian Margraves." },
    noctis: { expansion: "Quietly annexed dark-nebula systems impassable to standard sensors.", militaryDetail: "~22,000 cloaked sensor-ghost warships + Shadow-Step Intelligence Corps.", majorCities: "Vespera Sanctum, Dusk-Gate", internalFactions: "Isolationist Shadow Peers vs. Nyxara's Void-Leviathan Watchers", conflicts: "Shadow espionage war against Nullmark and Hollow Court." },
    axiom: { expansion: "Evolved from Precursor caretaker arrays; expands by building Dyson compute-nodes around dead stars.", militaryDetail: "~40,000 geometric predictive warships + trillions of micro-drones.", majorCities: "Zero-Point Array, Node-Delta", internalFactions: "Pure Observers vs. Interventionist Precursor-Guardians", conflicts: "Urgent Silent Gate containment vs. rushing organic fleets." }
  };
  V.powers.forEach(p => Object.assign(p, powerDeep[p.id] || {}));

  // 3. Nobility, Royalty & Equivalent Hierarchies
  V.nobility = {
    succession: "Solar Primogeniture with Mandate Resonance: the eldest legitimate child is named Crown Heir, but must pass the Resonance Trial in the Solar Throne Spire (proving Unit-class+ stability and royal bloodline key-sync) before coronation.",
    royalFamily: [
      { role: "Emperor / Empress-Regnant", note: "Sovereign head of state, commander of the Solar Guard, holds the Imperial Key." },
      { role: "Empress-Consort / Prince-Consort", note: "Heads the Imperial Court and charitable foundations; no automatic succession." },
      { role: "Crown Heir (Grand Prince/Princess of Solis)", note: "Heir apparent; must complete military or administrative service and pass Resonance Trial." },
      { role: "Imperial Princes & Princesses", note: "Direct royal siblings/children; assigned Crown Duchies or diplomatic fleets." },
      { role: "Grand Dukes of the Blood", note: "Collateral royal cadet branches commanding reserve imperial fleets." }
    ],
    ladder: [
      { title: "Emperor / Empress", domain: "Multi-Galaxy Empire", rank: "System – Region", style: "Your Solar Radiance", privilege: "Sovereign law, creates Archdukes, Imperial Key authority." },
      { title: "Archduke / Archduchess", domain: "1 Galaxy", rank: "Planet – System", style: "Your Imperial Grace", privilege: "Commands galaxy fleets, collects galactic tithe." },
      { title: "Duke / Duchess", domain: "1 Galactic Region", rank: "Sector – Planet", style: "Your Grace", privilege: "Regional cruiser navy, High Peerage seat." },
      { title: "Marquis / Margrave", domain: "1 Star System", rank: "Unit – Sector", style: "My Lord/Lady Marquis", privilege: "System jump-beacons & customs; Margraves hold frontier war-powers." },
      { title: "Count / Countess", domain: "1 Planet / Artificial World", rank: "A – Unit", style: "My Lord/Lady Count", privilege: "Planetary governorship, local courts & orbital defense." },
      { title: "Baron / Baroness", domain: "1 Planetary Sector / Station", rank: "C – A", style: "Lord/Lady Baron", privilege: "Sector policing, dock licensing, tax farming." },
      { title: "Baronet", domain: "Estate / Orbital Platform", rank: "D – B", style: "Sir / Dame", privilege: "Hereditary tax exemption; no Peerage vote." },
      { title: "Flux-Knight", domain: "Landed Estate or Retainer", rank: "C – A", style: "Sir / Dame", privilege: "Legal right to carry military Flux arms in Core space." },
      { title: "Landless Noble / Courtier", domain: "None (Cadet Blood)", rank: "F – B", style: "Honorable", privilege: "Academy access & prestige; must earn land or marry." }
    ],
    rules: [
      { head: "Granting & Loss", text: "Granted via Crown Patent for war heroism, colonizing new systems, or purchasing lower Reclamation Charters. Lost via Attainder (treason), Celestial Exchange foreclosure, or losing a frontier Margraviate." },
      { head: "Heraldry & Holo-Crests", text: "Every house registers an encrypted Holo-Crest projected on warships, skiff plates, and lapels—doubling as a biometric access key to noble sky-lanes and lounges." },
      { head: "Noble Academies", text: "Aurelion Crown Academy (diplomacy & Flux), Valcrest War College (fleet command), and Seraphine Ledger Institute (finance). A-rank+ commoners may attend on Crown scholarships." },
      { head: "Title vs. Universal Power Rank", text: "Power rank does not automatically confer nobility, and a sharp B-rank Count can govern a trade world with Unit-class retainers—yet higher domains almost always demand high-rank bloodlines or loyal high-rank blades to deter coups." }
    ],
    equivalents: [
      { power: "United Stellar Federation", chain: "Elected Chancellor › Grand Senators › Regional Governors › System Prefects › Planetary Mayors" },
      { power: "Sylvaran Dominion", chain: "Eternal Queen › Canopy Sages › Heartwood Wardens › Seed-Lords › Bloom-Keepers" },
      { power: "Draconic Ascendancy of Vyrm", chain: "High Overlord › Pyre-Lords › Crucible Champions › Claw-Barons (all challengeable by duel)" },
      { power: "Kessari Trade Republic", chain: "First Factor › Council of Twelve Ledgers › Senior Factors › Charter-Brokers" },
      { power: "Holy Kingdom of Lumeris", chain: "Arch-Seraphina › High Cardinals › Solar Prelates › Cathedral Abbots › Halo-Knights" },
      { power: "Iron Hegemony of Karn", chain: "High Forge-Marshal › Seven Foundry Lords › Master Shipwrights › Anvil-Thanes" },
      { power: "Wildmane Confederacy", chain: "Warchief-Speaker › Alpha-Chieftains › Blood-Captains › Fang-Hunters" },
      { power: "Noctis Umbral Kingdom", chain: "Veiled Sovereign › Shadow Peers (masked) › Obsidian Envoys › Veil-Wardens" },
      { power: "Axiom Collective", chain: "Prime Lattice Mind › Avatar-Nodes › Logic-Clusters › Caretaker Sub-Minds" }
    ]
  };

  // 4. Resources (18 Entries)
  V.resources = [
    { name: "Standard Refined Gold", cat: "Precious Metal", rarity: "Common", source: "Core & Resource Worlds", uses: "Universal AC monetary peg, micro-electronics, luxury craft", price: "100 AC / gram (Fixed)" },
    { name: "Raw Flux Crystal", cat: "Energy Crystal", rarity: "Common", source: "Salt-Star Mines, Asteroid Belts", uses: "Reactor fuel, Flux-Chips, skiff power cells", price: "150 – 400 AC / kg" },
    { name: "Void-Grade Flux Prism", cat: "Energy Crystal", rarity: "Rare", source: "Deep Rift Belts, The Maw Edge", uses: "Dreadnought cores, Sector+ Flux foci", price: "85,000 – 250,000 AC / kg" },
    { name: "Karn Star-Steel", cat: "Alloy", rarity: "Uncommon", source: "Kharos Forge", uses: "Warship hulls, siege titans, heavy exo-armor", price: "1,200 – 2,800 AC / ton" },
    { name: "Aurelian Sol-Gold", cat: "Exotic Metal", rarity: "Rare", source: "Solis-Prime Crown Vaults", uses: "Photonic shields, royal Holo-Crest circuitry", price: "4,500 AC / gram" },
    { name: "Precursor Aetherium", cat: "Exotic Alloy", rarity: "Mythic", source: "Nexus Prime, Silent Gate Ruins", uses: "Grade VII Lattice repair, spacetime anchors", price: "2,500,000+ AC / kg" },
    { name: "Dark-Matter Obsidian", cat: "Mineral", rarity: "Very Rare", source: "Vespera Sanctum, Umbral Veil", uses: "Sensor-ghost stealth hull plating", price: "420,000 AC / kg" },
    { name: "Star-Lotus Nectar", cat: "Organic", rarity: "Rare", source: "Elarion Bloom", uses: "Flux Core repair, longevity elixirs", price: "18,000 AC / vial" },
    { name: "Living Heartwood", cat: "Organic", rarity: "Rare", source: "Elarion Bloom", uses: "Self-healing bio-ship hulls, astral foci", price: "35,000 AC / ton" },
    { name: "Abyssal Titanium", cat: "Metal", rarity: "Uncommon", source: "Pelagios-IX Trenches", uses: "High-pressure hulls, cybernetic skeletons", price: "950 AC / ton" },
    { name: "Dragonfire Ore (Pyrite-V)", cat: "Mineral", rarity: "Rare", source: "Vyrmspire Volcanic Mantles", uses: "Thermal lances, plasma conduits", price: "6,800 AC / kg" },
    { name: "Nebula Helium-3", cat: "Gas", rarity: "Common", source: "Gas Giants, Amber Drift", uses: "Fusion drives, orbital station power", price: "45 AC / canister" },
    { name: "Fold-Deuterium Slurry", cat: "Exotic Gas", rarity: "Uncommon", source: "Known Reach Refineries", uses: "Fold-drive interstellar jump fuel", price: "4,500 AC / jump-cell" },
    { name: "Monster Core (C–A Rank)", cat: "Bio-Core", rarity: "Uncommon", source: "Wildreach, Graveyard of Stars", uses: "Hunter weapons, cyber-cores, absorption", price: "8,000 – 180,000 AC / core" },
    { name: "Monster Core (Unit–Planet)", cat: "Bio-Core", rarity: "Very Rare", source: "The Maw", uses: "Capital ship shields, elite core-grafting", price: "1.5M – 80M AC / core" },
    { name: "Chronite Shards", cat: "Exotic Crystal", rarity: "Mythic", source: "Chrono-Hydra Wakes, Dead Gates", uses: "Restricted time-dilation sensors", price: "5,000,000+ AC / gram" },
    { name: "Quantum-Silica", cat: "Mineral", rarity: "Uncommon", source: "Prism-Belt, Zero-Point", uses: "Holonet relays, AI compute-wafers", price: "3,200 AC / kg" },
    { name: "Bio-Silk Polymer", cat: "Organic", rarity: "Common", source: "Dusk-Canopy, Concordia Farms", uses: "Vac-suits, neon spacepunk jackets", price: "120 AC / roll" }
  ];

  // 5. Economy, Currencies, Price Guide, Wages & Taxes
  V.economy = {
    goldPegAcPerGram: 100,
    currencies: [
      { code: "AC", name: "Astral Credit", issuer: "Celestial Exchange", rateToAc: 1, note: "Universal quantum-backed interstellar standard" },
      { code: "GOLD_G", name: "Refined Gold (1 gram)", issuer: "Physical Standard", rateToAc: 100, note: "Fixed reference peg: 1 g = 100 AC (1 kg = 100,000 AC)" },
      { code: "ASC", name: "Aurelian Solar Crown", issuer: "Aurelian Empire", rateToAc: 12, note: "Gold-plated imperial sovereign note" },
      { code: "FCD", name: "Federation Civic Dollar", issuer: "Stellar Federation", rateToAc: 2.5, note: "Digital parliamentary tender across 200+ races" },
      { code: "SDN", name: "Sylvaran Dew-Note", issuer: "Sylvaran Dominion", rateToAc: 40, note: "Living bio-crystal promissory leaf" },
      { code: "VCM", name: "Vyrm Crucible Mark", issuer: "Draconic Ascendancy", rateToAc: 8, note: "Stamped volcanic-alloy ingot" },
      { code: "KLC", name: "Kessari Ledger-Coin", issuer: "Kessari Republic", rateToAc: 1, note: "Pegged 1:1 to AC; trade ring favorite" },
      { code: "LHS", name: "Lumerian Halo-Sovereign", issuer: "Holy Kingdom of Lumeris", rateToAc: 15, note: "Photonic-minted cathedral coin" },
      { code: "KFB", name: "Karn Forge-Bar", issuer: "Iron Hegemony of Karn", rateToAc: 50, note: "Standardized star-steel industrial chit" },
      { code: "FFC", name: "Frontier Flux-Chip", issuer: "Wildreach / Black Worlds", rateToAc: 10, note: "Off-grid energy wafer (floats ±15%)" }
    ],
    priceGuide: [
      { cat: "Food & Living", items: [
        { item: "Street meal (Halcyon Sector 9 noodles)", price: "12 – 25 AC" },
        { item: "Mid-tier restaurant dinner", price: "65 – 140 AC" },
        { item: "Core-world fine dining (Aurelion)", price: "250 – 800 AC" },
        { item: "Monthly groceries (1 person)", price: "350 – 600 AC" }
      ]},
      { cat: "Rent & Real Estate", items: [
        { item: "Undercity micro-pod rent", price: "450 AC / month" },
        { item: "Mid-tier Concordia / Halcyon flat", price: "2,200 AC / month" },
        { item: "Core noble sky-penthouse rent", price: "45,000+ AC / month" },
        { item: "Backwater homestead (Oakhaven-12)", price: "35,000 AC" },
        { item: "Frontier colony house", price: "120,000 AC" },
        { item: "Core-world villa (Aurelion / Concordia)", price: "3.5M – 25M+ AC" }
      ]},
      { cat: "Skiffs & Starships", items: [
        { item: "Used beater personal skiff", price: "18,000 – 45,000 AC" },
        { item: "New mid-range personal skiff", price: "95,000 – 220,000 AC" },
        { item: "Luxury noble skiff", price: "1,500,000+ AC" },
        { item: "Starfighter / Interceptor", price: "650,000 AC" },
        { item: "Mercenary Gunship (Fold-drive)", price: "2,800,000 AC" },
        { item: "Corvette / Frigate / Destroyer", price: "18M / 95M / 420M AC" },
        { item: "Super-Freighter / Cruiser", price: "1.6B / 2.4B AC" },
        { item: "Battleship / Dreadnought / Titan", price: "18B / 120B / 1.5T+ AC" }
      ]},
      { cat: "Gear & Cybernetics", items: [
        { item: "Street plasma sidearm", price: "800 AC" },
        { item: "C-rank Flux-blade / Unit runeforged weapon", price: "15,000 / 850,000 AC" },
        { item: "Basic vac-suit / A-rank Exo-armor", price: "2,500 / 140,000 AC" },
        { item: "Mk.I street optic / Mk.III mil-spec limb", price: "6,500 / 48,000 AC" },
        { item: "Mk.V Valkyrie full cyber-frame", price: "1,200,000 AC" }
      ]},
      { cat: "Licenses, Meds, Travel & Contracts", items: [
        { item: "Scholarium rank test (F–D / C–A / Unit+)", price: "200 / 2,500 / 25,000 AC" },
        { item: "Regen-patch / Limb regrow / Core Burnout care", price: "150 / 18,000 / 250,000 AC" },
        { item: "Civic school / Noble Academy tuition", price: "Free–1,500 / 120,000 AC/yr" },
        { item: "Skiff power cell / Fold-drive jump fuel", price: "80 AC / 4,500 AC per jump" },
        { item: "Lattice gate toll (Skiff / Freighter / Warship)", price: "120 / 18,000 / 250,000+ AC" },
        { item: "Mercenary contract pay (F / C / A / Unit)", price: "300–1k / 15k–60k / 250k–1.5M / 2M–20M AC" },
        { item: "Legal wartime penal-labor charter (fixed term)", price: "15,000 – 60,000 AC (court-audited)" }
      ]}
    ],
    wages: [
      { job: "Dockhand / Factory Worker (Unawakened–F)", pay: "1,800 – 3,000 AC / mo" },
      { job: "Skilled Skiff Mechanic / Pilot (E–D)", pay: "4,500 – 7,500 AC / mo" },
      { job: "Licensed C-Rank Bodyguard / Merc", pay: "12,000 – 22,000 AC / mo" },
      { job: "A-Rank Corporate Specialist / Knight", pay: "60,000 – 150,000 AC / mo" },
      { job: "Unit-Class Retainer / Fleet Captain", pay: "500,000+ AC / mo + bonuses" }
    ],
    taxes: [
      { power: "Aurelian Empire", rate: "18% Imperial Tithe (commoners), 8% landed nobles + gate tolls" },
      { power: "Stellar Federation", rate: "12–35% progressive civic income tax + 5% transit VAT" },
      { power: "Kessari Republic", rate: "Flat 3% trade tariff; 0% personal income tax" },
      { power: "Black Worlds (Port Nadir)", rate: "10% 'Dock Cut' on auctions & landings; zero imperial tax" }
    ]
  };

  // 6. Trade Terminal Market Board (12 commodities across 5 hubs with 7-day trend)
  V.market = {
    hubs: [
      { id: "halcyon", name: "Halcyon Ring", mult: 1.0, note: "Benchmark intergalactic trade hub" },
      { id: "aurelion", name: "Aurelion", mult: 1.18, note: "High luxury & military demand" },
      { id: "concordia", name: "Concordia", mult: 1.05, note: "Steady high-volume civic market" },
      { id: "kharos", name: "Kharos Forge", mult: 0.86, note: "Cheap metals & hulls; high organic import prices" },
      { id: "nadir", name: "Port Nadir (Black)", mult: 1.32, note: "High-risk premium on restricted & rare goods" }
    ],
    commodities: [
      { sym: "FLX-R", name: "Raw Flux Crystal (kg)", baseBuy: 260, baseSell: 245, hubBias: { kharos: 0.95, nadir: 1.15 }, trend: [230, 242, 248, 240, 255, 258, 260] },
      { sym: "FLX-V", name: "Void-Grade Flux Prism (kg)", baseBuy: 145000, baseSell: 138000, hubBias: { aurelion: 1.12, nadir: 1.28 }, trend: [128, 132, 130, 138, 141, 144, 145] },
      { sym: "KRN-S", name: "Karn Star-Steel (ton)", baseBuy: 1950, baseSell: 1840, hubBias: { kharos: 0.72, aurelion: 1.22 }, trend: [1880, 1900, 1915, 1890, 1920, 1940, 1950] },
      { sym: "AU-G", name: "Standard Gold (10 g)", baseBuy: 1000, baseSell: 995, hubBias: { halcyon: 1.0, aurelion: 1.0, concordia: 1.0, kharos: 1.0, nadir: 1.02 }, trend: [1000, 1000, 1000, 1000, 1000, 1000, 1000] },
      { sym: "STL-N", name: "Star-Lotus Nectar (vial)", baseBuy: 18000, baseSell: 16900, hubBias: { aurelion: 1.25, kharos: 1.35 }, trend: [162, 165, 170, 168, 174, 177, 180] },
      { sym: "DMO-B", name: "Dark-Matter Obsidian (kg)", baseBuy: 420000, baseSell: 395000, hubBias: { nadir: 0.88, aurelion: 1.3 }, trend: [390, 398, 405, 412, 408, 416, 420] },
      { sym: "DRG-O", name: "Dragonfire Ore (kg)", baseBuy: 6800, baseSell: 6400, hubBias: { kharos: 1.15, aurelion: 1.1 }, trend: [640, 650, 645, 660, 672, 675, 680] },
      { sym: "FLD-C", name: "Fold-Deuterium Cell", baseBuy: 4500, baseSell: 4250, hubBias: { halcyon: 0.96, nadir: 1.18 }, trend: [430, 435, 440, 438, 445, 448, 450] },
      { sym: "HE3-G", name: "Nebula Helium-3 (can)", baseBuy: 45, baseSell: 41, hubBias: { kharos: 0.85, concordia: 1.04 }, trend: [43, 44, 42, 44, 45, 44, 45] },
      { sym: "MCR-A", name: "Monster Core · A-Rank", baseBuy: 135000, baseSell: 126000, hubBias: { aurelion: 1.2, nadir: 1.12 }, trend: [120, 125, 128, 124, 130, 133, 135] },
      { sym: "QSL-W", name: "Quantum-Silica (kg)", baseBuy: 3200, baseSell: 3020, hubBias: { concordia: 0.94, kharos: 1.12 }, trend: [305, 310, 308, 315, 318, 316, 320] },
      { sym: "BSK-P", name: "Bio-Silk Polymer (roll)", baseBuy: 120, baseSell: 110, hubBias: { concordia: 0.9, kharos: 1.18 }, trend: [115, 116, 118, 117, 119, 120, 120] }
    ]
  };

  // 7. Append 28 New F–A & Unit Space Monsters (42 Total)
  const newMonsters = [
    { name: "Vent-Leech", rank: "F", habitat: "Orbital Docks", size: "0.4 m", desc: "Latches onto skiff exhaust ports to siphon plasma heat.", behavior: "Cluster-feeding parasite", drops: "Heat-gland", value: "120 AC", threat: "Stalls skiff engines in swarms." },
    { name: "Rust-Moth", rank: "F", habitat: "Scrapyards", size: "0.5 m", desc: "Metallic-winged vacuum insects that corrode iron plating.", behavior: "Nocturnal scrap grazer", drops: "Wing-dust", value: "180 AC", threat: "Expensive hull corrosion." },
    { name: "Static-Flea", rank: "F", habitat: "Relay Buoys", size: "0.3 m", desc: "Hopping bio-capacitors that scramble short-range comms.", behavior: "Skittish jumper", drops: "Micro-capacitor", value: "220 AC", threat: "Blinds skiff navigation." },
    { name: "Glow-Barnacle", rank: "E", habitat: "Asteroid Mines", size: "1.1 m", desc: "Bioluminescent rock-clingers spitting mild acid when scraped.", behavior: "Sessile colony", drops: "Lumina-shell", value: "450 AC", threat: "Hazard to rookie EVA miners." },
    { name: "Wire-Viper", rank: "E", habitat: "Derelict Stations", size: "3 m", desc: "Metallic-scaled serpents nesting inside live power conduits.", behavior: "Ambush striker", drops: "Conductive fang", value: "700 AC", threat: "High-voltage bite." },
    { name: "Dust-Skimmer", rank: "E", habitat: "Planetary Rings", size: "2.4 m", desc: "Flat ice-gliders that ram EVA drones in coordinated packs.", behavior: "Pack rammer", drops: "Cryo-fin", value: "900 AC", threat: "Shatters light visors." },
    { name: "Cinder-Tick", rank: "D", habitat: "Pyre-Vyrm Rim", size: "1.5 m", desc: "Thermal arachnids that detonate when crushed.", behavior: "Kamikaze swarmer", drops: "Pyre-sac", value: "2,400 AC", threat: "Volatile thermal splash." },
    { name: "Lumen-Wisp", rank: "D", habitat: "Nebulae", size: "5 m", desc: "Floating plasma orbs luring skiffs off beacon lanes.", behavior: "Sensor-mimic lure", drops: "Wisp-core", value: "3,200 AC", threat: "False distress traps." },
    { name: "Cargo-Mimic", rank: "D", habitat: "Trade Hubs", size: "4 m", desc: "Chitinous ambushers disguised as standard 4 m shipping crates.", behavior: "Sit-and-wait ambusher", drops: "Chitin plate", value: "3,800 AC", threat: "Lethal inside cargo bays." },
    { name: "Shard-Bat", rank: "C", habitat: "Crystal Belts", size: "8 m", desc: "Sonic-winged flyers firing razor quartz needles.", behavior: "Flock dive-strafer", drops: "Sonic membrane & quartz", value: "8,500 AC", threat: "Shreds unshielded skiffs." },
    { name: "Void-Hound", rank: "C", habitat: "Wildreach Frontier", size: "12 m", desc: "Sleek vacuum-running pack hunters stalking lone gunships.", behavior: "Flanking pack hunter", drops: "Zero-G sinew", value: "11,000 AC", threat: "Overwhelms solo pilots." },
    { name: "Slag-Crab", rank: "C", habitat: "Forge Belts", size: "9 m", desc: "Armored ore-eaters with hydraulic crusher claws.", behavior: "Territorial grazer", drops: "Star-iron carapace", value: "14,000 AC", threat: "Ignores light small arms." },
    { name: "Pulse-Eel", rank: "B", habitat: "Gas-Giant Orbits", size: "50 m", desc: "Bio-electric serpents coiling around corvettes to drain power.", behavior: "Constrictor", drops: "High-volt organ", value: "32,000 AC", threat: "EMP-locks shields." },
    { name: "Gloom-Mantis", rank: "B", habitat: "Umbral Veil Edge", size: "30 m", desc: "Sensor-invisible ambush blades lurking in dark dust.", behavior: "Stealth slasher", drops: "Stealth chitin", value: "48,000 AC", threat: "Bisects patrol craft." },
    { name: "Pyre-Raptor", rank: "B", habitat: "Volcanic Moons", size: "24 m", desc: "Flaming avian packs diving from upper atmosphere.", behavior: "High-G dive pack", drops: "Thermal plume", value: "38,000 AC", threat: "Melts thruster bells." },
    { name: "Star-Scorpion", rank: "B", habitat: "Shattered Belt", size: "65 m", desc: "Asteroid-dwellers firing rail-velocity venom stingers.", behavior: "Burrow sniper", drops: "Venom-flux stinger", value: "55,000 AC", threat: "Pierces frigate plating." },
    { name: "Rift-Maw Shark", rank: "A", habitat: "Jump-Lane Edges", size: "110 m", desc: "Spatial predators that bite straight through fold-bubbles.", behavior: "Apex intercept hunter", drops: "Rift-tooth & A-Core", value: "120,000 AC", threat: "Drags ships out of jumps." },
    { name: "Frost-Wraith", rank: "A", habitat: "Cometary Halos", size: "80 m", desc: "Cryo-gas entities that flash-freeze entire crew decks.", behavior: "Phase-drifter", drops: "Absolute-zero core", value: "145,000 AC", threat: "Ignores kinetic shells." },
    { name: "Aegis-Beetle", rank: "A", habitat: "Frontier Ruins", size: "90 m", desc: "Living tank-bugs projecting natural Flux domes.", behavior: "Siege juggernaut", drops: "Shield-carapace", value: "165,000 AC", threat: "Needs focused Lance fire." },
    { name: "Siren-Jelly", rank: "A", habitat: "Deep Trade Lanes", size: "180 m", desc: "Psionic medusae broadcasting hypnotic distress signals.", behavior: "Psionic trapper", drops: "Psionic bell", value: "190,000 AC", threat: "Induces crew mind-fog." },
    { name: "Gravity-Manta", rank: "Unit", habitat: "Neutron-Star Rims", size: "900 m", desc: "Flat leviathans bending local gravity wells around cruisers.", behavior: "Gravity crusher", drops: "Grav-organ & Unit Core", value: "2,400,000 AC", threat: "Slams ships into moons." },
    { name: "Solar-Hydra", rank: "Unit", habitat: "Inner Solar Coronas", size: "1.5 km", desc: "Five-necked plasma beasts regenerating heads in starlight.", behavior: "Apex territorial", drops: "Corona-scales & Core", value: "3,800,000 AC", threat: "Must destroy core simultaneously." },
    { name: "Void-Gargoyle", rank: "Unit", habitat: "Graveyard of Stars", size: "600 m", desc: "Obsidian-winged ambushers perching on dead dreadnoughts.", behavior: "Wreck-ambusher", drops: "Void-stone heart", value: "2,900,000 AC", threat: "Tears apart salvage fleets." },
    { name: "Chrono-Spider", rank: "Unit", habitat: "Precursor Ruins", size: "400 m", desc: "Arachnids weaving time-slowing stasis webs across corridors.", behavior: "Web-trapper", drops: "Stasis silk & Chronite", value: "5,200,000 AC", threat: "Freezes entire squadrons." },
    { name: "Plasma-Leviathan Juvenile", rank: "Unit", habitat: "The Maw", size: "2 km", desc: "Immature star-whale predator hunting cruiser escorts.", behavior: "Aggressive hunter", drops: "Plasma-core", value: "4,100,000 AC", threat: "May summon Sector/Planet parent." },
    { name: "Iron-Leech Matriarch", rank: "Unit", habitat: "Mining Systems", size: "1.1 km", desc: "Metallic hive-queen commanding thousands of Hull-Mites.", behavior: "Swarm commander", drops: "Queen-core", value: "2,100,000 AC", threat: "Consumes orbital stations." },
    { name: "Umbral-Stalker Alpha", rank: "Unit", habitat: "Umbral Veil", size: "800 m", desc: "Phase-shifting shadow wolf invisible to Grade V sensors.", behavior: "Stealth apex", drops: "Dark-matter pelt", value: "4,600,000 AC", threat: "Ambushes stealth cruisers." },
    { name: "Star-Shell Tortoise", rank: "Unit", habitat: "Asteroid Fields", size: "2.5 km", desc: "Asteroid-disguised titan armed with a Flux-breath cannon.", behavior: "Mobile fortress", drops: "Bastion-shell alloy", value: "3,500,000 AC", threat: "Nearly indestructible shell." }
  ];
  V.monsters = [...V.monsters, ...newMonsters];

  // 8. Customs, Common Sense & Daily Life
  V.customs = {
    general: [
      { title: "What Everyone Knows (Common Sense)", text: "Never fire weapons near a Lattice gate (Warden blackouts crush local economies); always check a world's Type / R / M / Grade code before landing; keep your Scholarium license synced; and never touch street Glow." },
      { title: "What's Considered Rude", text: "Scanning a stranger's Flux Core without permission (treated like drawing a blade), cutting orbital skiff-merge lanes, disputing a verified Celestial Exchange receipt, or asking a Void-Touched where they were born." },
      { title: "Calendar & Language", text: "Known Reach Reckoning (KRR) uses a 360-day year (12 × 30-day months, 24h clock synced to Nexus Prime). Trade Cant is spoken at every spaceport alongside imperial, elven, and clan tongues." },
      { title: "Travel, Food, Fashion & Fun", text: "Personal skiffs act like everyday cars; Fold-Liners and Lattice shuttles handle interstellar travel. Street food (synth-ramen, ash-drake skewers) meets neon bio-silk jackets, illegal Sector 9 skiff-racing, and televised Vyrm Crucible duels." }
    ],
    byPower: [
      { power: "Aurelian Empire", greeting: "Right fist over heart + chin dip (deeper for higher crests).", taboo: "Forging a Holo-Crest (punished by Attainder).", holiday: "Solar Coronation Week (orbital fireworks).", life: "Noble-tiered courts, baroque cyber-fashion, grand tea salons." },
      { power: "Stellar Federation", greeting: "Open-palm wave or two-finger temple tap.", taboo: "Speciesist slurs or tampering with Senate holo-votes.", holiday: "Concord Day.", life: "Multi-species street markets, civic holo-debates, constitutional courts." },
      { power: "Sylvaran Dominion", greeting: "Palm over brow wishing 'Long Canopy'.", taboo: "Cutting living Heartwood without a Sage's song.", holiday: "Star-Bloom Equinox.", life: "Luminescent botanical robes, star-lotus tea ceremonies, centuries-long arts." },
      { power: "Draconic Ascendancy", greeting: "Forearm clasp (grip strength shows respect).", taboo: "Poisoning a duel or refusing a sworn challenge.", holiday: "Festival of the First Flame.", life: "Crucible arena broadcasts, volcanic baths, spiced roast feasts." },
      { power: "Kessari Republic", greeting: "Slight bow with palms turned upward ('honest ledger').", taboo: "Defaulting on a Celestial Exchange escrow.", holiday: "Grand Ledger Closing (48h tax-free bazaar).", life: "24/7 neon auctions, gilded silk coats, contract arbitration." },
      { power: "Holy Kingdom of Lumeris", greeting: "Interlaced fingers raised toward light.", taboo: "Heavy Grade V+ combat chrome inside cathedrals.", holiday: "Solstice of Radiance.", life: "Photonic choir vigils, austere white-and-gold vestments, charity clinics." },
      { power: "Iron Hegemony of Karn", greeting: "Double knuckle-knock on chest-plate or nearest metal.", taboo: "Selling shoddy hulls or abandoning crew in vacuum.", holiday: "First-Keel Day (new Titan launch).", life: "Spiced ale halls, tool-pride, clan smithing contests." },
      { power: "Wildmane Confederacy", greeting: "Shoulder-bump or toothy grin (unsmiling = challenge).", taboo: "Harming a guest who shared camp-fire meat.", holiday: "Great Hunt Moon.", life: "Trophy bonfires, monster-taming trials, pack loyalty." },
      { power: "Noctis Umbral Kingdom", greeting: "Silent nod with lowered gaze.", taboo: "Shining high-lumen spotlights in Vespera or naming Shadow Peers.", holiday: "Night of Quiet Stars.", life: "Twilight gothic-spacepunk cafés, whispered poetry, dark-glass masks." },
      { power: "Axiom Collective", greeting: "0.2s harmonic chime or 'Query acknowledged'.", taboo: "Uploading unverified code into public arrays.", holiday: "Epoch Sync Cycle.", life: "Geometric precision, polite fascination with organic art and humor." }
    ]
  };

  V.canonLog.unshift({
    date: "2027-01-01",
    tag: "Expanded",
    entry: "Pass 2 expansion: 20 full-address capitals/seats on Star-Map, Nobility & Royalty hierarchy, deeper Great Power dossiers, 18 Resources, Economy (1 g gold = 100 AC + 8 local currencies + price guide), interactive Trade Terminal, 28 new F–A/Unit monsters (42 total), and Customs & Common Sense."
  });
})();


// === 3D STAR-MAP METADATA ===
(() => {
  const V = window.VASTRALIS;
  if (!V) return;

  V.map3d = {
    galaxies: {
      "solis-aurelia":    { pos: [  0,  16,  -8], shape: "spiral",     radius: 11.5, tilt: [ 0.35,  0.18], core: "#fff2cc", arm: "#ffb84d", ownerPower: "aurelian",   capital: "Aurelion" },
      "andaris":          { pos: [-30,   6,  12], shape: "barred",     radius: 10.5, tilt: [-0.28,  0.42], core: "#d8fbff", arm: "#00f0ff", ownerPower: "aurelian",   capital: "Valcrest Citadel" },
      "veridian-spire":   { pos: [  6,  -5,  14], shape: "spiral",     radius: 11.0, tilt: [ 0.48, -0.25], core: "#d6ffe9", arm: "#38f59f", ownerPower: "sylvaran",   capital: "Elarion Bloom" },
      "concordia-major":  { pos: [ 32,  10,   4], shape: "spiral",     radius: 11.2, tilt: [-0.32, -0.35], core: "#dceeff", arm: "#4da6ff", ownerPower: "federation", capital: "Concordia" },
      "liberon-drift":    { pos: [ 28,  28, -16], shape: "irregular",  radius:  9.5, tilt: [ 0.22,  0.50], core: "#e0f7ff", arm: "#7dd3fc", ownerPower: "federation", capital: "Bastion-7" },
      "pyre-vyrm":        { pos: [ 24, -22, -10], shape: "elliptical", radius: 10.2, tilt: [-0.45,  0.15], core: "#ffe2c6", arm: "#ff5733", ownerPower: "vyrm",       capital: "Vyrmspire" },
      "wildreach-expanse":{ pos: [-42, -18, -12], shape: "irregular",  radius: 10.5, tilt: [ 0.18, -0.45], core: "#f3e8ff", arm: "#a855f7", ownerPower: "wildmane",   capital: "Kraghold Drift" },
      "umbral-veil":      { pos: [-14, -28,  16], shape: "elliptical", radius:  9.8, tilt: [ 0.55,  0.30], core: "#ffd6ee", arm: "#ff2a9d", ownerPower: "noctis",     capital: "Vespera Sanctum" },
      "null-lattice-rim": { pos: [ 48,  -8, -20], shape: "barred",     radius:  9.6, tilt: [-0.25,  0.48], core: "#cffafe", arm: "#22d3ee", ownerPower: "axiom",      capital: "Zero-Point Array" }
    },
    powerTerritories: [
      { id: "aurelian",   name: "Aurelian Sovereign Empire",   short: "Aurelian",   color: "#ffb84d", galaxies: ["solis-aurelia", "andaris", "veridian-spire", "null-lattice-rim"], capital: "Aurelion",         note: "Largest multi-galaxy empire (4 galaxies)" },
      { id: "federation", name: "United Stellar Federation",   short: "Federation", color: "#4da6ff", galaxies: ["concordia-major", "liberon-drift"],                              capital: "Concordia",        note: "200+ species democracy spanning 2 galaxies" },
      { id: "sylvaran",   name: "Sylvaran Dominion",           short: "Sylvaran",   color: "#38f59f", galaxies: ["veridian-spire"],                                                capital: "Elarion Bloom",    note: "Heartwood Arm of Veridian Spire" },
      { id: "vyrm",       name: "Draconic Ascendancy of Vyrm", short: "Vyrm",       color: "#ff5733", galaxies: ["pyre-vyrm"],                                                     capital: "Vyrmspire",        note: "Cinder Core of Pyre-Vyrm" },
      { id: "kessari",    name: "Kessari Trade Republic",      short: "Kessari",    color: "#ffd859", galaxies: ["veridian-spire", "andaris"],                                     capital: "Kessara Prime",    note: "Golden Rim & Halcyon Ring trade enclaves" },
      { id: "lumeris",    name: "Holy Kingdom of Lumeris",     short: "Lumeris",    color: "#ffe066", galaxies: ["pyre-vyrm"],                                                     capital: "Solenne Basilica", note: "Radiant Halo of Pyre-Vyrm" },
      { id: "karn",       name: "Iron Hegemony of Karn",       short: "Karn",       color: "#ff7a3d", galaxies: ["concordia-major"],                                               capital: "Kharos Forge",     note: "Iron Anvil shipyards of Concordia Major" },
      { id: "wildmane",   name: "Wildmane Confederacy",        short: "Wildmane",   color: "#f97316", galaxies: ["wildreach-expanse"],                                             capital: "Kraghold Drift",   note: "Savanna Rim & Fang-Nebula frontier" },
      { id: "noctis",     name: "Noctis Umbral Kingdom",       short: "Noctis",     color: "#c084fc", galaxies: ["umbral-veil"],                                                   capital: "Vespera Sanctum",  note: "Shadow Core of Umbral Veil" },
      { id: "axiom",      name: "Axiom Collective",            short: "Axiom",      color: "#22d3ee", galaxies: ["null-lattice-rim"],                                              capital: "Zero-Point Array", note: "Logic Array on the Null-Lattice Rim" }
    ],
    hazards: [
      { id: "the-maw",            name: "The Maw",            galaxy: "wildreach-expanse", offset: [-6, -3, -5], color: "#ef4444", kind: "vortex", desc: "Monster-infested galactic core swarming with Iron-Maw Behemoths & Broodmothers." },
      { id: "graveyard-of-stars", name: "Graveyard of Stars", galaxy: "pyre-vyrm",         offset: [ 4, -5,  5], color: "#94a3b8", kind: "debris", desc: "Three shattered systems of Twin-Flame War dreadnoughts haunted by Ghost Fleet." },
      { id: "the-silent-gate",    name: "The Silent Gate",    galaxy: "null-lattice-rim",  offset: [ 8,  2, -6], color: "#e879f9", kind: "gate",   desc: "Awakened Grade VII Precursor arch opening toward an unmapped tenth galaxy." }
    ]
  };
})();


// === PASS 3: EXPANDED KNOWN REACH (Tsumugi, 2027-01-01, pass 3) ===
(() => {
  const V = window.VASTRALIS;
  if (!V || !V.map3d) return;

  // Ownership colors (powers + minor realms)
  V.map3d.ownerColors = {
    // Border palette: distinct hues, no near-duplicates
    aurelian: "#ffb020", federation: "#2f7bff", sylvaran: "#22e07a", vyrm: "#ff2d2d",
    kessari: "#ff3dbe", lumeris: "#fff4c2", karn: "#b45309", wildmane: "#ffe14d",
    noctis: "#a855f7", axiom: "#00e5ff",
    "free-marches": "#d6dee8", orrun: "#00bfa5", sable: "#f9a8d4", veyra: "#a3e635",
    independent: "#94a3b8", contested: "#f8fafc", syndicate: "#be185d"
  };
  V.map3d.ownerNames = {
    aurelian: "Aurelian Sovereign Empire", federation: "United Stellar Federation", sylvaran: "Sylvaran Dominion",
    vyrm: "Draconic Ascendancy of Vyrm", kessari: "Kessari Trade Republic", lumeris: "Holy Kingdom of Lumeris",
    karn: "Iron Hegemony of Karn", wildmane: "Wildmane Confederacy", noctis: "Noctis Umbral Kingdom", axiom: "Axiom Collective",
    "free-marches": "Free Marches League", orrun: "Orrun Compact", sable: "Sable Concord", veyra: "Veyra Ascendancy",
    independent: "Independent / Frontier", contested: "Contested", syndicate: "Underworld Syndicates"
  };
  V.map3d.minorRealms = [
    { id: "free-marches", name: "Free Marches League", color: "#cbd5e1", desc: "Loose league of independent human frontier kingdoms and chartered colonies." },
    { id: "orrun", name: "Orrun Compact", color: "#2dd4bf", desc: "Compact of Abyssal Merfolk ocean-worlds and deep-sea alloy exporters." },
    { id: "sable", name: "Sable Concord", color: "#f472b6", desc: "Quiet concord of Kitsune-Astral and Moth-Weaver houses." },
    { id: "veyra", name: "Veyra Ascendancy", color: "#a3e635", desc: "Rising multi-species ascendancy on the edge of the Known Reach." }
  ];

  // 9 new galaxies (existing 9 keep their positions)
  const NEW = [
    { id: "aurelia-march", name: "Aurelia March", holder: "Free Marches League, with Aurelian client marches", color: "#ffb84d",
      pos: [-22, 36, -26], shape: "spiral", radius: 10.0, tilt: [0.3, -0.2], core: "#fff2cc", arm: "#ffb84d",
      links: ["solis-aurelia", "liberon-drift"], summary: "Northern march galaxy of the Free Marches League, with Aurelian client marches along its inner rim." },
    { id: "thalassar-deep", name: "Thalassar Deep", holder: "Orrun Compact, with independent ocean-worlds", color: "#00bfa5",
      pos: [56, 30, 10], shape: "spiral", radius: 10.4, tilt: [-0.3, 0.25], core: "#dceeff", arm: "#4da6ff",
      links: ["liberon-drift", "concordia-major"], summary: "Ocean-world galaxy held by the Orrun Compact of Abyssal Merfolk, with independent ocean-worlds on its outer arm." },
    { id: "sylvaeth-canopy", name: "Sylvaeth Canopy", holder: "Sylvaran Dominion & Sable Concord", color: "#38f59f",
      pos: [4, -30, 40], shape: "spiral", radius: 10.2, tilt: [0.42, 0.2], core: "#d6ffe9", arm: "#38f59f",
      links: ["veridian-spire", "umbral-veil"], summary: "Second star-elf galaxy of living World-Tree colonies, bordered by the Sable Concord." },
    { id: "ember-wyrm", name: "Ember-Wyrm Reach", holder: "Draconic Ascendancy of Vyrm", color: "#ff5733",
      pos: [44, -40, 6], shape: "elliptical", radius: 10.0, tilt: [-0.4, -0.2], core: "#ffe2c6", arm: "#ff5733",
      links: ["pyre-vyrm"], summary: "Second dragonkin galaxy, conquered in the crucible wars before the Twin-Flame stalemate." },
    { id: "dawnspire", name: "Dawnspire Halo", holder: "Holy Kingdom of Lumeris", color: "#ffe066",
      pos: [14, -46, -30], shape: "elliptical", radius: 9.6, tilt: [0.35, 0.3], core: "#fff7d6", arm: "#ffe066",
      links: ["pyre-vyrm", "ember-wyrm"], summary: "Second Lumerian galaxy of cathedral-worlds and photonic shrines." },
    { id: "kharn-deep", name: "Kharn Deep", holder: "Iron Hegemony of Karn", color: "#ff7a3d",
      pos: [62, -8, 26], shape: "barred", radius: 9.8, tilt: [0.25, -0.4], core: "#ffe0cc", arm: "#ff7a3d",
      links: ["concordia-major", "thalassar-deep"], summary: "Second Karn galaxy of deep forge-belts and star-steel mines." },
    { id: "umbral-deep", name: "Umbral Deep", holder: "Noctis Umbral Kingdom", color: "#c084fc",
      pos: [-40, -44, 30], shape: "elliptical", radius: 9.4, tilt: [0.5, -0.25], core: "#f0dcff", arm: "#c084fc",
      links: ["umbral-veil"], summary: "Second dark galaxy of the Noctis Umbral Kingdom, wrapped in sensor-dead nebulae." },
    { id: "null-expanse", name: "Null Expanse", holder: "Axiom Collective & Independent Rim Colonies", color: "#22d3ee",
      pos: [70, -28, -34], shape: "barred", radius: 9.6, tilt: [-0.2, 0.35], core: "#cffafe", arm: "#22d3ee",
      links: ["null-lattice-rim"], summary: "Second Axiom galaxy of Dyson compute-nodes, with independent rim colonies on its outer arm." },
    { id: "gilded-expanse", name: "Gilded Expanse", holder: "Kessari Trade Republic (Core) & Trade Enclaves", color: "#ffd859",
      pos: [-8, 8, 44], shape: "barred", radius: 10.0, tilt: [0.2, 0.45], core: "#fff4c2", arm: "#ffd859",
      links: ["veridian-spire", "andaris", "sylvaeth-canopy"], summary: "Core galaxy of the Kessari Trade Republic, hub of its ledger-houses and bonded warehouses." },
    { id: "howling-drift", name: "Howling Drift", holder: "Wildmane Confederacy & Frontier Kingdoms", color: "#f97316",
      pos: [-66, -30, -28], shape: "irregular", radius: 10.2, tilt: [-0.2, 0.4], core: "#ffe4cc", arm: "#f97316",
      links: ["wildreach-expanse"], summary: "Second beastkin frontier galaxy of pack-holds and hunting nebulae." },
    { id: "veyra-marches", name: "Veyra Marches", holder: "Veyra Ascendancy & Independent Realms", color: "#a3e635",
      pos: [-62, 22, -34], shape: "irregular", radius: 9.8, tilt: [0.3, -0.35], core: "#f0ffd6", arm: "#a3e635",
      links: ["aurelia-march", "wildreach-expanse"], summary: "Outer march galaxy held by the rising Veyra Ascendancy and independent realms." }
  ];
  for (const n of NEW) {
    if (!V.galaxies.find(g => g.id === n.id)) {
      V.galaxies.push({ id: n.id, name: n.name, holder: n.holder, color: n.color, links: n.links, summary: n.summary, regions: [], generated: true });
    }
    V.map3d.galaxies[n.id] = { pos: n.pos, shape: n.shape, radius: n.radius, tilt: n.tilt, core: n.core, arm: n.arm };
  }
  // Link back-references
  for (const n of NEW) {
    for (const lid of n.links) {
      const g = V.galaxies.find(x => x.id === lid);
      if (g && !g.links.includes(n.id)) g.links.push(n.id);
    }
  }

  // Region ownership per galaxy: [owner, weight]. Canon regions pinned by id.
  V.map3d.galaxyOwners = {
    "solis-aurelia":     { shares: [["aurelian", 1]], canon: { "solar-crown": "aurelian", "gilded-spiral": "aurelian" } },
    "andaris":           { shares: [["aurelian", 0.78], ["kessari", 0.22]], canon: { "crimson-veil": "aurelian", "valcrest-bastion": "aurelian", "amber-drift": "aurelian" } },
    "veridian-spire":    { shares: [["sylvaran", 0.45], ["kessari", 0.25], ["aurelian", 0.3]], canon: { "heartwood-arm": "sylvaran", "golden-rim": "kessari", "toll-gate-spine": "aurelian" } },
    "concordia-major":   { shares: [["federation", 0.7], ["karn", 0.3]], canon: { "civic-core": "federation", "iron-anvil": "karn", "freeward-spiral": "federation" } },
    "liberon-drift":     { shares: [["federation", 0.85], ["aurelian", 0.15]], canon: { "silver-frontier": "federation", "shattered-belt": "federation", "driftward-reach": "federation" } },
    "pyre-vyrm":         { shares: [["vyrm", 0.5], ["lumeris", 0.4], ["contested", 0.1]], canon: { "cinder-core": "vyrm", "radiant-halo": "lumeris", "ashen-rift": "contested" } },
    "wildreach-expanse": { shares: [["wildmane", 0.75], ["independent", 0.25]], canon: { "savanna-rim": "wildmane", "fang-nebula": "wildmane", "maw-border": "wildmane" } },
    "umbral-veil":       { shares: [["noctis", 0.8], ["syndicate", 0.2]], canon: { "shadow-core": "noctis", "obsidian-rim": "syndicate", "drift-shroud": "syndicate" } },
    "null-lattice-rim":  { shares: [["axiom", 0.65], ["aurelian", 0.35]], canon: { "logic-array": "axiom", "dead-gate-margin": "axiom", "ironward-fringe": "aurelian" } },
    "aurelia-march":     { shares: [["free-marches", 0.7], ["aurelian", 0.3]], canon: {} },
    "thalassar-deep":    { shares: [["orrun", 0.8], ["independent", 0.2]], canon: {} },
    "sylvaeth-canopy":   { shares: [["sylvaran", 0.78], ["sable", 0.22]], canon: {} },
    "ember-wyrm":        { shares: [["vyrm", 0.9], ["independent", 0.1]], canon: {} },
    "dawnspire":         { shares: [["lumeris", 0.88], ["independent", 0.12]], canon: {} },
    "kharn-deep":        { shares: [["karn", 0.86], ["independent", 0.14]], canon: {} },
    "umbral-deep":       { shares: [["noctis", 0.9], ["syndicate", 0.1]], canon: {} },
    "null-expanse":      { shares: [["axiom", 0.85], ["independent", 0.15]], canon: {} },
    "gilded-expanse":    { shares: [["kessari", 0.85], ["independent", 0.15]], canon: {} },
    "howling-drift":     { shares: [["wildmane", 0.8], ["independent", 0.2]], canon: {} },
    "veyra-marches":     { shares: [["veyra", 0.6], ["independent", 0.25], ["free-marches", 0.15]], canon: {} }
  };

  // Power territories: galaxies where the power holds regions (share of regions)
  V.map3d.powerTerritories = [
    { id: "aurelian", name: "Aurelian Sovereign Empire", short: "Aurelian", color: "#ffb020",
      galaxies: ["solis-aurelia", "andaris", "veridian-spire", "null-lattice-rim"],
      extra: ["liberon-drift", "aurelia-march"],
      capital: "Aurelion", note: "Largest multi-galaxy empire: 4 galaxies (Solis-Aurelia, Andaris, Veridian Spire, Null-Lattice Rim), plus marches and frontier holdings." },
    { id: "federation", name: "United Stellar Federation", short: "Federation", color: "#2f7bff",
      galaxies: ["concordia-major", "liberon-drift"], capital: "Concordia", note: "200+ species democracy across its 2 galaxies, Concordia Major and Liberon Drift." },
    { id: "sylvaran", name: "Sylvaran Dominion", short: "Sylvaran", color: "#22e07a",
      galaxies: ["veridian-spire", "sylvaeth-canopy"], capital: "Elarion Bloom", note: "Star-elf realm across Veridian Spire's Heartwood and Sylvaeth Canopy." },
    { id: "vyrm", name: "Draconic Ascendancy of Vyrm", short: "Vyrm", color: "#ff2d2d",
      galaxies: ["pyre-vyrm", "ember-wyrm"], capital: "Vyrmspire", note: "Dragonkin ascendancy across Pyre-Vyrm and Ember-Wyrm Reach." },
    { id: "kessari", name: "Kessari Trade Republic", short: "Kessari", color: "#ff3dbe",
      galaxies: ["gilded-expanse", "veridian-spire"], enclaves: ["andaris", "solis-aurelia", "concordia-major", "thalassar-deep", "sylvaeth-canopy"],
      capital: "Kessara Prime", note: "Core galaxy Gilded Expanse plus the Golden Rim of Veridian Spire, with trade enclaves across many galaxies." },
    { id: "lumeris", name: "Holy Kingdom of Lumeris", short: "Lumeris", color: "#fff4c2",
      galaxies: ["pyre-vyrm", "dawnspire"], capital: "Solenne Basilica", note: "Faith kingdom across Pyre-Vyrm's Radiant Halo and Dawnspire Halo." },
    { id: "karn", name: "Iron Hegemony of Karn", short: "Karn", color: "#b45309",
      galaxies: ["concordia-major", "kharn-deep"], capital: "Kharos Forge", note: "Forge-world hegemony across Concordia Major's Iron Anvil and Kharn Deep." },
    { id: "wildmane", name: "Wildmane Confederacy", short: "Wildmane", color: "#ffe14d",
      galaxies: ["wildreach-expanse", "howling-drift"], capital: "Kraghold Drift", note: "Beastkin clans across the Wildreach Expanse and Howling Drift." },
    { id: "noctis", name: "Noctis Umbral Kingdom", short: "Noctis", color: "#a855f7",
      galaxies: ["umbral-veil", "umbral-deep"], capital: "Vespera Sanctum", note: "Veiled kingdom across the Umbral Veil and Umbral Deep." },
    { id: "axiom", name: "Axiom Collective", short: "Axiom", color: "#00e5ff",
      galaxies: ["null-lattice-rim", "null-expanse"], capital: "Zero-Point Array", note: "Synthetic collective across the Null-Lattice Rim and Null Expanse." }
  ];

  V.canonLog.unshift({
    date: "2027-01-01", tag: "Expanded",
    entry: "Pass 3: Known Reach expanded to 20 galaxies on the 3D star map; every great power now holds regions in 2+ galaxies (Aurelian keeps its canon 4); dense procedural regions, systems, planets and sectors."
  });
  V.canonLog.unshift({
    date: "2027-01-01", tag: "Canon",
    entry: "2027-01-01: hanataha confirmed the Federation holds 2 galaxies. Thalassar Deep is held by the Orrun Compact (with independent ocean-worlds), not the Federation."
  });

  // --- PASS 4: CLEAN 3D SPACING & ART MANIFEST ---
  const _cleanGalPos = {"solis-aurelia":{"pos":[-8,14,-18],"radius":13.5,"core":"#fff2cc","arm":"#ffb020"},"andaris":{"pos":[-66,22,-46],"radius":12,"core":"#d8fbff","arm":"#00e5ff"},"veridian-spire":{"pos":[-4,4,42],"radius":12.5,"core":"#d6ffe9","arm":"#22e07a"},"null-lattice-rim":{"pos":[56,-10,28],"radius":11.5,"core":"#cffafe","arm":"#00e5ff"},"concordia-major":{"pos":[48,18,-38],"radius":12.5,"core":"#dceeff","arm":"#2f7bff"},"liberon-drift":{"pos":[38,26,-98],"radius":11,"core":"#e0f7ff","arm":"#60a5fa"},"aurelia-march":{"pos":[-28,24,-108],"radius":10.5,"core":"#f1f5f9","arm":"#d6dee8"},"veyra-marches":{"pos":[-92,16,-104],"radius":10,"core":"#f0ffd6","arm":"#a3e635"},"thalassar-deep":{"pos":[102,10,-66],"radius":11,"core":"#ccfbf1","arm":"#00bfa5"},"kharn-deep":{"pos":[104,-2,-8],"radius":10.5,"core":"#ffe0cc","arm":"#b45309"},"null-expanse":{"pos":[106,-18,58],"radius":10.5,"core":"#cffafe","arm":"#00e5ff"},"gilded-expanse":{"pos":[-76,-2,12],"radius":11,"core":"#ffd6f0","arm":"#ff3dbe"},"wildreach-expanse":{"pos":[-106,-14,64],"radius":11,"core":"#fef08a","arm":"#ffe14d"},"howling-drift":{"pos":[-112,-22,122],"radius":10,"core":"#fde68a","arm":"#f59e0b"},"sylvaeth-canopy":{"pos":[-16,-14,106],"radius":11,"core":"#d6ffe9","arm":"#22e07a"},"umbral-veil":{"pos":[-60,-20,98],"radius":11.5,"core":"#f5d0fe","arm":"#a855f7"},"umbral-deep":{"pos":[-66,-26,156],"radius":10,"core":"#e9d5ff","arm":"#a855f7"},"pyre-vyrm":{"pos":[42,-16,94],"radius":12,"core":"#ffe2c6","arm":"#ff2d2d"},"ember-wyrm":{"pos":[92,-24,120],"radius":10.5,"core":"#ffd6cc","arm":"#ff2d2d"},"dawnspire":{"pos":[36,-24,154],"radius":10.5,"core":"#fffbeb","arm":"#fff4c2"}};
  Object.keys(_cleanGalPos).forEach(id => {
    if (V.map3d.galaxies[id]) Object.assign(V.map3d.galaxies[id], _cleanGalPos[id]);
  });
  const _cleanHazPos = {"the-maw":[-116,-6,14],"graveyard-of-stars":[46,-6,64],"the-silent-gate":[94,-14,92]};
  (V.map3d.hazards || []).forEach(h => { if (_cleanHazPos[h.id]) h.pos = _cleanHazPos[h.id]; });
  // AI-generated square space-art WebPs in assets/map/<id>.webp
  V.map3d.images = {
    "solis-aurelia": "assets/map/solis-aurelia.webp",
    "andaris": "assets/map/andaris.webp",
    "veridian-spire": "assets/map/veridian-spire.webp",
    "concordia-major": "assets/map/concordia-major.webp",
    "liberon-drift": "assets/map/liberon-drift.webp",
    "pyre-vyrm": "assets/map/pyre-vyrm.webp",
    "wildreach-expanse": "assets/map/wildreach-expanse.webp",
    "umbral-veil": "assets/map/umbral-veil.webp",
    "null-lattice-rim": "assets/map/null-lattice-rim.webp",
    "aurelia-march": "assets/map/aurelia-march.webp",
    "thalassar-deep": "assets/map/thalassar-deep.webp",
    "sylvaeth-canopy": "assets/map/sylvaeth-canopy.webp",
    "ember-wyrm": "assets/map/ember-wyrm.webp",
    "dawnspire": "assets/map/dawnspire.webp",
    "kharn-deep": "assets/map/kharn-deep.webp",
    "umbral-deep": "assets/map/umbral-deep.webp",
    "null-expanse": "assets/map/null-expanse.webp",
    "gilded-expanse": "assets/map/gilded-expanse.webp",
    "howling-drift": "assets/map/howling-drift.webp",
    "veyra-marches": "assets/map/veyra-marches.webp",
    "the-maw": "assets/map/the-maw.webp",
    "graveyard-of-stars": "assets/map/graveyard-of-stars.webp",
    "the-silent-gate": "assets/map/the-silent-gate.webp",
    "aurelion": "assets/map/aurelion.webp",
    "concordia": "assets/map/concordia.webp",
    "elarion-bloom": "assets/map/elarion-bloom.webp",
    "vyrmspire": "assets/map/vyrmspire.webp",
    "kessara-prime": "assets/map/kessara-prime.webp",
    "solenne-basilica": "assets/map/solenne-basilica.webp",
    "kharos-forge": "assets/map/kharos-forge.webp",
    "kraghold-drift": "assets/map/kraghold-drift.webp",
    "vespera-sanctum": "assets/map/vespera-sanctum.webp",
    "zero-point-array": "assets/map/zero-point-array.webp",
    "halcyon-ring": "assets/map/halcyon-ring.webp",
    "nexus-prime": "assets/map/nexus-prime.webp",
    "port-nadir": "assets/map/port-nadir.webp",
    "sunspire-vaults": "assets/map/sunspire-vaults.webp",
    "valcrest-citadel": "assets/map/valcrest-citadel.webp",
    "redline-docks": "assets/map/redline-docks.webp",
    "scholarium-prime": "assets/map/scholarium-prime.webp",
    "bastion-7": "assets/map/bastion-7.webp",
    "salt-star-mines": "assets/map/salt-star-mines.webp",
    "velvet-station": "assets/map/velvet-station.webp"
  };
})();
