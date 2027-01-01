// Vastralis 3D Star-Map Engine (Three.js, mobile-first, 5-level drill-down)
(() => {
  const D = window.VASTRALIS;
  if (!D || !D.map3d) return;

  const container = document.getElementById("starmap-3d-wrap");
  const labelsLayer = document.getElementById("starmap-labels");
  const fallbackEl = document.getElementById("map-webgl-fallback");
  if (!container) return;

  if (!window.THREE) {
    if (fallbackEl) fallbackEl.classList.remove("hidden");
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    if (fallbackEl) fallbackEl.classList.remove("hidden");
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x040710, 1);
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  renderer.domElement.style.touchAction = "none";
  container.insertBefore(renderer.domElement, labelsLayer);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x040710, 0.0022);

  const camera = new THREE.PerspectiveCamera(48, 1, 0.5, 900);

  // Soft radial glow texture (no external assets)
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
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }
  const glowTex = makeGlowTexture();

  // Deterministic PRNG for stable procedural uncharted/minor filler
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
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

  const MINOR_PRE = ["Vael", "Korr", "Zyn", "Oris", "Talen", "Sable", "Myr", "Kael", "Nyx", "Cinder", "Dusk", "Aether", "Rift", "Vex", "Sol", "Lira"];
  const MINOR_SUF = ["Drift", "Reach", "Belt", "Halo", "Spire", "Shroud", "Arc", "Rim", "Veil", "Haven", "Gate", "Crossing"];

  function getRegionsForGalaxy(gal) {
    const out = (gal.regions || []).map(r => ({ ...r, uncharted: false }));
    const rng = mulberry32(hashSeed("reg:" + gal.id));
    const targetCount = Math.max(out.length, 4);
    for (let i = out.length; i < targetCount; i++) {
      const name = MINOR_PRE[Math.floor(rng() * MINOR_PRE.length)] + " " + MINOR_SUF[Math.floor(rng() * MINOR_SUF.length)];
      out.push({
        id: gal.id + "-minor-r" + i,
        name,
        leader: "Local Frontier Governor",
        color: gal.color,
        x: 0.2 + rng() * 0.6,
        y: 0.2 + rng() * 0.6,
        uncharted: true,
        desc: "Uncharted / minor frontier region inside " + gal.name + ", sparsely patrolled by local skiff lanes.",
        systems: []
      });
    }
    return out;
  }

  function getSystemsForRegion(reg, gal) {
    const out = (reg.systems || []).map(s => ({ ...s, uncharted: false }));
    const rng = mulberry32(hashSeed("sys:" + reg.id));
    const targetCount = Math.max(out.length, 5);
    for (let i = out.length; i < targetCount; i++) {
      const name = MINOR_PRE[Math.floor(rng() * MINOR_PRE.length)] + "-" + (Math.floor(rng() * 89) + 10);
      out.push({
        id: reg.id + "-minor-s" + i,
        name,
        leader: "System Prefect / Local Baron",
        x: 0.15 + rng() * 0.7,
        y: 0.15 + rng() * 0.7,
        uncharted: true,
        desc: "Uncharted / minor star system in " + reg.name + " (" + gal.name + ") with small mining relays and fold-beacons.",
        planets: []
      });
    }
    return out;
  }

  function getPlanetsForSystem(sys) {
    const out = (sys.planets || []).map(p => ({ ...p, uncharted: false }));
    const rng = mulberry32(hashSeed("pl:" + sys.id));
    const targetCount = Math.max(out.length, 4);
    const types = ["Resource", "Frontier", "Backwater", "Abandoned", "Trade"];
    const grades = ["II", "III", "IV", "V"];
    for (let i = out.length; i < targetCount; i++) {
      const isStation = rng() > 0.68;
      const name = sys.name + (isStation ? " Relay-" + (i + 1) : " " + ["Prime", "II", "III", "IV", "V", "VI"][i % 6]);
      out.push({
        id: sys.id + "-minor-p" + i,
        name,
        type: types[Math.floor(rng() * types.length)],
        R: Math.floor(rng() * 4) + 1,
        M: Math.floor(rng() * 3),
        grade: grades[Math.floor(rng() * grades.length)],
        leader: isStation ? "Station Master" : "Planetary Count / Council",
        uncharted: true,
        isRing: isStation && rng() > 0.5,
        desc: "Uncharted / minor " + (isStation ? "orbital station" : "world") + " orbiting in " + sys.name + ".",
        sectors: []
      });
    }
    return out;
  }

  function getSectorsForPlanet(pl) {
    const out = (pl.sectors || []).map(s => ({ ...s, uncharted: false }));
    const rng = mulberry32(hashSeed("sec:" + pl.id));
    const targetCount = Math.max(out.length, 4);
    const labels = ["Orbital Dockyard", "Lower Undercity", "Flux Refinery Ward", "Skiff Transit Ring", "Outer Spire District", "Quiet Colony Belt"];
    for (let i = out.length; i < targetCount; i++) {
      out.push({
        id: pl.id + "-minor-sec" + i,
        name: "Sector " + (i + 2) + " · " + labels[Math.floor(rng() * labels.length)],
        leader: "Local Sector Baron",
        uncharted: true,
        desc: "Uncharted / minor district on " + pl.name + "."
      });
    }
    return out;
  }

  // Background Deep Space: distant stars + unmapped far galaxies
  const bgGroup = new THREE.Group();
  scene.add(bgGroup);
  {
    const starCount = 1600;
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);
    const rng = mulberry32(9911);
    const palette = [new THREE.Color("#dce9ff"), new THREE.Color("#00f0ff"), new THREE.Color("#ff8ad8"), new THREE.Color("#ffe2a8")];
    for (let i = 0; i < starCount; i++) {
      const r = 170 + rng() * 260;
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(2 * rng() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph);
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      const c = palette[Math.floor(rng() * palette.length)];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    bgGroup.add(new THREE.Points(geo, new THREE.PointsMaterial({
      size: 1.8, map: glowTex, vertexColors: true, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending
    })));

    // Faint distant unmapped galaxies ("the endless beyond")
    const farCount = 55;
    const fPos = new Float32Array(farCount * 3);
    const fCol = new Float32Array(farCount * 3);
    for (let i = 0; i < farCount; i++) {
      const r = 190 + rng() * 190;
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(2 * rng() - 1);
      fPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      fPos[i * 3 + 1] = r * Math.cos(ph);
      fPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      const c = palette[i % palette.length];
      fCol[i * 3] = c.r; fCol[i * 3 + 1] = c.g; fCol[i * 3 + 2] = c.b;
    }
    const fGeo = new THREE.BufferGeometry();
    fGeo.setAttribute("position", new THREE.BufferAttribute(fPos, 3));
    fGeo.setAttribute("color", new THREE.BufferAttribute(fCol, 3));
    bgGroup.add(new THREE.Points(fGeo, new THREE.PointsMaterial({
      size: 10.5, map: glowTex, vertexColors: true, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending
    })));
  }

  // Lighting for 3D planets & rings
  scene.add(new THREE.AmbientLight(0x6b82b0, 0.85));
  const keyLight = new THREE.PointLight(0xffffff, 2.2, 260);
  keyLight.position.set(20, 35, 30);
  scene.add(keyLight);

  // Scene root that gets rebuilt per drill-down level
  const contentGroup = new THREE.Group();
  scene.add(contentGroup);

  function clearGroup(group) {
    while (group.children.length) {
      const ch = group.children[0];
      group.remove(ch);
      ch.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
    }
  }

  // Build a 3D particle galaxy
  function buildParticleGalaxy(meta, seedStr, count = 750) {
    const g = new THREE.Group();
    const rng = mulberry32(hashSeed(seedStr));
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const coreCol = new THREE.Color(meta.core || "#ffffff");
    const armCol = new THREE.Color(meta.arm || "#00f0ff");
    const rad = meta.radius || 10;
    const arms = meta.shape === "barred" ? 2 : meta.shape === "spiral" ? 3 : 1;

    for (let i = 0; i < count; i++) {
      let x = 0, y = 0, z = 0;
      const frac = Math.pow(rng(), 0.78);
      const r = frac * rad;
      if (meta.shape === "elliptical") {
        const th = rng() * Math.PI * 2;
        const ph = Math.acos(2 * rng() - 1);
        x = r * Math.sin(ph) * Math.cos(th);
        y = r * Math.cos(ph) * 0.55;
        z = r * Math.sin(ph) * Math.sin(th) * 0.85;
      } else if (meta.shape === "irregular") {
        const cluster = (i % 4) * 1.57;
        const cx = Math.cos(cluster) * rad * 0.32;
        const cz = Math.sin(cluster) * rad * 0.32;
        const th = rng() * Math.PI * 2;
        const rr = rng() * rad * 0.65;
        x = cx + Math.cos(th) * rr;
        z = cz + Math.sin(th) * rr;
        y = (rng() - 0.5) * rad * 0.34;
      } else {
        const armAngle = ((i % arms) / arms) * Math.PI * 2;
        const spin = frac * (meta.shape === "barred" ? 2.6 : 3.8);
        const scatter = (rng() - 0.5) * (0.55 + frac * 1.3);
        const angle = armAngle + spin + scatter * 0.35;
        if (meta.shape === "barred" && frac < 0.32) {
          x = (rng() - 0.5) * rad * 0.7;
          z = (rng() - 0.5) * rad * 0.18;
        } else {
          x = Math.cos(angle) * r;
          z = Math.sin(angle) * r;
        }
        y = (rng() - 0.5) * (1.2 - frac * 0.85) * 1.8;
      }
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = coreCol.clone().lerp(armCol, Math.min(1, frac * 1.15));
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({
      size: 1.55, map: glowTex, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    g.add(pts);

    // Bright glowing core sprite
    const coreMat = new THREE.SpriteMaterial({ map: glowTex, color: meta.core || "#ffffff", transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    const coreSprite = new THREE.Sprite(coreMat);
    coreSprite.scale.set(rad * 0.72, rad * 0.72, 1);
    g.add(coreSprite);

    g.rotation.set(meta.tilt ? meta.tilt[0] : 0.25, 0, meta.tilt ? meta.tilt[1] : 0.1);
    return g;
  }

  // State
  const state = {
    level: "reach", // reach | galaxy | region | system | planet
    galaxy: null,
    region: null,
    system: null,
    planet: null,
    selected: null,
    focusedPowerId: null,
    showTerritories: true,
    interactives: [], // { id, kind, name, pos: Vector3, color, priority, isCapital, isHazard, data, obj }
    orbiters: [],     // { mesh, radius, speed, phase }
    rotators: [],     // { obj, speed }
    territoryMeshes: [] // { powerId, group }
  };

  // Camera spherical orbit with inertia & fly-to
  const cam = {
    target: new THREE.Vector3(0, 0, 0),
    theta: 0.55,
    phi: 1.12,
    dist: 138,
    velTheta: 0,
    velPhi: 0,
    fly: null
  };

  function updateCameraTransform() {
    cam.phi = Math.max(0.18, Math.min(Math.PI - 0.18, cam.phi));
    cam.dist = Math.max(10, Math.min(260, cam.dist));
    const sinP = Math.sin(cam.phi);
    camera.position.set(
      cam.target.x + cam.dist * sinP * Math.sin(cam.theta),
      cam.target.y + cam.dist * Math.cos(cam.phi),
      cam.target.z + cam.dist * sinP * Math.cos(cam.theta)
    );
    camera.lookAt(cam.target);
  }

  function flyTo(targetVec, dist, theta, phi, ms = 750) {
    cam.velTheta = 0; cam.velPhi = 0;
    cam.fly = {
      start: performance.now(),
      ms,
      fromTarget: cam.target.clone(),
      toTarget: targetVec.clone(),
      fromDist: cam.dist,
      toDist: dist,
      fromTheta: cam.theta,
      toTheta: theta !== undefined ? theta : cam.theta,
      fromPhi: cam.phi,
      toPhi: phi !== undefined ? phi : cam.phi
    };
  }

  // UI DOM refs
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
      if (idx > 0) {
        const sep = document.createElement("span");
        sep.className = "crumb-sep";
        sep.textContent = " › ";
        crumbsEl.appendChild(sep);
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "crumb-btn";
      btn.textContent = p.label;
      btn.addEventListener("click", p.fn);
      crumbsEl.appendChild(btn);
    });
    if (returnBtn) {
      returnBtn.disabled = state.level === "reach" && !state.focusedPowerId;
      returnBtn.style.opacity = returnBtn.disabled ? "0.45" : "1";
    }
  }

  function closeAllOverlays() {
    if (hudPanel) hudPanel.classList.add("hidden");
    if (lorePanel) lorePanel.classList.add("hidden");
    if (legendPanel) legendPanel.classList.add("hidden");
  }

  function openHud(item) {
    state.selected = item;
    if (lorePanel) lorePanel.classList.add("hidden");
    if (legendPanel) legendPanel.classList.add("hidden");
    hudPanel.classList.remove("hidden");

    const d = item.data || {};
    document.getElementById("hud-level-tag").textContent = (item.kind || "OBJECT").toUpperCase() + (d.uncharted ? " // UNCHARTED · MINOR" : " // REGISTRY");
    document.getElementById("hud-title").textContent = (item.isCapital ? "👑 " : item.isHazard ? "⚠ " : "") + item.name;

    const addrParts = [];
    if (state.galaxy && item.kind !== "galaxy" && item.kind !== "power") addrParts.push(state.galaxy.name);
    if (state.region && !["galaxy", "region", "power"].includes(item.kind)) addrParts.push(state.region.name);
    if (state.system && !["galaxy", "region", "system", "power"].includes(item.kind)) addrParts.push(state.system.name);
    if (state.planet && item.kind === "sector") addrParts.push(state.planet.name);
    addrParts.push(item.name);
    document.getElementById("hud-address").textContent = addrParts.join(" › ");

    const badges = [];
    if (d.uncharted) badges.push('<span class="tag tag-mag">Uncharted / Minor</span>');
    if (d.type) badges.push('<span class="tag">' + d.type + '</span>');
    if (d.R !== undefined) badges.push('<span class="tag tag-green">R' + d.R + '</span>');
    if (d.M !== undefined) badges.push('<span class="tag tag-mag">M' + d.M + '</span>');
    if (d.grade) badges.push('<span class="tag tag-amber">Grade ' + d.grade + '</span>');
    if (d.holder) badges.push('<span class="tag">' + d.holder + '</span>');
    if (d.territory) badges.push('<span class="tag tag-amber">' + d.territory + '</span>');
    if (item.isCapital) badges.push('<span class="tag tag-amber">👑 Capital</span>');
    if (item.isHazard) badges.push('<span class="tag tag-mag">⚠ Hazard Zone</span>');
    document.getElementById("hud-badges").innerHTML = badges.join("");

    document.getElementById("hud-desc").textContent = d.desc || d.summary || d.note || d.culture || "Registered location in the Known Reach.";
    const metaLines = [];
    if (d.leader) metaLines.push("Leader: " + d.leader);
    if (d.capital) metaLines.push("Capital: " + d.capital);
    document.getElementById("hud-meta").textContent = metaLines.join(" · ");

    const acts = document.getElementById("hud-actions");
    acts.innerHTML = "";
    if (item.kind === "galaxy" && state.level === "reach") {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn btn-cyan";
      b.textContent = "Enter Galaxy ›";
      b.addEventListener("click", () => enterGalaxy(d));
      acts.appendChild(b);
    } else if (item.kind === "region" && state.level === "galaxy") {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn btn-cyan";
      b.textContent = "Enter Region ›";
      b.addEventListener("click", () => enterRegion(d));
      acts.appendChild(b);
    } else if (item.kind === "system" && state.level === "region") {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn btn-cyan";
      b.textContent = "Enter Star System ›";
      b.addEventListener("click", () => enterSystem(d));
      acts.appendChild(b);
    } else if (item.kind === "planet" && state.level === "system") {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn btn-cyan";
      b.textContent = "Inspect Sectors ›";
      b.addEventListener("click", () => enterPlanet(d));
      acts.appendChild(b);
    } else if (item.kind === "power") {
      (d.galaxies || []).forEach(gid => {
        const g = D.galaxies.find(x => x.id === gid);
        if (!g) return;
        const b = document.createElement("button");
        b.type = "button"; b.className = "btn btn-cyan";
        b.textContent = "Enter " + g.name + " ›";
        b.addEventListener("click", () => enterGalaxy(g));
        acts.appendChild(b);
      });
    }
  }

  // Build Level 0: Known Reach (9 Galaxies + Territory Overlays + Hazards)
  function buildReachScene() {
    clearGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];
    state.territoryMeshes = [];

    const galPosMap = {};
    // 1. Galaxies
    D.galaxies.forEach(gal => {
      const meta = D.map3d.galaxies[gal.id] || { pos: [0, 0, 0], shape: "spiral", radius: 10, core: "#fff", arm: gal.color };
      const pos = new THREE.Vector3(...meta.pos);
      galPosMap[gal.id] = pos;

      const gObj = buildParticleGalaxy(meta, gal.id, 720);
      gObj.position.copy(pos);
      contentGroup.add(gObj);
      state.rotators.push({ obj: gObj, speed: 0.0018 });

      state.interactives.push({
        id: gal.id, kind: "galaxy", name: gal.name, pos, color: gal.color,
        priority: 3, isCapital: true, data: gal, obj: gObj
      });
    });

    // 2. Lattice jump-gate links between galaxies
    const linkMat = new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.24 });
    D.galaxies.forEach(gal => {
      const p1 = galPosMap[gal.id];
      (gal.links || []).forEach(lid => {
        if (gal.id < lid && galPosMap[lid]) {
          const geo = new THREE.BufferGeometry().setFromPoints([p1, galPosMap[lid]]);
          contentGroup.add(new THREE.Line(geo, linkMat.clone()));
        }
      });
    });

    // 3. Great Power 3D Territory Volumes & Multi-Galaxy Bridges
    D.map3d.powerTerritories.forEach(pt => {
      const grp = new THREE.Group();
      const col = new THREE.Color(pt.color);
      const pts = pt.galaxies.map(gid => galPosMap[gid]).filter(Boolean);

      pts.forEach((p, idx) => {
        const meta = D.map3d.galaxies[pt.galaxies[idx]];
        const r = (meta ? meta.radius : 10) * (pt.galaxies.length > 1 ? 1.32 : 1.18);
        const shell = new THREE.Mesh(
          new THREE.IcosahedronGeometry(r, 2),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.075, depthWrite: false, side: THREE.DoubleSide })
        );
        shell.position.copy(p);
        grp.add(shell);

        const wire = new THREE.Mesh(
          new THREE.IcosahedronGeometry(r * 1.01, 1),
          new THREE.MeshBasicMaterial({ color: col, wireframe: true, transparent: true, opacity: 0.18, depthWrite: false })
        );
        wire.position.copy(p);
        grp.add(wire);
      });

      // Connect multi-galaxy territories with glowing corridor arcs
      for (let i = 0; i < pts.length - 1; i++) {
        const mid = pts[i].clone().lerp(pts[i + 1], 0.5);
        mid.y += 4.5;
        const curve = new THREE.QuadraticBezierCurve3(pts[i], mid, pts[i + 1]);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 24, 0.35, 6, false),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.32, depthWrite: false })
        );
        grp.add(tube);
      }

      grp.visible = state.showTerritories;
      contentGroup.add(grp);
      state.territoryMeshes.push({ powerId: pt.id, group: grp });
    });

    // 4. Hazard Markers (The Maw, Graveyard of Stars, The Silent Gate)
    D.map3d.hazards.forEach(hz => {
      const base = galPosMap[hz.galaxy];
      if (!base) return;
      const pos = base.clone().add(new THREE.Vector3(...hz.offset));
      const hGrp = new THREE.Group();
      hGrp.position.copy(pos);
      const col = new THREE.Color(hz.color);

      if (hz.kind === "gate") {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.25, 10, 28), new THREE.MeshBasicMaterial({ color: col }));
        hGrp.add(ring);
        state.rotators.push({ obj: ring, speed: 0.015 });
      } else if (hz.kind === "vortex") {
        const disc = new THREE.Mesh(new THREE.RingGeometry(0.8, 2.8, 24), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }));
        disc.rotation.x = Math.PI / 2.6;
        hGrp.add(disc);
        state.rotators.push({ obj: disc, speed: 0.025 });
      } else {
        const oct = new THREE.Mesh(new THREE.OctahedronGeometry(1.7, 0), new THREE.MeshBasicMaterial({ color: col, wireframe: true }));
        hGrp.add(oct);
        state.rotators.push({ obj: oct, speed: 0.012 });
      }
      contentGroup.add(hGrp);
      state.interactives.push({
        id: hz.id, kind: "hazard", name: hz.name, pos, color: hz.color,
        priority: 4, isHazard: true, data: hz, obj: hGrp
      });
    });

    applyTerritoryHighlight();
  }

  function applyTerritoryHighlight() {
    state.territoryMeshes.forEach(({ powerId, group }) => {
      group.visible = state.showTerritories;
      const active = !state.focusedPowerId || state.focusedPowerId === powerId;
      group.traverse(o => {
        if (!o.material) return;
        if (o.material.wireframe) o.material.opacity = active ? (state.focusedPowerId ? 0.42 : 0.18) : 0.04;
        else o.material.opacity = active ? (state.focusedPowerId ? 0.17 : 0.075) : 0.015;
      });
    });
  }

  // Build Level 1: Galaxy -> Regions
  function buildGalaxyScene(gal) {
    clearGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];

    const meta = D.map3d.galaxies[gal.id] || { shape: "spiral", radius: 34, core: "#fff", arm: gal.color };
    const backdrop = buildParticleGalaxy({ ...meta, radius: 42, tilt: [0, 0] }, gal.id + ":bg", 900);
    backdrop.scale.set(1, 0.35, 1);
    contentGroup.add(backdrop);
    state.rotators.push({ obj: backdrop, speed: 0.0008 });

    const regions = getRegionsForGalaxy(gal);
    regions.forEach((rg, i) => {
      const ang = (i / regions.length) * Math.PI * 2 + 0.4;
      const rad = 14 + (i % 2) * 11;
      const pos = new THREE.Vector3(Math.cos(ang) * rad, ((i % 3) - 1) * 4.5, Math.sin(ang) * rad);
      const col = new THREE.Color(rg.color || gal.color);

      const zone = new THREE.Group();
      zone.position.copy(pos);
      const dome = new THREE.Mesh(
        new THREE.IcosahedronGeometry(rg.uncharted ? 4.4 : 6.2, 2),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: rg.uncharted ? 0.12 : 0.22, depthWrite: false })
      );
      const wire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(rg.uncharted ? 4.5 : 6.3, 1),
        new THREE.MeshBasicMaterial({ color: col, wireframe: true, transparent: true, opacity: rg.uncharted ? 0.25 : 0.48 })
      );
      const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
      core.scale.set(5, 5, 1);
      zone.add(dome, wire, core);
      contentGroup.add(zone);
      state.rotators.push({ obj: wire, speed: 0.004 });

      state.interactives.push({
        id: rg.id, kind: "region", name: rg.name, pos, color: rg.color || gal.color,
        priority: rg.uncharted ? 1 : 3, isCapital: !rg.uncharted && i === 0, data: rg, obj: zone
      });
    });
  }

  // Build Level 2: Region -> Star Systems
  function buildRegionScene(reg, gal) {
    clearGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];

    const systems = getSystemsForRegion(reg, gal);
    const pts = [];
    systems.forEach((sy, i) => {
      const ang = (i / systems.length) * Math.PI * 2;
      const rad = i === 0 ? 0 : 14 + (i % 2) * 9;
      const pos = new THREE.Vector3(Math.cos(ang) * rad, ((i % 3) - 1) * 4, Math.sin(ang) * rad);
      pts.push(pos);

      const sGrp = new THREE.Group();
      sGrp.position.copy(pos);
      const col = new THREE.Color(sy.uncharted ? "#93c5fd" : "#ffb84d");
      const star = new THREE.Mesh(new THREE.SphereGeometry(sy.uncharted ? 1.1 : 1.7, 16, 16), new THREE.MeshBasicMaterial({ color: col }));
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.scale.set(sy.uncharted ? 6 : 9.5, sy.uncharted ? 6 : 9.5, 1);
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.8, 32), new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.35 }));
      ring.rotation.x = Math.PI / 2;
      sGrp.add(star, halo, ring);
      contentGroup.add(sGrp);

      state.interactives.push({
        id: sy.id, kind: "system", name: sy.name, pos, color: sy.uncharted ? "#93c5fd" : "#ffb84d",
        priority: sy.uncharted ? 1 : 3, isCapital: !sy.uncharted && i === 0, data: sy, obj: sGrp
      });
    });

    // Subtle constellation links
    if (pts.length > 1) {
      const lMat = new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.2 });
      for (let i = 1; i < pts.length; i++) {
        contentGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([pts[0], pts[i]]), lMat));
      }
    }
  }

  // Build Level 3: Star System -> Orbiting Planets & Artificial Ring-Worlds
  function buildSystemScene(sys) {
    clearGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];

    // Central star
    const starMesh = new THREE.Mesh(new THREE.SphereGeometry(4.2, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfff0c2 }));
    const starGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb84d, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    starGlow.scale.set(22, 22, 1);
    contentGroup.add(starMesh, starGlow);

    const planets = getPlanetsForSystem(sys);
    planets.forEach((pl, i) => {
      const orbitR = 11 + i * 7.5;
      const phase = i * 1.45 + 0.5;
      const ringGeo = new THREE.RingGeometry(orbitR - 0.08, orbitR + 0.08, 64);
      const orbitLine = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.22 }));
      orbitLine.rotation.x = Math.PI / 2;
      contentGroup.add(orbitLine);

      const isRingWorld = pl.isRing || /Ring|Concordia|Array|Nexus|Station|Bastion/i.test(pl.name);
      const pGrp = new THREE.Group();
      const pCol = new THREE.Color(pl.type === "Black" ? "#ff2a9d" : pl.type === "Core" ? "#00f0ff" : pl.type === "Military" ? "#ff7a3d" : "#7dd3fc");

      if (isRingWorld) {
        const torus = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.35, 12, 32), new THREE.MeshStandardMaterial({ color: pCol, emissive: pCol, emissiveIntensity: 0.45, metalness: 0.7, roughness: 0.25 }));
        torus.rotation.x = Math.PI / 2.6;
        pGrp.add(torus);
      } else {
        const sphere = new THREE.Mesh(new THREE.SphereGeometry(pl.uncharted ? 1.4 : 2.1, 24, 24), new THREE.MeshStandardMaterial({ color: pCol, emissive: pCol, emissiveIntensity: 0.22, roughness: 0.55 }));
        pGrp.add(sphere);
      }
      const pos = new THREE.Vector3(Math.cos(phase) * orbitR, 0, Math.sin(phase) * orbitR);
      pGrp.position.copy(pos);
      contentGroup.add(pGrp);

      const item = {
        id: pl.id, kind: "planet", name: pl.name, pos, color: "#" + pCol.getHexString(),
        priority: pl.uncharted ? 1 : 4, isCapital: pl.type === "Core", data: pl, obj: pGrp
      };
      state.interactives.push(item);
      state.orbiters.push({ item, mesh: pGrp, radius: orbitR, speed: 0.0022 / (1 + i * 0.35), phase });
    });
  }

  // Build Level 4: Planet Globe / Artificial Ring -> Sectors
  function buildPlanetScene(pl) {
    clearGroup(contentGroup);
    state.interactives = [];
    state.orbiters = [];
    state.rotators = [];

    const isRingWorld = pl.isRing || /Ring|Concordia|Array|Nexus/i.test(pl.name);
    const pCol = new THREE.Color(pl.type === "Black" ? "#ff2a9d" : pl.type === "Core" ? "#00f0ff" : "#38f59f");
    const globeGrp = new THREE.Group();

    if (isRingWorld) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(13, 1.6, 18, 64), new THREE.MeshStandardMaterial({ color: 0x0c1a36, emissive: pCol, emissiveIntensity: 0.28, metalness: 0.7, roughness: 0.25 }));
      const wire = new THREE.Mesh(new THREE.TorusGeometry(13.1, 1.68, 10, 36), new THREE.MeshBasicMaterial({ color: pCol, wireframe: true, transparent: true, opacity: 0.32 }));
      globeGrp.add(ring, wire);
      globeGrp.rotation.x = Math.PI / 3.2;
    } else {
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(11, 32, 32), new THREE.MeshStandardMaterial({ color: 0x0c1a36, emissive: pCol, emissiveIntensity: 0.2, roughness: 0.6 }));
      const wire = new THREE.Mesh(new THREE.SphereGeometry(11.15, 20, 14), new THREE.MeshBasicMaterial({ color: pCol, wireframe: true, transparent: true, opacity: 0.26 }));
      globeGrp.add(sphere, wire);
    }
    contentGroup.add(globeGrp);
    state.rotators.push({ obj: globeGrp, speed: 0.0025 });

    const sectors = getSectorsForPlanet(pl);
    sectors.forEach((sc, i) => {
      const ang = (i / sectors.length) * Math.PI * 2;
      const pos = isRingWorld
        ? new THREE.Vector3(Math.cos(ang) * 14.5, Math.sin(ang) * 5.5, Math.sin(ang) * 11)
        : new THREE.Vector3(Math.cos(ang) * 12.6, ((i % 3) - 1) * 4.5, Math.sin(ang) * 12.6);

      const pin = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), new THREE.MeshBasicMaterial({ color: sc.uncharted ? 0x93c5fd : 0xff2a9d }));
      pin.position.copy(pos);
      contentGroup.add(pin);
      state.rotators.push({ obj: pin, speed: 0.02 });

      state.interactives.push({
        id: sc.id, kind: "sector", name: sc.name, pos, color: sc.uncharted ? "#93c5fd" : "#ff2a9d",
        priority: sc.uncharted ? 1 : 4, data: sc, obj: pin
      });
    });
  }

  // Navigation Transitions
  function isPortrait() {
    return (container.clientWidth || 390) < (container.clientHeight || 540) * 0.85;
  }

  function goHome() {
    state.level = "reach";
    state.galaxy = state.region = state.system = state.planet = null;
    state.focusedPowerId = null;
    state.selected = null;
    closeAllOverlays();
    buildReachScene();
    renderBreadcrumbs();
    flyTo(new THREE.Vector3(2, -2, -2), isPortrait() ? 205 : 138, 0.42, 1.12, 750);
  }

  function focusPower(powerId) {
    const pt = D.map3d.powerTerritories.find(p => p.id === powerId);
    const full = D.powers.find(p => p.id === powerId);
    if (!pt) return;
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

    const box = new THREE.Box3();
    pt.galaxies.forEach(gid => {
      const m = D.map3d.galaxies[gid];
      if (m) {
        const v = new THREE.Vector3(...m.pos);
        box.expandByPoint(v.clone().addScalar(m.radius));
        box.expandByPoint(v.clone().addScalar(-m.radius));
      }
    });
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    const mult = isPortrait() ? 1.55 : 1.18;
    const dist = Math.max(54, Math.min(195, size.length() * mult));
    flyTo(center, dist, 0.48, 1.08, 820);
    openHud({ id: pt.id, kind: "power", name: pt.name, isCapital: true, data: { ...full, ...pt } });
  }

  function enterGalaxy(gal) {
    state.level = "galaxy";
    state.galaxy = gal;
    state.region = state.system = state.planet = null;
    state.focusedPowerId = null;
    buildGalaxyScene(gal);
    renderBreadcrumbs();
    flyTo(new THREE.Vector3(0, 0, 0), 66, 0.4, 1.02, 750);
    openHud({ id: gal.id, kind: "galaxy", name: gal.name, isCapital: true, data: gal });
  }

  function enterRegion(reg) {
    state.level = "region";
    state.region = reg;
    state.system = state.planet = null;
    buildRegionScene(reg, state.galaxy);
    renderBreadcrumbs();
    flyTo(new THREE.Vector3(0, 0, 0), 54, 0.55, 1.08, 700);
    openHud({ id: reg.id, kind: "region", name: reg.name, data: reg });
  }

  function enterSystem(sys) {
    state.level = "system";
    state.system = sys;
    state.planet = null;
    buildSystemScene(sys);
    renderBreadcrumbs();
    flyTo(new THREE.Vector3(0, 0, 0), isPortrait() ? 72 : 52, 0.5, 0.92, 700);
    openHud({ id: sys.id, kind: "system", name: sys.name, data: sys });
  }

  function enterPlanet(pl) {
    state.level = "planet";
    state.planet = pl;
    buildPlanetScene(pl);
    renderBreadcrumbs();
    flyTo(new THREE.Vector3(0, 0, 0), 38, 0.4, 1.15, 700);
    openHud({ id: pl.id, kind: "planet", name: pl.name, isCapital: pl.type === "Core", data: pl });
  }

  function goUpOneLevel() {
    if (state.level === "planet") enterSystem(state.system);
    else if (state.level === "system") enterRegion(state.region);
    else if (state.level === "region") enterGalaxy(state.galaxy);
    else goHome();
  }

  // Decluttered 2D Label Projection (zero overlap)
  const labelPool = [];
  function syncLabels() {
    const w = container.clientWidth || 390;
    const h = container.clientHeight || 540;
    const items = state.interactives.map(it => {
      const worldPos = it.obj ? it.obj.position.clone() : it.pos.clone();
      const proj = worldPos.clone().project(camera);
      const dist = camera.position.distanceTo(worldPos);
      const sx = (proj.x * 0.5 + 0.5) * w;
      const sy = (-proj.y * 0.5 + 0.5) * h;
      const prio = (state.selected && state.selected.id === it.id ? 10 : it.priority || 1);
      return { it, sx, sy, z: proj.z, dist, prio };
    }).filter(x => x.z < 1 && x.sx > -40 && x.sx < w + 40 && x.sy > 52 && x.sy < h - 20);

    items.sort((a, b) => b.prio - a.prio || a.dist - b.dist);

    const placed = [];
    let used = 0;
    for (const entry of items) {
      const boxW = Math.min(150, entry.it.name.length * 7.2 + 26);
      const boxH = 22;
      const left = entry.sx - boxW / 2;
      const top = entry.sy - 26;
      const collides = placed.some(b => !(left + boxW < b.left || left > b.left + b.w || top + boxH < b.top || top > b.top + b.h));
      if (collides) continue;
      placed.push({ left, top, w: boxW, h: boxH });

      let el = labelPool[used];
      if (!el) {
        el = document.createElement("button");
        el.type = "button";
        el.className = "map3d-label";
        labelsLayer.appendChild(el);
        labelPool.push(el);
      }
      const prefix = entry.it.isCapital ? "👑 " : entry.it.isHazard ? "⚠ " : "";
      el.textContent = prefix + entry.it.name;
      el.style.display = "block";
      el.style.transform = `translate(${Math.round(entry.sx)}px, ${Math.round(entry.sy - 18)}px) translate(-50%, -100%)`;
      el.style.opacity = String(Math.max(0.45, Math.min(1, 1.25 - entry.dist / 240)));
      el.style.borderColor = (state.selected && state.selected.id === entry.it.id) ? "#ffffff" : entry.it.color;
      el.dataset.itemId = entry.it.id;
      used++;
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
    const pos = item.obj ? item.obj.position.clone() : item.pos.clone();
    if (already) {
      if (item.kind === "galaxy") { enterGalaxy(item.data); return; }
      if (item.kind === "region") { enterRegion(item.data); return; }
      if (item.kind === "system") { enterSystem(item.data); return; }
      if (item.kind === "planet") { enterPlanet(item.data); return; }
    }
    const targetDist = item.kind === "galaxy" ? 42 : item.kind === "region" ? 30 : item.kind === "system" ? 26 : 22;
    flyTo(pos, targetDist, cam.theta, Math.min(1.25, Math.max(0.75, cam.phi)), 650);
    openHud(item);
  }

  // Pointer & Multi-Touch Controls (1-finger orbit, 2-finger pinch + pan, smooth inertia)
  const pointers = new Map();
  let dragDist = 0;
  let lastPinch = 0;
  let lastMid = null;

  renderer.domElement.addEventListener("pointerdown", e => {
    renderer.domElement.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, btn: e.button });
    dragDist = 0;
    cam.fly = null;
    if (pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      lastPinch = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      lastMid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
    }
  });

  renderer.domElement.addEventListener("pointermove", e => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    dragDist += Math.hypot(dx, dy);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, btn: prev.btn });

    if (pointers.size === 1) {
      if (e.shiftKey || prev.btn === 2) {
        panCamera(dx, dy);
      } else {
        cam.velTheta = -dx * 0.0068;
        cam.velPhi = -dy * 0.0068;
        cam.theta += cam.velTheta;
        cam.phi += cam.velPhi;
      }
    } else if (pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      if (lastPinch > 0) cam.dist *= lastPinch / Math.max(10, dist);
      if (lastMid) panCamera(mid.x - lastMid.x, mid.y - lastMid.y);
      lastPinch = dist;
      lastMid = mid;
    }
  });

  function panCamera(dx, dy) {
    const scale = cam.dist * 0.0014;
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
    cam.target.addScaledVector(right, -dx * scale);
    cam.target.addScaledVector(up, dy * scale);
  }

  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    const wasSingleTap = pointers.size === 1 && dragDist < 9;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) { lastPinch = 0; lastMid = null; }
    if (wasSingleTap) handleCanvasTap(e.clientX, e.clientY);
  }
  renderer.domElement.addEventListener("pointerup", endPointer);
  renderer.domElement.addEventListener("pointercancel", endPointer);
  renderer.domElement.addEventListener("contextmenu", e => e.preventDefault());
  renderer.domElement.addEventListener("wheel", e => {
    e.preventDefault();
    cam.fly = null;
    cam.dist *= e.deltaY > 0 ? 1.1 : 0.91;
  }, { passive: false });

  function handleCanvasTap(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    const tx = clientX - rect.left;
    const ty = clientY - rect.top;
    let best = null, bestD = 34;
    for (const it of state.interactives) {
      const p = (it.obj ? it.obj.position.clone() : it.pos.clone()).project(camera);
      if (p.z >= 1) continue;
      const sx = (p.x * 0.5 + 0.5) * rect.width;
      const sy = (-p.y * 0.5 + 0.5) * rect.height;
      const d = Math.hypot(sx - tx, sy - ty);
      if (d < bestD) { bestD = d; best = it; }
    }
    if (best) selectItem(best);
  }

  // Controls Wiring
  document.getElementById("map-up")?.addEventListener("click", goUpOneLevel);
  document.getElementById("map-home")?.addEventListener("click", goHome);
  document.getElementById("map-zoom-in")?.addEventListener("click", () => { cam.fly = null; cam.dist *= 0.8; });
  document.getElementById("map-zoom-out")?.addEventListener("click", () => { cam.fly = null; cam.dist *= 1.24; });
  document.getElementById("map-hud-close")?.addEventListener("click", () => { hudPanel.classList.add("hidden"); state.selected = null; });
  document.getElementById("map-lore-close")?.addEventListener("click", () => lorePanel.classList.add("hidden"));
  document.getElementById("map-lore-toggle")?.addEventListener("click", () => {
    hudPanel.classList.add("hidden");
    legendPanel?.classList.add("hidden");
    lorePanel.classList.toggle("hidden");
  });
  document.getElementById("map-legend-toggle")?.addEventListener("click", () => {
    hudPanel.classList.add("hidden");
    lorePanel.classList.add("hidden");
    legendPanel?.classList.toggle("hidden");
  });
  document.getElementById("map-legend-close")?.addEventListener("click", () => legendPanel?.classList.add("hidden"));

  terrBtn?.addEventListener("click", () => {
    state.showTerritories = !state.showTerritories;
    terrBtn.textContent = state.showTerritories ? "Territories: ON" : "Territories: OFF";
    applyTerritoryHighlight();
  });

  // Populate Legend (tap any power -> fly to its territory!)
  const legendList = document.getElementById("map-legend-list");
  if (legendList) {
    legendList.innerHTML = D.map3d.powerTerritories.map(pt =>
      `<button type="button" class="legend-chip" data-power="${pt.id}"><span class="legend-dot" style="background:${pt.color}"></span><span>${pt.short}</span></button>`
    ).join("");
    legendList.addEventListener("click", e => {
      const btn = e.target.closest("[data-power]");
      if (btn) focusPower(btn.dataset.power);
    });
  }

  // Populate Search / Jump-To dropdown (Powers, Galaxies, Capitals/Seats)
  const jumpSel = document.getElementById("map-seat-jump");
  if (jumpSel) {
    jumpSel.innerHTML = '<option value="">Jump to Power / Galaxy / Capital…</option>';
    const grpP = document.createElement("optgroup"); grpP.label = "10 Great Powers (Territory Zoom)";
    D.map3d.powerTerritories.forEach(p => grpP.appendChild(new Option("⬡ " + p.name, "power:" + p.id)));
    jumpSel.appendChild(grpP);

    const grpG = document.createElement("optgroup"); grpG.label = "9 Known Reach Galaxies";
    D.galaxies.forEach(g => grpG.appendChild(new Option("◈ " + g.name, "galaxy:" + g.id)));
    jumpSel.appendChild(grpG);

    const grpS = document.createElement("optgroup"); grpS.label = "Capitals, House Seats & HQs";
    (D.seats || []).forEach((s, idx) => grpS.appendChild(new Option("👑 " + s.name, "seat:" + idx)));
    jumpSel.appendChild(grpS);

    jumpSel.addEventListener("change", () => {
      const val = jumpSel.value;
      if (!val) return;
      const [type, key] = val.split(":");
      if (type === "power") focusPower(key);
      else if (type === "galaxy") {
        const g = D.galaxies.find(x => x.id === key);
        if (g) enterGalaxy(g);
      } else if (type === "seat") {
        const seat = D.seats[Number(key)];
        if (seat) {
          const g = D.galaxies.find(x => x.id === seat.path[0]);
          const rg = g && getRegionsForGalaxy(g).find(x => x.id === seat.path[1]);
          const sy = rg && getSystemsForRegion(rg, g).find(x => x.id === seat.path[2]);
          const pl = sy && getPlanetsForSystem(sy).find(x => x.id === seat.path[3]);
          if (g && rg && sy && pl) {
            state.galaxy = g; state.region = rg; state.system = sy;
            enterPlanet(pl);
          } else if (g) enterGalaxy(g);
        }
      }
      jumpSel.value = "";
    });
  }

  // Resize & Render Loop (pauses automatically when hidden)
  function resize() {
    const w = container.clientWidth || 390;
    const h = container.clientHeight || 540;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", () => { if (running) resize(); });

  let running = false;
  let rafId = 0;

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
      cam.theta += cam.velTheta;
      cam.phi += cam.velPhi;
      cam.velTheta *= 0.91;
      cam.velPhi *= 0.91;
      if (Math.abs(cam.velTheta) < 0.0001) cam.velTheta = 0;
      if (Math.abs(cam.velPhi) < 0.0001) cam.velPhi = 0;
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
    const active = document.getElementById("view-starmap")?.classList.contains("active");
    if (document.hidden) deactivate();
    else if (active) activate();
  });

  // Initial build
  buildReachScene();
  renderBreadcrumbs();
  if (isPortrait()) { cam.dist = 205; cam.theta = 0.42; }
  updateCameraTransform();

  window.VASTRALIS_MAP3D = {
    activate, deactivate, resize, goHome, goUpOneLevel, focusPower, enterGalaxy, enterRegion, enterSystem, enterPlanet,
    getState: () => ({ level: state.level, focusedPowerId: state.focusedPowerId, galaxy: state.galaxy?.id, region: state.region?.id, system: state.system?.id, planet: state.planet?.id })
  };
})();
