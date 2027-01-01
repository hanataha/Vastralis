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
