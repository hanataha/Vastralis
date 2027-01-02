// Vastralis Landmarks Registry — Public Known Reach Archive
// 10 iconic wonders, megastructures, jump-gates, and academies across the Known Reach.
window.VASTRALIS_LANDMARKS = {
  categories: [
    "All",
    "Academy & Neutral Zone",
    "Precursor Megastructure",
    "Imperial & Civic Wonder",
    "Trade & Forge Hub",
    "Black World & Frontier"
  ],
  landmarks: [
    {
      id: "astral-lunaris-academy",
      featured: true,
      name: "Astral Lunaris Imperial Academy",
      cnName: "星月圣院",
      shortName: "Lunaris Academy",
      category: "Academy & Neutral Zone",
      galaxyId: "veridian-spire",
      galaxyName: "Veridian Spire",
      address: "Veridian Spire › Golden Rim (Concordat Buffer) › Caelestia Drift › Lunaris Prime",
      pos: [22, 8, 12],
      color: "#7df9ff",
      grade: "VI+",
      status: "Sovereign Neutral Zone (Caelestia Accord)",
      size: "Planetary Artificial World (~11,400 km diameter · Three Concentric Orbital Halos)",
      founded: "418 KRR, Late Lattice Calm",
      image: "assets/landmarks/lunaris-exterior.webp",
      campusImage: "assets/landmarks/lunaris-campus.webp",
      uniformImage: "assets/landmarks/lunaris-uniform.webp",
      emblemImage: "assets/landmarks/lunaris-emblem.webp",
      summary: "An ultra-elite, strictly female-only planetary academy founded in 418 KRR by a coalition of royal, noble, and civic patrons across the Known Reach. Declared an inviolable neutral zone at the crossroads of four major galactic corridors, Lunaris trains the next generation of admirals, sovereign diplomats, Flux masters, and Precursor scholars.",
      appearance: "A pearl-and-obsidian artificial world encased in three counter-rotating alabaster orbital rings ('The Three Halos'). Luminous silver-cyan Flux rivers trace across terraced starlight gardens, marble-and-glass spires, and floating sky-bridges, watched over by a pale silver moonlet that serves as its diplomatic dockyard beacon.",
      headmistress: {
        name: "Grand Provost Lady Seraphina Veyl",
        rank: "Region",
        race: "Star-Elf / Human",
        bio: "A serene, reclusive former arch-dean of the Scholarium of Flux, famed across three galaxies for her encyclopedic mastery of multi-path resonance and diplomatic law. Answers only to the High Board of Patrons."
      },
      studentBody: "~18,000 enrolled students (strictly female-only; open to all races across the Known Reach; acceptance rate under 0.4%).",
      admission: {
        title: "The Tri-Veil Examination",
        desc: "Held once every Lattice Calm across regional test-rings. Candidates must clear three stages regardless of noble birth: (1) Flux & Multi-Path Aptitude Resonance, (2) Strategic, Scientific & Academic Mastery, and (3) Sovereign Poise & Character Audit. Full Patron Scholarships cover commoner prodigies."
      },
      founders: [
        { name: "Crown Princess Seraia Aurelian", role: "Co-Chair & Imperial Charter Guarantor", affiliation: "Aurelian Sovereign Empire", figureId: "crown-princess-seraia-aurelian" },
        { name: "Eternal Queen Lyraea Vaelith", role: "Co-Chair & Biospheric / Flux Patron", affiliation: "Sylvaran Dominion", figureId: "eternal-queen-lyraea-vaelith" },
        { name: "Countess Aveline Corvane", role: "Chancellor of Endowment & Neutrality Law", affiliation: "Free Marches League", figureId: "" },
        { name: "Admiral Selka Dray", role: "Chief of Orbital Defense & Fleet Protocols", affiliation: "Free Marches League", figureId: "" },
        { name: "Oracle Ilyen Sorenne", role: "Dean of Spiritual & Flux Ethics", affiliation: "Holy Kingdom of Lumeris", figureId: "" },
        { name: "Lady Elowen Ravelle", role: "Provost of Curriculum & Lattice Research", affiliation: "Crystallid Scholarium", figureId: "" },
        { name: "Mirabel Kessari", role: "Trade & Neutral Logistics Guarantor", affiliation: "Kessari Trade Republic", figureId: "mirabel-kessari" }
      ],
      tiers: [
        { tier: "Year 1 · Crescent (新月)", rank: "Rank D–B", cape: "Silver Capelet", desc: "Foundational multi-path conditioning, galactic etiquette, star-lane navigation, and cross-species diplomacy." },
        { tier: "Year 2 · Half-Moon (弦月)", rank: "Rank B–A", cape: "Cyan Capelet", desc: "Specialized faculty tracks, live-fire cruiser simulations, alchemy labs, and inter-house dueling." },
        { tier: "Year 3 · Full-Moon (满月)", rank: "Rank A–Unit", cape: "Gold Capelet", desc: "Cross-galaxy field postings, treaty mediation practicums, capital-ship command exercises, and deep-space trials." },
        { tier: "Year 4 · Eclipse Sovereign (蚀月)", rank: "Rank Unit–Sector+", cape: "Violet-Black Capelet", desc: "Honors fellows and thesis commanders who rival imperial admirals, guild masters, and grand archivists." }
      ],
      faculties: [
        { name: "Faculty of Sovereign Flux & Martial Arts", lead: "Chair: Grand Provost Seraphina Veyl", desc: "High-tier combat training across Flux, innate magic, racial arts, cultivation, and blade mastery inside gravity-tuned arenas." },
        { name: "Faculty of Astral Command & Fleet Strategy", lead: "Chair: Admiral Selka Dray", desc: "Multi-fleet logistics, dreadnought warfare, orbital siege defense, and crisis command simulations." },
        { name: "Faculty of Precursor Studies & Lattice Science", lead: "Chair: Lady Elowen Ravelle", desc: "Grade VI–VII engineering, astrogation, jump-gate theory, and reality-anchor analysis." },
        { name: "Faculty of Statecraft, Law & Galactic Diplomacy", lead: "Chair: Countess Aveline Corvane", desc: "Imperial governance, trade compacts, interstellar arbitration, and neutral-zone treaty craft." },
        { name: "Faculty of Bio-Alchemy, Resonance & Healing", lead: "Chair: Eternal Queen Lyraea Vaelith", desc: "Sylvaran living-ship bio-arts, Star-Lotus elixir refinement, cybernetic integration, and harmonic Flux." },
        { name: "Faculty of Security & Strategic Risk Analysis", lead: "Visiting Chair: Duelist Reva 'Glassblade' Sato", desc: "Counter-espionage, threat modeling, close-quarters protection, and anti-syndicate intelligence." }
      ],
      districts: [
        { name: "The Silver Spire", desc: "Central alabaster citadel housing the High Board Hall, Grand Archive, and Provost's observatory." },
        { name: "Aurelia-Sylva Terrace", desc: "Bioluminescent Star-Lotus gardens, floating sky-bridges, and residential palace dormitories." },
        { name: "The Crucible Arena", desc: "Reinforced gravity-tuned combat domes engineered to safely contain Sector-rank duels." },
        { name: "Halcyon Dock-Ring (Outer Halo I)", desc: "Strictly neutral diplomatic spaceport with customs shields and zero unauthorized ordnance." },
        { name: "Astral Observatory & Fleet Sim-Vaults", desc: "Full-scale holographic war-rooms capable of simulating multi-galaxy fleet engagements." },
        { name: "The Whispering Cloister", desc: "Quiet high-altitude meditative gardens restricted to Eclipse Sovereign fellows and Patrons." }
      ],
      uniform: "Tailored deep midnight-navy and alabaster high-collared tunic trimmed in silver-gold filigree, worn with an asymmetric flowing celestial-silk capelet color-coded by year (silver, cyan, gold, or violet-black), constellation-embroidered pleated split skirt, sleek silver-trimmed knee boots, and the Crescent-and-Star crest pin.",
      programs: [
        "The Crown Duel Circuit — televised seasonal exhibition duels watched across ten galaxies.",
        "Sovereign Fleet War-Games — live-command holographic campaigns judged by active Great Power admirals.",
        "The Star-Lotus Symposium — annual cross-faction summit on Flux ethics, bio-alchemy, and medical breakthroughs.",
        "The Neutrality Fellowship — student-led mediation teams dispatched to resolve border trade disputes."
      ],
      defenses: "Three concentric Grade VI+ planetary shield shells, 144 automated orbital rail-lance batteries, the all-female Silver Aegis Guard (Unit–Planet rank knights), and the Caelestia Deterrence Clause: any hostile fleet crossing Lunaris's outer perimeter triggers joint retaliation from the Aurelian Crown, Sylvaran Dominion, and Free Marches League.",
      charter: {
        name: "The Caelestia Accord (418 KRR)",
        signatories: ["Aurelian Sovereign Empire", "Sylvaran Dominion", "United Stellar Federation", "Kessari Trade Republic", "Free Marches League", "Holy Kingdom of Lumeris", "Orrun Compact"],
        respecters: ["Draconic Ascendancy of Vyrm (sends royal daughters)", "Iron Hegemony of Karn (neutral alloy supplier)", "Noctis Umbral Kingdom (maintains observer envoy)"],
        watchful: ["Axiom Collective (logged 'Anomalous Gravity-Metric Signature — Monitoring')", "Rook Syndicate (officially barred from Halcyon Dock-Ring)"]
      },
      relations: "Warm ties with the Scholarium of Flux, Celestial Exchange, and Pathfinder Guild. Rivalry with traditional male-only Imperial War Colleges that resent Lunaris poaching top talent. Enforces an absolute zero-tolerance ban on slavers, piracy syndicates, and unauthorized intelligence sweeps.",
      rumors: [
        "Dockyard engineers whisper that a 11,400 km artificial world could not possibly have been assembled so quietly in a single decade — some suspect it was towed from an unmapped galaxy.",
        "Axiom telemetry scouts claim Lunaris's deep core radiates zero waste heat despite running three planetary shields simultaneously.",
        "A persistent rumor says the most gifted Eclipse graduates sometimes vanish from public registries into an unnamed trans-galactic diplomatic order."
      ],
      notablePeople: [
        { name: "Professor Ilyra Quen", role: "Visiting Chair — Lattice Theory", figureId: "professor-ilyra-quen" },
        { name: "Admiral-Sage Nerissa Tidewhisper", role: "Visiting Lecturer — Deep-Space Fleet Tactics", figureId: "admiral-sage-nerissa-tidewhisper" },
        { name: "Duelist Reva 'Glassblade' Sato", role: "Guest Instructor — Blade & Duel Mastery", figureId: "duelist-reva-glassblade-sato" },
        { name: "Scholar-Pilot Mei Lianzhou", role: "Visiting Instructor — Rim Astrogation", figureId: "scholar-pilot-mei-lianzhou" },
        { name: "Princess Sylphira Vaelith", role: "Eclipse Sovereign Fellow (Year 4)", figureId: "princess-sylphira-vaelith" },
        { name: "Lady Vespera Valcrest", role: "Full-Moon Strategist (Year 3)", figureId: "lady-vespera-valcrest" },
        { name: "Kaelira Dawnspire", role: "Half-Moon Dragonkin Prodigy (Vyrm Exchange)", figureId: "" },
        { name: "Yuzuki Kurosawa", role: "Crescent Commoner-Scholarship Sword Prodigy", figureId: "" }
      ]
    },
    {
      id: "the-silent-gate",
      name: "The Silent Gate",
      cnName: "寂静之门",
      shortName: "Silent Gate",
      category: "Precursor Megastructure",
      galaxyId: "null-lattice-rim",
      galaxyName: "Null-Lattice Rim",
      address: "Null-Lattice Rim › Dead-Gate Margin › Terminus-0 › Gate Ring Alpha",
      pos: [62, -11, 31],
      color: "#c05cff",
      grade: "VII",
      status: "Active Crisis Zone · Contested Rim",
      size: "420 km diameter Precursor Monolith Ring",
      founded: "Precursor Epoch (Awakened 418 KRR)",
      image: "assets/landmarks/silent-gate.webp",
      summary: "An ancient, pitch-black Precursor jump-gate on the frozen edge of the Null-Lattice Rim that lay dormant for fifty millennia — until 418 KRR, when it suddenly ignited with violet cosmic fire, opening a corridor toward unmapped space beyond the Known Reach.",
      appearance: "Colossal dark-bronze and obsidian rings carved with unreadable Lattice glyphs, now wreathed in crackling violet-magenta plasma arcs. Outpost Terminus orbits just outside its exclusion halo, crowded with salvage skiffs, imperial scout-cruisers, and Axiom sensor arrays.",
      highlights: [
        "Triggered the 418 KRR Silent Gate Crisis, drawing fleets from the Aurelian Empire, Federation, and Axiom Collective.",
        "Outpost Terminus beside the ring has boomed overnight into a lawless frontier hub of couriers, mercs, and prospectors.",
        "Early unmanned probes returned fragments of starlight from a galaxy absent from every known Precursor chart."
      ]
    },
    {
      id: "aurelion-solar-spire",
      name: "Aurelion Solar Throne Spire",
      cnName: "奥瑞利安日曜王座",
      shortName: "Solar Throne Spire",
      category: "Imperial & Civic Wonder",
      galaxyId: "solis-aurelia",
      galaxyName: "Solis-Aurelia",
      address: "Solis-Aurelia › Solar Crown › Solis-Prime › Aurelion › Sector 1",
      pos: [-8, 16, -18],
      color: "#ffb84d",
      grade: "VI",
      status: "Imperial Capital · Aurelian Sovereign Empire",
      size: "68 km floating marble-and-gold citadel above Aurelion's shields",
      founded: "Early Compact Era (~-900 KRR)",
      image: "assets/landmarks/aurelion-spire.webp",
      summary: "The floating white-marble and gold-neon seat of Emperor Cassian VII Aurelian, suspended directly above the artificial throneworld Aurelion's golden planetary shield lattice.",
      appearance: "A soaring stepped cathedral-fortress of gleaming imperial marble, gilded gravity-buttresses, and sun-bright Flux conduits, ringed by ceremonial luxury sky-lanes and Sovereign-class escort dreadnoughts.",
      highlights: [
        "Command heart of the four-galaxy Aurelian Sovereign Empire.",
        "Below its cloud-deck lie Sector 4's Gilded Promenade and Sector 9's 18 km Sovereign Drydocks.",
        "Access requires Imperial Seal clearance or an invitation from the Solar Throne."
      ]
    },
    {
      id: "nexus-prime-convergence",
      name: "Nexus Prime Lattice Convergence",
      cnName: "枢纽核心星门阵列",
      shortName: "Nexus Prime",
      category: "Precursor Megastructure",
      galaxyId: "veridian-spire",
      galaxyName: "Veridian Spire",
      address: "Veridian Spire › Toll-Gate Spine › Nexus-0 › Nexus Prime",
      pos: [-4, 6, 42],
      color: "#00f0ff",
      grade: "VII",
      status: "Neutral Toll Hub · Lattice Wardens & Kessari",
      size: "Nine interlocking 300 km Precursor stargate rings",
      founded: "Precursor Epoch (Before -50,000 KRR)",
      image: "assets/landmarks/nexus-prime.webp",
      summary: "The grandest functioning Precursor jump-gate crossroads in the Known Reach, where primary intergalactic Lattice corridors from nine galaxies converge around a radiant crystalline stabilizer core.",
      appearance: "Nine concentric rings of cyan-and-gold geometric alloy slowly precessing around a blinding star-core, threaded by ceaseless rivers of starship light trails and customs beacons.",
      highlights: [
        "Over 40% of intergalactic freight in the Known Reach transits Nexus Prime.",
        "Jointly patrolled by the Lattice Wardens and Kessari Trade Republic toll fleets.",
        "An attack on Nexus Prime would freeze trade across half the Known Reach overnight."
      ]
    },
    {
      id: "halcyon-ring",
      name: "Halcyon Trade Ring",
      cnName: "海尔辛贸易环",
      shortName: "Halcyon Ring",
      category: "Trade & Forge Hub",
      galaxyId: "andaris",
      galaxyName: "Andaris Galaxy",
      address: "Andaris Galaxy › Amber Drift › Halcyon-Prime › Halcyon Ring",
      pos: [-64, 24, -44],
      color: "#ff9b42",
      grade: "V",
      status: "Free-Port Megastructure · Kessari & Valcrest",
      size: "48,000 km circumference commercial ring-world",
      founded: "-2,140 KRR",
      image: "assets/landmarks/halcyon-ring.webp",
      summary: "The busiest commercial ring-world in the Known Reach — a glittering, neon-drenched band of trading floors, ship bazaars, and sky-docks above, and the infamous Sector 9 Undercity below.",
      appearance: "A colossal metallic band encircling an amber star, its inner rim encrusted with towering holographic exchanges, miles-long freight berths, and endless streams of personal skiffs.",
      highlights: [
        "Home to the regional floor of the Celestial Exchange (1 g gold = 100 AC).",
        "Sector 9 Undercity is the premier gray-market bazaar for rare chrome, monster cores, and off-ledger rumors.",
        "Everything in Vastralis — legal or otherwise — can be priced and bought on Halcyon Ring."
      ]
    },
    {
      id: "concordia-white-star-halo",
      name: "Concordia White-Star Halo",
      cnName: "康科迪亚白星议会环",
      shortName: "Concordia Halo",
      category: "Imperial & Civic Wonder",
      galaxyId: "concordia-major",
      galaxyName: "Concordia Major",
      address: "Concordia Major › Civic Core › Concordia-Prime › Concordia",
      pos: [48, 20, -38],
      color: "#4da6ff",
      grade: "VI",
      status: "Federal Capital · United Stellar Federation",
      size: "Stabilized White-Star Dyson-Halo Habitat",
      founded: "-1,180 KRR (Compact of Concord)",
      image: "assets/landmarks/concordia-halo.webp",
      summary: "The luminous democratic capital of the United Stellar Federation, built as a graceful ring of glass senate domes and emerald biosphere parks around an artificially calmed white star.",
      appearance: "Sweeping alabaster-and-azure orbital arcs bathed in crisp white starlight, linked by mag-rail transit tubes and crowned by the Grand Senate Dome representing over 200 member species.",
      highlights: [
        "Seat of the Federation Chancellor, the 200-species Senate, and the Federal Constitutional Court.",
        "Houses the flagship campus of the Scholarium of Flux's public research wing.",
        "Open to civilian pilgrims and diplomats from across the Known Reach."
      ]
    },
    {
      id: "elarion-world-canopy",
      name: "Elarion World-Canopy Spire",
      cnName: "艾拉瑞恩世界树冠",
      shortName: "Elarion Canopy",
      category: "Imperial & Civic Wonder",
      galaxyId: "sylvaeth-canopy",
      galaxyName: "Sylvaeth Canopy",
      address: "Sylvaeth Canopy › Heartwood Core › Elarion-Prime › Elarion Bloom",
      pos: [-16, -12, 106],
      color: "#42f5a7",
      grade: "VI",
      status: "Sovereign Cradle · Sylvaran Dominion",
      size: "Orbital Living Bio-Canopy spanning 3,200 km",
      founded: "Dark Drift Era (~-34,000 KRR)",
      image: "assets/landmarks/elarion-canopy.webp",
      summary: "The ancient living orbital megastructure of the Star-Elves: a luminous crystal-and-heartwood canopy suspended in high orbit where Sylvaran bio-ships are sung into existence and Star-Lotus blooms drink raw starlight.",
      appearance: "Towering bioluminescent boughs woven with silver-teal Flux veins, hanging gardens of radiant Star-Lotus, and sleek organic starships moored like gleaming seed-pods along its branches.",
      highlights: [
        "Primary cradle of Eternal Queen Lyraea Vaelith's living fleet.",
        "Source of the purest Elarion Star-Lotus nectar used in high-grade Flux elixirs.",
        "Non-Sylvaran visitors require a green-seal invitation from the Heartwood Court."
      ]
    },
    {
      id: "kharos-dyson-forge",
      name: "Kharos Dyson-Forge",
      cnName: "卡罗斯戴森锻炉",
      shortName: "Kharos Forge",
      category: "Trade & Forge Hub",
      galaxyId: "kharn-deep",
      galaxyName: "Kharn Deep",
      address: "Kharn Deep › Anvil Core › Kharos-Prime › Kharos Forge",
      pos: [104, 0, -8],
      color: "#ff6a2b",
      grade: "VI",
      status: "Military-Industrial Heart · Iron Hegemony of Karn",
      size: "Star-Encircling Foundry Rings (14,000 km span)",
      founded: "-6,400 KRR",
      image: "assets/landmarks/kharos-forge.webp",
      summary: "The roaring industrial masterpiece of the Karn forge-dwarves: colossal iron foundry rings wrapped around a blazing orange star, siphoning stellar plasma to temper the toughest warship armor in Vastralis.",
      appearance: "Layered rings of blackened adamantine iron, incandescent molten-plasma conduits, towering gantry cranes, and dozens of half-assembled titan hulls glowing amid welding arcs.",
      highlights: [
        "Produces the finest capital-ship hulls and planetary-grade alloy plates in the Known Reach.",
        "Even rival empires purchase Karn-forged reactor casings through neutral brokers.",
        "Heavily fortified with Planet-rank defense batteries; unauthorized ships are vaporized on approach."
      ]
    },
    {
      id: "port-nadir-obsidian-maw",
      name: "The Obsidian Maw of Port Nadir",
      cnName: "纳迪尔黑港深渊",
      shortName: "Port Nadir",
      category: "Black World & Frontier",
      galaxyId: "umbral-veil",
      galaxyName: "Umbral Veil Galaxy",
      address: "Umbral Veil Galaxy › Obsidian Rim › Nadir-0 › Port Nadir",
      pos: [-60, -18, 98],
      color: "#ff2a9d",
      grade: "V",
      status: "Mafia-Owned Black World · Rook Syndicate",
      size: "Crater-Metropolis inside a 1,900 km rogue obsidian planetoid",
      founded: "-420 KRR",
      image: "assets/landmarks/port-nadir.webp",
      summary: "The largest and most notorious criminal Black World in the Known Reach — a neon-soaked labyrinth of casinos, black-market shipyards, and syndicate vaults carved into a dark-matter-shrouded asteroid crater.",
      appearance: "Jagged obsidian crater rims dripping with magenta, violet, and cyan holograms, stacked underworld towers descending miles into the crust, and stealth smugglers drifting through dark-matter fog.",
      highlights: [
        "Seat of Don Silas Rook and the Rook Syndicate, tolerated by Great Powers as an unofficial pressure valve.",
        "Enforces 'The Table Truce': blood feuds inside the Velvet Promenade mean instant erasure by Syndicate enforcers.",
        "Primary hub for unlisted chrome, bounty contracts, and stolen military prototypes."
      ]
    },
    {
      id: "cinder-crown-crucible",
      name: "The Cinder-Crown Crucible",
      cnName: "烬冠熔炉",
      shortName: "Cinder-Crown Crucible",
      category: "Black World & Frontier",
      galaxyId: "pyre-vyrm",
      galaxyName: "Pyre-Vyrm Galaxy",
      address: "Pyre-Vyrm Galaxy › Cinder Core › Vyrm-Prime › Ignis Crucible",
      pos: [42, -14, 94],
      color: "#ff4455",
      grade: "VI",
      status: "Draconic Trial Citadel · Draconic Ascendancy of Vyrm",
      size: "850 km spiked obsidian fortress orbiting a blue supergiant",
      founded: "-9,800 KRR",
      image: "assets/landmarks/cinder-crucible.webp",
      summary: "The blazing trial-citadel and colosseum of the Draconic Ascendancy of Vyrm, suspended in the corona of a blue-white supergiant where dragonkin warlords settle succession and test Sector-to-Region Flux mastery.",
      appearance: "A crown of jagged obsidian spires and crimson-gold Flux rings drinking live solar flares, its open-air plasma arena shimmering beneath magnetic storm-shields.",
      highlights: [
        "Only warriors of Rank A or higher can endure the Crucible's ambient Flux pressure without protective armor.",
        "Site of the historic Twin-Flame War duels between Vyrm and the Holy Kingdom of Lumeris.",
        "Imperial envoys from across Vastralis travel here to witness Draconic Ascension bouts."
      ]
    }
  ]
};
