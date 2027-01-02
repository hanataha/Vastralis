import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Vastralis 3D Star-Map Explorer (Rebuilt Clean Architecture)
// Levels: Reach -> Galaxy -> Region -> System -> Planet
// Single scene manager, OrbitControls (iOS Safari touch/pinch), lazy WebP art sprites, proper dispose().

const D = window.VASTRALIS;
const container = document.getElementById("starmap-3d-wrap");
const labelsLayer = document.getElementById("starmap-labels");
const hudPanel = document.getElementById("map-hud-panel");
const lorePanel = document.getElementById("map-lore-panel");
const legendPanel = document.getElementById("map-legend-panel");
const breadcrumbsEl = document.getElementById("map-breadcrumbs");
const fallbackEl = document.getElementById("map-webgl-fallback");

if (!D || !container) {
  console.warn("Vastralis Star-Map: missing data or container.");
} else {
  initStarMap();
}

function initStarMap() {
  // Prevent duplicate canvas if reloaded
  container.querySelectorAll("canvas").forEach(c => c.remove());

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (err) {
    if (fallbackEl) fallbackEl.classList.remove("hidden");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x02040b, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.touchAction = "none";
  renderer.domElement.addEventListener("gesturestart", e => e.preventDefault(), { passive: false });
  renderer.domElement.addEventListener("gesturechange", e => e.preventDefault(), { passive: false });
  container.insertBefore(renderer.domElement, labelsLayer);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.5, 2200);
  camera.position.set(0, 260, 320);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.75;
  controls.screenSpacePanning = true;
  controls.minPolarAngle = 0.14;
  controls.maxPolarAngle = Math.PI - 0.14;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  scene.add(new THREE.AmbientLight(0x8aa4d6, 0.95));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
  keyLight.position.set(80, 140, 100);
  scene.add(keyLight);

  // ---------- Shared Textures & Cache ----------
  const texLoader = new THREE.TextureLoader();
  const texCache = new Map();

  function makeGlowTex() {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.28, "rgba(255,255,255,0.72)");
    g.addColorStop(0.65, "rgba(255,255,255,0.16)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.userData.shared = true;
    return t;
  }
  const glowTex = makeGlowTex();

  function getArtTexture(id) {
    const url = D.map3d.images && D.map3d.images[id];
    if (!url) return null;
    if (texCache.has(url)) return texCache.get(url);
    const t = texLoader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.userData.shared = true;
    texCache.set(url, t);
    return t;
  }

  // Keep the original painted colors; additive blending makes the black background disappear,
  // preserving dark worlds that a brightness mask would erase.
  function makeWorldArtSprite(id, size) {
    const tex = getArtTexture(id);
    if (!tex) return null;
    const dark = id === "vespera-sanctum" || id === "port-nadir";
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, color: new THREE.Color(1, 1, 1).multiplyScalar(dark ? 1.45 : 1),
      transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    sp.scale.set(size, size, 1);
    sp.name = "world-art:" + id;
    sp.renderOrder = 2;
    return sp;
  }

  // Distance needed to fit a given width on portrait phones
  function fitWidthDistance(width, minDist) {
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * Math.max(0.42, camera.aspect || 0.55));
    return Math.max(minDist, (width / 2) / Math.tan(hFov / 2));
  }

  // ---------- Background Starfield ----------
  const bgGroup = new THREE.Group();
  scene.add(bgGroup);
  (function buildStarfield() {
    const count = 900;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const rng = mulberry32(hashSeed("vastralis-bg-v4"));
    const pal = [0x9ec5ff, 0xffffff, 0xffe4b5, 0x80f0ff, 0xe8b4ff];
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const r = 520 + rng() * 680;
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(2 * rng() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph);
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      tmp.setHex(pal[Math.floor(rng() * pal.length)]);
      col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    bgGroup.add(new THREE.Points(geo, new THREE.PointsMaterial({
      size: 2.2, map: glowTex, vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending
    })));
  })();

  const contentGroup = new THREE.Group();
  scene.add(contentGroup);

  // Proper recursive dispose of geometries, materials, and non-shared textures
  function disposeGroup(group) {
    while (group.children.length) {
      const child = group.children[0];
      group.remove(child);
      child.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(m => {
            if (m.map && !m.map.userData?.shared) m.map.dispose();
            m.dispose();
          });
        }
      });
    }
  }

  // ---------- Deterministic PRNG & Naming ----------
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
  const esc = s => String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  const OWNER_SHORT = {
    aurelian: "Aurelian Empire", federation: "Federation", sylvaran: "Sylvaran", vyrm: "Vyrm",
    kessari: "Kessari", lumeris: "Lumeris", karn: "Karn", wildmane: "Wildmane",
    noctis: "Noctis", axiom: "Axiom", "free-marches": "Free Marches", orrun: "Orrun Compact",
    sable: "Sable Concord", veyra: "Veyra", independent: "Independent", contested: "Contested", syndicate: "Syndicates"
  };

  function ownerColor(id) { return (D.map3d.ownerColors && D.map3d.ownerColors[id]) || "#94a3b8"; }
  function ownerName(id) { return (D.map3d.ownerNames && D.map3d.ownerNames[id]) || id || "Independent"; }
  function galaxyOwnerInfo(gid) { return (D.map3d.galaxyOwners && D.map3d.galaxyOwners[gid]) || { shares: [["independent", 1]], canon: {} }; }
  function galMeta(gid) { return D.map3d.galaxies[gid] || { pos: [0, 0, 0], radius: 11, shape: "spiral", core: "#ffffff", arm: "#38bdf8" }; }
  function galPos(gid) { const p = galMeta(gid).pos; return new THREE.Vector3(p[0], p[1], p[2]); }
  function galRadius(gid) { return galMeta(gid).radius || 11; }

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

  // ---------- Procedural Generators (shared with the Place Catalogue via places.js) ----------
  const PL = window.VASTRALIS_PLACES;
  const getRegionsForGalaxy = PL.getRegionsForGalaxy;
  const getSystemsForRegion = PL.getSystemsForRegion;
  const getPlanetsForSystem = PL.getPlanetsForSystem;
  const getSectorsForPlanet = PL.getSectorsForPlanet;

  // ---------- Painted art for procedural places (reusable painted sets, deterministic) ----------
  function getUrlTexture(url) {
    if (!url) return null;
    if (texCache.has(url)) return texCache.get(url);
    const t = texLoader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.userData.shared = true;
    texCache.set(url, t);
    return t;
  }
  function procArt(level, item, parentPlanet) {
    return PL && PL.artFor ? PL.artFor(level, item, parentPlanet) : null;
  }
  function makePaintedSprite(url, size, name) {
    const tex = getUrlTexture(url);
    if (!tex) return null;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, color: 0xffffff, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    sp.scale.set(size, size, 1);
    sp.name = name || "painted-art";
    sp.renderOrder = 2;
    return sp;
  }

  // ---------- State & Tween ----------
  const state = {
    level: "reach",
    galaxy: null, region: null, system: null, planet: null,
    selected: null,
    focusedPowerId: null,
    showTerritories: true,
    political: true,
    interactives: [],
    orbiters: [],
    rotators: [],
    reachSprites: [],
    borderGroups: [],
    corridors: [],
    enclaveMarkers: []
  };

  let flyTween = null;
  controls.addEventListener("start", () => { flyTween = null; });

  function flyTo(targetVec3, dist, azimuth, polar, durationMs = 700) {
    const startTarget = controls.target.clone();
    const startOffset = camera.position.clone().sub(startTarget);
    const startSph = new THREE.Spherical().setFromVector3(startOffset);
    const endTarget = targetVec3.clone();
    const endSph = new THREE.Spherical(
      Math.max(controls.minDistance, Math.min(controls.maxDistance, dist)),
      Math.max(controls.minPolarAngle, Math.min(controls.maxPolarAngle, polar)),
      azimuth
    );
    // Shortest angular path for theta
    let dTheta = endSph.theta - startSph.theta;
    while (dTheta > Math.PI) dTheta -= Math.PI * 2;
    while (dTheta < -Math.PI) dTheta += Math.PI * 2;
    flyTween = { t0: performance.now(), dur: durationMs, startTarget, endTarget, startSph, endSph, dTheta };
  }

  function stepFlyTween(now) {
    if (!flyTween) return;
    const raw = Math.min(1, (now - flyTween.t0) / flyTween.dur);
    const k = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
    controls.target.lerpVectors(flyTween.startTarget, flyTween.endTarget, k);
    const r = flyTween.startSph.radius + (flyTween.endSph.radius - flyTween.startSph.radius) * k;
    const phi = flyTween.startSph.phi + (flyTween.endSph.phi - flyTween.startSph.phi) * k;
    const theta = flyTween.startSph.theta + flyTween.dTheta * k;
    const offset = new THREE.Vector3().setFromSpherical(new THREE.Spherical(r, phi, theta));
    camera.position.copy(controls.target).add(offset);
    if (raw >= 1) flyTween = null;
  }

  function hudCoverFraction() {
    if (!hudPanel || hudPanel.classList.contains("hidden")) return 0;
    return Math.min(0.42, (hudPanel.offsetHeight || 200) / Math.max(300, container.clientHeight || 640));
  }

  function framePoints(items, pad = 1.15, hudBottomFrac = 0) {
    const box = new THREE.Box3();
    items.forEach(({ pos, r = 0 }) => {
      box.expandByPoint(new THREE.Vector3(pos.x - r, pos.y - r, pos.z - r));
      box.expandByPoint(new THREE.Vector3(pos.x + r, pos.y + r, pos.z + r));
    });
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const aspect = Math.max(0.42, camera.aspect || 0.55);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
    const spanX = Math.max(size.x, 30);
    const spanZ = Math.max(size.z, 30);
    const usableV = Math.max(0.42, 1 - hudBottomFrac - 0.14);
    const distV = (spanZ * 0.52) / (Math.tan(vFov / 2) * usableV);
    const distH = (spanX * 0.54) / Math.tan(hFov / 2);
    const dist = Math.max(distV, distH) * pad;
    // Shift target slightly south (+Z) so framed items rise above the bottom HUD
    if (hudBottomFrac > 0.05) center.z += dist * hudBottomFrac * 0.24;
    return { center, dist };
  }

  // ---------- HUD Media (Image or Procedural Orb) ----------
  function renderHudMedia(item) {
    const wrap = document.getElementById("hud-media");
    const img = document.getElementById("hud-img");
    const fb = document.getElementById("hud-img-fallback");
    if (!wrap || !img || !fb) return;

    // Resolve image URL: direct id match, or if power focused, its capital galaxy image
    const imgs = D.map3d.images || {};
    let imgUrl = imgs[item.id] || (item.data && item.data.image);
    if (!imgUrl && item.kind === "power" && item.data && item.data.galaxies && item.data.galaxies.length) {
      // Show the power's capital world when it has art, otherwise its first galaxy
      const seat = (D.seats || []).find(x => x.kind === "Capital" && x.name === item.data.name && x.path);
      const cap = seat && seat.path[3];
      imgUrl = (cap && imgs[cap]) || imgs[item.data.galaxies[0]];
    }
    if (!imgUrl && item.kind === "sector" && state.planet) imgUrl = imgs[state.planet.id];
    if (!imgUrl && ["region", "system", "planet", "sector"].includes(item.kind)) {
      const pa = procArt(item.kind, Object.assign({ id: item.id }, item.data || {}), item.kind === "sector" ? state.planet : null);
      if (pa) imgUrl = pa.url;
    }

    wrap.classList.remove("hidden");
    if (imgUrl) {
      img.src = imgUrl;
      img.alt = item.name;
      img.style.display = "block";
      fb.classList.add("hidden");
    } else {
      img.removeAttribute("src");
      img.style.display = "none";
      const col = item.color || ownerColor(item.data && item.data.owner) || "#38bdf8";
      const kind = (item.data && (item.data.kind || item.data.type)) || item.kind || "World";
      const isRing = /ring|station|dyson|array|gate|bastion|docks/i.test(kind + " " + item.name);
      fb.innerHTML =
        '<div class="hud-orb" style="background:radial-gradient(circle at 32% 30%, #ffffff 0%, ' + col + ' 38%, #070b18 100%);box-shadow:0 0 28px ' + col + '66, inset -16px -14px 26px rgba(0,0,0,0.75)">' +
        (isRing ? '<div class="hud-orb-ring" style="border-color:' + col + '"></div>' : "") +
        '</div><span class="hud-orb-cap">' + esc(kind) + "</span>";
      fb.classList.remove("hidden");
    }
  }

  // ---------- HUD & Breadcrumbs ----------
  function renderBreadcrumbs() {
    if (!breadcrumbsEl) return;
    const parts = [{ label: "Known Reach", fn: goHome }];
    if (state.focusedPowerId && state.level === "reach") {
      const pt = D.map3d.powerTerritories.find(p => p.id === state.focusedPowerId);
      parts.push({ label: pt ? pt.short : ownerName(state.focusedPowerId), fn: () => focusPower(state.focusedPowerId) });
    }
    if (state.galaxy) parts.push({ label: state.galaxy.name, fn: () => enterGalaxy(state.galaxy) });
    if (state.region) parts.push({ label: state.region.name, fn: () => enterRegion(state.region) });
    if (state.system) parts.push({ label: state.system.name, fn: () => enterSystem(state.system) });
    if (state.planet) parts.push({ label: state.planet.name, fn: () => enterPlanet(state.planet) });
    breadcrumbsEl.innerHTML = "";
    parts.forEach((p, idx) => {
      if (idx > 0) { const sep = document.createElement("span"); sep.textContent = " › "; sep.className = "bc-sep"; breadcrumbsEl.appendChild(sep); }
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bc-btn" + (idx === parts.length - 1 ? " is-current" : "");
      b.textContent = p.label;
      b.addEventListener("click", p.fn);
      breadcrumbsEl.appendChild(b);
    });
    const upBtn = document.getElementById("map-up");
    if (upBtn) upBtn.disabled = state.level === "reach" && !state.focusedPowerId;
  }

  function renderHudList(title, rows, onPick) {
    const old = hudPanel.querySelector(".hud-list");
    if (old) old.remove();
    if (!rows.length) return;
    const box = document.createElement("div");
    box.className = "hud-list";
    box.innerHTML = '<div class="hud-list-head">' + esc(title) + ' (' + rows.length + ')</div>' +
      (rows.length > 6 ? '<input type="search" class="hud-list-search" placeholder="Filter ' + esc(title.toLowerCase()) + '…" />' : "") +
      '<div class="hud-list-rows"></div>';
    const listEl = box.querySelector(".hud-list-rows");
    const draw = q => {
      const f = (q || "").trim().toLowerCase();
      listEl.innerHTML = "";
      rows.filter(r => !f || r.label.toLowerCase().includes(f) || (r.sub || "").toLowerCase().includes(f)).slice(0, 60).forEach(r => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "hud-list-row";
        b.innerHTML = '<span class="dot" style="background:' + (r.color || "#38bdf8") + '"></span><span class="lbl">' + esc(r.label) + '</span><span class="sub">' + esc(r.sub || "") + "</span>";
        b.addEventListener("click", () => onPick(r));
        listEl.appendChild(b);
      });
    };
    draw("");
    const inp = box.querySelector(".hud-list-search");
    if (inp) inp.addEventListener("input", () => draw(inp.value));
    hudPanel.appendChild(box);
  }

  function openHud(item) {
    state.selected = item;
    lorePanel?.classList.add("hidden");
    legendPanel?.classList.add("hidden");
    hudPanel.classList.remove("hidden");
    if (item.kind !== "power") hudPanel.classList.remove("power-focus");

    const d = item.data || {};
    document.getElementById("hud-level-tag").textContent = (item.kind || "OBJECT").toUpperCase() + (d.uncharted ? " // MINOR · PROCEDURAL" : " // CANON REGISTRY");
    document.getElementById("hud-title").textContent = (item.isCapital ? "👑 " : item.isLandmark ? "✦ " : item.isHazard ? "⚠ " : "") + (item.data && item.kind === "landmark" ? item.data.name : item.name);
    renderHudMedia(item);

    const addr = [];
    if (item.kind === "landmark" && d.address) {
      addr.push(d.address);
    } else if (item.kind === "power") {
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
    if (d.ownerName && item.kind !== "power") badges.push('<span class="tag" style="color:' + ownerColor(d.owner) + ';border-color:' + ownerColor(d.owner) + '">' + esc(d.ownerName) + "</span>");
    if (d.type) badges.push('<span class="tag">' + esc(d.type) + "</span>");
    if (d.kind && item.kind === "planet") badges.push('<span class="tag">' + esc(d.kind) + "</span>");
    if (d.R !== undefined) badges.push('<span class="tag tag-green">R' + d.R + "</span>");
    if (d.M !== undefined) badges.push('<span class="tag tag-mag">M' + d.M + "</span>");
    if (d.grade) badges.push('<span class="tag tag-amber">Grade ' + esc(d.grade) + "</span>");
    if (item.kind === "galaxy") {
      galaxyOwnerInfo(d.id).shares.forEach(([o, w]) => {
        badges.push('<span class="tag" style="color:' + ownerColor(o) + ';border-color:' + ownerColor(o) + '">' + esc(OWNER_SHORT[o] || ownerName(o)) + " " + Math.round(w * 100) + "%</span>");
      });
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
    const addBtn = (label, fn) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-cyan"; b.textContent = label; b.addEventListener("click", fn); acts.appendChild(b);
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

    const old = hudPanel.querySelector(".hud-list");
    if (old) old.remove();
    if (item.kind === "landmark") {
      addBtn("Open Landmark Dossier ›", () => { location.hash = "#/landmarks/" + encodeURIComponent(d.id); });
      if (d.galaxyId) {
        const g = D.galaxies.find(x => x.id === d.galaxyId);
        if (g) addBtn("Enter " + g.name + " ›", () => enterGalaxy(g));
      }
    }
    if (item.kind === "power") {
      const rows = (d.galaxies || []).map(gid => {
        const g = D.galaxies.find(x => x.id === gid);
        return g ? { label: g.name, sub: "Owned · Tap to enter", color: d.color, g } : null;
      }).filter(Boolean);
      renderHudList("Owned Galaxies", rows, r => enterGalaxy(r.g));
    } else if (item.kind === "galaxy" && state.level === "galaxy") {
      renderHudList("Regions", getRegionsForGalaxy(d).map(rg => ({ label: rg.name, sub: (rg.canon ? "★ " : "") + rg.ownerName, color: rg.color, rg })), r => enterRegion(r.rg));
    } else if (item.kind === "region" && state.level === "region") {
      renderHudList("Star Systems", getSystemsForRegion(d, state.galaxy).map(sy => ({ label: sy.name, sub: (sy.canon ? "★ " : "") + (sy.star || "System"), color: sy.color, sy })), r => enterSystem(r.sy));
    } else if (item.kind === "system" && state.level === "system") {
      renderHudList("Planets & Stations", getPlanetsForSystem(d, state.region).map(pl => ({ label: pl.name, sub: (pl.canon ? "★ " : "") + (pl.kind || pl.type), color: ownerColor(pl.owner), pl })), r => enterPlanet(r.pl));
    } else if (item.kind === "planet" && state.level === "planet") {
      renderHudList("Sectors", getSectorsForPlanet(d).map(sc => ({ label: sc.name, sub: sc.type + " · R" + sc.R + "/M" + sc.M, color: ownerColor(sc.owner), sc })), r => openHud({ id: r.sc.id, kind: "sector", name: r.sc.name, color: r.color, data: r.sc }));
    }
  }

  // ---------- Particle Dust Helper ----------
  function buildDustRing(meta, seedStr, count, radiusScale = 1) {
    const rng = mulberry32(hashSeed(seedStr));
    const rad = (meta.radius || 11) * radiusScale;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color(meta.core || "#ffffff");
    const c2 = new THREE.Color(meta.arm || "#38bdf8");
    const arms = meta.shape === "barred" ? 2 : 3;
    for (let i = 0; i < count; i++) {
      const frac = Math.pow(rng(), 0.72);
      const r = frac * rad;
      const ang = ((i % arms) / arms) * Math.PI * 2 + frac * 3.1 + (rng() - 0.5) * 0.9;
      positions[i * 3] = Math.cos(ang) * r;
      positions[i * 3 + 1] = (rng() - 0.5) * 1.4;
      positions[i * 3 + 2] = Math.sin(ang) * r;
      const c = c1.clone().lerp(c2, Math.min(1, frac * 1.1));
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({
      size: 1.5, map: glowTex, vertexColors: true, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending
    }));
  }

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

  function powerOwns(pt, gid) {
    return pt.galaxies.includes(gid) || (pt.extra || []).includes(gid);
  }

  // ---------- Level 0: Known Reach (20 Galaxies + 3 Hazards) ----------
  function buildReachScene() {
    disposeGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];
    state.reachSprites = [];
    state.borderGroups = [];
    state.corridors = [];
    state.enclaveMarkers = [];

    // 1. Galaxies: real WebP space-art sprite + subtle 3D dust + crisp owner border rings
    D.galaxies.forEach(gal => {
      const meta = galMeta(gal.id);
      const pos = galPos(gal.id);
      const R = galRadius(gal.id);
      const info = galaxyOwnerInfo(gal.id);
      const gRoot = new THREE.Group();
      gRoot.position.copy(pos);

      // Camera-facing space-art sprite (additive blending makes pitch-black edges invisible)
      const artTex = getArtTexture(gal.id);
      const sprMat = new THREE.SpriteMaterial({
        map: artTex || glowTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const sprite = new THREE.Sprite(sprMat);
      sprite.scale.set(R * 2.35, R * 2.35, 1);
      gRoot.add(sprite);

      // Subtle accent dust ring for 3D parallax
      const dust = buildDustRing(meta, gal.id, 85, 0.95);
      dust.rotation.set(0.22, 0, 0.08);
      gRoot.add(dust);
      state.rotators.push({ obj: dust, speed: 0.0014 });

      contentGroup.add(gRoot);
      state.reachSprites.push({ id: gal.id, sprite, dust, owners: info.shares.map(s => s[0]) });

      // Solid high-contrast owner border ring & political sector disc
      const bGrp = new THREE.Group();
      bGrp.position.copy(pos);
      const ringR = R * 1.24;
      const shared = info.shares.length > 1;

      // Dark backing ring for high contrast
      const back = new THREE.Mesh(
        new THREE.TorusGeometry(ringR, 1.45, 8, 56),
        new THREE.MeshBasicMaterial({ color: 0x02050d, transparent: true, opacity: 0.88 })
      );
      back.rotation.x = Math.PI / 2;
      back.userData = { back: true };
      bGrp.add(back);

      let a0 = 0;
      info.shares.forEach(([owner, w]) => {
        const len = Math.PI * 2 * w;
        const col = new THREE.Color(ownerColor(owner));

        // Translucent owner-tinted sector plate (visible in Political mode)
        const plate = new THREE.Mesh(
          new THREE.CircleGeometry(ringR * 0.95, Math.max(10, Math.round(44 * w)), a0, shared ? len : Math.PI * 2),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide })
        );
        plate.rotation.x = -Math.PI / 2;
        plate.position.y = -0.35;
        plate.userData = { owner, plate: true };
        bGrp.add(plate);

        if (owner === "contested") {
          const stripes = 8;
          for (let k = 0; k < stripes; k++) {
            const sl = len / stripes;
            const arc = new THREE.Mesh(
              new THREE.TorusGeometry(ringR, 0.9, 8, 6, sl * 0.88),
              new THREE.MeshBasicMaterial({ color: k % 2 ? 0xf8fafc : 0x334155, transparent: true, opacity: 1 })
            );
            arc.rotation.x = Math.PI / 2;
            arc.rotation.z = a0 + k * sl;
            arc.userData = { owner, border: true };
            bGrp.add(arc);
          }
        } else {
          const arcLen = shared ? Math.max(0.06, len - 0.06) : Math.PI * 2;
          const arc = new THREE.Mesh(
            new THREE.TorusGeometry(ringR, 0.9, 8, Math.max(10, Math.round(64 * w)), arcLen),
            new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 1 })
          );
          arc.rotation.x = Math.PI / 2;
          arc.rotation.z = a0;
          arc.userData = { owner, border: true };
          bGrp.add(arc);

          const halo = new THREE.Mesh(
            new THREE.TorusGeometry(ringR, 2.1, 6, Math.max(10, Math.round(48 * w)), arcLen),
            new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending })
          );
          halo.rotation.x = Math.PI / 2;
          halo.rotation.z = a0;
          halo.userData = { owner, halo: true };
          bGrp.add(halo);
        }
        a0 += len;
      });

      // Crisp white divider spokes between owners in shared galaxies
      if (shared) {
        let b0 = 0;
        info.shares.forEach(([owner, w]) => {
          const spoke = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 0.55, ringR),
            new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })
          );
          spoke.position.set(Math.cos(b0) * ringR * 0.5, 0, -Math.sin(b0) * ringR * 0.5);
          spoke.rotation.y = b0 + Math.PI / 2;
          spoke.userData = { owner, spoke: true };
          bGrp.add(spoke);
          b0 += Math.PI * 2 * w;
        });
      }

      contentGroup.add(bGrp);
      state.borderGroups.push({ gid: gal.id, group: bGrp, owners: info.shares.map(x => x[0]) });

      state.interactives.push({
        id: gal.id, kind: "galaxy", name: gal.name, pos, color: ownerColor(info.shares[0][0]),
        priority: gal.generated ? 3 : 4, isCapital: !gal.generated, data: gal, obj: gRoot
      });
    });

    // 2. Lattice Jump Links
    const linkMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.15 });
    D.galaxies.forEach(gal => (gal.links || []).forEach(lid => {
      if (gal.id < lid && D.map3d.galaxies[lid]) {
        contentGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([galPos(gal.id), galPos(lid)]), linkMat));
      }
    }));

    // 3. Power Corridors (MST) & Enclave Markers
    D.map3d.powerTerritories.forEach(pt => {
      const col = new THREE.Color(ownerColor(pt.id));
      const ids = pt.galaxies.filter(g => D.map3d.galaxies[g]);
      mstEdges(ids).forEach(([a, b]) => {
        const p1 = galPos(a), p2 = galPos(b);
        const mid = p1.clone().lerp(p2, 0.5);
        mid.y += 8 + p1.distanceTo(p2) * 0.05;
        const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 24, 0.65, 6, false),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.5, depthWrite: false })
        );
        contentGroup.add(tube);
        state.corridors.push({ powerId: pt.id, mesh: tube });
      });
      (pt.enclaves || []).forEach(gid => {
        if (!D.map3d.galaxies[gid]) return;
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(galRadius(gid) * 1.42, 0.42, 8, 40),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.65 })
        );
        ring.position.copy(galPos(gid));
        ring.rotation.x = Math.PI / 2;
        contentGroup.add(ring);
        state.enclaveMarkers.push({ powerId: pt.id, mesh: ring });
      });
    });

    // 4. Hazards with real WebP sprites
    (D.map3d.hazards || []).forEach(hz => {
      const pos = new THREE.Vector3(...hz.pos);
      const hGrp = new THREE.Group();
      hGrp.position.copy(pos);
      const col = new THREE.Color(hz.color || "#ff3dbe");
      const artTex = getArtTexture(hz.id);
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({
        map: artTex || glowTex, color: 0xffffff, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      spr.scale.set(17, 17, 1);
      hGrp.add(spr);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(8.5, 0.45, 8, 36),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.75 })
      );
      ring.rotation.x = Math.PI / 2;
      hGrp.add(ring);
      contentGroup.add(hGrp);
      // Priority 2 so hazards never knock out galaxy labels (priority 3-4)
      state.interactives.push({ id: hz.id, kind: "hazard", name: hz.name, pos, color: hz.color, priority: 2, isHazard: true, data: hz, obj: hGrp });
    });

    // 5. Landmarks (Wonders, Megastructures & Neutral Academies)
    const landmarksList = (window.VASTRALIS_LANDMARKS && window.VASTRALIS_LANDMARKS.landmarks) || [];
    landmarksList.forEach(lm => {
      const pos = new THREE.Vector3(...lm.pos);
      const lGrp = new THREE.Group();
      lGrp.position.copy(pos);
      const col = new THREE.Color(lm.color || "#7df9ff");
      const isFeatured = !!lm.featured;

      // Gleaming octahedral beacon diamond
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(isFeatured ? 3.2 : 2.1, 0),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.96 })
      );
      lGrp.add(gem);
      state.rotators.push({ obj: gem, speed: isFeatured ? 0.016 : 0.011 });

      // Crisp orbital beacon ring(s)
      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(isFeatured ? 5.6 : 3.6, isFeatured ? 0.34 : 0.22, 8, 36),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.88 })
      );
      ring1.rotation.x = Math.PI / 2;
      lGrp.add(ring1);

      if (isFeatured) {
        const ring2 = new THREE.Mesh(
          new THREE.TorusGeometry(7.4, 0.24, 8, 40),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72 })
        );
        ring2.rotation.x = Math.PI / 3;
        ring2.rotation.y = Math.PI / 5;
        lGrp.add(ring2);
        state.rotators.push({ obj: ring2, speed: -0.008 });
      }

      contentGroup.add(lGrp);
      state.interactives.push({
        id: lm.id,
        kind: "landmark",
        name: lm.shortName || lm.name,
        pos,
        color: lm.color || "#7df9ff",
        priority: isFeatured ? 3.5 : 2.6,
        isLandmark: true,
        data: lm,
        obj: lGrp
      });
    });

    applyReachStyle();
  }

  function applyReachStyle() {
    const fid = state.focusedPowerId;
    const pol = state.political;

    state.reachSprites.forEach(({ id, sprite, dust, owners }) => {
      const mine = !fid || owners.includes(fid);
      if (pol) {
        const domCol = new THREE.Color(ownerColor(owners[0]));
        sprite.material.color.copy(domCol).lerp(new THREE.Color(0xffffff), 0.48);
        sprite.material.opacity = mine ? 0.96 : 0.16;
        dust.material.opacity = mine ? 0.65 : 0.08;
      } else {
        sprite.material.color.setHex(0xffffff);
        sprite.material.opacity = mine ? 1.0 : 0.18;
        dust.material.opacity = mine ? 0.78 : 0.1;
      }
    });

    state.borderGroups.forEach(({ group, owners }) => {
      group.visible = state.showTerritories;
      const anyMine = !fid || owners.includes(fid);
      group.children.forEach(o => {
        const mine = !fid || o.userData.owner === fid || (o.userData.back && anyMine);
        if (o.userData.plate) {
          o.visible = pol;
          o.material.opacity = !fid ? 0.24 : mine ? 0.42 : 0.02;
        } else if (o.userData.halo) {
          o.material.opacity = !fid ? (pol ? 0.34 : 0.18) : mine ? 0.65 : 0.02;
        } else if (o.userData.back) {
          o.material.opacity = !fid ? 0.88 : mine ? 0.9 : 0.12;
        } else {
          o.material.opacity = !fid ? 1.0 : mine ? 1.0 : 0.07;
        }
      });
    });

    state.corridors.forEach(({ powerId, mesh }) => {
      mesh.visible = state.showTerritories;
      mesh.material.opacity = !fid ? 0.42 : powerId === fid ? 0.92 : 0.03;
    });

    state.enclaveMarkers.forEach(({ powerId, mesh }) => {
      mesh.visible = state.showTerritories && (!fid || fid === powerId);
      mesh.material.opacity = fid === powerId ? 0.95 : 0.45;
    });
  }

  // ---------- Level 1: Galaxy -> Regions ----------
  function buildGalaxyScene(gal) {
    disposeGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];

    const meta = galMeta(gal.id);
    const artTex = getArtTexture(gal.id);
    if (artTex) {
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(118, 118),
        new THREE.MeshBasicMaterial({ map: artTex, transparent: true, opacity: state.political ? 0.42 : 0.82, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      plane.rotation.x = -Math.PI / 2;
      plane.position.y = -2.2;
      contentGroup.add(plane);
      state.rotators.push({ obj: plane, speed: 0.0005 });
    }
    const dust = buildDustRing({ ...meta, radius: 52 }, gal.id + ":bg", 650, 1);
    contentGroup.add(dust);
    state.rotators.push({ obj: dust, speed: 0.0008 });

    const regions = getRegionsForGalaxy(gal);
    regions.forEach(rg => {
      if (rg.canon && D.map3d.images && D.map3d.images[rg.id]) return;
      const art = procArt("region", rg);
      if (!art) return;
      const sp = makePaintedSprite(art.url, rg.canon ? 11 : 8, "region-art:" + rg.id);
      if (sp) { sp.position.set(...rg._pos); contentGroup.add(sp); }
    });
    const ico = new THREE.IcosahedronGeometry(1, 1);
    const zones = new THREE.InstancedMesh(ico, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.46, depthWrite: false }), regions.length);
    const wires = new THREE.InstancedMesh(ico, new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.36 }), regions.length);
    const ringGeo = new THREE.TorusGeometry(1.12, 0.22, 8, 36);
    ringGeo.rotateX(Math.PI / 2);
    const rings = new THREE.InstancedMesh(ringGeo, new THREE.MeshBasicMaterial({ transparent: true, opacity: 1 }), regions.length);
    const darkGeo = new THREE.TorusGeometry(1.12, 0.34, 8, 36);
    darkGeo.rotateX(Math.PI / 2);
    const darkRings = new THREE.InstancedMesh(darkGeo, new THREE.MeshBasicMaterial({ color: 0x02050d, transparent: true, opacity: 0.88 }), regions.length);

    const m = new THREE.Matrix4();
    regions.forEach((rg, i) => {
      const pos = new THREE.Vector3(...rg._pos);
      const s = rg.canon ? 4.8 : 3.4;
      m.makeScale(s, s * 0.65, s).setPosition(pos);
      zones.setMatrixAt(i, m);
      wires.setMatrixAt(i, m);
      const col = new THREE.Color(rg.color);
      zones.setColorAt(i, col);
      wires.setColorAt(i, col);
      m.makeScale(s * 1.05, s * 1.05, s * 1.05).setPosition(pos);
      rings.setMatrixAt(i, m);
      darkRings.setMatrixAt(i, m);
      rings.setColorAt(i, col);
      state.interactives.push({
        id: rg.id, kind: "region", name: rg.name, pos, color: rg.color,
        priority: rg.canon ? 4 : 1, isCapital: rg.canon && i === 0, data: rg
      });
    });
    darkRings.renderOrder = 1;
    rings.renderOrder = 2;
    contentGroup.add(zones, wires, darkRings, rings);
  }

  // ---------- Level 2: Region -> Star Systems ----------
  function buildRegionScene(reg, gal) {
    disposeGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];
    const systems = getSystemsForRegion(reg, gal);
    systems.forEach(sy => {
      if (sy.canon && D.map3d.images && D.map3d.images[sy.id]) return;
      const art = procArt("system", sy);
      if (!art) return;
      const sp = makePaintedSprite(art.url, sy.canon ? 8 : 6, "star-art:" + sy.id);
      if (sp) { sp.position.set(...sy._pos); contentGroup.add(sp); }
    });
    const sph = new THREE.SphereGeometry(1, 12, 10);
    const stars = new THREE.InstancedMesh(sph, new THREE.MeshBasicMaterial(), systems.length);
    const m = new THREE.Matrix4();
    const hPos = new Float32Array(systems.length * 3);
    const hCol = new Float32Array(systems.length * 3);
    const rng = mulberry32(hashSeed("scol:" + reg.id));
    const starPal = [0xfff2cc, 0x99e6ff, 0xffcc88, 0xffffff, 0xff99aa];

    systems.forEach((sy, i) => {
      const pos = new THREE.Vector3(...sy._pos);
      const s = sy.canon ? 1.9 : 1.05;
      m.makeScale(s, s, s).setPosition(pos);
      stars.setMatrixAt(i, m);
      const c = new THREE.Color(sy.canon ? reg.color : pick(rng, starPal));
      stars.setColorAt(i, c);
      hPos[i * 3] = pos.x; hPos[i * 3 + 1] = pos.y; hPos[i * 3 + 2] = pos.z;
      hCol[i * 3] = c.r; hCol[i * 3 + 1] = c.g; hCol[i * 3 + 2] = c.b;
      state.interactives.push({
        id: sy.id, kind: "system", name: sy.name, pos, color: sy.color,
        priority: sy.canon ? 4 : 1, isCapital: sy.canon && i === 0, data: sy
      });
    });
    const hg = new THREE.BufferGeometry();
    hg.setAttribute("position", new THREE.BufferAttribute(hPos, 3));
    hg.setAttribute("color", new THREE.BufferAttribute(hCol, 3));
    const halos = new THREE.Points(hg, new THREE.PointsMaterial({
      size: 9.5, map: glowTex, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    contentGroup.add(stars, halos);
  }

  // ---------- Level 3: Star System -> Planets ----------
  function buildSystemScene(sys, reg) {
    disposeGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];
    const centralArt = procArt("system", sys);
    const centralSprite = centralArt ? makePaintedSprite(centralArt.url, 24, "star-art:" + sys.id) : null;
    if (centralSprite) {
      contentGroup.add(centralSprite);
    } else {
      const starMesh = new THREE.Mesh(new THREE.SphereGeometry(5.2, 24, 18), new THREE.MeshBasicMaterial({ color: 0xfff3cc }));
      const starGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb84d, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false }));
      starGlow.scale.set(28, 28, 1);
      contentGroup.add(starMesh, starGlow);
    }

    const planets = getPlanetsForSystem(sys, reg);
    const rng = mulberry32(hashSeed("sys3d:" + sys.id));
    const typeCols = { Core: 0xffd859, Trade: 0x00f0ff, Military: 0xff5733, Resource: 0x38f59f, Frontier: 0xa855f7, Black: 0xff2a9d, Abandoned: 0x94a3b8 };

    planets.forEach((pl, i) => {
      const orbitR = 13 + i * 7.2;
      const ringPts = [];
      for (let k = 0; k <= 64; k++) { const a = (k / 64) * Math.PI * 2; ringPts.push(new THREE.Vector3(Math.cos(a) * orbitR, 0, Math.sin(a) * orbitR)); }
      contentGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPts), new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: pl.canon ? 0.34 : 0.15 })));

      const ang = i * 1.45 + rng() * 0.9;
      const pos = new THREE.Vector3(Math.cos(ang) * orbitR, 0, Math.sin(ang) * orbitR);
      const pGrp = new THREE.Group();
      pGrp.position.copy(pos);
      const pCol = new THREE.Color(typeCols[pl.type] || 0x7dd3fc);
      const isRing = /ring|station|dyson|array|gate/i.test((pl.kind || "") + " " + pl.name);
      let artSprite = pl.canon ? makeWorldArtSprite(pl.id, 13) : null;
      if (!artSprite) {
        const pa = procArt("planet", pl);
        artSprite = pa ? makePaintedSprite(pa.url, pl.canon ? 13 : 7.2, "planet-art:" + pl.id) : null;
      }
      if (artSprite) {
        pGrp.add(artSprite);
      } else if (isRing) {
        pGrp.add(new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.34, 12, 32), new THREE.MeshStandardMaterial({ color: pCol, emissive: pCol, emissiveIntensity: 0.5, metalness: 0.7, roughness: 0.25 })));
      } else {
        const rad = pl.canon ? 2.4 : 1.4 + rng() * 0.7;
        pGrp.add(new THREE.Mesh(new THREE.SphereGeometry(rad, 20, 16), new THREE.MeshStandardMaterial({ color: pCol, emissive: pCol, emissiveIntensity: 0.32, roughness: 0.45, metalness: 0.25 })));
        if (pl.type === "Core" || rng() < 0.3) {
          const halo = new THREE.Mesh(new THREE.RingGeometry(rad * 1.35, rad * 1.75, 32), new THREE.MeshBasicMaterial({ color: pCol, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
          halo.rotation.x = Math.PI / 2.4;
          pGrp.add(halo);
        }
      }
      contentGroup.add(pGrp);
      const item = { id: pl.id, kind: "planet", name: pl.name, pos, color: "#" + pCol.getHexString(), priority: pl.canon ? 5 : 2, isCapital: pl.type === "Core", data: pl, obj: pGrp };
      state.interactives.push(item);
      state.orbiters.push({ obj: pGrp, item, r: orbitR, angle: ang, speed: 0.0022 / (1 + i * 0.35) });
    });
  }

  // ---------- Level 4: Planet -> Sectors ----------
  function buildPlanetScene(pl) {
    disposeGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];
    const pCol = new THREE.Color(ownerColor(pl.owner));
    const isRing = /ring|station|dyson|array|gate/i.test((pl.kind || "") + " " + pl.name);
    const globe = new THREE.Group();
    let artSprite = makeWorldArtSprite(pl.id, 30);
    if (!artSprite) {
      const pa = procArt("planet", pl);
      artSprite = pa ? makePaintedSprite(pa.url, 32, "planet-art:" + pl.id) : null;
    }
    if (artSprite) {
      // Keep the sprite outside the rotating globe so the painted world stays upright
      contentGroup.add(artSprite);
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(17.2, 0.09, 6, 80), new THREE.MeshBasicMaterial({ color: pCol, transparent: true, opacity: 0.4 }));
      orbit.rotation.x = Math.PI / 2;
      globe.add(orbit);
    } else if (isRing) {
      globe.add(new THREE.Mesh(new THREE.TorusGeometry(13, 1.6, 18, 64), new THREE.MeshStandardMaterial({ color: 0x0c1a36, emissive: pCol, emissiveIntensity: 0.3, metalness: 0.7, roughness: 0.25 })));
      globe.add(new THREE.Mesh(new THREE.TorusGeometry(13.1, 1.68, 10, 36), new THREE.MeshBasicMaterial({ color: pCol, wireframe: true, transparent: true, opacity: 0.32 })));
    } else {
      globe.add(new THREE.Mesh(new THREE.SphereGeometry(12, 32, 24), new THREE.MeshStandardMaterial({ color: 0x0b1630, emissive: pCol, emissiveIntensity: 0.26, roughness: 0.55, metalness: 0.3 })));
      globe.add(new THREE.Mesh(new THREE.SphereGeometry(12.25, 18, 14), new THREE.MeshBasicMaterial({ color: pCol, wireframe: true, transparent: true, opacity: 0.25 })));
    }
    contentGroup.add(globe);
    state.rotators.push({ obj: globe, speed: 0.0024 });

    const sectors = getSectorsForPlanet(pl);
    sectors.forEach((sc, i) => {
      const ang = (i / sectors.length) * Math.PI * 2;
      const lat = isRing ? 0 : ((i % 3) - 1) * 0.42;
      const rad = artSprite ? 17.2 : isRing ? 15.6 : 13.4;
      const pos = new THREE.Vector3(Math.cos(ang) * Math.cos(lat) * rad, Math.sin(lat) * rad, Math.sin(ang) * Math.cos(lat) * rad);
      const pin = new THREE.Mesh(new THREE.OctahedronGeometry(sc.canon ? 0.95 : 0.65, 0), new THREE.MeshBasicMaterial({ color: sc.canon ? 0xffd859 : pCol }));
      pin.position.copy(pos);
      contentGroup.add(pin);
      const sectorArt = procArt("sector", sc, pl);
      if (sectorArt && !sectorArt.painted) {
        const sectorSprite = makePaintedSprite(sectorArt.url, 5.2, "sector-art:" + sc.id);
        if (sectorSprite) {
          sectorSprite.position.copy(pos);
          pin.visible = false;
          contentGroup.add(sectorSprite);
        }
      }
      state.interactives.push({ id: sc.id, kind: "sector", name: sc.name, pos, color: sc.canon ? "#ffd859" : "#" + pCol.getHexString(), priority: sc.canon ? 4 : 2, data: sc, obj: pin });
    });
  }

  // ---------- Level Transitions ----------
  function setLevelLimits(level) {
    const limits = {
      reach:  [50, 920],
      galaxy: [18, 260],
      region: [14, 210],
      system: [12, 240],
      planet: [16, 160]
    }[level] || [20, 400];
    controls.minDistance = limits[0];
    controls.maxDistance = limits[1];
  }

  function goHome() {
    state.level = "reach";
    state.galaxy = state.region = state.system = state.planet = state.selected = null;
    state.focusedPowerId = null;
    hudPanel?.classList.add("hidden");
    hudPanel?.classList.remove("power-focus");
    setLevelLimits("reach");
    buildReachScene();
    renderBreadcrumbs();
    const pts = D.galaxies.map(g => ({ pos: galPos(g.id), r: galRadius(g.id) * 1.45 }));
    const f = framePoints(pts, 1.05, 0);
    flyTo(f.center, f.dist, 0.08, 0.68, 720);
  }

  function goUpOneLevel() {
    hudPanel?.classList.add("hidden");
    hudPanel?.classList.remove("power-focus");
    if (state.level === "planet") return enterSystem(state.system);
    if (state.level === "system") return enterRegion(state.region);
    if (state.level === "region") return enterGalaxy(state.galaxy);
    return goHome();
  }

  function focusPower(powerId) {
    let pt = D.map3d.powerTerritories.find(p => p.id === powerId);
    if (!pt) {
      const owned = D.galaxies.filter(g => galaxyOwnerInfo(g.id).shares.some(sh => sh[0] === powerId)).map(g => g.id);
      if (!owned.length) return;
      pt = { id: powerId, name: ownerName(powerId), short: OWNER_SHORT[powerId] || ownerName(powerId), color: ownerColor(powerId), galaxies: owned, capital: "—", note: ownerName(powerId) + " holds regions in " + owned.length + " galax" + (owned.length === 1 ? "y." : "ies.") };
    }
    if (state.level !== "reach") {
      state.level = "reach";
      state.galaxy = state.region = state.system = state.planet = null;
      setLevelLimits("reach");
      buildReachScene();
    }
    state.focusedPowerId = powerId;
    state.showTerritories = true;
    const terrBtn = document.getElementById("map-terr-toggle");
    if (terrBtn) terrBtn.textContent = "Territories: ON";
    applyReachStyle();
    renderBreadcrumbs();

    const ids = pt.galaxies.concat(pt.enclaves || []).filter(g => D.map3d.galaxies[g]);
    const full = D.powers.find(p => p.id === powerId) || {};
    openHud({ id: pt.id, kind: "power", name: pt.name, isCapital: !!full.id, color: ownerColor(powerId), data: { ...full, ...pt } });
    hudPanel.classList.add("power-focus");

    const f = framePoints(ids.map(g => ({ pos: galPos(g), r: galRadius(g) * 1.65 })), 1.12, hudCoverFraction());
    flyTo(f.center, f.dist, 0.14, 0.72, 780);
  }

  function enterGalaxy(gal) {
    state.level = "galaxy";
    state.galaxy = gal;
    state.region = state.system = state.planet = null;
    state.focusedPowerId = null;
    setLevelLimits("galaxy");
    buildGalaxyScene(gal);
    renderBreadcrumbs();
    openHud({ id: gal.id, kind: "galaxy", name: gal.name, isCapital: !gal.generated, color: ownerColor(galaxyOwnerInfo(gal.id).shares[0][0]), data: gal });
    flyTo(new THREE.Vector3(0, 0, 8), 118, 0.35, 0.76, 750);
  }

  function enterRegion(reg) {
    state.level = "region";
    state.region = reg;
    state.system = state.planet = null;
    setLevelLimits("region");
    buildRegionScene(reg, state.galaxy);
    renderBreadcrumbs();
    openHud({ id: reg.id, kind: "region", name: reg.name, color: reg.color, data: reg });
    flyTo(new THREE.Vector3(0, 0, 4), 88, 0.45, 0.92, 700);
  }

  function enterSystem(sys) {
    state.level = "system";
    state.system = sys;
    state.planet = null;
    setLevelLimits("system");
    buildSystemScene(sys, state.region);
    renderBreadcrumbs();
    openHud({ id: sys.id, kind: "system", name: sys.name, color: sys.color, data: sys });
    const hasArt = getPlanetsForSystem(sys, state.region).some(p => p.canon && D.map3d.images && D.map3d.images[p.id]);
    const sysDist = hasArt ? fitWidthDistance(62, 82) : 82;
    flyTo(new THREE.Vector3(0, 0, 4), sysDist, 0.55, 0.85, 700);
  }

  function enterPlanet(pl) {
    state.level = "planet";
    state.planet = pl;
    setLevelLimits("planet");
    buildPlanetScene(pl);
    renderBreadcrumbs();
    openHud({ id: pl.id, kind: "planet", name: pl.name, isCapital: pl.type === "Core", color: ownerColor(pl.owner), data: pl });
    const plDist = D.map3d.images && D.map3d.images[pl.id] ? fitWidthDistance(36, 42) : fitWidthDistance(30, 42);
    // Lift the world above the info panel while it is open
    const lift = plDist * hudCoverFraction() * 0.28;
    flyTo(new THREE.Vector3(Math.sin(0.4) * lift, 0, Math.cos(0.4) * lift), plDist, 0.4, 1.08, 650);
  }

  // ---------- Labels with Guaranteed Focus Placement & Declutter ----------
  const labelPool = [];

  function labelSubtitle(it) {
    if (it.kind === "galaxy" && state.level === "reach") {
      const shares = galaxyOwnerInfo(it.id).shares;
      return "— " + shares.map(([o]) => OWNER_SHORT[o] || o).join(" / ");
    }
    if (it.kind === "region" && state.level === "galaxy" && it.data && it.data.owner) {
      return "— " + (OWNER_SHORT[it.data.owner] || it.data.owner);
    }
    return "";
  }

  function syncLabels() {
    const w = container.clientWidth || 390;
    const h = container.clientHeight || 560;
    let topSafe = 4;
    const ctl = document.querySelector(".map-topbar");
    if (ctl) {
      const cr = ctl.getBoundingClientRect(), lr = labelsLayer.getBoundingClientRect();
      topSafe = Math.max(4, cr.bottom - lr.top + 4);
    }
    const hudTop = (hudPanel && !hudPanel.classList.contains("hidden")) ? Math.max(topSafe + 40, h - hudPanel.offsetHeight - 6) : h - 4;
    const fid = state.level === "reach" ? state.focusedPowerId : null;
    const focusPt = fid ? D.map3d.powerTerritories.find(p => p.id === fid) : null;

    const items = [];
    for (const it of state.interactives) {
      if (fid) {
        if (it.kind !== "galaxy") continue;
        const owned = focusPt
          ? (powerOwns(focusPt, it.id) || (focusPt.enclaves || []).includes(it.id))
          : galaxyOwnerInfo(it.id).shares.some(sh => sh[0] === fid);
        if (!owned) continue;
      }
      const wp = it.obj ? it.obj.position : it.pos;
      const proj = wp.clone().project(camera);
      if (proj.z >= 1) continue;
      const sx = (proj.x * 0.5 + 0.5) * w;
      const sy = (-proj.y * 0.5 + 0.5) * h;
      if (!fid && (sx < -30 || sx > w + 30 || sy < topSafe - 20 || sy > h + 10)) continue;
      const dist = camera.position.distanceTo(wp);
      let prio = state.selected && state.selected.id === it.id ? 12 : (it.priority || 1);
      if (fid) {
        // Canon owned galaxies of the focused power get highest priority
        const isPrimary = focusPt ? focusPt.galaxies.includes(it.id) : true;
        prio = isPrimary ? 11 : 8;
      }
      items.push({ it, sx, sy, dist, prio });
    }
    items.sort((a, b) => b.prio - a.prio || a.dist - b.dist);

    const placed = [];
    let used = 0;
    const dense = state.level === "galaxy" || state.level === "region";
    const camDist = camera.position.distanceTo(controls.target);

    for (const e of items) {
      if (dense && e.prio < 4 && e.dist > camDist * 1.15) continue;
      let el = labelPool[used];
      if (!el) {
        el = document.createElement("button");
        el.type = "button";
        el.className = "map3d-label";
        labelsLayer.appendChild(el);
        labelPool.push(el);
      }
      const sub = labelSubtitle(e.it);
      const title = (e.it.isCapital ? "👑 " : e.it.isHazard ? "⚠ " : "") + e.it.name;
      if (sub) {
        el.innerHTML = "";
        const t1 = document.createElement("span"); t1.textContent = title;
        const t2 = document.createElement("small"); t2.className = "map3d-sub"; t2.textContent = sub;
        t2.style.color = e.it.kind === "galaxy" ? ownerColor(galaxyOwnerInfo(e.it.id).shares[0][0]) : ownerColor(e.it.data.owner);
        el.appendChild(t1); el.appendChild(t2);
      } else {
        el.textContent = title;
      }
      el.style.display = "flex";
      const boxW = el.offsetWidth || 96;
      const boxH = el.offsetHeight || 22;

      const hits = (l, t) => placed.some(q => !(l + boxW < q.l - 3 || l > q.l + q.w + 3 || t + boxH < q.t - 2 || t > q.t + q.h + 2));
      const clampL = l => Math.max(3, Math.min(l, w - 3 - boxW));
      const clampT = t => Math.max(topSafe, Math.min(t, hudTop - boxH));
      const inside = (l, t) => l >= 3 && l + boxW <= w - 3 && t >= topSafe && t + boxH <= hudTop;

      const raw = [
        [e.sx - boxW / 2, e.sy - 12 - boxH],
        [e.sx - boxW / 2, e.sy + 12],
        [e.sx + 14, e.sy - boxH / 2],
        [e.sx - 14 - boxW, e.sy - boxH / 2],
        [e.sx - boxW / 2, e.sy - 34 - boxH],
        [e.sx - boxW / 2, e.sy + 32],
        [e.sx + 14, e.sy - boxH - 6],
        [e.sx - 14 - boxW, e.sy + 8]
      ];
      let spot = raw.find(([l, t]) => inside(l, t) && !hits(l, t));
      if (!spot && e.prio >= 3) {
        for (const [l, t] of raw) {
          const cl = clampL(l), ct = clampT(t);
          if (!hits(cl, ct)) { spot = [cl, ct]; break; }
        }
      }
      // For focused-power owned galaxies, guarantee placement by vertical stepping if crowded
      if (!spot && fid && e.prio >= 10) {
        const cl = clampL(e.sx - boxW / 2);
        for (let dy = 0; dy <= 160; dy += 18) {
          for (const dir of [-1, 1]) {
            const ct = clampT(e.sy + dir * dy - boxH / 2);
            if (!hits(cl, ct)) { spot = [cl, ct]; break; }
          }
          if (spot) break;
        }
      }
      if (!spot) { el.style.display = "none"; continue; }
      const [left, top] = spot;
      placed.push({ l: left, t: top, w: boxW, h: boxH });
      el.style.transform = "translate(" + Math.round(left) + "px, " + Math.round(top) + "px)";
      el.style.opacity = fid ? "1" : String(Math.max(0.62, Math.min(1, 1.35 - e.dist / 600)));
      el.style.borderColor = (state.selected && state.selected.id === e.it.id) ? "#ffffff" : e.it.color;
      el.dataset.itemId = e.it.id;
      used++;
      if (used >= (fid ? 12 : state.level === "reach" ? 20 : 16)) break;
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
    const curDist = camera.position.distanceTo(controls.target);
    const td = item.kind === "galaxy" ? 95 : item.kind === "region" ? 42 : item.kind === "system" ? 36 : 26;
    const curSph = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    flyTo(pos, Math.min(curDist, Math.max(td, curDist * 0.65)), curSph.theta, Math.min(1.2, Math.max(0.55, curSph.phi)), 620);
    openHud(item);
  }

  // ---------- Clean Single-Finger Tap Detection (Works Alongside OrbitControls) ----------
  let tapStart = null;
  const activePointers = new Set();
  renderer.domElement.addEventListener("pointerdown", e => {
    activePointers.add(e.pointerId);
    if (activePointers.size === 1) tapStart = { x: e.clientX, y: e.clientY, t: performance.now(), multi: false };
    else if (tapStart) tapStart.multi = true;
  });
  renderer.domElement.addEventListener("pointerup", e => {
    activePointers.delete(e.pointerId);
    if (tapStart && !tapStart.multi && activePointers.size === 0) {
      const moved = Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y);
      if (moved < 10 && performance.now() - tapStart.t < 380) handleCanvasTap(e.clientX, e.clientY);
    }
    if (activePointers.size === 0) tapStart = null;
  });
  renderer.domElement.addEventListener("pointercancel", e => {
    activePointers.delete(e.pointerId);
    if (activePointers.size === 0) tapStart = null;
  });

  function handleCanvasTap(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    const tx = clientX - rect.left, ty = clientY - rect.top;
    let best = null, bestD = 38;
    for (const it of state.interactives) {
      const p = (it.obj ? it.obj.position : it.pos).clone().project(camera);
      if (p.z >= 1) continue;
      const d = Math.hypot((p.x * 0.5 + 0.5) * rect.width - tx, (-p.y * 0.5 + 0.5) * rect.height - ty);
      if (d < bestD - (it.priority >= 4 ? 5 : 0)) { bestD = d; best = it; }
    }
    if (best) selectItem(best);
  }

  // ---------- UI Controls Wiring ----------
  document.getElementById("map-up")?.addEventListener("click", goUpOneLevel);
  document.getElementById("map-home")?.addEventListener("click", goHome);
  document.getElementById("map-zoom-in")?.addEventListener("click", () => {
    flyTween = null;
    const off = camera.position.clone().sub(controls.target).multiplyScalar(0.78);
    if (off.length() >= controls.minDistance) camera.position.copy(controls.target).add(off);
  });
  document.getElementById("map-zoom-out")?.addEventListener("click", () => {
    flyTween = null;
    const off = camera.position.clone().sub(controls.target).multiplyScalar(1.26);
    if (off.length() <= controls.maxDistance) camera.position.copy(controls.target).add(off);
  });
  document.getElementById("map-hud-close")?.addEventListener("click", () => {
    hudPanel.classList.add("hidden");
    hudPanel.classList.remove("power-focus");
    state.selected = null;
  });
  document.getElementById("map-lore-close")?.addEventListener("click", () => lorePanel?.classList.add("hidden"));
  document.getElementById("map-legend-close")?.addEventListener("click", () => legendPanel?.classList.add("hidden"));
  document.getElementById("map-lore-toggle")?.addEventListener("click", () => {
    hudPanel?.classList.add("hidden"); legendPanel?.classList.add("hidden"); lorePanel?.classList.toggle("hidden");
  });
  document.getElementById("map-legend-toggle")?.addEventListener("click", () => {
    hudPanel?.classList.add("hidden"); lorePanel?.classList.add("hidden"); legendPanel?.classList.toggle("hidden");
  });

  const terrBtn = document.getElementById("map-terr-toggle");
  terrBtn?.addEventListener("click", () => {
    state.showTerritories = !state.showTerritories;
    terrBtn.textContent = state.showTerritories ? "Territories: ON" : "Territories: OFF";
    if (state.level === "reach") applyReachStyle();
  });

  const modeBtn = document.getElementById("map-mode-toggle");
  modeBtn?.addEventListener("click", () => {
    state.political = !state.political;
    modeBtn.textContent = state.political ? "Map: Political" : "Map: Natural";
    if (state.level === "reach") applyReachStyle();
    else if (state.level === "galaxy" && state.galaxy) buildGalaxyScene(state.galaxy);
  });

  // Legend chips
  const legendList = document.getElementById("map-legend-list");
  if (legendList) {
    const galCount = id => D.galaxies.filter(g => galaxyOwnerInfo(g.id).shares.some(sh => sh[0] === id)).length;
    const minors = [
      { id: "free-marches", short: "Free Marches" },
      { id: "orrun", short: "Orrun Compact" },
      { id: "sable", short: "Sable Concord" },
      { id: "veyra", short: "Veyra" },
      { id: "syndicate", short: "Syndicates" },
      { id: "independent", short: "Independent" },
      { id: "contested", short: "Contested" }
    ];
    legendList.innerHTML = D.map3d.powerTerritories.map(pt =>
      '<button type="button" class="legend-chip" data-power="' + pt.id + '"><span class="legend-dot" style="background:' + ownerColor(pt.id) + '"></span><span>' + pt.short + " · " + pt.galaxies.length + " gal.</span></button>"
    ).join("") + minors.map(m =>
      '<button type="button" class="legend-chip legend-chip-minor" data-power="' + m.id + '"><span class="legend-dot" style="background:' + ownerColor(m.id) + '"></span><span>' + m.short + " · " + galCount(m.id) + " gal.</span></button>"
    ).join("");
    legendList.addEventListener("click", e => {
      const btn = e.target.closest("[data-power]");
      if (btn) focusPower(btn.dataset.power);
    });
  }

  // Quick-jump dropdown
  const jumpSel = document.getElementById("map-seat-jump");
  if (jumpSel) {
    jumpSel.innerHTML = '<option value="">Jump to Power / Galaxy / Capital…</option>';
    const g1 = document.createElement("optgroup"); g1.label = "10 Great Powers";
    D.map3d.powerTerritories.forEach(p => g1.appendChild(new Option("⬡ " + p.name + " (" + p.galaxies.length + ")", "power:" + p.id)));
    jumpSel.appendChild(g1);
    const g2 = document.createElement("optgroup"); g2.label = D.galaxies.length + " Known Reach Galaxies";
    D.galaxies.forEach(g => g2.appendChild(new Option("✦ " + g.name, "gal:" + g.id)));
    jumpSel.appendChild(g2);
    const g3 = document.createElement("optgroup"); g3.label = "Canon Capitals & Landmarks";
    D.galaxies.forEach(g => (g.regions || []).forEach(r => (r.systems || []).forEach(sy => (sy.planets || []).forEach(pl => {
      g3.appendChild(new Option("👑 " + pl.name + " (" + g.name + ")", "pl:" + g.id + "/" + r.id + "/" + sy.id + "/" + pl.id));
    }))));
    jumpSel.appendChild(g3);
    jumpSel.addEventListener("change", () => {
      const v = jumpSel.value;
      if (!v) return;
      jumpSel.value = "";
      if (v.startsWith("power:")) return focusPower(v.slice(6));
      if (v.startsWith("gal:")) { const g = D.galaxies.find(x => x.id === v.slice(4)); if (g) enterGalaxy(g); return; }
      if (v.startsWith("pl:")) {
        const [gid, rid, sid, pid] = v.slice(3).split("/");
        const g = D.galaxies.find(x => x.id === gid);
        if (!g) return;
        state.galaxy = g;
        const r = getRegionsForGalaxy(g).find(x => x.id === rid);
        if (!r) return;
        state.region = r;
        const sy = getSystemsForRegion(r, g).find(x => x.id === sid);
        if (!sy) return;
        state.system = sy;
        const pl = getPlanetsForSystem(sy, r).find(x => x.id === pid);
        if (pl) enterPlanet(pl);
      }
    });
  }

  // ---------- Resize & Animation Loop ----------
  function resize() {
    const w = container.clientWidth || window.innerWidth || 390;
    const h = container.clientHeight || 560;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", resize);

  let running = false, rafId = 0, fps = 60, frameCount = 0, fpsTime = performance.now(), labelTick = 0;

  function animate(now) {
    if (!running) return;
    rafId = requestAnimationFrame(animate);
    stepFlyTween(now);
    controls.update();
    state.rotators.forEach(r => { r.obj.rotation.y += r.speed; });
    state.orbiters.forEach(o => {
      o.angle += o.speed;
      o.obj.position.set(Math.cos(o.angle) * o.r, 0, Math.sin(o.angle) * o.r);
      o.item.pos.copy(o.obj.position);
    });
    renderer.render(scene, camera);
    if (++labelTick % 2 === 0) syncLabels();
    frameCount++;
    if (now - fpsTime >= 1000) {
      fps = Math.round((frameCount * 1000) / (now - fpsTime));
      frameCount = 0;
      fpsTime = now;
    }
  }

  function activate() {
    if (running) { resize(); return; }
    running = true;
    resize();
    if (!rafId) rafId = requestAnimationFrame(animate);
  }
  function deactivate() {
    running = false;
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }
  document.addEventListener("visibilitychange", () => {
    const onMap = (location.hash || "").startsWith("#/starmap");
    if (document.hidden) deactivate();
    else if (onMap) activate();
  });

  // Initial Reach build
  resize();
  goHome();

  window.VASTRALIS_MAP3D = {
    activate, deactivate, resize, goHome, goUpOneLevel, focusPower,
    enterGalaxy, enterRegion, enterSystem, enterPlanet,
    generators: { getRegionsForGalaxy, getSystemsForRegion, getPlanetsForSystem, getSectorsForPlanet },
    getFps: () => fps,
    getState: () => ({
      level: state.level,
      focusedPowerId: state.focusedPowerId,
      political: state.political,
      galaxy: state.galaxy?.id || null,
      region: state.region?.id || null,
      system: state.system?.id || null,
      planet: state.planet?.id || null,
      dist: camera.position.distanceTo(controls.target)
    })
  };

  // Deep link from the Place Catalogue: #/starmap/at/<galaxy>/<region>/<system>/<planet>/<sector>
  function openFromHash() {
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    if (parts[0] !== "starmap") return;
    if (parts[1] === "landmark" && parts[2]) {
      const lid = decodeURIComponent(parts[2]);
      goHome();
      const lmItem = state.interactives.find(x => x.kind === "landmark" && x.id === lid);
      if (lmItem) {
        const p = lmItem.pos;
        if (typeof flyTo === "function") flyTo(new THREE.Vector3(p.x + 28, p.y + 22, p.z + 36), p);
        else { controls.target.copy(p); camera.position.set(p.x + 28, p.y + 22, p.z + 36); }
        openHud(lmItem);
      }
      return;
    }
    if (parts[1] !== "at") return;
    const ids = parts.slice(2).map(decodeURIComponent);
    const g = D.galaxies.find(x => x.id === ids[0]);
    if (!g) return;
    if (ids.length === 1) return enterGalaxy(g);
    state.galaxy = g;
    const r = getRegionsForGalaxy(g).find(x => x.id === ids[1]);
    if (!r) return enterGalaxy(g);
    if (ids.length === 2) return enterRegion(r);
    state.region = r;
    const sy = getSystemsForRegion(r, g).find(x => x.id === ids[2]);
    if (!sy) return enterRegion(r);
    if (ids.length === 3) return enterSystem(sy);
    state.system = sy;
    const pl = getPlanetsForSystem(sy, r).find(x => x.id === ids[3]);
    if (!pl) return enterSystem(sy);
    enterPlanet(pl);
    if (ids.length >= 5) {
      const sc = getSectorsForPlanet(pl).find(x => x.id === ids[4]);
      if (sc) openHud({ id: sc.id, kind: "sector", name: sc.name, color: ownerColor(sc.owner), data: sc });
    }
  }
  window.addEventListener("hashchange", () => setTimeout(openFromHash, 0));
  setTimeout(openFromHash, 0);

  if ((location.hash || "").startsWith("#/starmap")) activate();
}
