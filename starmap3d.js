// Vastralis 3D Star-Map Engine — pass 3: 20 galaxies, multi-galaxy territories, dense procedural drill-down
(() => {
  const D = window.VASTRALIS;
  if (!D || !D.map3d) return;

  const container = document.getElementById("starmap-3d-wrap");
  const labelsLayer = document.getElementById("starmap-labels");
  const fallbackEl = document.getElementById("map-webgl-fallback");
  if (!container) return;
  if (!window.THREE) { if (fallbackEl) fallbackEl.classList.remove("hidden"); return; }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    if (fallbackEl) fallbackEl.classList.remove("hidden");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setClearColor(0x040710, 1);
  Object.assign(renderer.domElement.style, { width: "100%", height: "100%", display: "block", touchAction: "none" });
  container.insertBefore(renderer.domElement, labelsLayer);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x040710, 0.0016);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.5, 1400);

  function makeGlowTexture() {
    const c = document.createElement("canvas");
    c.width = 64; c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.22, "rgba(255,255,255,0.85)");
    g.addColorStop(0.55, "rgba(255,255,255,0.22)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  const glowTex = makeGlowTexture();

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
  const ri = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));

  const OWN_COLOR = D.map3d.ownerColors || {};
  const OWN_NAME = D.map3d.ownerNames || {};
  const ownerColor = id => OWN_COLOR[id] || "#94a3b8";
  const ownerName = id => OWN_NAME[id] || id;

  // ---------- Naming styles per owner ----------
  const NAME_STYLE = {
    aurelian:   { a: ["Aurel", "Sol", "Cassian", "Valer", "Lucen", "Imper", "Aurum", "Cael", "Regn", "Laur"], b: ["ia", "on", "is", "ara", "ium", "eth"] },
    federation: { a: ["Nova", "Liber", "Concord", "Unity", "Merid", "Harbo", "Civic", "Feder", "Pax", "Demer"], b: ["a", "is", "on", "ia"] },
    sylvaran:   { a: ["Syl", "Elar", "Lirae", "Vael", "Thal", "Aer", "Ilyr", "Fael", "Lor", "Nym"], b: ["aeth", "iel", "wyn", "ara", "ion"] },
    vyrm:       { a: ["Vyrm", "Drak", "Ign", "Cinder", "Ash", "Pyre", "Skarn", "Gorath", "Kael", "Rhaza"], b: ["ak", "or", "ath", "un", "ix"] },
    kessari:    { a: ["Kess", "Aure", "Mirab", "Talia", "Gild", "Ledger", "Coin", "Amber", "Saff", "Quen"], b: ["ara", "is", "en", "ai"] },
    lumeris:    { a: ["Lum", "Solen", "Celest", "Radi", "Halo", "Seraph", "Auror", "Elysi", "Dawn", "Lucen"], b: ["is", "a", "iel", "or"] },
    karn:       { a: ["Khar", "Torgr", "Dain", "Brund", "Kazad", "Grim", "Dun", "Morad", "Anv", "Karn"], b: ["ak", "un", "or", "im"] },
    wildmane:   { a: ["Krag", "Ragn", "Fang", "Blood", "Skarn", "Ulv", "Grau", "Hrol", "Varg", "Yrr"], b: ["ar", "ok", "un", "ak"] },
    noctis:     { a: ["Vesp", "Nyx", "Umbr", "Teneb", "Noct", "Shad", "Obsid", "Vel", "Mor", "Ebon"], b: ["a", "is", "or", "yn"] },
    axiom:      { a: ["Ax", "Nul", "Log", "Vect", "Quant", "Hex", "Prim", "Ciph", "Node", "Sigm"], b: ["on", "ix", "a", "or"] },
    other:      { a: ["Vael", "Korr", "Zyn", "Oris", "Talen", "Sable", "Myr", "Kael", "Vex", "Lira", "Orr", "Veyr"], b: ["a", "is", "on", "eth", "ara"] }
  };
  const REGION_SUFFIX = {
    aurelian: ["Crown", "Marches", "Reach", "Spiral", "Dominion"], federation: ["Sector", "Reach", "Expanse", "Belt", "Cluster"],
    sylvaran: ["Canopy", "Bough", "Grove", "Bloom", "Glade"], vyrm: ["Crucible", "Pyre", "Fang", "Clutch", "Caldera"],
    kessari: ["Exchange", "Bazaar", "Ledger", "Quay", "Rim"], lumeris: ["Halo", "Choir", "Sanctum", "Dawn", "Light"],
    karn: ["Forge", "Anvil", "Deep", "Foundry", "Hold"], wildmane: ["Hunting Grounds", "Drift", "Packlands", "Run", "Wilds"],
    noctis: ["Shroud", "Veil", "Deep", "Hollow", "Shade"], axiom: ["Array", "Lattice", "Cluster", "Node", "Matrix"],
    other: ["Drift", "Reach", "Belt", "Frontier", "Marches", "Expanse"]
  };
  const usedNames = new Set();
  function makeName(rng, owner, suffixList) {
    const st = NAME_STYLE[owner] || NAME_STYLE.other;
    for (let t = 0; t < 30; t++) {
      const base = pick(rng, st.a) + pick(rng, st.b);
      const n = suffixList ? base + " " + pick(rng, suffixList) : base;
      if (!usedNames.has(n)) { usedNames.add(n); return n; }
    }
    return pick(rng, st.a) + pick(rng, st.b) + "-" + ri(rng, 10, 999);
  }

  const NOBLE_HOUSES = {
    aurelian: ["House Valcrest", "House Seraphine", "House Aurelian", "House Lucerne", "House Caervan", "House Orlanth", "House Deymar"],
    vyrm: ["Clan Vyrmhart", "Clan Skarnath", "Clan Pyrexis", "Clan Gorathun"],
    sylvaran: ["Vaelith Line", "House Ilyrwyn", "House Faelara"],
    lumeris: ["House Solenne", "Order of the Dawn Choir", "House Elysiar"],
    karn: ["Ironbrow Clan", "Dunmorad Clan", "Kazadun Clan"],
    noctis: ["Tenebris Family", "House Obsidyn", "House Velmor"],
    kessari: ["House Kessari", "House Mirabai", "House Saffren"]
  };
  const NOBLE_TITLES = ["Baron", "Count", "Marquis", "Viscount", "Baronet"];
  const FEATURES = ["orbital drydock", "Flux-crystal fields", "Lattice relay beacon", "ancient Precursor obelisk", "mercenary waystation",
    "nebula refinery", "agri-domes", "frontier fortress", "smuggler anchorage", "Scholarium outpost", "ship graveyard", "sky-lane junction",
    "monastery moon", "deep-core mine", "bio-dome arcology", "listening post"];
  const TYPES = ["Core", "Trade", "Resource", "Military", "Frontier", "Backwater", "Abandoned", "Black"];
  const GRADES = ["II", "III", "IV", "V", "VI"];

  function leaderFor(rng, owner, level) {
    const houses = NOBLE_HOUSES[owner];
    if (houses && rng() < 0.7) {
      const t = level === "region" ? pick(rng, ["Duke", "Duchess"]) : level === "system" ? pick(rng, ["Marquis", "Margrave"]) : level === "planet" ? pick(rng, ["Count", "Countess"]) : pick(rng, NOBLE_TITLES);
      return t + " of " + pick(rng, houses);
    }
    const map = {
      federation: { region: "Elected Regional Governor", system: "System Prefect", planet: "Planetary Council", sector: "Sector Administrator" },
      sylvaran: { region: "Heartwood Warden", system: "Seed-Lord", planet: "Bloom-Keeper", sector: "Canopy Steward" },
      vyrm: { region: "Pyre-Lord", system: "Crucible Champion", planet: "Claw-Baron", sector: "Scale-Captain" },
      kessari: { region: "Senior Factor", system: "Senior Factor", planet: "Charter-Broker", sector: "Factor" },
      lumeris: { region: "High Cardinal", system: "Solar Prelate", planet: "Cathedral Abbot", sector: "Halo-Knight Commander" },
      karn: { region: "Foundry Lord", system: "Master Shipwright", planet: "Anvil-Thane", sector: "Forge-Warden" },
      wildmane: { region: "Alpha-Chieftain", system: "Alpha-Chieftain", planet: "Blood-Captain", sector: "Fang-Hunter" },
      noctis: { region: "Shadow Peer", system: "Obsidian Envoy", planet: "Veil-Warden", sector: "Veil-Warden" },
      axiom: { region: "Logic-Cluster", system: "Caretaker Sub-Mind", planet: "Caretaker Sub-Mind", sector: "Process Node" }
    };
    if (map[owner]) return map[owner][level] || "Local Council";
    return level === "region" ? "Frontier King / League Speaker" : level === "system" ? "Free Captain-Governor" : "Local Council";
  }

  // ---------- Ownership ----------
  function galaxyOwnerInfo(gid) {
    return (D.map3d.galaxyOwners && D.map3d.galaxyOwners[gid]) || { shares: [["independent", 1]], canon: {} };
  }
  function weightedOwner(rng, shares) {
    const total = shares.reduce((s, x) => s + x[1], 0);
    let r = rng() * total;
    for (const [o, w] of shares) { r -= w; if (r <= 0) return o; }
    return shares[0][0];
  }

  // ---------- Procedural hierarchy (lazy + cached) ----------
  const regionCache = new Map(), systemCache = new Map(), planetCache = new Map(), sectorCache = new Map();

  function getRegionsForGalaxy(gal) {
    if (regionCache.has(gal.id)) return regionCache.get(gal.id);
    const info = galaxyOwnerInfo(gal.id);
    const out = (gal.regions || []).map((r, i) => ({
      ...r, uncharted: false, canon: true,
      owner: info.canon[r.id] || info.shares[0][0]
    }));
    out.forEach(r => usedNames.add(r.name));
    const rng = mulberry32(hashSeed("p3reg:" + gal.id));
    const target = ri(rng, 14, 22);
    for (let i = out.length; i < target; i++) {
      const owner = weightedOwner(rng, info.shares);
      out.push({
        id: gal.id + "-r" + i,
        name: makeName(rng, owner, REGION_SUFFIX[owner] || REGION_SUFFIX.other),
        owner, uncharted: true, canon: false, systems: [],
        type: pick(rng, TYPES),
        leader: leaderFor(rng, owner, "region")
      });
    }
    out.forEach((r, i) => {
      r.ownerName = ownerName(r.owner);
      r.color = ownerColor(r.owner);
      if (!r.leader) r.leader = leaderFor(rng, r.owner, "region");
      r.desc = (r.canon ? "Charted region of " : "Procedurally charted minor region of ") + gal.name + ", held by " + r.ownerName + ".";
      // stable placement: golden-angle spiral disc with slight vertical spread
      const rr = 9 + 34 * Math.sqrt((i + 0.5) / out.length);
      const ang = i * 2.39996 + (hashSeed(r.id) % 100) / 100;
      r._pos = [Math.cos(ang) * rr, (((hashSeed(r.id + "y") % 100) / 100) - 0.5) * 9, Math.sin(ang) * rr];
    });
    regionCache.set(gal.id, out);
    return out;
  }

  function getSystemsForRegion(reg, gal) {
    if (systemCache.has(reg.id)) return systemCache.get(reg.id);
    const out = (reg.systems || []).map(s => ({ ...s, uncharted: false, canon: true, owner: reg.owner }));
    out.forEach(s => usedNames.add(s.name));
    const rng = mulberry32(hashSeed("p3sys:" + reg.id));
    const target = ri(rng, 24, 52);
    for (let i = out.length; i < target; i++) {
      const owner = rng() < 0.88 ? reg.owner : "independent";
      const nm = makeName(rng, owner, null) + (rng() < 0.35 ? "-" + ri(rng, 2, 19) : "");
      out.push({
        id: reg.id + "-s" + i, name: nm, owner, uncharted: true, canon: false, planets: [],
        leader: leaderFor(rng, owner, "system")
      });
    }
    out.forEach((s, i) => {
      s.ownerName = ownerName(s.owner);
      s.color = s.canon ? "#ffd27d" : ownerColor(s.owner);
      if (!s.leader) s.leader = leaderFor(rng, s.owner, "system");
      const rr = i === 0 && s.canon ? 0 : 6 + 40 * Math.sqrt((i + 0.5) / out.length);
      const ang = i * 2.39996 + (hashSeed(s.id) % 100) / 100;
      s._pos = [Math.cos(ang) * rr, (((hashSeed(s.id + "y") % 100) / 100) - 0.5) * 7, Math.sin(ang) * rr];
      s.feature = pick(rng, FEATURES);
      s.desc = (s.canon ? "Charted star system" : "Minor star system") + " in " + reg.name + " (" + gal.name + "), held by " + s.ownerName + ". Notable: " + s.feature + ".";
    });
    systemCache.set(reg.id, out);
    return out;
  }

  const BODY_KINDS = ["planet", "planet", "planet", "moon", "station", "ring"];
  function getPlanetsForSystem(sys) {
    if (planetCache.has(sys.id)) return planetCache.get(sys.id);
    const out = (sys.planets || []).map(p => ({ ...p, uncharted: false, canon: true, owner: sys.owner }));
    out.forEach(p => usedNames.add(p.name));
    const rng = mulberry32(hashSeed("p3pl:" + sys.id));
    const target = ri(rng, 4, 11);
    const roman = ["II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
    for (let i = out.length; i < target; i++) {
      const kind = pick(rng, BODY_KINDS);
      const base = sys.name.replace(/-\d+$/, "");
      let name;
      if (kind === "station") name = base + " Station " + pick(rng, ["Alpha", "Beta", "Gamma", "Kappa", "Sigma"]);
      else if (kind === "ring") name = base + " Ring-" + ri(rng, 1, 4);
      else if (kind === "moon") name = base + " " + roman[i % roman.length] + "-Moon";
      else name = base + " " + roman[i % roman.length];
      if (usedNames.has(name)) name += "-" + ri(rng, 2, 99);
      usedNames.add(name);
      const type = kind === "station" ? pick(rng, ["Military", "Trade", "Frontier"]) : pick(rng, TYPES);
      out.push({
        id: sys.id + "-p" + i, name, kind, type,
        R: ri(rng, 0, 5), M: ri(rng, 0, 5), grade: pick(rng, GRADES),
        owner: sys.owner, uncharted: true, canon: false,
        isRing: kind === "ring",
        leader: kind === "station" ? "Station Master" : leaderFor(rng, sys.owner, "planet"),
        feature: pick(rng, FEATURES), sectors: []
      });
    }
    out.forEach(p => {
      p.ownerName = ownerName(p.owner);
      if (!p.kind) p.kind = /Ring|Concordia|Array|Nexus|Station|Bastion/i.test(p.name) ? "ring" : "planet";
      if (!p.feature) p.feature = pick(rng, FEATURES);
      if (!p.desc) p.desc = "Minor " + p.kind + " in " + sys.name + ", held by " + p.ownerName + ". Notable: " + p.feature + ".";
    });
    planetCache.set(sys.id, out);
    return out;
  }

  const SECTOR_LABELS = ["Orbital Dockyard", "Lower Undercity", "Flux Refinery Ward", "Skiff Transit Ring", "Outer Spire District", "Quiet Colony Belt",
    "Neon Market Quarter", "Guild Quarter", "Noble Heights", "Hydroponic Terraces", "Old Foundry Ward", "Skyport Terminal"];
  function getSectorsForPlanet(pl) {
    if (sectorCache.has(pl.id)) return sectorCache.get(pl.id);
    const out = (pl.sectors || []).map(s => ({ ...s, uncharted: false, canon: true }));
    const rng = mulberry32(hashSeed("p3sec:" + pl.id));
    const target = ri(rng, 6, 14);
    for (let i = out.length; i < target; i++) {
      out.push({
        id: pl.id + "-sec" + i,
        name: "Sector " + (i + 1) + " · " + pick(rng, SECTOR_LABELS),
        leader: leaderFor(rng, pl.owner, "sector"),
        uncharted: true, canon: false,
        desc: "Minor district on " + pl.name + "."
      });
    }
    sectorCache.set(pl.id, out);
    return out;
  }

  // ---------- Background ----------
  const bgGroup = new THREE.Group();
  scene.add(bgGroup);
  {
    const rng = mulberry32(9911);
    const palette = [new THREE.Color("#dce9ff"), new THREE.Color("#00f0ff"), new THREE.Color("#ff8ad8"), new THREE.Color("#ffe2a8")];
    const mk = (count, rMin, rMax, size, opacity) => {
      const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = rMin + rng() * (rMax - rMin);
        const th = rng() * Math.PI * 2, ph = Math.acos(2 * rng() - 1);
        pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
        pos[i * 3 + 1] = r * Math.cos(ph);
        pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
        const c = palette[Math.floor(rng() * palette.length)];
        col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      return new THREE.Points(geo, new THREE.PointsMaterial({ size, map: glowTex, vertexColors: true, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    };
    bgGroup.add(mk(1800, 260, 520, 1.8, 0.65));
    bgGroup.add(mk(90, 300, 560, 12, 0.16));
  }
  scene.add(new THREE.AmbientLight(0x6b82b0, 0.85));
  const keyLight = new THREE.PointLight(0xffffff, 2.2, 400);
  keyLight.position.set(20, 35, 30);
  scene.add(keyLight);

  const contentGroup = new THREE.Group();
  scene.add(contentGroup);
  function clearGroup(group) {
    while (group.children.length) {
      const ch = group.children[0];
      group.remove(ch);
      ch.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(m => m.dispose());
      });
    }
  }

  function buildParticleGalaxy(meta, seedStr, count) {
    const g = new THREE.Group();
    const rng = mulberry32(hashSeed(seedStr));
    const positions = new Float32Array(count * 3), colors = new Float32Array(count * 3);
    const coreCol = new THREE.Color(meta.core || "#ffffff");
    const armCol = new THREE.Color(meta.arm || "#00f0ff");
    const rad = meta.radius || 10;
    const arms = meta.shape === "barred" ? 2 : meta.shape === "spiral" ? 3 : 1;
    for (let i = 0; i < count; i++) {
      let x = 0, y = 0, z = 0;
      const frac = Math.pow(rng(), 0.78);
      const r = frac * rad;
      if (meta.shape === "elliptical") {
        const th = rng() * Math.PI * 2, ph = Math.acos(2 * rng() - 1);
        x = r * Math.sin(ph) * Math.cos(th); y = r * Math.cos(ph) * 0.55; z = r * Math.sin(ph) * Math.sin(th) * 0.85;
      } else if (meta.shape === "irregular") {
        const cluster = (i % 4) * 1.57;
        const th = rng() * Math.PI * 2, rr = rng() * rad * 0.65;
        x = Math.cos(cluster) * rad * 0.32 + Math.cos(th) * rr;
        z = Math.sin(cluster) * rad * 0.32 + Math.sin(th) * rr;
        y = (rng() - 0.5) * rad * 0.34;
      } else {
        const armAngle = ((i % arms) / arms) * Math.PI * 2;
        const spin = frac * (meta.shape === "barred" ? 2.6 : 3.8);
        const scatter = (rng() - 0.5) * (0.55 + frac * 1.3);
        const angle = armAngle + spin + scatter * 0.35;
        if (meta.shape === "barred" && frac < 0.32) { x = (rng() - 0.5) * rad * 0.7; z = (rng() - 0.5) * rad * 0.18; }
        else { x = Math.cos(angle) * r; z = Math.sin(angle) * r; }
        y = (rng() - 0.5) * (1.2 - frac * 0.85) * 1.8;
      }
      positions[i * 3] = x; positions[i * 3 + 1] = y; positions[i * 3 + 2] = z;
      const c = coreCol.clone().lerp(armCol, Math.min(1, frac * 1.15));
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    g.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 1.45, map: glowTex, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending })));
    const coreSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: meta.core || "#ffffff", transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    coreSprite.scale.set(rad * 0.72, rad * 0.72, 1);
    g.add(coreSprite);
    g.rotation.set(meta.tilt ? meta.tilt[0] : 0.25, 0, meta.tilt ? meta.tilt[1] : 0.1);
    return g;
  }

  // ---------- State ----------
  const state = {
    level: "reach", galaxy: null, region: null, system: null, planet: null,
    selected: null, focusedPowerId: null, showTerritories: true, political: true, borderGroups: [], reachGalaxies: [],
    interactives: [], orbiters: [], rotators: [], territoryMeshes: [], corridors: [], enclaveMarkers: []
  };
  const cam = { target: new THREE.Vector3(), theta: 0.42, phi: 1.12, dist: 250, velTheta: 0, velPhi: 0, fly: null };

  function updateCameraTransform() {
    cam.phi = Math.max(0.18, Math.min(Math.PI - 0.18, cam.phi));
    cam.dist = Math.max(8, Math.min(1400, cam.dist));
    const s = Math.sin(cam.phi);
    camera.position.set(cam.target.x + cam.dist * s * Math.sin(cam.theta), cam.target.y + cam.dist * Math.cos(cam.phi), cam.target.z + cam.dist * s * Math.cos(cam.theta));
    camera.lookAt(cam.target);
  }
  function flyTo(targetVec, dist, theta, phi, ms = 750) {
    cam.velTheta = 0; cam.velPhi = 0;
    cam.fly = { start: performance.now(), ms, fromTarget: cam.target.clone(), toTarget: targetVec.clone(), fromDist: cam.dist, toDist: dist,
      fromTheta: cam.theta, toTheta: theta !== undefined ? theta : cam.theta, fromPhi: cam.phi, toPhi: phi !== undefined ? phi : cam.phi };
  }
  const isPortrait = () => (container.clientWidth || 390) < (container.clientHeight || 540) * 0.85;

  // Fit a set of points with radii into view (accounts for portrait aspect)
  function fitDistance(points, pad = 1.15) {
    const box = new THREE.Box3();
    points.forEach(p => { box.expandByPoint(p.pos.clone().addScalar(p.r)); box.expandByPoint(p.pos.clone().addScalar(-p.r)); });
    const size = new THREE.Vector3(), center = new THREE.Vector3();
    box.getSize(size); box.getCenter(center);
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const aspect = camera.aspect || 0.5;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
    const halfW = Math.max(size.x, size.z) / 2 + 4;
    const halfH = Math.max(size.y, size.z * 0.6) / 2 + 4;
    const dW = halfW / Math.tan(hFov / 2);
    const dH = halfH / Math.tan(vFov / 2);
    return { center, dist: Math.max(40, Math.max(dW, dH) * pad) };
  }

  // ---------- UI refs ----------
  const crumbsEl = document.getElementById("map-breadcrumbs");
  const hudPanel = document.getElementById("map-hud-panel");
  const lorePanel = document.getElementById("map-lore-panel");
  const legendPanel = document.getElementById("map-legend-panel");
  const terrBtn = document.getElementById("map-terr-toggle");
  const returnBtn = document.getElementById("map-up");

  function renderBreadcrumbs() {
    const parts = [{ label: "Known Reach", fn: () => goHome() }];
    if (state.galaxy) parts.push({ label: state.galaxy.name, fn: () => enterGalaxy(state.galaxy) });
    if (state.region) parts.push({ label: state.region.name, fn: () => enterRegion(state.region) });
    if (state.system) parts.push({ label: state.system.name, fn: () => enterSystem(state.system) });
    if (state.planet) parts.push({ label: state.planet.name, fn: () => enterPlanet(state.planet) });
    crumbsEl.innerHTML = "";
    parts.forEach((p, idx) => {
      if (idx > 0) { const sep = document.createElement("span"); sep.className = "crumb-sep"; sep.textContent = " › "; crumbsEl.appendChild(sep); }
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "crumb-btn"; btn.textContent = p.label;
      btn.addEventListener("click", p.fn);
      crumbsEl.appendChild(btn);
    });
    if (returnBtn) {
      returnBtn.disabled = state.level === "reach" && !state.focusedPowerId;
      returnBtn.style.opacity = returnBtn.disabled ? "0.45" : "1";
    }
  }
  function closeAllOverlays() {
    hudPanel?.classList.add("hidden"); lorePanel?.classList.add("hidden"); legendPanel?.classList.add("hidden");
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Children list for dense levels
  function childrenOfCurrent() {
    if (state.level === "reach") return { title: "Galaxies", kind: "galaxy", list: D.galaxies.map(g => ({ kind: "galaxy", data: g, name: g.name, owner: null })) };
    if (state.level === "galaxy") return { title: "Regions", kind: "region", list: getRegionsForGalaxy(state.galaxy).map(r => ({ kind: "region", data: r, name: r.name, owner: r.owner })) };
    if (state.level === "region") return { title: "Star Systems", kind: "system", list: getSystemsForRegion(state.region, state.galaxy).map(s => ({ kind: "system", data: s, name: s.name, owner: s.owner })) };
    if (state.level === "system") return { title: "Planets, Moons & Stations", kind: "planet", list: getPlanetsForSystem(state.system).map(p => ({ kind: "planet", data: p, name: p.name, owner: p.owner })) };
    if (state.level === "planet") return { title: "Sectors", kind: "sector", list: getSectorsForPlanet(state.planet).map(s => ({ kind: "sector", data: s, name: s.name, owner: state.planet.owner })) };
    return null;
  }

  function renderChildList(host, children, filterOwner) {
    if (!children) return;
    const wrap = document.createElement("div");
    wrap.className = "hud-list";
    wrap.innerHTML = '<div class="hud-list-head"><strong>' + esc(children.title) + ' (' + children.list.length + ')</strong></div>' +
      '<input type="search" class="hud-input hud-list-search" placeholder="Search ' + esc(children.title.toLowerCase()) + '…" />' +
      '<div class="hud-list-items"></div>';
    host.appendChild(wrap);
    const items = wrap.querySelector(".hud-list-items");
    const draw = q => {
      const term = (q || "").trim().toLowerCase();
      const rows = children.list.filter(c => (!filterOwner || c.owner === filterOwner) && (!term || (c.name + " " + (c.owner ? ownerName(c.owner) : "")).toLowerCase().includes(term)));
      items.innerHTML = rows.slice(0, 80).map((c, i) => {
        const idx = children.list.indexOf(c);
        const dot = c.owner ? '<span class="legend-dot" style="background:' + ownerColor(c.owner) + '"></span>' : (c.data.canon === false ? "" : "👑 ");
        const minor = c.data.uncharted ? ' <small class="minor-tag">minor</small>' : "";
        return '<button type="button" class="hud-list-row" data-idx="' + idx + '">' + dot + '<span>' + esc(c.name) + minor + '</span></button>';
      }).join("") || '<p class="muted-note">No matches.</p>';
    };
    draw("");
    wrap.querySelector(".hud-list-search").addEventListener("input", e => draw(e.target.value));
    items.addEventListener("click", e => {
      const row = e.target.closest("[data-idx]");
      if (!row) return;
      const c = children.list[Number(row.dataset.idx)];
      if (c.kind === "galaxy") enterGalaxy(c.data);
      else if (c.kind === "region") enterRegion(c.data);
      else if (c.kind === "system") enterSystem(c.data);
      else if (c.kind === "planet") enterPlanet(c.data);
      else if (c.kind === "sector") {
        const it = state.interactives.find(x => x.id === c.data.id);
        if (it) { state.selected = it; openHud(it, true); }
      }
    });
  }

  function openHud(item, keepList) {
    state.selected = item;
    lorePanel?.classList.add("hidden");
    legendPanel?.classList.add("hidden");
    hudPanel.classList.remove("hidden");
    if (item.kind !== "power") hudPanel.classList.remove("power-focus");
    const d = item.data || {};
    document.getElementById("hud-level-tag").textContent = (item.kind || "OBJECT").toUpperCase() + (d.uncharted ? " // MINOR · PROCEDURAL" : " // REGISTRY");
    document.getElementById("hud-title").textContent = (item.isCapital ? "👑 " : item.isHazard ? "⚠ " : "") + item.name;

    const addr = [];
    if (item.kind === "power") {
      addr.push((d.galaxies || []).map(gid => (D.galaxies.find(g => g.id === gid) || {}).name || gid).join(" · "));
    } else {
      if (state.galaxy && item.kind !== "galaxy") addr.push(state.galaxy.name);
      if (state.region && !["galaxy", "region"].includes(item.kind)) addr.push(state.region.name);
      if (state.system && ["planet", "sector"].includes(item.kind)) addr.push(state.system.name);
      if (state.planet && item.kind === "sector") addr.push(state.planet.name);
      addr.push(item.name);
    }
    document.getElementById("hud-address").textContent = addr.join(" › ");

    const badges = [];
    if (d.uncharted) badges.push('<span class="tag tag-mag">Minor / Procedural</span>');
    else if (d.canon) badges.push('<span class="tag tag-amber">Canon</span>');
    if (d.ownerName && item.kind !== "power") badges.push('<span class="tag" style="color:' + ownerColor(d.owner) + ';border-color:' + ownerColor(d.owner) + '">' + esc(d.ownerName) + '</span>');
    if (d.type) badges.push('<span class="tag">' + d.type + '</span>');
    if (d.kind && item.kind === "planet") badges.push('<span class="tag">' + esc(d.kind) + '</span>');
    if (d.R !== undefined) badges.push('<span class="tag tag-green">R' + d.R + '</span>');
    if (d.M !== undefined) badges.push('<span class="tag tag-mag">M' + d.M + '</span>');
    if (d.grade) badges.push('<span class="tag tag-amber">Grade ' + d.grade + '</span>');
    if (item.kind === "galaxy") {
      const info = galaxyOwnerInfo(d.id);
      info.shares.forEach(([o, w]) => badges.push('<span class="tag" style="color:' + ownerColor(o) + ';border-color:' + ownerColor(o) + '">' + esc(ownerName(o)) + ' ' + Math.round(w * 100) + '%</span>'));
    }
    if (item.isHazard) badges.push('<span class="tag tag-mag">⚠ Hazard Zone</span>');
    document.getElementById("hud-badges").innerHTML = badges.join("");

    document.getElementById("hud-desc").textContent = d.desc || d.summary || d.note || d.culture || "Registered location in the Known Reach.";
    const meta = [];
    if (d.leader && item.kind !== "power") meta.push("Leader: " + d.leader);
    if (item.kind === "power") {
      const full = D.powers.find(p => p.id === d.id);
      if (full) meta.push("Leader: " + full.leader);
      if (d.capital && d.capital !== "—") meta.push("Capital: " + d.capital);
      meta.push("Galaxies: " + (d.galaxies || []).length + ((d.enclaves || []).length ? " + enclaves in " + d.enclaves.length : ""));
    }
    if (d.feature && item.kind !== "system") meta.push("Notable: " + d.feature);
    document.getElementById("hud-meta").textContent = meta.join(" · ");

    const acts = document.getElementById("hud-actions");
    acts.innerHTML = "";
    const addBtn = (label, fn, cls = "btn btn-cyan") => {
      const b = document.createElement("button"); b.type = "button"; b.className = cls; b.textContent = label; b.addEventListener("click", fn); acts.appendChild(b);
    };
    if (item.kind === "galaxy" && state.level === "reach") addBtn("Enter Galaxy ›", () => enterGalaxy(d));
    if (item.kind === "region" && state.level === "galaxy") addBtn("Enter Region ›", () => enterRegion(d));
    if (item.kind === "system" && state.level === "region") addBtn("Enter Star System ›", () => enterSystem(d));
    if (item.kind === "planet" && state.level === "system") addBtn("Inspect Sectors ›", () => enterPlanet(d));
    if (item.kind === "power") {
      (d.galaxies || []).forEach(gid => {
        const g = D.galaxies.find(x => x.id === gid);
        if (g) addBtn("Enter " + g.name + " ›", () => enterGalaxy(g));
      });
    }
    // child list
    const old = hudPanel.querySelector(".hud-list");
    if (old) old.remove();
    if (item.kind === "power") {
      const list = (d.galaxies || []).concat(d.extra || []).map(gid => D.galaxies.find(g => g.id === gid)).filter(Boolean);
      renderChildList(hudPanel, { title: "Owned Galaxies", kind: "galaxy", list: list.map(g => ({ kind: "galaxy", data: g, name: g.name })) });
    } else if (!keepList || true) {
      const ch = childrenOfCurrent();
      if (ch && ch.kind !== item.kind) renderChildList(hudPanel, ch);
      else if (ch && item.kind === "sector") renderChildList(hudPanel, ch);
    }
    hudPanel.scrollTop = 0;
  }

  // ---------- Level 0: Known Reach ----------
  const galPosMap = {};
  function galPos(gid) {
    if (!galPosMap[gid]) {
      const m = D.map3d.galaxies[gid];
      galPosMap[gid] = new THREE.Vector3(...(m ? m.pos : [0, 0, 0]));
    }
    return galPosMap[gid];
  }
  function galRadius(gid) { const m = D.map3d.galaxies[gid]; return m ? m.radius : 10; }

  function mstEdges(ids) {
    if (ids.length < 2) return [];
    const inT = [ids[0]], rest = ids.slice(1), edges = [];
    while (rest.length) {
      let best = null;
      inT.forEach(a => rest.forEach(b => {
        const d = galPos(a).distanceTo(galPos(b));
        if (!best || d < best.d) best = { a, b, d };
      }));
      edges.push([best.a, best.b]);
      inT.push(best.b);
      rest.splice(rest.indexOf(best.b), 1);
    }
    return edges;
  }

  function buildReachScene() {
    clearGroup(contentGroup);
    state.interactives = []; state.orbiters = []; state.rotators = []; state.territoryMeshes = []; state.corridors = []; state.enclaveMarkers = []; state.borderGroups = []; state.reachGalaxies = [];

    D.galaxies.forEach(gal => {
      const meta = D.map3d.galaxies[gal.id] || { pos: [0, 0, 0], shape: "spiral", radius: 10 };
      const pos = galPos(gal.id);
      const gObj = buildParticleGalaxy(meta, gal.id, 260);
      state.reachGalaxies.push({ id: gal.id, obj: gObj });
      gObj.position.copy(pos);
      contentGroup.add(gObj);
      state.rotators.push({ obj: gObj, speed: 0.0016 });
      state.interactives.push({ id: gal.id, kind: "galaxy", name: gal.name, pos, color: gal.color, priority: gal.generated ? 2 : 3, isCapital: !gal.generated, data: gal, obj: gObj });
    });

    // Lattice links
    const linkMat = new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.16 });
    D.galaxies.forEach(gal => (gal.links || []).forEach(lid => {
      if (gal.id < lid && D.map3d.galaxies[lid]) contentGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([galPos(gal.id), galPos(lid)]), linkMat));
    }));

    // Territory volumes: per galaxy, split wedges by owner share
    const perGalaxy = {};
    D.galaxies.forEach(gal => {
      const info = galaxyOwnerInfo(gal.id);
      const grp = new THREE.Group();
      grp.position.copy(galPos(gal.id));
      const R = galRadius(gal.id) * 1.34;
      let a0 = -Math.PI / 2;
      info.shares.forEach(([owner, w], k) => {
        const len = Math.PI * 2 * w;
        const col = new THREE.Color(ownerColor(owner));
        const scale = 1 + k * 0.035;
        const geo = info.shares.length === 1
          ? new THREE.SphereGeometry(R, 20, 14)
          : new THREE.SphereGeometry(R * scale, Math.max(6, Math.round(28 * w)), 12, a0, len);
        const shell = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide }));
        const wire = new THREE.Mesh(geo.clone(), new THREE.MeshBasicMaterial({ color: col, wireframe: true, transparent: true, opacity: 0.16, depthWrite: false }));
        shell.userData.owner = owner; wire.userData.owner = owner; wire.userData.wire = true;
        grp.add(shell, wire);
        a0 += len;
      });
      grp.rotation.x = 0.35;
      contentGroup.add(grp);
      perGalaxy[gal.id] = grp;
      state.territoryMeshes.push({ gid: gal.id, group: grp, owners: info.shares.map(s => s[0]) });
    });

    // Solid border rings: crisp owner-colored rim around every galaxy; split arcs for shared galaxies
    D.galaxies.forEach(gal => {
      const info = galaxyOwnerInfo(gal.id);
      const grp = new THREE.Group();
      const R = galRadius(gal.id) * 1.2;
      const back = new THREE.Mesh(new THREE.TorusGeometry(R, 1.9, 6, 64), new THREE.MeshBasicMaterial({ color: 0x01030a, transparent: true, opacity: 0.9 }));
      back.rotation.x = Math.PI / 2;
      back.userData.owner = null; back.userData.back = true;
      grp.add(back);
      const shared = info.shares.length > 1;
      // Political fill: owner-colored plate under the galaxy so ownership reads at a glance
      const plateR = galRadius(gal.id) * 1.12;
      let p0 = 0;
      info.shares.forEach(([owner, w]) => {
        const len = Math.PI * 2 * w;
        const plate = new THREE.Mesh(new THREE.CircleGeometry(plateR, Math.max(10, Math.round(48 * w)), p0, shared ? len : Math.PI * 2),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(ownerColor(owner)), transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide }));
        plate.renderOrder = 3;
        plate.rotation.x = 0;
        plate.position.y = -galRadius(gal.id) * 0.55;
        plate.userData.owner = owner; plate.userData.plate = true;
        grp.add(plate);
        p0 += len;
      });
      let a0 = 0;
      info.shares.forEach(([owner, w]) => {
        const len = Math.PI * 2 * w;
        const col = new THREE.Color(ownerColor(owner));
        if (owner === "contested") {
          const stripes = 8;
          for (let k = 0; k < stripes; k++) {
            const sl = len / stripes;
            const arc = new THREE.Mesh(new THREE.TorusGeometry(R, 1.15, 6, 6, sl * 0.9), new THREE.MeshBasicMaterial({ color: k % 2 ? 0xf8fafc : 0x334155 }));
            arc.rotation.x = Math.PI / 2; arc.rotation.z = a0 + k * sl;
            arc.userData.owner = owner; arc.userData.border = true;
            grp.add(arc);
          }
        } else {
          const arcLen = shared ? Math.max(0.05, len - 0.05) : Math.PI * 2;
          const arc = new THREE.Mesh(new THREE.TorusGeometry(R, 1.15, 6, Math.max(8, Math.round(72 * w)), arcLen), new THREE.MeshBasicMaterial({ color: col }));
          arc.rotation.x = Math.PI / 2; arc.rotation.z = a0;
          arc.userData.owner = owner; arc.userData.border = true;
          grp.add(arc);
          // glow halo
          const halo = new THREE.Mesh(new THREE.TorusGeometry(R, 2.6, 6, Math.max(8, Math.round(72 * w)), arcLen), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
          halo.rotation.x = Math.PI / 2; halo.rotation.z = a0;
          halo.userData.owner = owner; halo.userData.halo = true;
          grp.add(halo);
        }
        a0 += len;
      });
      if (shared) {
        let b0 = 0;
        info.shares.forEach(([owner, w]) => {
          const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, R), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }));
          const ang = b0;
          spoke.position.set(Math.cos(ang) * R / 2, 0, -Math.sin(ang) * R / 2);
          spoke.rotation.y = ang + Math.PI / 2;
          spoke.userData.owner = owner; spoke.userData.spoke = true;
          grp.add(spoke);
          b0 += Math.PI * 2 * w;
        });
      }
      const host = state.reachGalaxies.find(x => x.id === gal.id);
      if (host) host.obj.add(grp); else { grp.position.copy(galPos(gal.id)); contentGroup.add(grp); }
      state.borderGroups.push({ gid: gal.id, group: grp, owners: info.shares.map(x => x[0]) });
    });
    applyPoliticalTint();

    // Corridors per power (MST over its galaxies), plus Kessari enclave markers
    D.map3d.powerTerritories.forEach(pt => {
      const col = new THREE.Color(pt.color);
      const ids = pt.galaxies.filter(g => D.map3d.galaxies[g]);
      mstEdges(ids).forEach(([a, b]) => {
        const p1 = galPos(a), p2 = galPos(b);
        const mid = p1.clone().lerp(p2, 0.5);
        mid.y += 5 + p1.distanceTo(p2) * 0.06;
        const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.55, 6, false), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.55, depthWrite: false }));
        const glow = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 1.25, 6, false), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.13, depthWrite: false, blending: THREE.AdditiveBlending }));
        contentGroup.add(tube, glow);
        state.corridors.push({ powerId: pt.id, mesh: tube }, { powerId: pt.id, mesh: glow });
      });
      (pt.enclaves || []).forEach(gid => {
        if (!D.map3d.galaxies[gid]) return;
        const r = galRadius(gid) * 1.55;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.5, 8, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 }));
        ring.position.copy(galPos(gid));
        ring.rotation.x = Math.PI / 2.3;
        contentGroup.add(ring);
        state.enclaveMarkers.push({ powerId: pt.id, mesh: ring });
        state.rotators.push({ obj: ring, speed: 0.004 });
      });
    });

    // Hazards
    D.map3d.hazards.forEach(hz => {
      if (!D.map3d.galaxies[hz.galaxy]) return;
      const pos = galPos(hz.galaxy).clone().add(new THREE.Vector3(...hz.offset));
      const hGrp = new THREE.Group();
      hGrp.position.copy(pos);
      const col = new THREE.Color(hz.color);
      if (hz.kind === "gate") {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.25, 10, 28), new THREE.MeshBasicMaterial({ color: col }));
        hGrp.add(ring); state.rotators.push({ obj: ring, speed: 0.015 });
      } else if (hz.kind === "vortex") {
        const disc = new THREE.Mesh(new THREE.RingGeometry(0.8, 2.8, 24), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }));
        disc.rotation.x = Math.PI / 2.6; hGrp.add(disc); state.rotators.push({ obj: disc, speed: 0.025 });
      } else {
        const oct = new THREE.Mesh(new THREE.OctahedronGeometry(1.7, 0), new THREE.MeshBasicMaterial({ color: col, wireframe: true }));
        hGrp.add(oct); state.rotators.push({ obj: oct, speed: 0.012 });
      }
      contentGroup.add(hGrp);
      state.interactives.push({ id: hz.id, kind: "hazard", name: hz.name, pos, color: hz.color, priority: 4, isHazard: true, data: hz, obj: hGrp });
    });
    applyTerritoryHighlight();
  }

  function powerOwns(pt, gid) {
    return pt.galaxies.includes(gid) || (pt.extra || []).includes(gid);
  }

  function applyPoliticalTint() {
    state.reachGalaxies.forEach(({ id, obj }) => {
      const info = galaxyOwnerInfo(id);
      const pts = obj.children.find(c => c.isPoints);
      if (!pts) return;
      const attr = pts.geometry.getAttribute("color");
      if (!pts.userData.natural) pts.userData.natural = attr.array.slice();
      const pos = pts.geometry.getAttribute("position");
      const nat = pts.userData.natural;
      const cols = info.shares.map(([o]) => new THREE.Color(ownerColor(o)));
      for (let i = 0; i < attr.count; i++) {
        if (!state.political) { attr.array[i * 3] = nat[i * 3]; attr.array[i * 3 + 1] = nat[i * 3 + 1]; attr.array[i * 3 + 2] = nat[i * 3 + 2]; continue; }
        let ang = Math.atan2(pos.getZ(i), pos.getX(i));
        if (ang < 0) ang += Math.PI * 2;
        let acc = 0, idx = 0;
        for (let k = 0; k < info.shares.length; k++) { acc += info.shares[k][1] * Math.PI * 2; if (ang <= acc) { idx = k; break; } idx = k; }
        const c = cols[idx];
        const lum = Math.min(1.15, (nat[i * 3] + nat[i * 3 + 1] + nat[i * 3 + 2]) / 1.6 + 0.62);
        attr.array[i * 3] = c.r * lum; attr.array[i * 3 + 1] = c.g * lum; attr.array[i * 3 + 2] = c.b * lum;
      }
      attr.needsUpdate = true;
      const wantBlend = state.political ? THREE.NormalBlending : THREE.AdditiveBlending;
      if (pts.material.blending !== wantBlend) { pts.material.blending = wantBlend; pts.material.needsUpdate = true; }
      pts.material.opacity = state.political ? 1 : 0.92;
      const sprite = obj.children.find(c => c.isSprite);
      if (sprite) {
        if (!sprite.userData.natural) sprite.userData.natural = sprite.material.color.clone();
        if (state.political) sprite.material.color.copy(cols[0]).lerp(new THREE.Color(0xffffff), 0.12);
        else sprite.material.color.copy(sprite.userData.natural);
      }
    });
  }

  function applyTerritoryHighlight() {
    const fid = state.focusedPowerId;
    state.territoryMeshes.forEach(({ group }) => {
      group.visible = state.showTerritories;
      group.children.forEach(o => {
        const mine = !fid || o.userData.owner === fid;
        const base = o.userData.wire ? 0.16 : 0.1;
        o.material.opacity = !fid ? base : mine ? (o.userData.wire ? 0.3 : 0.2) : 0.01;
      });
    });
    state.borderGroups.forEach(({ group }) => {
      group.visible = state.showTerritories;
      group.children.forEach(o => {
        const mine = !fid || o.userData.owner === fid || (o.userData.back && group.children.some(c => c.userData.owner === fid));
        if (o.userData.plate) { o.visible = state.political; o.material.opacity = !fid ? 0.55 : mine ? 0.75 : 0.04; }
        else if (o.userData.halo) o.material.opacity = !fid ? 0.5 : mine ? 0.75 : 0.03;
        else if (o.userData.back) o.material.opacity = !fid ? 0.9 : mine ? 0.9 : 0.15;
        else if (o.material.transparent) o.material.opacity = !fid ? 0.85 : mine ? 1 : 0.08;
        else { o.material.transparent = true; o.material.opacity = !fid ? 1 : mine ? 1 : 0.08; }
      });
    });
    state.corridors.forEach(({ powerId, mesh }) => {
      mesh.visible = state.showTerritories;
      const glow = mesh.geometry.parameters.radius > 1;
      mesh.material.opacity = !fid ? (glow ? 0.13 : 0.5) : powerId === fid ? (glow ? 0.32 : 0.95) : 0.03;
    });
    state.enclaveMarkers.forEach(({ powerId, mesh }) => {
      mesh.visible = state.showTerritories && (!fid || fid === powerId || fid === "kessari");
      mesh.material.opacity = fid === powerId ? 1 : 0.45;
    });
  }

  // ---------- Level 1: Galaxy -> Regions ----------
  function buildGalaxyScene(gal) {
    clearGroup(contentGroup);
    state.interactives = []; state.orbiters = []; state.rotators = [];
    const meta = D.map3d.galaxies[gal.id] || { shape: "spiral", radius: 34 };
    const backdrop = buildParticleGalaxy({ ...meta, radius: 52, tilt: [0, 0] }, gal.id + ":bg", 1100);
    if (state.political) tintBackdropByRegions(backdrop, gal);
    backdrop.scale.set(1, 0.32, 1);
    contentGroup.add(backdrop);
    state.rotators.push({ obj: backdrop, speed: 0.0008 });

    const regions = getRegionsForGalaxy(gal);
    const ico = new THREE.IcosahedronGeometry(1, 1);
    const zones = new THREE.InstancedMesh(ico, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.42, depthWrite: false }), regions.length);
    const wires = new THREE.InstancedMesh(ico, new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.35 }), regions.length);
    // Bold owner-colored border ring around every region zone
    const ringGeo = new THREE.TorusGeometry(1.08, 0.3, 6, 40);
    ringGeo.rotateX(Math.PI / 2);
    const rings = new THREE.InstancedMesh(ringGeo, new THREE.MeshBasicMaterial({ transparent: true, opacity: 1 }), regions.length);
    const darkGeo = new THREE.TorusGeometry(1.08, 0.44, 6, 40);
    darkGeo.rotateX(Math.PI / 2);
    const darkRings = new THREE.InstancedMesh(darkGeo, new THREE.MeshBasicMaterial({ color: 0x01030a, transparent: true, opacity: 0.85 }), regions.length);
    const m = new THREE.Matrix4();
    regions.forEach((rg, i) => {
      const pos = new THREE.Vector3(...rg._pos);
      const s = rg.canon ? 4.6 : 3.3;
      m.makeScale(s, s * 0.7, s).setPosition(pos);
      zones.setMatrixAt(i, m);
      wires.setMatrixAt(i, m);
      const col = new THREE.Color(rg.color);
      zones.setColorAt(i, col); wires.setColorAt(i, col);
      const rs = s * 1.02;
      m.makeScale(rs, rs, rs).setPosition(pos);
      rings.setMatrixAt(i, m); darkRings.setMatrixAt(i, m);
      rings.setColorAt(i, col);
      state.interactives.push({ id: rg.id, kind: "region", name: rg.name, pos, color: rg.color, priority: rg.canon ? 4 : 1, isCapital: rg.canon && i === 0, data: rg });
    });
    darkRings.renderOrder = 1; rings.renderOrder = 2;
    contentGroup.add(zones, wires, darkRings, rings);
    state.regionZoneMeshes = { zones, wires, rings, darkRings, regions };
    state.rotators.push({ obj: wires, speed: 0.0015 });
  }

  // Political mode: tint galaxy backdrop particles by the owner of the nearest region
  function tintBackdropByRegions(backdrop, gal) {
    const regions = getRegionsForGalaxy(gal);
    const pts = backdrop.children.find(c => c.isPoints);
    if (!pts) return;
    const attr = pts.geometry.getAttribute("color");
    const pos = pts.geometry.getAttribute("position");
    const cols = regions.map(r => new THREE.Color(ownerColor(r.owner)));
    for (let i = 0; i < attr.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      let best = 0, bd = Infinity;
      regions.forEach((r, k) => { const dx = r._pos[0] - x, dz = r._pos[2] - z; const dd = dx * dx + dz * dz; if (dd < bd) { bd = dd; best = k; } });
      const lum = Math.min(1.1, (attr.array[i * 3] + attr.array[i * 3 + 1] + attr.array[i * 3 + 2]) / 1.8 + 0.5);
      const c = cols[best];
      attr.array[i * 3] = c.r * lum; attr.array[i * 3 + 1] = c.g * lum; attr.array[i * 3 + 2] = c.b * lum;
    }
    attr.needsUpdate = true;
  }

  // ---------- Level 2: Region -> Systems ----------
  function buildRegionScene(reg, gal) {
    clearGroup(contentGroup);
    state.interactives = []; state.orbiters = []; state.rotators = [];
    const systems = getSystemsForRegion(reg, gal);
    const geo = new THREE.SphereGeometry(1, 10, 10);
    const stars = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial(), systems.length);
    const haloPos = [], haloCol = [];
    const m = new THREE.Matrix4();
    systems.forEach((sy, i) => {
      const pos = new THREE.Vector3(...sy._pos);
      const s = sy.canon ? 2.6 : 1.65;
      m.makeScale(s, s, s).setPosition(pos);
      stars.setMatrixAt(i, m);
      const col = new THREE.Color(sy.color);
      stars.setColorAt(i, col);
      haloPos.push(pos.x, pos.y, pos.z); haloCol.push(col.r, col.g, col.b);
      state.interactives.push({ id: sy.id, kind: "system", name: sy.name, pos, color: sy.color, priority: sy.canon ? 4 : 1, isCapital: sy.canon && i === 0, data: sy });
    });
    const hg = new THREE.BufferGeometry();
    hg.setAttribute("position", new THREE.Float32BufferAttribute(haloPos, 3));
    hg.setAttribute("color", new THREE.Float32BufferAttribute(haloCol, 3));
    const halos = new THREE.Points(hg, new THREE.PointsMaterial({ size: 8.5, map: glowTex, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    contentGroup.add(stars, halos);
  }

  // ---------- Level 3: System -> Planets ----------
  function buildSystemScene(sys) {
    clearGroup(contentGroup);
    state.interactives = []; state.orbiters = []; state.rotators = [];
    const starMesh = new THREE.Mesh(new THREE.SphereGeometry(4.2, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfff0c2 }));
    const starGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb84d, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    starGlow.scale.set(22, 22, 1);
    contentGroup.add(starMesh, starGlow);

    const planets = getPlanetsForSystem(sys);
    planets.forEach((pl, i) => {
      const orbitR = 9 + i * 4.6;
      const phase = i * 1.37 + 0.5;
      const orbitLine = new THREE.Mesh(new THREE.RingGeometry(orbitR - 0.06, orbitR + 0.06, 72), new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.18 }));
      orbitLine.rotation.x = Math.PI / 2;
      contentGroup.add(orbitLine);
      const pCol = new THREE.Color(pl.canon ? (pl.type === "Black" ? "#ff2a9d" : pl.type === "Core" ? "#00f0ff" : "#ffd27d") : ownerColor(pl.owner));
      const pGrp = new THREE.Group();
      if (pl.kind === "ring" || pl.isRing) {
        const torus = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.28, 10, 28), new THREE.MeshStandardMaterial({ color: pCol, emissive: pCol, emissiveIntensity: 0.45, metalness: 0.7, roughness: 0.25 }));
        torus.rotation.x = Math.PI / 2.6;
        pGrp.add(torus);
      } else if (pl.kind === "station") {
        pGrp.add(new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshStandardMaterial({ color: pCol, emissive: pCol, emissiveIntensity: 0.4, metalness: 0.8, roughness: 0.3 })));
      } else {
        const s = pl.kind === "moon" ? 0.8 : pl.canon ? 2.0 : 1.35;
        pGrp.add(new THREE.Mesh(new THREE.SphereGeometry(s, 20, 20), new THREE.MeshStandardMaterial({ color: pCol, emissive: pCol, emissiveIntensity: 0.22, roughness: 0.55 })));
      }
      const pos = new THREE.Vector3(Math.cos(phase) * orbitR, 0, Math.sin(phase) * orbitR);
      pGrp.position.copy(pos);
      contentGroup.add(pGrp);
      const item = { id: pl.id, kind: "planet", name: pl.name, pos, color: "#" + pCol.getHexString(), priority: pl.canon ? 5 : 1, isCapital: pl.type === "Core", data: pl, obj: pGrp };
      state.interactives.push(item);
      state.orbiters.push({ item, mesh: pGrp, radius: orbitR, speed: 0.0022 / (1 + i * 0.3), phase });
    });
  }

  // ---------- Level 4: Planet -> Sectors ----------
  function buildPlanetScene(pl) {
    clearGroup(contentGroup);
    state.interactives = []; state.orbiters = []; state.rotators = [];
    const isRing = pl.kind === "ring" || pl.isRing || /Ring|Concordia|Array|Nexus/i.test(pl.name);
    const pCol = new THREE.Color(ownerColor(pl.owner) || "#38f59f");
    const globe = new THREE.Group();
    if (isRing) {
      globe.add(new THREE.Mesh(new THREE.TorusGeometry(13, 1.6, 18, 64), new THREE.MeshStandardMaterial({ color: 0x0c1a36, emissive: pCol, emissiveIntensity: 0.28, metalness: 0.7, roughness: 0.25 })));
      globe.add(new THREE.Mesh(new THREE.TorusGeometry(13.1, 1.68, 10, 36), new THREE.MeshBasicMaterial({ color: pCol, wireframe: true, transparent: true, opacity: 0.32 })));
      globe.rotation.x = Math.PI / 3.2;
    } else {
      globe.add(new THREE.Mesh(new THREE.SphereGeometry(11, 32, 32), new THREE.MeshStandardMaterial({ color: 0x0c1a36, emissive: pCol, emissiveIntensity: 0.2, roughness: 0.6 })));
      globe.add(new THREE.Mesh(new THREE.SphereGeometry(11.15, 20, 14), new THREE.MeshBasicMaterial({ color: pCol, wireframe: true, transparent: true, opacity: 0.26 })));
    }
    contentGroup.add(globe);
    state.rotators.push({ obj: globe, speed: 0.0025 });
    getSectorsForPlanet(pl).forEach((sc, i, arr) => {
      const ang = (i / arr.length) * Math.PI * 2;
      const pos = isRing
        ? new THREE.Vector3(Math.cos(ang) * 14.5, Math.sin(ang) * 5.5, Math.sin(ang) * 11)
        : new THREE.Vector3(Math.cos(ang) * 12.6 * Math.cos(i * 0.7), Math.sin(i * 1.3) * 7, Math.sin(ang) * 12.6 * Math.cos(i * 0.7));
      const pin = new THREE.Mesh(new THREE.OctahedronGeometry(sc.canon ? 1.1 : 0.8, 0), new THREE.MeshBasicMaterial({ color: sc.canon ? 0xffb84d : 0xff2a9d }));
      pin.position.copy(pos);
      contentGroup.add(pin);
      state.rotators.push({ obj: pin, speed: 0.02 });
      state.interactives.push({ id: sc.id, kind: "sector", name: sc.name, pos, color: sc.canon ? "#ffb84d" : "#ff2a9d", priority: sc.canon ? 4 : 1, data: sc, obj: pin });
    });
  }

  // ---------- Navigation ----------
  function reachFit() {
    const pts = D.galaxies.map(g => ({ pos: galPos(g.id), r: galRadius(g.id) * 1.4 }));
    return fitDistance(pts, 1.08);
  }
  function goHome() {
    state.level = "reach";
    state.galaxy = state.region = state.system = state.planet = null;
    state.focusedPowerId = null; state.selected = null;
    closeAllOverlays();
    buildReachScene();
    renderBreadcrumbs();
    const f = reachFit();
    flyTo(f.center, f.dist, 0.42, 1.12, 750);
  }

  function hudCoverFraction() {
    if (!hudPanel || hudPanel.classList.contains("hidden")) return 0;
    const h = container.clientHeight || 540;
    return Math.min(0.6, hudPanel.offsetHeight / h);
  }
  // Frames pts; when the HUD covers the bottom, lifts the content into the visible band.
  function framePoints(pts, pad, cover) {
    const f = fitDistance(pts, pad);
    if (cover > 0.05) {
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const dist = f.dist / Math.max(0.35, 1 - cover) * 1.02;
      const theta = 0.42, phi = 1.05;
      const z = new THREE.Vector3(Math.sin(phi) * Math.sin(theta), Math.cos(phi), Math.sin(phi) * Math.cos(theta));
      const x = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), z).normalize();
      const up = new THREE.Vector3().crossVectors(z, x).normalize();
      const shift = (cover / 2) * 2 * dist * Math.tan(vFov / 2);
      f.center = f.center.clone().addScaledVector(up, -shift);
      f.dist = dist;
    }
    return f;
  }

  function focusPower(powerId) {
    let pt = D.map3d.powerTerritories.find(p => p.id === powerId);
    if (!pt) {
      const owned = D.galaxies.filter(g => galaxyOwnerInfo(g.id).shares.some(sh => sh[0] === powerId)).map(g => g.id);
      if (!owned.length) return;
      pt = { id: powerId, name: ownerName(powerId), short: ownerName(powerId), color: ownerColor(powerId), galaxies: owned, capital: "—", note: ownerName(powerId) + " holds regions in " + owned.length + " galax" + (owned.length === 1 ? "y." : "ies.") };
    }
    if (state.level !== "reach") {
      state.level = "reach";
      state.galaxy = state.region = state.system = state.planet = null;
      buildReachScene();
    }
    state.focusedPowerId = powerId;
    state.showTerritories = true;
    if (terrBtn) terrBtn.textContent = "Territories: ON";
    applyTerritoryHighlight();
    renderBreadcrumbs();
    const ids = pt.galaxies.concat(pt.enclaves || []).filter(g => D.map3d.galaxies[g]);
    const full = D.powers.find(p => p.id === powerId) || {};
    openHud({ id: pt.id, kind: "power", name: pt.name, isCapital: !!full.id, data: { ...full, ...pt } });
    hudPanel.classList.add("power-focus");
    const f = framePoints(ids.map(g => ({ pos: galPos(g), r: galRadius(g) * 1.5 })), 1.0, hudCoverFraction());
    flyTo(f.center, f.dist, 0.42, 1.05, 850);
  }
  function enterGalaxy(gal) {
    state.level = "galaxy"; state.galaxy = gal;
    state.region = state.system = state.planet = null;
    state.focusedPowerId = null;
    buildGalaxyScene(gal);
    renderBreadcrumbs();
    flyTo(new THREE.Vector3(), isPortrait() ? 118 : 86, 0.4, 1.0, 750);
    openHud({ id: gal.id, kind: "galaxy", name: gal.name, isCapital: !gal.generated, data: gal });
  }
  function enterRegion(reg) {
    state.level = "region"; state.region = reg;
    state.system = state.planet = null;
    buildRegionScene(reg, state.galaxy);
    renderBreadcrumbs();
    flyTo(new THREE.Vector3(), isPortrait() ? 120 : 88, 0.55, 1.05, 700);
    openHud({ id: reg.id, kind: "region", name: reg.name, data: reg });
  }
  function enterSystem(sys) {
    state.level = "system"; state.system = sys; state.planet = null;
    buildSystemScene(sys);
    renderBreadcrumbs();
    const n = getPlanetsForSystem(sys).length;
    flyTo(new THREE.Vector3(), (isPortrait() ? 70 : 52) + n * 3.2, 0.5, 0.92, 700);
    openHud({ id: sys.id, kind: "system", name: sys.name, data: sys });
  }
  function enterPlanet(pl) {
    state.level = "planet"; state.planet = pl;
    buildPlanetScene(pl);
    renderBreadcrumbs();
    flyTo(new THREE.Vector3(), isPortrait() ? 46 : 38, 0.4, 1.15, 700);
    openHud({ id: pl.id, kind: "planet", name: pl.name, isCapital: pl.type === "Core", data: pl });
  }
  function goUpOneLevel() {
    if (state.level === "planet") enterSystem(state.system);
    else if (state.level === "system") enterRegion(state.region);
    else if (state.level === "region") enterGalaxy(state.galaxy);
    else goHome();
  }

  // ---------- Labels (declutter + LOD) ----------
  const labelPool = [];
  const SHORT = { aurelian: "Aurelian Empire", federation: "Federation", sylvaran: "Sylvaran", vyrm: "Vyrm", kessari: "Kessari", lumeris: "Lumeris", karn: "Karn", wildmane: "Wildmane", noctis: "Noctis", axiom: "Axiom", "free-marches": "Free Marches", orrun: "Orrun Compact", sable: "Sable Concord", veyra: "Veyra", independent: "Independent", contested: "Contested", syndicate: "Syndicates" };
  function labelSubtitle(it) {
    if (it.kind === "galaxy" && state.level === "reach") {
      const shares = galaxyOwnerInfo(it.id).shares;
      return "— " + shares.map(([o]) => SHORT[o] || o).join(" / ");
    }
    if (it.kind === "region" && state.level === "galaxy" && it.data && it.data.owner) return "— " + (SHORT[it.data.owner] || it.data.owner);
    return "";
  }

  function syncLabels() {
    const w = container.clientWidth || 390, h = container.clientHeight || 540;
    const items = state.interactives.map(it => {
      const wp = it.obj ? it.obj.position : it.pos;
      const proj = wp.clone().project(camera);
      return { it, sx: (proj.x * 0.5 + 0.5) * w, sy: (-proj.y * 0.5 + 0.5) * h, z: proj.z, dist: camera.position.distanceTo(wp),
        prio: (state.selected && state.selected.id === it.id ? 10 : it.priority || 1) };
    }).filter(x => x.z < 1 && x.sx > -40 && x.sx < w + 40 && x.sy > 60 && x.sy < h - 10);
    items.sort((a, b) => b.prio - a.prio || a.dist - b.dist);
    let topSafe = 4;
    const ctl = document.querySelector(".map-topbar") || document.querySelector(".map-controls");
    if (ctl) { const cr = ctl.getBoundingClientRect(), lr = labelsLayer.getBoundingClientRect(); topSafe = Math.max(4, cr.bottom - lr.top + 4); }
    const hudTop = (hudPanel && !hudPanel.classList.contains("hidden")) ? h - hudPanel.offsetHeight - 6 : h - 4;
    const dense = state.level === "galaxy" || state.level === "region";
    const placed = [];
    let used = 0;
    for (const e of items) {
      // LOD: in dense levels hide minor labels that are far from the camera target
      if (dense && e.prio < 4 && e.dist > cam.dist * 1.05) continue;
      if (state.level === "reach" && state.focusedPowerId && e.it.isHazard) continue;
      if (state.level === "reach" && state.focusedPowerId && e.it.kind === "galaxy") {
        const pt = D.map3d.powerTerritories.find(p => p.id === state.focusedPowerId);
        if (pt && !powerOwns(pt, e.it.id) && !(pt.enclaves || []).includes(e.it.id)) continue;
        e.prio = 9;
      }
      const sub = labelSubtitle(e.it);
      let el = labelPool[used];
      if (!el) { el = document.createElement("button"); el.type = "button"; el.className = "map3d-label"; labelsLayer.appendChild(el); labelPool.push(el); }
      const title = (e.it.isCapital ? "👑 " : e.it.isHazard ? "⚠ " : "") + e.it.name;
      if (sub) { el.innerHTML = ""; const t1 = document.createElement("span"); t1.textContent = title; const t2 = document.createElement("small"); t2.className = "map3d-sub"; t2.textContent = sub; t2.style.color = e.it.kind === "galaxy" ? ownerColor(galaxyOwnerInfo(e.it.id).shares[0][0]) : ownerColor(e.it.data.owner); el.appendChild(t1); el.appendChild(t2); }
      else el.textContent = title;
      el.style.display = "flex";
      const boxW = el.offsetWidth || 80, boxH = el.offsetHeight || 21;
      const hits = (left, top) => placed.some(q => !(left + boxW < q.left - 3 || left > q.left + q.w + 3 || top + boxH < q.top - 2 || top > q.top + q.h + 2));
      const clampL = (l) => Math.max(3, Math.min(l, w - 3 - boxW));
      const clampT = (t) => Math.max(topSafe, Math.min(t, hudTop - boxH));
      const inside = (l, t) => l >= 3 && l + boxW <= w - 3 && t >= topSafe && t + boxH <= hudTop;
      const raw = [
        [e.sx - boxW / 2, e.sy - 12 - boxH, 0],
        [e.sx - boxW / 2, e.sy + 10, 1],
        [e.sx + 14, e.sy - boxH / 2, 2],
        [e.sx - 14 - boxW, e.sy - boxH / 2, 3]
      ];
      let spot = raw.find(([l, t]) => inside(l, t) && !hits(l, t));
      if (!spot && e.prio >= 3) {
        // Important labels (galaxies, canon regions) are nudged back on-screen instead of dropped
        for (const [l, t, k] of raw) { const cl = clampL(l), ct = clampT(t); if (!hits(cl, ct)) { spot = [cl, ct, k]; break; } }
      }
      if (!spot) { el.style.display = "none"; continue; }
      const [left, top, kind] = spot;
      placed.push({ left, top, w: boxW, h: boxH });
      // Position by the label's top-left corner so the drawn box matches the collision box
      el.style.transform = "translate(" + Math.round(left) + "px, " + Math.round(top) + "px)";
      el.style.opacity = String(Math.max(0.5, Math.min(1, 1.3 - e.dist / 420)));
      el.style.borderColor = (state.selected && state.selected.id === e.it.id) ? "#ffffff" : (e.it.kind === "galaxy" && state.level === "reach" ? ownerColor(galaxyOwnerInfo(e.it.id).shares[0][0]) : e.it.color);
      el.dataset.kind = String(kind);
      el.dataset.itemId = e.it.id;
      used++;
      if (used >= (state.level === "region" ? 14 : state.level === "galaxy" ? 16 : 22)) break;
    }
    for (let i = used; i < labelPool.length; i++) labelPool[i].style.display = "none";
  }
  labelsLayer.addEventListener("click", e => {
    const btn = e.target.closest(".map3d-label");
    if (!btn) return;
    const item = state.interactives.find(x => x.id === btn.dataset.itemId);
    if (item) selectItem(item);
  });

  function selectItem(item) {
    const already = state.selected && state.selected.id === item.id;
    if (already) {
      if (item.kind === "galaxy") return enterGalaxy(item.data);
      if (item.kind === "region") return enterRegion(item.data);
      if (item.kind === "system") return enterSystem(item.data);
      if (item.kind === "planet") return enterPlanet(item.data);
    }
    const pos = (item.obj ? item.obj.position : item.pos).clone();
    const td = item.kind === "galaxy" ? 46 : item.kind === "region" ? 34 : item.kind === "system" ? 30 : 22;
    flyTo(pos, Math.max(td, cam.dist * 0.55), cam.theta, Math.min(1.25, Math.max(0.75, cam.phi)), 650);
    openHud(item);
  }

  // ---------- Controls ----------
  const pointers = new Map();
  let dragDist = 0, lastPinch = 0, lastMid = null;
  renderer.domElement.addEventListener("pointerdown", e => {
    renderer.domElement.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, btn: e.button });
    dragDist = 0; cam.fly = null;
    if (pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      lastPinch = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      lastMid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
    }
  });
  function panCamera(dx, dy) {
    const scale = cam.dist * 0.0014;
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
    cam.target.addScaledVector(right, -dx * scale);
    cam.target.addScaledVector(up, dy * scale);
  }
  renderer.domElement.addEventListener("pointermove", e => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    dragDist += Math.hypot(dx, dy);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, btn: prev.btn });
    if (pointers.size === 1) {
      if (e.shiftKey || prev.btn === 2) panCamera(dx, dy);
      else { cam.velTheta = -dx * 0.0068; cam.velPhi = -dy * 0.0068; cam.theta += cam.velTheta; cam.phi += cam.velPhi; }
    } else if (pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      if (lastPinch > 0) cam.dist *= lastPinch / Math.max(10, dist);
      if (lastMid) panCamera(mid.x - lastMid.x, mid.y - lastMid.y);
      lastPinch = dist; lastMid = mid;
    }
  });
  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    const tap = pointers.size === 1 && dragDist < 9;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) { lastPinch = 0; lastMid = null; }
    if (tap) handleCanvasTap(e.clientX, e.clientY);
  }
  renderer.domElement.addEventListener("pointerup", endPointer);
  renderer.domElement.addEventListener("pointercancel", endPointer);
  renderer.domElement.addEventListener("contextmenu", e => e.preventDefault());
  renderer.domElement.addEventListener("wheel", e => { e.preventDefault(); cam.fly = null; cam.dist *= e.deltaY > 0 ? 1.1 : 0.91; }, { passive: false });

  function handleCanvasTap(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    const tx = clientX - rect.left, ty = clientY - rect.top;
    let best = null, bestD = 30;
    for (const it of state.interactives) {
      const p = (it.obj ? it.obj.position : it.pos).clone().project(camera);
      if (p.z >= 1) continue;
      const d = Math.hypot((p.x * 0.5 + 0.5) * rect.width - tx, (-p.y * 0.5 + 0.5) * rect.height - ty);
      if (d < bestD - (it.priority >= 4 ? 6 : 0)) { bestD = d; best = it; }
    }
    if (best) selectItem(best);
  }

  document.getElementById("map-up")?.addEventListener("click", goUpOneLevel);
  document.getElementById("map-home")?.addEventListener("click", goHome);
  document.getElementById("map-zoom-in")?.addEventListener("click", () => { cam.fly = null; cam.dist *= 0.8; });
  document.getElementById("map-zoom-out")?.addEventListener("click", () => { cam.fly = null; cam.dist *= 1.24; });
  document.getElementById("map-hud-close")?.addEventListener("click", () => { hudPanel.classList.add("hidden"); state.selected = null; });
  document.getElementById("map-lore-close")?.addEventListener("click", () => lorePanel.classList.add("hidden"));
  document.getElementById("map-lore-toggle")?.addEventListener("click", () => { hudPanel.classList.add("hidden"); legendPanel?.classList.add("hidden"); lorePanel.classList.toggle("hidden"); });
  document.getElementById("map-legend-toggle")?.addEventListener("click", () => { hudPanel.classList.add("hidden"); lorePanel.classList.add("hidden"); legendPanel?.classList.toggle("hidden"); });
  document.getElementById("map-legend-close")?.addEventListener("click", () => legendPanel?.classList.add("hidden"));
  terrBtn?.addEventListener("click", () => {
    state.showTerritories = !state.showTerritories;
    terrBtn.textContent = state.showTerritories ? "Territories: ON" : "Territories: OFF";
    applyTerritoryHighlight();
  });

  const legendList = document.getElementById("map-legend-list");
  if (legendList) {
    const minors = (D.map3d.minorRealms || []).map(m => ({ id: m.id, short: m.name }));
    const extra = [{ id: "syndicate", short: "Syndicates" }, { id: "independent", short: "Independent" }, { id: "contested", short: "Contested" }];
    const galCount = id => D.galaxies.filter(g => galaxyOwnerInfo(g.id).shares.some(sh => sh[0] === id)).length;
    legendList.innerHTML = D.map3d.powerTerritories.map(pt =>
      '<button type="button" class="legend-chip" data-power="' + pt.id + '"><span class="legend-dot" style="background:' + ownerColor(pt.id) + '"></span><span>' + pt.short + ' · ' + pt.galaxies.length + ' gal.</span></button>'
    ).join("") + minors.concat(extra).map(m =>
      '<button type="button" class="legend-chip legend-chip-minor" data-power="' + m.id + '"><span class="legend-dot" style="background:' + ownerColor(m.id) + '"></span><span>' + m.short + ' · ' + galCount(m.id) + ' gal.</span></button>'
    ).join("");
    legendList.addEventListener("click", e => { const btn = e.target.closest("[data-power]"); if (btn) focusPower(btn.dataset.power); });
  }

  // Political / Natural map mode toggle (political on by default)
  const modeBtn = document.createElement("button");
  modeBtn.type = "button"; modeBtn.className = "hud-btn"; modeBtn.id = "map-mode-toggle";
  modeBtn.textContent = "Map: Political";
  modeBtn.title = "Switch between the political map (galaxies tinted by owner) and the natural view";
  const terrBtnEl = document.getElementById("map-terr-toggle");
  if (terrBtnEl && terrBtnEl.parentNode) terrBtnEl.parentNode.insertBefore(modeBtn, terrBtnEl.nextSibling);
  modeBtn.addEventListener("click", () => {
    state.political = !state.political;
    modeBtn.textContent = state.political ? "Map: Political" : "Map: Natural";
    if (state.level === "reach") { applyPoliticalTint(); applyTerritoryHighlight(); }
    else if (state.level === "galaxy" && state.galaxy) buildGalaxyScene(state.galaxy);
  });

  const jumpSel = document.getElementById("map-seat-jump");
  if (jumpSel) {
    jumpSel.innerHTML = '<option value="">Jump to Power / Galaxy / Capital…</option>';
    const g1 = document.createElement("optgroup"); g1.label = "10 Great Powers (Territory Zoom)";
    D.map3d.powerTerritories.forEach(p => g1.appendChild(new Option("⬡ " + p.name + " (" + p.galaxies.length + ")", "power:" + p.id)));
    jumpSel.appendChild(g1);
    const g2 = document.createElement("optgroup"); g2.label = D.galaxies.length + " Known Reach Galaxies";
    D.galaxies.forEach(g => g2.appendChild(new Option("◈ " + g.name, "galaxy:" + g.id)));
    jumpSel.appendChild(g2);
    const g3 = document.createElement("optgroup"); g3.label = "Capitals, House Seats & HQs";
    (D.seats || []).forEach((s, idx) => g3.appendChild(new Option("👑 " + s.name, "seat:" + idx)));
    jumpSel.appendChild(g3);
    jumpSel.addEventListener("change", () => {
      const val = jumpSel.value;
      if (!val) return;
      const [type, key] = val.split(":");
      if (type === "power") focusPower(key);
      else if (type === "galaxy") { const g = D.galaxies.find(x => x.id === key); if (g) enterGalaxy(g); }
      else if (type === "seat") {
        const seat = D.seats[Number(key)];
        if (seat) {
          const g = D.galaxies.find(x => x.id === seat.path[0]);
          const rg = g && getRegionsForGalaxy(g).find(x => x.id === seat.path[1]);
          const sy = rg && getSystemsForRegion(rg, g).find(x => x.id === seat.path[2]);
          const pl = sy && getPlanetsForSystem(sy).find(x => x.id === seat.path[3]);
          if (g && rg && sy && pl) { state.galaxy = g; state.region = rg; state.system = sy; enterPlanet(pl); }
          else if (g) enterGalaxy(g);
        }
      }
      jumpSel.value = "";
    });
  }

  // ---------- Loop ----------
  function resize() {
    const w = container.clientWidth || 390, h = container.clientHeight || 540;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", () => { if (running) resize(); });

  let running = false, rafId = 0;
  const fps = { frames: 0, last: performance.now(), value: 0 };
  function animate(now) {
    if (!running) { rafId = 0; return; }
    rafId = requestAnimationFrame(animate);
    if (cam.fly) {
      const t = Math.min(1, (now - cam.fly.start) / cam.fly.ms);
      const ease = 1 - Math.pow(1 - t, 3);
      cam.target.lerpVectors(cam.fly.fromTarget, cam.fly.toTarget, ease);
      cam.dist = cam.fly.fromDist + (cam.fly.toDist - cam.fly.fromDist) * ease;
      cam.theta = cam.fly.fromTheta + (cam.fly.toTheta - cam.fly.fromTheta) * ease;
      cam.phi = cam.fly.fromPhi + (cam.fly.toPhi - cam.fly.fromPhi) * ease;
      if (t >= 1) cam.fly = null;
    } else if (pointers.size === 0) {
      cam.theta += cam.velTheta; cam.phi += cam.velPhi;
      cam.velTheta *= 0.91; cam.velPhi *= 0.91;
    }
    bgGroup.rotation.y += 0.00012;
    for (const r of state.rotators) r.obj.rotation.y += r.speed;
    for (const o of state.orbiters) {
      o.phase += o.speed;
      o.mesh.position.set(Math.cos(o.phase) * o.radius, 0, Math.sin(o.phase) * o.radius);
      o.item.pos.copy(o.mesh.position);
    }
    updateCameraTransform();
    renderer.render(scene, camera);
    syncLabels();
    fps.frames++;
    if (now - fps.last > 1000) { fps.value = Math.round(fps.frames * 1000 / (now - fps.last)); fps.frames = 0; fps.last = now; }
  }
  function activate() { if (running) { resize(); return; } running = true; resize(); if (!rafId) rafId = requestAnimationFrame(animate); }
  function deactivate() { running = false; if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
  document.addEventListener("visibilitychange", () => {
    const active = document.getElementById("view-starmap")?.classList.contains("active");
    if (document.hidden) deactivate(); else if (active) activate();
  });

  resize();
  buildReachScene();
  renderBreadcrumbs();
  { const f = reachFit(); cam.target.copy(f.center); cam.dist = f.dist; }
  updateCameraTransform();

  window.VASTRALIS_MAP3D = {
    activate, deactivate, resize, goHome, goUpOneLevel, focusPower, enterGalaxy, enterRegion, enterSystem, enterPlanet,
    getRegionsForGalaxy, getSystemsForRegion, getPlanetsForSystem, getSectorsForPlanet,
    getFps: () => fps.value,
    getState: () => ({ level: state.level, focusedPowerId: state.focusedPowerId, galaxy: state.galaxy?.id, region: state.region?.id, system: state.system?.id, planet: state.planet?.id, dist: cam.dist })
  };
})();
