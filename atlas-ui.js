// Vastralis — Place Catalogue (#/atlas): galaxies › regions › systems › planets › sectors
(function () {
  "use strict";
  const D = window.VASTRALIS;
  const PL = window.VASTRALIS_PLACES;
  const root = document.getElementById("atlas-root");
  if (!D || !PL || !root) return;
  const O = window.VASTRALIS_ORGS || { orgs: [], powers: [], families: [] };
  const SH = window.VASTRALIS_SHIPS || { models: [] };

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LEVELS = ["galaxy", "region", "system", "planet", "sector"];
  const LEVEL_LABEL = { galaxy: "Galaxy", region: "Region", system: "Star System", planet: "Planet / Station", sector: "Sector" };
  const LEVEL_PLURAL = { galaxy: "Galaxies", region: "Regions", system: "Star Systems", planet: "Planets & Stations", sector: "Sectors" };
  const PAGE = 30;

  // ---------- Owners & emblems ----------
  const powerById = Object.fromEntries((O.powers || []).map(p => [p.id, p]));
  const GREAT = ["aurelian", "federation", "sylvaran", "vyrm", "kessari", "lumeris", "karn", "wildmane", "noctis", "axiom"];
  function ownerEmblem(owner) {
    if (GREAT.includes(owner)) return "assets/emblems/" + owner + ".webp";
    return null;
  }
  function ownerHref(owner) {
    if (GREAT.includes(owner)) return "#/powers";
    return null;
  }
  function ownerChip(owner, label) {
    if (!owner) return "";
    const col = PL.ownerColor(owner);
    const em = ownerEmblem(owner);
    const name = label || PL.ownerName(owner);
    const inner = (em ? '<img src="' + em + '" alt="' + esc(name) + ' emblem" loading="lazy" />' : '<span class="atlas-dot" style="background:' + col + '"></span>') + "<span>" + esc(name) + "</span>";
    const href = ownerHref(owner);
    return href ? '<a class="atlas-owner" style="--oc:' + col + '" href="' + href + '">' + inner + "</a>"
      : '<span class="atlas-owner" style="--oc:' + col + '">' + inner + "</span>";
  }

  // ---------- Seats (capitals, house seats, HQ) ----------
  const seatByPath = {};
  (D.seats || []).forEach(s => { if (s.path) seatByPath[s.path.join("/")] = s; });
  function seatFor(path) {
    // seat matches if the seat path is a prefix of this path or equal, and the seat's deepest node is this node
    const key = path.join("/");
    return seatByPath[key] || null;
  }
  function seatUnder(path) {
    const key = path.join("/");
    return (D.seats || []).filter(s => s.path && (s.path.join("/") === key || s.path.join("/").startsWith(key + "/")));
  }

  // ---------- Node resolution ----------
  function galaxyById(id) { return D.galaxies.find(g => g.id === id) || null; }

  // path: [gid, rid?, sid?, pid?, scid?] -> node chain
  function resolve(path) {
    const chain = [];
    const g = galaxyById(path[0]);
    if (!g) return null;
    const info = PL.galaxyOwnerInfo(g.id);
    chain.push({ level: "galaxy", data: g, path: [g.id], owner: info.shares[0][0] });
    if (path.length < 2) return chain;
    const r = PL.getRegionsForGalaxy(g).find(x => x.id === path[1]);
    if (!r) return null;
    chain.push({ level: "region", data: r, path: [g.id, r.id], owner: r.owner });
    if (path.length < 3) return chain;
    const s = PL.getSystemsForRegion(r, g).find(x => x.id === path[2]);
    if (!s) return null;
    chain.push({ level: "system", data: s, path: [g.id, r.id, s.id], owner: s.owner });
    if (path.length < 4) return chain;
    const p = PL.getPlanetsForSystem(s, r).find(x => x.id === path[3]);
    if (!p) return null;
    chain.push({ level: "planet", data: p, path: [g.id, r.id, s.id, p.id], owner: p.owner });
    if (path.length < 5) return chain;
    const sc = PL.getSectorsForPlanet(p).find(x => x.id === path[4]);
    if (!sc) return null;
    chain.push({ level: "sector", data: sc, path: [g.id, r.id, s.id, p.id, sc.id], owner: sc.owner });
    return chain;
  }

  function childrenOf(chain) {
    const node = chain[chain.length - 1];
    const d = node.data;
    if (node.level === "galaxy") return PL.getRegionsForGalaxy(d).map(r => ({ level: "region", data: r, path: node.path.concat(r.id), owner: r.owner }));
    if (node.level === "region") return PL.getSystemsForRegion(d, chain[0].data).map(s => ({ level: "system", data: s, path: node.path.concat(s.id), owner: s.owner }));
    if (node.level === "system") return PL.getPlanetsForSystem(d, chain[1].data).map(p => ({ level: "planet", data: p, path: node.path.concat(p.id), owner: p.owner }));
    if (node.level === "planet") return PL.getSectorsForPlanet(d).map(sc => ({ level: "sector", data: sc, path: node.path.concat(sc.id), owner: sc.owner }));
    return [];
  }

  function galaxyChildren() {
    return D.galaxies.map(g => ({ level: "galaxy", data: g, path: [g.id], owner: PL.galaxyOwnerInfo(g.id).shares[0][0] }));
  }

  function artOf(n, chain) {
    const parentPlanet = n.level === "sector" ? (chain ? chain[3] && chain[3].data : null) : null;
    return PL.artFor(n.level, n.data, parentPlanet) || (n.level === "galaxy" ? null : null);
  }

  function hrefOf(n) { return "#/atlas/" + n.path.map(encodeURIComponent).join("/"); }
  function mapHref(n) {
    if (n.level === "galaxy") return "#/starmap/at/" + n.path.join("/");
    return "#/starmap/at/" + n.path.join("/");
  }

  function addressOf(chain) { return chain.map(c => c.data.name).join(" › "); }

  // ---------- Flat index for search (galaxies, regions, systems, planets) ----------
  let index = null;
  function buildIndex() {
    if (index) return index;
    index = [];
    for (const g of D.galaxies) {
      const gi = PL.galaxyOwnerInfo(g.id);
      index.push({ level: "galaxy", data: g, path: [g.id], owner: gi.shares[0][0], owners: gi.shares.map(s => s[0]), name: g.name, lname: g.name.toLowerCase(), type: null, grade: null, R: null, canon: !g.generated, capital: (D.seats || []).some(s => s.kind === "Capital" && s.path && s.path[0] === g.id) });
      for (const r of PL.getRegionsForGalaxy(g)) {
        const rp = [g.id, r.id];
        index.push(mk("region", r, rp));
        for (const s of PL.getSystemsForRegion(r, g)) {
          const sp = rp.concat(s.id);
          index.push(mk("system", s, sp));
          for (const p of PL.getPlanetsForSystem(s, r)) {
            index.push(mk("planet", p, sp.concat(p.id)));
          }
        }
      }
    }
    return index;
  }
  function mk(level, d, path) {
    return { level, data: d, path, owner: d.owner, owners: [d.owner], name: d.name, lname: d.name.toLowerCase(), type: d.type || null, kind: d.kind || null, grade: d.grade || null, R: d.R, M: d.M, canon: !!d.canon, capital: !!seatFor(path) };
  }

  // ---------- State ----------
  const state = { q: "", owner: "all", type: "all", grade: "all", rank: "all", flag: "all", sort: "default", level: "all", shown: PAGE, path: [] };

  function typeOptions() {
    return PL.PLACE_TYPES;
  }

  function applyFilters(list) {
    const q = state.q.trim().toLowerCase();
    let out = list.filter(n => {
      if (state.level !== "all" && n.level !== state.level) return false;
      if (state.owner !== "all" && !(n.owners || [n.owner]).includes(state.owner)) return false;
      if (state.type !== "all") {
        if (state.type.startsWith("kind:")) { if (n.kind !== state.type.slice(5)) return false; }
        else if (n.type !== state.type) return false;
      }
      if (state.grade !== "all" && n.grade !== state.grade) return false;
      if (state.rank !== "all" && String(n.R) !== state.rank) return false;
      if (state.flag === "canon" && !n.canon) return false;
      if (state.flag === "capital" && !n.capital) return false;
      if (state.flag === "procedural" && n.canon) return false;
      if (q && !(n.lname.includes(q) || (n.data.leader || "").toLowerCase().includes(q) || (n.data.feature || "").toLowerCase().includes(q) || (n.kind || "").toLowerCase().includes(q))) return false;
      return true;
    });
    const gi = g => PL.GRADES.indexOf(g || "");
    if (state.sort === "name") out = out.slice().sort((a, b) => a.name.localeCompare(b.name));
    else if (state.sort === "grade") out = out.slice().sort((a, b) => gi(b.grade) - gi(a.grade) || a.name.localeCompare(b.name));
    else if (state.sort === "rank") out = out.slice().sort((a, b) => (b.R || 0) - (a.R || 0) || a.name.localeCompare(b.name));
    else if (state.sort === "owner") out = out.slice().sort((a, b) => PL.ownerName(a.owner).localeCompare(PL.ownerName(b.owner)) || a.name.localeCompare(b.name));
    else if (state.sort === "canon") out = out.slice().sort((a, b) => (b.canon - a.canon) || (b.capital - a.capital) || a.name.localeCompare(b.name));
    return out;
  }

  function filtersActive() {
    return !!(state.q.trim() || state.owner !== "all" || state.type !== "all" || state.grade !== "all" || state.rank !== "all" || state.flag !== "all" || state.level !== "all");
  }

  // ---------- Rendering ----------
  function thumb(n, chain) {
    const a = artOf(n, chain);
    if (!a) return '<div class="atlas-thumb atlas-thumb-empty">✦</div>';
    return '<div class="atlas-thumb"><img src="' + a.url + '" alt="' + esc(n.data.name) + '" loading="lazy" decoding="async" /></div>';
  }

  function badges(n) {
    const d = n.data;
    const b = [];
    if (n.capital) b.push('<span class="tag tag-amber">👑 ' + esc((seatFor(n.path) || {}).kind || "Capital") + "</span>");
    if (n.canon) b.push('<span class="tag tag-amber">Canon</span>');
    else if (n.level !== "galaxy") b.push('<span class="tag tag-mag">Procedural</span>');
    if (d.type) b.push('<span class="tag">' + esc(d.type) + "</span>");
    if (d.kind && n.level === "planet") b.push('<span class="tag">' + esc(d.kind) + "</span>");
    if (d.star && n.level === "system") b.push('<span class="tag">' + esc(d.star) + "</span>");
    if (d.grade) b.push('<span class="tag tag-amber">Grade ' + esc(d.grade) + "</span>");
    if (d.R !== undefined) b.push('<span class="tag tag-green">R' + d.R + "</span>");
    return b.join("");
  }

  function cardHtml(n, chain) {
    return '<article class="atlas-card">' +
      '<a class="atlas-card-main" href="' + hrefOf(n) + '">' + thumb(n, chain) +
      '<div class="atlas-card-body"><div class="atlas-card-top"><strong>' + esc(n.data.name) + '</strong><span class="atlas-level">' + LEVEL_LABEL[n.level] + "</span></div>" +
      '<div class="badge-row atlas-badges">' + badges(n) + "</div>" +
      "</div></a>" +
      '<div class="atlas-card-foot">' + ownerChip(n.owner) + '<a class="atlas-map-link" href="' + mapHref(n) + '">◈ Map</a></div>' +
      "</article>";
  }

  function crumbsHtml(chain) {
    const parts = ['<a href="#/atlas">Known Reach</a>'];
    chain.forEach((c, i) => {
      parts.push('<span class="bc-sep">›</span>');
      parts.push(i === chain.length - 1 ? '<span class="atlas-crumb-current">' + esc(c.data.name) + "</span>" : '<a href="' + hrefOf(c) + '">' + esc(c.data.name) + "</a>");
    });
    return '<nav class="atlas-crumbs" aria-label="Catalogue breadcrumbs">' + parts.join("") + "</nav>";
  }

  function controlsHtml() {
    const owners = Object.keys(PL.OWNER_SHORT);
    const sel = (id, label, opts, val) => '<select id="' + id + '" class="atlas-select" aria-label="' + label + '">' + opts.map(([v, l]) => '<option value="' + v + '"' + (v === val ? " selected" : "") + ">" + esc(l) + "</option>").join("") + "</select>";
    return '<div class="atlas-controls">' +
      '<input type="search" id="atlas-q" class="atlas-search" placeholder="Search galaxies, regions, systems, planets…" value="' + esc(state.q) + '" />' +
      '<div class="atlas-filters">' +
      sel("atlas-f-level", "Level", [["all", "All Levels"], ["galaxy", "Galaxies"], ["region", "Regions"], ["system", "Star Systems"], ["planet", "Planets & Stations"]], state.level) +
      sel("atlas-f-owner", "Owner", [["all", "All Owners"]].concat(owners.map(o => [o, PL.ownerName(o)])), state.owner) +
      sel("atlas-f-type", "Type", [["all", "All Types"]].concat(typeOptions().map(t => [t, t])).concat(PL.PLANET_KINDS.map(k => ["kind:" + k, "◇ " + k])), state.type) +
      sel("atlas-f-grade", "Tech Grade", [["all", "All Tech Grades"]].concat(PL.GRADES.map(g => [g, "Grade " + g])), state.grade) +
      sel("atlas-f-rank", "Resource rank", [["all", "Any R rank"], ["0", "R0"], ["1", "R1"], ["2", "R2"], ["3", "R3"], ["4", "R4"], ["5", "R5"]], state.rank) +
      sel("atlas-f-flag", "Canon / capital", [["all", "Canon & Procedural"], ["canon", "★ Canon only"], ["capital", "👑 Capitals & seats"], ["procedural", "Procedural only"]], state.flag) +
      sel("atlas-f-sort", "Sort", [["default", "Sort: Default"], ["name", "Sort: Name"], ["canon", "Sort: Canon first"], ["grade", "Sort: Tech grade"], ["rank", "Sort: Resource rank"], ["owner", "Sort: Owner"]], state.sort) +
      (filtersActive() || state.sort !== "default" ? '<button type="button" class="chip" id="atlas-reset">Reset</button>' : "") +
      "</div></div>";
  }

  function levelTabsHtml(chain) {
    const node = chain ? chain[chain.length - 1] : null;
    const childLevel = !node ? "galaxy" : LEVELS[LEVELS.indexOf(node.level) + 1];
    if (!childLevel) return "";
    return '<div class="atlas-list-head"><h3 class="sub-title">' + LEVEL_PLURAL[childLevel] + '</h3><span class="mono-tag" id="atlas-count"></span></div>';
  }

  let currentList = [];
  let currentChain = null;

  function renderListSlice(reset) {
    const box = document.getElementById("atlas-list");
    if (!box) return;
    const slice = currentList.slice(0, state.shown);
    box.innerHTML = slice.map(n => cardHtml(n, currentChain && n.level === "sector" ? currentChain.concat() : null)).join("") || '<p class="muted-note atlas-empty">No places match these filters.</p>';
    const more = document.getElementById("atlas-more");
    if (more) {
      more.hidden = state.shown >= currentList.length;
      more.textContent = "Show more (" + Math.min(PAGE, currentList.length - state.shown) + " of " + (currentList.length - state.shown) + " remaining)";
    }
    const c = document.getElementById("atlas-count");
    if (c) c.textContent = slice.length + " / " + currentList.length;
  }

  function computeList(chain) {
    if (filtersActive()) {
      let pool = buildIndex();
      if (chain) {
        const prefix = chain[chain.length - 1].path.join("/") + "/";
        pool = pool.filter(n => n.path.join("/").startsWith(prefix));
        // include sectors of this planet when standing on a planet
        if (chain.length === 4) {
          pool = pool.concat(childrenOf(chain).map(n => Object.assign(mk("sector", n.data, n.path), { canon: !!n.data.canon })));
        }
      }
      return applyFilters(pool);
    }
    const kids = chain ? childrenOf(chain) : galaxyChildren();
    const norm = kids.map(n => n.level === "galaxy" ? Object.assign({}, n, { owners: PL.galaxyOwnerInfo(n.data.id).shares.map(s => s[0]), name: n.data.name, lname: n.data.name.toLowerCase(), type: null, grade: null, canon: !n.data.generated, capital: (D.seats || []).some(s => s.kind === "Capital" && s.path && s.path[0] === n.data.id) }) : mk(n.level, n.data, n.path));
    return applyFilters(norm);
  }

  function refreshList() {
    currentList = computeList(currentChain);
    state.shown = PAGE;
    const head = document.querySelector("#atlas-root .atlas-list-head .sub-title");
    if (head && filtersActive()) head.textContent = "Search results";
    renderListSlice();
  }

  // ---------- Detail ----------
  const TYPE_RESOURCES = {
    Core: ["Standard Refined Gold", "Quantum-Silica"],
    Trade: ["Standard Refined Gold", "Bio-Silk Polymer", "Fold-Deuterium Slurry"],
    Military: ["Karn Star-Steel", "Abyssal Titanium"],
    Resource: ["Raw Flux Crystal", "Nebula Helium-3", "Dragonfire Ore (Pyrite-V)"],
    Frontier: ["Monster Core (C–A Rank)", "Fold-Deuterium Slurry"],
    Black: ["Dark-Matter Obsidian", "Chronite Shards", "Void-Grade Flux Prism"],
    Abandoned: ["Precursor Aetherium", "Karn Star-Steel"]
  };
  const KIND_RESOURCES = {
    "Ocean World": ["Abyssal Titanium"], "Forge World": ["Dragonfire Ore (Pyrite-V)", "Karn Star-Steel"], "Ice World": ["Fold-Deuterium Slurry"],
    "Mining Belt": ["Karn Star-Steel", "Raw Flux Crystal"], "Gas Giant Moon": ["Nebula Helium-3"], "Sanctuary": ["Living Heartwood", "Star-Lotus Nectar"],
    "Ecumenopolis": ["Quantum-Silica"], "Ring-World": ["Quantum-Silica"], "Orbital Station": ["Fold-Deuterium Slurry"]
  };
  const OWNER_RESOURCES = {
    aurelian: ["Aurelian Sol-Gold"], sylvaran: ["Living Heartwood"], noctis: ["Dark-Matter Obsidian"], lumeris: ["Star-Lotus Nectar"],
    karn: ["Karn Star-Steel"], axiom: ["Quantum-Silica"], sable: ["Bio-Silk Polymer"], orrun: ["Abyssal Titanium"], vyrm: ["Dragonfire Ore (Pyrite-V)"]
  };
  function resourcesFor(n) {
    const d = n.data;
    const set = [];
    (TYPE_RESOURCES[d.type] || []).forEach(r => set.push(r));
    (KIND_RESOURCES[d.kind] || []).forEach(r => set.push(r));
    (OWNER_RESOURCES[n.owner] || []).forEach(r => set.push(r));
    if (!set.length) set.push("Standard Refined Gold");
    return [...new Set(set)].slice(0, 5);
  }

  const OWNER_ORGS = {
    wildmane: ["hunters-lodge", "crimson-tide"], noctis: ["rook-syndicate", "red-nebula", "whisper-exchange"], syndicate: ["rook-syndicate", "red-nebula", "gate-rats"],
    kessari: ["merchants-concord", "celestial-exchange"], federation: ["iron-contract", "scholarium", "marrow"], aurelian: ["lattice-wardens", "shipwrights"],
    independent: ["gate-rats", "pathfinder"], contested: ["ghost-fleet", "void-reavers"], karn: ["shipwrights"], axiom: ["nullmark"]
  };
  const OWNER_FAMILIES = {
    aurelian: ["house-aurelian", "house-valcrest", "house-seraphine"], sylvaran: ["house-vaelith"], federation: ["house-okoro-vance"],
    vyrm: ["house-vyrmhart"], noctis: ["house-tenebris"], kessari: ["house-kessari"]
  };
  const OWNER_FIGURE_KEYS = {
    aurelian: ["Aurelian"], federation: ["Federation"], sylvaran: ["Sylvaran"], vyrm: ["Vyrm"], kessari: ["Kessari"], lumeris: ["Lumeris"],
    karn: ["Karn"], wildmane: ["Wildmane"], noctis: ["Noctis", "Rook"], axiom: ["Axiom"]
  };

  function relatedHtml(n, chain) {
    const out = [];
    const owner = n.owner;
    if (GREAT.includes(owner)) {
      const p = powerById[owner];
      out.push('<a class="atlas-rel" href="#/powers">' + (p && p.emblem ? '<img src="' + p.emblem + '" alt="" loading="lazy" />' : "") + "<span>" + esc(PL.ownerName(owner)) + "<small>Great Power</small></span></a>");
    }
    (OWNER_FAMILIES[owner] || []).forEach(fid => {
      const f = (O.families || []).find(x => x.id === fid);
      if (f) out.push('<a class="atlas-rel" href="#/families/' + fid + '">' + (f.emblem ? '<img src="' + f.emblem + '" alt="" loading="lazy" />' : "") + "<span>" + esc(f.name) + "<small>Noble family</small></span></a>");
    });
    (OWNER_ORGS[owner] || []).forEach(oid => {
      const o = (O.orgs || []).find(x => x.id === oid);
      if (o) out.push('<a class="atlas-rel" href="#/guilds/' + oid + '">' + (o.emblem ? '<img src="' + o.emblem + '" alt="" loading="lazy" />' : "") + "<span>" + esc(o.name) + "<small>" + (o.type === "criminal" ? "Criminal group" : "Guild") + "</small></span></a>");
    });
    // seats located here
    seatUnder(n.path).forEach(s => {
      if (!out.some(x => x.includes(esc(s.name)))) out.push('<a class="atlas-rel" href="' + "#/atlas/" + s.path.join("/") + '"><span class="atlas-rel-ico">🏛</span><span>' + esc(s.name) + "<small>" + esc(s.kind) + " · " + esc(s.address) + "</small></span></a>");
    });
    const keys = OWNER_FIGURE_KEYS[owner] || [];
    (D.figures || []).filter(f => keys.some(k => (f.faction || "").includes(k))).slice(0, 3).forEach(f => {
      out.push('<a class="atlas-rel" href="#/figures"><span class="atlas-rel-ico">✦</span><span>' + esc(f.name) + "<small>" + esc(f.rank) + " · " + esc(f.faction) + "</small></span></a>");
    });
    const opKeys = ["power:" + owner].concat((OWNER_FAMILIES[owner] || []).map(f => "family:" + f)).concat(OWNER_ORGS[owner] || []);
    if (owner === "marrow") opKeys.push("marrow");
    (SH.models || []).filter(m => (m.operators || []).some(o => opKeys.includes(o))).slice(0, 4).forEach(m => {
      out.push('<a class="atlas-rel atlas-rel-ship" href="#/ships/' + m.id + '">' + (m.img ? '<img src="' + m.img + '" alt="' + esc(m.name) + '" loading="lazy" />' : '<span class="atlas-rel-ico">🚀</span>') + "<span>" + esc(m.name) + "<small>Ship · Grade " + esc(m.grade) + "</small></span></a>");
    });
    return out.length ? '<div class="atlas-related">' + out.join("") + "</div>" : '<p class="muted-note">No registered organisations for this owner.</p>';
  }

  function statsHtml(n, chain) {
    const d = n.data;
    const rows = [];
    rows.push(["Level", LEVEL_LABEL[n.level]]);
    rows.push(["Address", addressOf(chain)]);
    rows.push(["Owner", PL.ownerName(n.owner)]);
    if (n.level === "galaxy") {
      const info = PL.galaxyOwnerInfo(d.id);
      rows.push(["Control", info.shares.map(([o, w]) => PL.ownerName(o) + " " + Math.round(w * 100) + "%").join(" · ")]);
      if (d.holder) rows.push(["Holder", d.holder]);
      const meta = D.map3d.galaxies[d.id];
      if (meta && meta.capital) rows.push(["Capital", meta.capital]);
    }
    if (d.type) rows.push(["Type", d.type]);
    if (d.kind && n.level === "planet") rows.push(["World kind", d.kind]);
    if (n.level === "system") rows.push(["Star", d.star || "Uncatalogued star"]);
    if (d.grade) rows.push(["Tech grade", "Grade " + d.grade]);
    if (d.R !== undefined) rows.push(["Resource rank", "R" + d.R]);
    if (d.M !== undefined) rows.push(["Monster threat", "M" + d.M]);
    if (d.leader) rows.push(["Leader", d.leader]);
    const kids = childrenOf(chain);
    if (kids.length) rows.push([LEVEL_PLURAL[kids[0].level], String(kids.length)]);
    rows.push(["Registry", n.canon ? "Canon registry" : n.level === "galaxy" ? (d.generated ? "Known Reach galaxy" : "Canon galaxy") : "Procedural survey entry"]);
    return '<dl class="spec-dl atlas-stats">' + rows.map(([k, v]) => "<dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd>").join("") + "</dl>";
  }

  function detailHtml(chain) {
    const n = chain[chain.length - 1];
    const d = n.data;
    const a = artOf(n, chain);
    const parent = chain.length > 1 ? chain[chain.length - 2] : null;
    const desc = d.desc || d.summary || (d.feature ? d.feature + "." : "") || "Registered location in the Known Reach.";
    const seat = seatFor(n.path);
    const kids = childrenOf(chain);
    const res = resourcesFor(n);
    const sites = [];
    if (d.feature) sites.push(d.feature);
    if (seat) sites.push(seat.kind + ": " + seat.name + " — " + seat.address);
    if (n.level === "planet") PL.getSectorsForPlanet(d).filter(s => s.canon).forEach(s => sites.push(s.name + (s.desc ? " — " + s.desc : "")));
    const nn = Object.assign({}, n, { capital: !!seat || n.capital, canon: n.level === "galaxy" ? !d.generated : !!d.canon });

    return crumbsHtml(chain) +
      '<article class="atlas-detail">' +
        '<div class="atlas-hero">' + (a ? '<img src="' + a.url + '" alt="' + esc(d.name) + '" decoding="async" />' : "") +
          (a && !a.painted ? '<span class="atlas-art-note">Painted ' + esc(PL.ART_LABELS[a.artType] || "survey art") + "</span>" : "") +
        "</div>" +
        '<div class="atlas-detail-head"><span class="hud-badge">' + LEVEL_LABEL[n.level].toUpperCase() + "</span><h3>" + esc(d.name) + "</h3></div>" +
        '<p class="atlas-address">' + esc(addressOf(chain)) + "</p>" +
        '<div class="badge-row">' + badges(nn) + "</div>" +
        '<div class="atlas-owner-row">' + (n.level === "galaxy" ? PL.galaxyOwnerInfo(d.id).shares.map(([o]) => ownerChip(o)).join("") : ownerChip(n.owner)) + "</div>" +
        '<p class="atlas-desc">' + esc(desc) + "</p>" +
        '<div class="atlas-actions"><a class="btn btn-cyan" href="' + mapHref(n) + '">◈ View on map</a>' +
          (parent ? '<a class="btn btn-ghost" href="' + hrefOf(parent) + '">‹ ' + esc(parent.data.name) + "</a>" : '<a class="btn btn-ghost" href="#/atlas">‹ Known Reach</a>') + "</div>" +
        '<h4 class="atlas-h">Registry Data</h4>' + statsHtml(nn, chain) +
        '<h4 class="atlas-h">Resources</h4><div class="atlas-res">' + res.map(r => '<a class="chip" href="#/resources">' + esc(r) + "</a>").join("") + "</div>" +
        '<h4 class="atlas-h">Notable Sites</h4>' + (sites.length ? '<ul class="atlas-sites">' + sites.map(s => "<li>" + esc(s) + "</li>").join("") + "</ul>" : '<p class="muted-note">No notable sites catalogued yet.</p>') +
        '<h4 class="atlas-h">Related Powers, Organisations, Figures &amp; Ships</h4>' + relatedHtml(n, chain) +
      "</article>" +
      (kids.length ? levelTabsHtml(chain) + '<div id="atlas-list" class="atlas-list"></div><button type="button" class="btn btn-ghost atlas-more" id="atlas-more" hidden>Show more</button>' : "");
  }

  function bindControls() {
    const q = document.getElementById("atlas-q");
    if (q) q.addEventListener("input", () => { state.q = q.value; currentList = computeList(currentChain); state.shown = PAGE; renderListSlice(); updateReset(); });
    const bind = (id, key) => { const el = document.getElementById(id); if (el) el.addEventListener("change", () => { state[key] = el.value; rerenderKeepControls(); }); };
    bind("atlas-f-level", "level"); bind("atlas-f-owner", "owner"); bind("atlas-f-type", "type");
    bind("atlas-f-grade", "grade"); bind("atlas-f-rank", "rank"); bind("atlas-f-flag", "flag"); bind("atlas-f-sort", "sort");
    const rs = document.getElementById("atlas-reset");
    if (rs) rs.addEventListener("click", () => { Object.assign(state, { q: "", owner: "all", type: "all", grade: "all", rank: "all", flag: "all", sort: "default", level: "all" }); render(true); });
    const more = document.getElementById("atlas-more");
    if (more) more.addEventListener("click", () => { state.shown += PAGE; renderListSlice(); });
  }
  function updateReset() {
    const box = document.querySelector("#atlas-root .atlas-filters");
    if (!box) return;
    let rs = document.getElementById("atlas-reset");
    if ((filtersActive() || state.sort !== "default") && !rs) {
      box.insertAdjacentHTML("beforeend", '<button type="button" class="chip" id="atlas-reset">Reset</button>');
      document.getElementById("atlas-reset").addEventListener("click", () => { Object.assign(state, { q: "", owner: "all", type: "all", grade: "all", rank: "all", flag: "all", sort: "default", level: "all" }); render(true); });
    } else if (!filtersActive() && state.sort === "default" && rs) rs.remove();
  }
  function rerenderKeepControls() {
    // re-render controls so Reset visibility updates, keep focus
    const active = document.activeElement && document.activeElement.id;
    render(true);
    if (active) { const el = document.getElementById(active); if (el) el.focus({ preventScroll: true }); }
  }

  function render(keepScroll) {
    const y = window.scrollY;
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/").slice(1).filter(Boolean).map(decodeURIComponent);
    state.path = parts;
    let chain = null;
    if (parts.length) {
      chain = resolve(parts);
      if (!chain) {
        root.innerHTML = '<p class="muted-note">Place not found. <a href="#/atlas">Back to the catalogue</a></p>';
        return;
      }
    }
    currentChain = chain;
    const isLeaf = chain && chain.length === 5;
    let html = "";
    if (!chain) {
      html += '<div class="atlas-summary" id="atlas-summary"></div>';
    }
    if (chain) html += detailHtml(chain);
    if (!isLeaf) {
      html += controlsHtml();
      if (!chain) html += levelTabsHtml(null) + '<div id="atlas-list" class="atlas-list"></div><button type="button" class="btn btn-ghost atlas-more" id="atlas-more" hidden>Show more</button>';
    }
    root.innerHTML = html;
    if (!isLeaf) {
      currentList = computeList(chain);
      state.shown = PAGE;
      renderListSlice();
      bindControls();
    }
    const sum = document.getElementById("atlas-summary");
    if (sum) {
      const idx = buildIndex();
      const c = l => idx.filter(n => n.level === l).length;
      sum.innerHTML = '<span><strong>' + c("galaxy") + "</strong> galaxies</span><span><strong>" + c("region") + "</strong> regions</span><span><strong>" + c("system").toLocaleString() + "</strong> systems</span><span><strong>" + c("planet").toLocaleString() + "</strong> planets &amp; stations</span>";
    }
    if (keepScroll) window.scrollTo(0, y);
  }

  window.addEventListener("hashchange", () => {
    if ((location.hash || "").startsWith("#/atlas")) { render(false); window.scrollTo(0, 0); }
  });
  if ((location.hash || "").startsWith("#/atlas")) render(false);
  else render(false);
})();
