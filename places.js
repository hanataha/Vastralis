// Vastralis — shared place registry: the same procedural generators as the 3D Star-Map,
// plus deterministic painted-art assignment for procedural (and unpainted canon) places.
// Used by the Place Catalogue and by starmap3d.js so both always agree.
(function () {
  "use strict";
  const D = window.VASTRALIS;
  if (!D || window.VASTRALIS_PLACES) return;

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      let t = (a += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];

  const OWNER_SHORT = {
    aurelian: "Aurelian Empire", federation: "Federation", sylvaran: "Sylvaran", vyrm: "Vyrm",
    kessari: "Kessari", lumeris: "Lumeris", karn: "Karn", wildmane: "Wildmane",
    noctis: "Noctis", axiom: "Axiom", "free-marches": "Free Marches", orrun: "Orrun Compact",
    sable: "Sable Concord", veyra: "Veyra", independent: "Independent", contested: "Contested", syndicate: "Syndicates"
  };
  function ownerColor(id) { return (D.map3d.ownerColors && D.map3d.ownerColors[id]) || "#94a3b8"; }
  function ownerName(id) { return (D.map3d.ownerNames && D.map3d.ownerNames[id]) || id || "Independent"; }
  function galaxyOwnerInfo(gid) { return (D.map3d.galaxyOwners && D.map3d.galaxyOwners[gid]) || { shares: [["independent", 1]], canon: {} }; }

  const NAME_STYLES = {
    aurelian: { pre: ["Sol", "Aur", "Val", "Seraph", "Cael", "Imper", "Reg", "Heli", "Vesper", "Cor"], suf: ["is", "ion", "ia", "crest", "ara", "eth", "on", "us", "ium", "an"], reg: ["Crown", "March", "Bastion", "Spiral", "Reach", "Dominion", "Veil"], lead: ["Duke", "Archduke", "Margrave", "Count", "Imperial Governor"] },
    federation: { pre: ["Con", "Lib", "Soph", "Ver", "Civ", "Heli", "Pac", "Nov", "Al", "Merid"], suf: ["ia", "os", "on", "a", "is", "en", "ar", "ix", "um", "an"], reg: ["Core", "Sector", "Frontier", "Spiral", "Commons", "Drift", "Belt"], lead: ["Senator", "Governor", "Commissioner", "Fleet Admiral"] },
    sylvaran: { pre: ["Elar", "Sylv", "Ael", "Lyr", "Thal", "Nym", "Vael", "Fae", "Orel", "Myr"], suf: ["ion", "aeth", "ia", "wyn", "iel", "or", "is", "an", "en", "ar"], reg: ["Canopy", "Arm", "Glade", "Bough", "Grove", "Bloom", "Spiral"], lead: ["High-Warden", "Arch-Druid", "Canopy Lord", "Star-Keeper"] },
    vyrm: { pre: ["Vyrm", "Pyr", "Ign", "Drak", "Cind", "Kael", "Ash", "Vulk", "Scor", "Rath"], suf: ["spire", "os", "ar", "on", "ak", "eth", "ul", "or", "an", "ix"], reg: ["Core", "Crucible", "Rift", "Roost", "Caldera", "Spire", "Reach"], lead: ["Flame-Lord", "Dragon-Marshal", "Wyrm-Warden", "Crucible Khan"] },
    kessari: { pre: ["Kess", "Halc", "Aur", "Gild", "Merc", "Zeph", "Vex", "Tal", "Oph", "Lux"], suf: ["ara", "on", "is", "ia", "ex", "um", "or", "al", "in", "os"], reg: ["Rim", "Exchange", "Expanse", "Spur", "Concourse", "Ledger", "Arc"], lead: ["Trade-Prince", "Syndic", "Factor-General", "Ledger-Lord"] },
    lumeris: { pre: ["Solen", "Lum", "Sanct", "Dawn", "Seraph", "Clar", "Radi", "Aure", "Luc", "Bene"], suf: ["ne", "is", "ia", "on", "el", "ar", "um", "or", "a", "eth"], reg: ["Halo", "Choir", "Diocese", "Sanctuary", "Corona", "Spire", "Light"], lead: ["Arch-Prelate", "Light-Warden", "Canon-Lord", "Solar Bishop"] },
    karn: { pre: ["Khar", "Fer", "Brog", "Thun", "Anv", "Drak", "Grim", "Vulk", "Tor", "Morg"], suf: ["os", "ak", "ul", "ar", "on", "en", "ik", "or", "um", "an"], reg: ["Anvil", "Deep", "Foundry", "Belt", "Forge", "Crucible", "Hold"], lead: ["Forge-Lord", "Iron-Thane", "Guild-Marshal", "Chief Artificer"] },
    wildmane: { pre: ["Krag", "Fang", "Howl", "Grim", "Ror", "Skar", "Varg", "Tusk", "Bane", "Thorn"], suf: ["hold", "ar", "ok", "en", "ul", "ak", "or", "is", "an", "ek"], reg: ["Rim", "Drift", "Expanse", "Steppe", "Hunt", "Moot", "Border"], lead: ["War-Chief", "Pack-Alpha", "Clan-Reaver", "Hunt-Master"] },
    noctis: { pre: ["Vesp", "Umb", "Nyx", "Shad", "Mor", "Velv", "Obsid", "Drav", "Sable", "Cinder"], suf: ["era", "is", "on", "a", "eth", "or", "ix", "ul", "an", "in"], reg: ["Core", "Shroud", "Rim", "Veil", "Deep", "Sanctum", "Hollow"], lead: ["Blood-Count", "Night-Duke", "Umbral Warden", "Shadow-Regent"] },
    axiom: { pre: ["Zero", "Null", "Vec", "Log", "Syn", "Quanta", "Ax", "Hex", "Nod", "Kip"], suf: ["-0", "-7", "-9", "-Prime", "-Array", "-Core", "-Node", "-4", "-X", "-12"], reg: ["Array", "Expanse", "Lattice", "Margin", "Matrix", "Sector", "Grid"], lead: ["Sub-Mind", "Logic-Node", "Directive-Unit", "Array-Overseer"] },
    "free-marches": { pre: ["Mar", "Vane", "Oakh", "Ald", "Bren", "Kest", "Corv", "Hald", "Wren", "Tarn"], suf: ["ia", "ton", "hold", "mark", "on", "is", "ar", "en", "ford", "ale"], reg: ["March", "League", "Border", "Reach", "Charter", "Commons", "Drift"], lead: ["Lord-Charter", "Free Baron", "March-Warden", "Marshal"] },
    orrun: { pre: ["Thal", "Orr", "Pelag", "Abyss", "Nere", "Cor", "Mar", "Tide", "Syr", "Vael"], suf: ["un", "is", "os", "ia", "ar", "en", "al", "on", "ea", "um"], reg: ["Deep", "Trench", "Current", "Reef", "Basin", "Shelf", "Drift"], lead: ["Tide-Speaker", "Abyssal Archon", "Reef-Lord", "Compact Envoy"] },
    sable: { pre: ["Sab", "Kits", "Moth", "Lune", "Silk", "Vael", "Astri", "Myr", "Shira", "Tala"], suf: ["le", "en", "ia", "or", "is", "an", "eth", "un", "ar", "el"], reg: ["Concord", "Weave", "Spur", "Lantern", "Canopy", "Veil", "Arc"], lead: ["Silk-Regent", "Lantern-Lord", "House-Envoy", "Star-Weaver"] },
    veyra: { pre: ["Veyr", "Ast", "Kyr", "Zan", "Oph", "Tael", "Syr", "Vorn", "Cael", "Nyr"], suf: ["a", "on", "is", "ar", "en", "ia", "ul", "or", "ex", "an"], reg: ["Marches", "Ascent", "Reach", "Frontier", "Crown", "Spiral", "Rim"], lead: ["Ascendant", "March-Consul", "Star-Prefect", "Veyran Warden"] },
    syndicate: { pre: ["Nad", "Red", "Brim", "Vex", "Dusk", "Slag", "Cinder", "Krak", "Sable", "Rift"], suf: ["ir", "line", "port", "dock", "pit", "run", "den", "hub", "gate", "drift"], reg: ["Shroud", "Alley", "Drift", "Pocket", "Rim", "Backwater", "Belt"], lead: ["Boss", "Cartel Factor", "Dock-King", "Broker"] },
    independent: { pre: ["Far", "Drift", "Rim", "Out", "Star", "Cairn", "Vane", "Opal", "Kestrel", "Barrow"], suf: ["post", "haven", "reach", "drift", "port", "vale", "star", "gate", "belt", "light"], reg: ["Frontier", "Drift", "Belt", "Rim", "Pocket", "Expanse", "Marches"], lead: ["Independent Mayor", "Free Captain", "Colonial Governor", "Charter Council"] }
  };
  const PLACE_TYPES = ["Core", "Trade", "Military", "Resource", "Frontier", "Black", "Abandoned"];
  const PLANET_KINDS = ["Terrestrial", "Ocean World", "Forge World", "Ring-World", "Orbital Station", "Gas Giant Moon", "Ecumenopolis", "Mining Belt", "Ice World", "Sanctuary"];
  const FEATURES = [
    "Lattice relay buoy & customs beacon", "Orbital skiff-ring & fuel depot", "Rich Flux-crystal vein in outer belt",
    "Ancient Precursor obelisk in high orbit", "Bonded Kessari freeport warehouse", "Automated shipyard drydock",
    "Deep-space monster migration warning", "Noble house toll-station", "Neutral mercenary hiring hall",
    "Sensor-dead nebula pocket", "Solar collector array & plasma refinery", "Pilgrim shrine & beacon spire"
  ];
  const SECTOR_KINDS = ["Orbital Spaceport", "High-Spire District", "Trade Concourse", "Guild Quarter", "Docking Ring", "Under-Level Neon Strip", "Noble Enclave", "Foundry Zone", "Flux-Core Reactor", "Customs Spire", "Black-Market Alley", "Defense Citadel", "Botanical Dome", "Jump-Gate Terminal"];
  const GRADES = ["I", "II", "III", "IV", "V", "VI", "VII"];
  const STAR_TYPES = ["G-Class Yellow", "A-Class White-Blue", "K-Class Amber", "M-Class Red Dwarf", "Binary Star", "Blue Giant", "Neutron Beacon"];

  function genName(rng, owner, isReg) {
    const st = NAME_STYLES[owner] || NAME_STYLES.independent;
    const base = pick(rng, st.pre) + pick(rng, st.suf);
    return isReg ? base + " " + pick(rng, st.reg) : base;
  }
  function pickShareOwner(rng, shares) {
    let r = rng(), acc = 0;
    for (const [o, w] of shares) { acc += w; if (r <= acc) return o; }
    return shares[0][0];
  }

  const cache = { regions: {}, systems: {}, planets: {}, sectors: {} };

  function getRegionsForGalaxy(gal) {
    if (cache.regions[gal.id]) return cache.regions[gal.id];
    const info = galaxyOwnerInfo(gal.id);
    const rng = mulberry32(hashSeed("reg:" + gal.id));
    const total = 14 + Math.floor(rng() * 8);
    const canon = (gal.regions || []).map((r, i) => {
      const owner = (info.canon && info.canon[r.id]) || info.shares[0][0];
      const ang = (i / Math.max(1, (gal.regions || []).length)) * Math.PI * 2 + 0.35;
      const rad = 14 + (i % 3) * 8;
      return { ...r, canon: true, uncharted: false, owner, ownerName: ownerName(owner), color: ownerColor(owner), _pos: [Math.cos(ang) * rad, (i - 1) * 1.6, Math.sin(ang) * rad] };
    });
    const list = [...canon];
    const used = new Set(canon.map(r => r.name));
    for (let i = canon.length; i < total; i++) {
      const owner = pickShareOwner(rng, info.shares);
      let name = genName(rng, owner, true);
      if (used.has(name)) name += " " + (i + 1);
      used.add(name);
      const ang = ((i - canon.length) / Math.max(1, total - canon.length)) * Math.PI * 2 + rng() * 0.4;
      const rad = 18 + rng() * 28;
      const st = NAME_STYLES[owner] || NAME_STYLES.independent;
      list.push({
        id: gal.id + "-rg-" + i, name, canon: false, uncharted: true, owner, ownerName: ownerName(owner), color: ownerColor(owner),
        type: pick(rng, PLACE_TYPES), R: Math.floor(rng() * 6), M: Math.floor(rng() * 6), grade: GRADES[Math.min(6, 1 + Math.floor(rng() * 5))],
        leader: pick(rng, st.lead) + " of " + name.split(" ")[0], feature: pick(rng, FEATURES), systems: [],
        _pos: [Math.cos(ang) * rad, (rng() - 0.5) * 8, Math.sin(ang) * rad]
      });
    }
    assignArt("region", list, gal.id);
    cache.regions[gal.id] = list;
    return list;
  }

  function getSystemsForRegion(reg, gal) {
    const key = gal.id + "/" + reg.id;
    if (cache.systems[key]) return cache.systems[key];
    const rng = mulberry32(hashSeed("sys:" + key));
    const total = 24 + Math.floor(rng() * 24);
    const canon = (reg.systems || []).map((s, i) => {
      const ang = i * 2.1 + 0.4, rad = 8 + i * 5;
      return { ...s, canon: true, uncharted: false, owner: reg.owner, ownerName: reg.ownerName, color: reg.color, _pos: [Math.cos(ang) * rad, (rng() - 0.5) * 5, Math.sin(ang) * rad] };
    });
    const list = [...canon];
    const used = new Set(canon.map(s => s.name));
    for (let i = canon.length; i < total; i++) {
      let name = genName(rng, reg.owner, false) + (rng() < 0.35 ? "-" + (1 + Math.floor(rng() * 9)) : " System");
      if (used.has(name)) name += " " + i;
      used.add(name);
      const ang = rng() * Math.PI * 2, rad = 10 + Math.pow(rng(), 0.7) * 40;
      const st = NAME_STYLES[reg.owner] || NAME_STYLES.independent;
      list.push({
        id: reg.id + "-sy-" + i, name, canon: false, uncharted: true, owner: reg.owner, ownerName: reg.ownerName, color: reg.color,
        star: pick(rng, STAR_TYPES), type: pick(rng, PLACE_TYPES), R: Math.floor(rng() * 6), M: Math.floor(rng() * 6), grade: GRADES[Math.min(6, 1 + Math.floor(rng() * 5))],
        leader: pick(rng, st.lead), feature: pick(rng, FEATURES), planets: [],
        _pos: [Math.cos(ang) * rad, (rng() - 0.5) * 14, Math.sin(ang) * rad]
      });
    }
    assignArt("system", list, key);
    cache.systems[key] = list;
    return list;
  }

  function getPlanetsForSystem(sys, reg) {
    if (cache.planets[sys.id]) return cache.planets[sys.id];
    const rng = mulberry32(hashSeed("pl:" + sys.id));
    const total = 4 + Math.floor(rng() * 7);
    const canon = (sys.planets || []).map(p => ({ ...p, canon: true, uncharted: false, owner: reg.owner, ownerName: reg.ownerName, kind: p.kind || (p.type === "Core" ? "Capital World" : "Major World") }));
    const list = [...canon];
    const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    const base = sys.name.replace(/ System$/i, "");
    for (let i = canon.length; i < total; i++) {
      const kind = pick(rng, PLANET_KINDS);
      const isRing = kind === "Ring-World" || kind === "Orbital Station";
      const name = rng() < 0.45 ? base + " " + roman[i % roman.length] : genName(rng, reg.owner, false) + (isRing ? " Station" : "");
      const st = NAME_STYLES[reg.owner] || NAME_STYLES.independent;
      list.push({
        id: sys.id + "-pl-" + i, name, canon: false, uncharted: true, owner: reg.owner, ownerName: reg.ownerName, kind,
        type: pick(rng, PLACE_TYPES), R: Math.floor(rng() * 6), M: Math.floor(rng() * 6), grade: GRADES[Math.min(6, 1 + Math.floor(rng() * 5))],
        leader: pick(rng, st.lead), feature: pick(rng, FEATURES),
        desc: kind + " in " + sys.name + " under " + reg.ownerName + ". " + pick(rng, FEATURES) + "."
      });
    }
    assignArt("planet", list, sys.id);
    cache.planets[sys.id] = list;
    return list;
  }

  function getSectorsForPlanet(pl) {
    if (cache.sectors[pl.id]) return cache.sectors[pl.id];
    const rng = mulberry32(hashSeed("sec:" + pl.id));
    const total = 6 + Math.floor(rng() * 7);
    const canon = (pl.sectors || []).map((sec, i) => {
      const info = typeof sec === "string" ? { name: sec } : sec;
      return {
        id: pl.id + "-sc-" + i, name: info.name, canon: true, uncharted: false, owner: pl.owner, ownerName: pl.ownerName,
        type: pl.type, R: pl.R, M: pl.M, grade: pl.grade, leader: info.leader, desc: info.desc || ("Canon sector of " + pl.name + ".")
      };
    });
    const list = [...canon];
    const used = new Set(canon.map(s => s.name));
    for (let i = canon.length; i < total; i++) {
      let name = pick(rng, SECTOR_KINDS) + " " + (i + 1);
      if (used.has(name)) name += "B";
      used.add(name);
      list.push({
        id: pl.id + "-sc-" + i, name, canon: false, uncharted: true, owner: pl.owner, ownerName: pl.ownerName,
        type: pick(rng, PLACE_TYPES), R: Math.floor(rng() * 6), M: Math.floor(rng() * 6), grade: pl.grade || "IV",
        feature: pick(rng, FEATURES), desc: "Local sector on " + pl.name + " (" + (pl.ownerName || "Independent") + ")."
      });
    }
    assignArt("sector", list, pl.id, pl);
    cache.sectors[pl.id] = list;
    return list;
  }

  // ---------- Painted art sets for procedural places ----------
  const P = "assets/proc/";
  const ART_SETS = {
    terran: [P + "terran-1.webp", P + "terran-2.webp", P + "terran-3.webp"],
    ocean: [P + "ocean-1.webp", P + "ocean-2.webp", P + "ocean-3.webp"],
    desert: [P + "desert-1.webp"],
    ice: [P + "ice-1.webp", P + "ice-2.webp", P + "ice-3.webp"],
    lava: [P + "lava-1.webp", P + "lava-2.webp"],
    gas: [P + "gas-1.webp", P + "gas-2.webp"],
    toxic: [P + "toxic-1.webp"],
    ecumenopolis: [P + "ecumenopolis-1.webp", P + "ecumenopolis-2.webp"],
    sanctuary: [P + "sanctuary-1.webp", P + "sanctuary-2.webp"],
    ringworld: [P + "ringworld-1.webp", P + "ringworld-2.webp"],
    station: [P + "station-1.webp", P + "station-2.webp", P + "station-3.webp"],
    mining: [P + "mining-1.webp", P + "mining-2.webp"],
    "star-yellow": [P + "star-yellow.webp"],
    "star-red": [P + "star-red.webp", P + "star-red-2.webp"],
    "star-blue": [P + "star-blue.webp", P + "star-blue-2.webp"],
    "star-binary": [P + "star-binary.webp", P + "star-binary-2.webp"],
    "star-neutron": [P + "star-neutron.webp", P + "star-neutron-2.webp"],
    "region-core": [P + "region-core.webp"],
    "region-trade": [P + "region-trade.webp"],
    "region-frontier": [P + "region-frontier.webp"],
    "region-black": [P + "region-black.webp"],
    "region-resource": [P + "region-resource.webp"],
    "region-military": [P + "region-military.webp"],
    "region-abandoned": [P + "region-abandoned.webp"],
    "star-amber": [P + "star-amber.webp"],
    "star-white": [P + "star-white.webp"],
    "sector-city": [P + "sector-city.webp"],
    "sector-industrial": [P + "sector-industrial.webp"],
    "sector-spaceport": [P + "sector-spaceport.webp"],
    "sector-wilds": [P + "sector-wilds.webp"]
  };
  const ART_LABELS = {
    terran: "Terrestrial world", ocean: "Ocean world", desert: "Desert world", ice: "Ice world", lava: "Volcanic forge world",
    gas: "Gas giant", toxic: "Toxic world", ecumenopolis: "Ecumenopolis", sanctuary: "Sanctuary garden world", ringworld: "Ring-world",
    station: "Orbital station", mining: "Mining belt", "star-yellow": "Yellow / amber star", "star-red": "Red dwarf", "star-blue": "Blue-white star",
    "star-binary": "Binary star", "star-neutron": "Neutron beacon", "region-core": "Core star cluster", "region-trade": "Trade-lane nebula",
    "region-frontier": "Frontier nebula", "region-black": "Shrouded nebula", "region-resource": "Resource nebula & asteroid fields",
    "region-military": "Military frontier nebula", "region-abandoned": "Abandoned ruin nebula",
    "star-amber": "Amber star", "star-white": "White star", "sector-city": "City district",
    "sector-industrial": "Industrial district", "sector-spaceport": "Spaceport district", "sector-wilds": "Wildlands"
  };

  function h(id, salt) { return hashSeed(salt + ":" + id); }

  // Planet / station / artificial body art type
  function planetArtType(pl) {
    const kind = pl.kind || "";
    const id = pl.id || pl.name || "";
    const v = h(id, "part");
    if (kind === "Ocean World") return "ocean";
    if (kind === "Forge World") return "lava";
    if (kind === "Ring-World") return "ringworld";
    if (kind === "Orbital Station") return "station";
    if (kind === "Gas Giant Moon") return (v % 3 === 0) ? "terran" : "gas";
    if (kind === "Ecumenopolis") return "ecumenopolis";
    if (kind === "Mining Belt") return "mining";
    if (kind === "Ice World") return "ice";
    if (kind === "Sanctuary") return "sanctuary";
    if (kind === "Terrestrial") {
      const m = v % 10;
      if (pl.type === "Black") return m < 5 ? "toxic" : "desert";
      if (pl.type === "Abandoned") return m < 5 ? "desert" : "toxic";
      if (m < 5) return "terran";
      if (m < 7) return "desert";
      if (m < 8) return "ocean";
      if (m < 9) return "ice";
      return "toxic";
    }
    // Canon worlds without their own painting
    if (/station|ring|array|docks/i.test(pl.name || "")) return /ring/i.test(pl.name || "") ? "ringworld" : "station";
    if (pl.type === "Black") return "toxic";
    if (pl.type === "Resource") return "mining";
    if (pl.type === "Abandoned") return "desert";
    return "terran";
  }

  function starArtType(sys) {
    const s = sys.star || "";
    if (/Binary/i.test(s)) return "star-binary";
    if (/Neutron/i.test(s)) return "star-neutron";
    if (/Red Dwarf|M-Class/i.test(s)) return "star-red";
    if (/A-Class/i.test(s)) return "star-white";
    if (/K-Class|Amber/i.test(s)) return "star-amber";
    if (/Blue/i.test(s)) return "star-blue";
    if (s) return "star-yellow";
    const canonStars = ["star-yellow", "star-yellow", "star-blue", "star-red", "star-binary"];
    return canonStars[h(sys.id, "star") % canonStars.length];
  }

  function regionArtType(reg, level) {
    const t = reg.type;
    if (t === "Core") return "region-core";
    if (t === "Military") return "region-military";
    if (t === "Trade") return "region-trade";
    if (t === "Resource") return "region-resource";
    if (t === "Black") return "region-black";
    if (t === "Frontier") return "region-frontier";
    if (t === "Abandoned") return "region-abandoned";
    // Canon regions have no type: derive from the owner / name
    const n = (reg.name || "") + " " + (reg.owner || "");
    if (/black|nadir|shroud|obsidian|syndicate|drift-shroud/i.test(n)) return "region-black";
    if (/trade|rim|exchange|golden|kessari/i.test(n)) return "region-trade";
    if (/belt|anvil|forge|mine|karn|shattered/i.test(n)) return "region-resource";
    if (/frontier|border|march|maw|savanna|wild/i.test(n)) return "region-frontier";
    return ["region-core", "region-trade", "region-frontier", "region-resource"][h(reg.id, level || "reg") % 4];
  }

  function pickArt(type, id) {
    const set = ART_SETS[type] || ART_SETS.terran;
    return set[h(id, "var") % set.length];
  }

  function sectorArtType(item) {
    const n = item.name || "";
    if (/Spaceport|Docking|Jump-Gate|Customs|Drydock|Yards|Terminal/i.test(n)) return "sector-spaceport";
    if (/Foundry|Reactor|Industrial|Mine|Forge/i.test(n)) return "sector-industrial";
    if (/Botanical|Canopy|Forest|Garden|Wild|Park/i.test(n)) return "sector-wilds";
    if (/Spire|Concourse|Guild|Neon|Noble|Black-Market|Defense|Citadel|Promenade|Palace|District|Alle/i.test(n)) return "sector-city";
    if (item.type === "Resource") return "sector-industrial";
    if (item.type === "Frontier" || item.type === "Abandoned") return "sector-wilds";
    if (item.type === "Trade") return "sector-spaceport";
    return "sector-city";
  }

  // Assign variants across each sibling group without changing the generated place data.
  // Nearby neighbours of the same type receive different paintings whenever possible.
  const assignedArt = new Map();
  function mixed(str) {
    let x = hashSeed(str);
    x = Math.imul(x ^ (x >>> 16), 2246822507);
    x = Math.imul(x ^ (x >>> 13), 3266489909);
    return (x ^ (x >>> 16)) >>> 0;
  }
  function assignArt(level, list, parentId, parentPlanet) {
    const groups = Object.create(null);
    const imgs = (D.map3d && D.map3d.images) || {};
    list.forEach((item, i) => {
      if (imgs[item.id]) return;
      let type;
      if (level === "region") type = regionArtType(item, "reg");
      else if (level === "system") type = starArtType(item);
      else if (level === "planet") type = planetArtType(item);
      else if (level === "sector") {
        if (item.canon && parentPlanet && imgs[parentPlanet.id]) return;
        type = sectorArtType(item);
      }
      const set = ART_SETS[type];
      if (!set || set.length < 2) return;
      const prev = groups[type] || (groups[type] = []);
      const start = mixed(parentId + ":" + type) % set.length;
      let best = Infinity, idx = 0;
      for (let k = 0; k < set.length; k++) {
        const candidate = (start + prev.length + k) % set.length;
        let score = 0;
        for (const q of prev) {
          if (q.idx !== candidate) continue;
          if (item._pos && q.pos) {
            const d2 = (item._pos[0] - q.pos[0]) ** 2 + (item._pos[1] - q.pos[1]) ** 2 + (item._pos[2] - q.pos[2]) ** 2;
            score += 120 / (20 + d2);
          } else {
            score += 1 / (1 + i - q.i);
          }
        }
        if (prev.length && prev[prev.length - 1].idx === candidate) score += 10;
        if (score < best) { best = score; idx = candidate; }
      }
      prev.push({ idx, i, pos: item._pos });
      assignedArt.set(level + ":" + item.id, type + "|" + idx);
    });
  }

  // Resolve the image for any place. Returns { url, painted: bool, artType }
  // painted = true when the image is canon art made for this exact place.
  function artFor(level, item, parentPlanet) {
    const imgs = (D.map3d && D.map3d.images) || {};
    if (item && imgs[item.id]) return { url: imgs[item.id], painted: true, artType: null };
    if (!item) return null;
    let type;
    if (level === "galaxy") return null;
    if (level === "region") type = regionArtType(item, "reg");
    else if (level === "system") type = starArtType(item);
    else if (level === "planet") type = planetArtType(item);
    else if (level === "sector") {
      if (item.canon && parentPlanet && imgs[parentPlanet.id]) return { url: imgs[parentPlanet.id], painted: true, artType: null };
      type = sectorArtType(item);
    } else if (level === "hazard") return null;
    const saved = assignedArt.get(level + ":" + item.id);
    let url = null;
    if (saved) {
      const sep = saved.lastIndexOf("|");
      if (saved.slice(0, sep) === type) url = ART_SETS[type][Number(saved.slice(sep + 1))];
    }
    return { url: url || pickArt(type, item.id), painted: false, artType: type };
  }

  window.VASTRALIS_PLACES = {
    hashSeed, mulberry32, ownerColor, ownerName, galaxyOwnerInfo, OWNER_SHORT,
    PLACE_TYPES, PLANET_KINDS, GRADES, STAR_TYPES,
    getRegionsForGalaxy, getSystemsForRegion, getPlanetsForSystem, getSectorsForPlanet,
    artFor, planetArtType, starArtType, regionArtType, ART_SETS, ART_LABELS
  };
})();
