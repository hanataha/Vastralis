// Vastralis — Interactive Ships Catalog, Spec Sheets, Compare, Weapons, Shipyards & Order of Battle
(function () {
  const S = window.VASTRALIS_SHIPS;
  const O = window.VASTRALIS_ORGS;
  const D = window.VASTRALIS;
  if (!S || !D) return;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const view = document.getElementById("view-ships");
  if (!view) return;
  const container = view.querySelector(".container");
  if (!container) return;

  const makerById = Object.fromEntries(S.manufacturers.map(m => [m.id, m]));
  const clsById = Object.fromEntries(S.classes.map(c => [c.id, c]));
  const modelById = Object.fromEntries(S.models.map(m => [m.id, m]));
  const orgById = O ? Object.fromEntries(O.orgs.map(o => [o.id, o])) : {};
  const powerById = O ? Object.fromEntries(O.powers.map(p => [p.id, p])) : {};
  const famById = (O && O.families) ? Object.fromEntries(O.families.map(f => [f.id, f])) : {};

  const RANK_ORDER = ["F", "E", "D", "C", "B", "A", "Unit", "Sector", "Planet", "System", "Region", "Galaxy", "Beyond"];
  const rankVal = r => { const i = RANK_ORDER.indexOf(r); return i < 0 ? 0 : i; };
  const GRADE_ORDER = ["I", "II", "III", "IV", "V", "VI", "VII"];

  function fmtPrice(p) {
    if (!p) return "Relic / Priceless";
    if (p >= 1e12) return (p / 1e12).toFixed(2).replace(/\.00$/, "") + "T AC";
    if (p >= 1e9) return (p / 1e9).toFixed(2).replace(/\.00$/, "") + "B AC";
    if (p >= 1e6) return (p / 1e6).toFixed(2).replace(/\.00$/, "") + "M AC";
    return p.toLocaleString() + " AC";
  }
  function fmtLen(m) {
    return m >= 1000 ? (m / 1000).toFixed(m >= 10000 ? 0 : 1).replace(/\.0$/, "") + " km" : m + " m";
  }

  function entityInfo(id) {
    if (!id || id === "exotic") return { name: "Precursor Relic", short: "Precursor", emblem: null, href: "#/ships/makers" };
    if (id.startsWith("power:")) {
      const k = id.slice(6);
      const p = powerById[k];
      return { name: p ? p.name : k, short: (p ? p.name : k).replace(" Sovereign Empire", "").replace("United Stellar ", "").replace("Holy Kingdom of ", "").replace("Iron Hegemony of ", "").replace("Draconic Ascendancy of ", "").replace(" Trade Republic", "").replace(" Confederacy", "").replace(" Umbral Kingdom", "").replace(" Collective", "").replace(" Dominion", ""), emblem: p ? p.emblem : null, href: "#/powers" };
    }
    if (id.startsWith("family:")) {
      const k = id.slice(7);
      const f = famById[k];
      return { name: f ? f.name : k, short: f ? f.name : k, emblem: f ? f.emblem : null, href: "#/families/" + k };
    }
    const o = orgById[id];
    if (o) return { name: o.name, short: o.short || o.name, emblem: o.emblem, href: "#/guilds/" + o.id };
    return { name: id, short: id, emblem: null, href: "#/ships" };
  }

  function entityBadge(id) {
    const e = entityInfo(id);
    return '<a class="ship-op-chip" href="' + e.href + '">' +
      (e.emblem ? '<img src="' + e.emblem + '" alt="" loading="lazy" />' : "") +
      "<span>" + esc(e.short) + "</span></a>";
  }

  function silhouetteSvg(cls, role) {
    const col = role === "criminal" ? "#ff2a9d" : role === "guild" ? "#2dd4bf" : role === "commercial" ? "#ffb84d" : role === "exotic" ? "#c084fc" : role === "civilian" ? "#60a5fa" : "#00f0ff";
    const shapes = {
      skiff: '<path d="M55 95 L115 62 L235 66 L265 90 L240 108 L80 108 Z" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2.5"/><path d="M130 68 L195 70 L185 84 L120 84 Z" fill="' + col + '" fill-opacity="0.45"/>',
      fighter: '<path d="M45 92 L150 72 L270 88 L155 106 Z M115 78 L90 42 L155 74 M115 100 L90 136 L155 104" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2.5"/>',
      gunship: '<path d="M50 72 L195 66 L268 82 L268 104 L195 116 L50 110 Z M80 66 L80 114 M220 74 L268 74" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2.5"/>',
      corvette: '<path d="M35 90 L95 64 L235 70 L285 90 L235 110 L95 116 Z" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2.5"/>',
      frigate: '<path d="M30 88 L80 58 L220 62 L290 88 L220 114 L80 118 Z M120 58 L145 42 L195 62" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2.5"/>',
      destroyer: '<path d="M24 88 L90 54 L250 64 L296 88 L250 112 L90 122 Z M240 64 L292 54 L276 80 M240 112 L292 122 L276 96" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2.5"/>',
      cruiser: '<path d="M18 88 L68 54 L236 60 L302 88 L236 116 L68 122 Z M80 54 L110 38 L180 58" fill="' + col + '" fill-opacity="0.18" stroke="' + col + '" stroke-width="2.5"/>',
      freighter: '<rect x="26" y="72" width="190" height="36" rx="4" fill="' + col + '" fill-opacity="0.16" stroke="' + col + '" stroke-width="2.5"/><path d="M216 66 L292 76 L292 104 L216 114 Z" fill="' + col + '" fill-opacity="0.28" stroke="' + col + '" stroke-width="2.5"/>',
      battleship: '<path d="M16 90 L64 48 L244 54 L304 90 L244 126 L64 132 Z M90 48 L124 28 L196 52 M120 90 L280 90" fill="' + col + '" fill-opacity="0.2" stroke="' + col + '" stroke-width="2.5"/>',
      dreadnought: '<path d="M12 90 L58 40 L254 48 L308 90 L254 132 L58 140 Z M80 40 L120 20 L210 46 M60 90 L296 90" fill="' + col + '" fill-opacity="0.22" stroke="' + col + '" stroke-width="2.5"/>',
      titan: '<ellipse cx="160" cy="90" rx="135" ry="52" fill="' + col + '" fill-opacity="0.16" stroke="' + col + '" stroke-width="2.5"/><circle cx="160" cy="90" r="28" fill="' + col + '" fill-opacity="0.3" stroke="' + col + '" stroke-width="2"/>',
      "planet-carrier": '<circle cx="160" cy="90" r="46" fill="' + col + '" fill-opacity="0.22" stroke="' + col + '" stroke-width="2.5"/><ellipse cx="160" cy="90" rx="115" ry="26" fill="none" stroke="' + col + '" stroke-width="2"/>'
    };
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#060a16"/>' +
      '<g opacity="0.22" stroke="' + col + '" stroke-width="0.6"><line x1="0" y1="90" x2="320" y2="90"/><line x1="160" y1="0" x2="160" y2="180"/></g>' +
      (shapes[cls] || shapes.cruiser) + "</svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function shipThumb(s, clsName) {
    const src = s.img || silhouetteSvg(s.cls, s.role);
    return '<div class="ship-art-wrap ' + (clsName || "") + '"><img src="' + src + '" alt="' + esc(s.name) + '" loading="lazy" />' +
      (s.img ? "" : '<span class="art-pending-pill">Silhouette · Art pending</span>') + "</div>";
  }

  // Replace view-ships shell cleanly
  container.innerHTML =
    '<div class="page-head">' +
      '<span class="hud-badge">SHIPWRIGHTS\' CONSORTIUM // FLEET &amp; HULL REGISTRY</span>' +
      "<h2>Starships, Shipyards &amp; Fleets</h2>" +
      "<p>64 ship models across 12 size classes, 19 shipyards, 28 weapons, and approximate owned fleets for 36 powers, guilds, syndicates, and noble houses.</p>" +
    "</div>" +
    '<div class="seg-tabs seg-tabs-6" id="ships-tabs" role="tablist">' +
      [
        ["catalog", "Catalog"],
        ["compare", "Compare"],
        ["makers", "Shipyards"],
        ["weapons", "Weapons"],
        ["fleets", "Fleets"],
        ["scale", "Scale"]
      ].map(([k, l], i) => '<button type="button" class="seg-btn' + (i === 0 ? " active" : "") + '" data-ship-tab="' + k + '">' + l + "</button>").join("") +
    "</div>" +
    '<div id="ships-root"></div>';

  const tabBar = document.getElementById("ships-tabs");
  const root = document.getElementById("ships-root");

  const state = {
    tab: "catalog",
    detail: null,
    q: "",
    cls: "all",
    role: "all",
    maker: "all",
    grade: "all",
    op: "all",
    sort: "class",
    cmp: ["sovereign-dreadnought", "aegis-carrier", "cindermaw-battleship"],
    wCat: "all",
    fleetGroup: "all"
  };

  function allOperators() {
    const set = new Set();
    S.models.forEach(m => (m.operators || []).forEach(o => set.add(o)));
    return Array.from(set).map(id => ({ id, name: entityInfo(id).name })).sort((a, b) => a.name.localeCompare(b.name));
  }
  const opOptions = allOperators();

  function renderCatalog() {
    const q = state.q.trim().toLowerCase();
    let list = S.models.filter(m => {
      if (state.cls !== "all" && m.cls !== state.cls) return false;
      if (state.role !== "all" && m.role !== state.role) return false;
      if (state.maker !== "all" && m.maker !== state.maker) return false;
      if (state.grade !== "all" && m.grade !== state.grade) return false;
      if (state.op !== "all" && !(m.operators || []).includes(state.op)) return false;
      if (q) {
        const hay = (m.name + " " + (makerById[m.maker]?.name || "") + " " + m.role + " " + m.lore + " " + m.notableShips + " " + m.hardpoints).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") list.sort((a, b) => (a.priceAc || 1e18) - (b.priceAc || 1e18));
    else if (state.sort === "price-desc") list.sort((a, b) => (b.priceAc || 0) - (a.priceAc || 0));
    else if (state.sort === "len-desc") list.sort((a, b) => b.lengthM - a.lengthM);
    else if (state.sort === "len-asc") list.sort((a, b) => a.lengthM - b.lengthM);
    else if (state.sort === "rank-desc") list.sort((a, b) => rankVal(b.fluxRank) - rankVal(a.fluxRank));
    else if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    const clsOpts = S.classes.map(c => '<option value="' + c.id + '"' + (state.cls === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>").join("");
    const roleOpts = ["civilian", "commercial", "military", "guild", "criminal", "exotic"].map(r => '<option value="' + r + '"' + (state.role === r ? " selected" : "") + ">" + r[0].toUpperCase() + r.slice(1) + "</option>").join("");
    const makerOpts = S.manufacturers.map(m => '<option value="' + m.id + '"' + (state.maker === m.id ? " selected" : "") + ">" + esc(m.short) + "</option>").join("");
    const gradeOpts = GRADE_ORDER.map(g => '<option value="' + g + '"' + (state.grade === g ? " selected" : "") + ">Grade " + g + "</option>").join("");
    const opOpts = opOptions.map(o => '<option value="' + o.id + '"' + (state.op === o.id ? " selected" : "") + ">" + esc(o.name) + "</option>").join("");

    root.innerHTML =
      '<div class="ship-filters">' +
        '<input type="search" id="ship-q" class="hud-input" placeholder="Search 64 ship models, makers, weapons, flagships..." value="' + esc(state.q) + '" />' +
        '<div class="ship-filter-grid">' +
          '<select id="ship-f-cls" class="hud-select"><option value="all">All Classes (12)</option>' + clsOpts + "</select>" +
          '<select id="ship-f-role" class="hud-select"><option value="all">All Roles (6)</option>' + roleOpts + "</select>" +
          '<select id="ship-f-maker" class="hud-select"><option value="all">All Shipyards (19)</option>' + makerOpts + "</select>" +
          '<select id="ship-f-grade" class="hud-select"><option value="all">All Tech Grades</option>' + gradeOpts + "</select>" +
          '<select id="ship-f-op" class="hud-select"><option value="all">All Operators</option>' + opOpts + "</select>" +
          '<select id="ship-f-sort" class="hud-select">' +
            '<option value="class"' + (state.sort === "class" ? " selected" : "") + '>Sort: Size Class</option>' +
            '<option value="len-desc"' + (state.sort === "len-desc" ? " selected" : "") + '>Sort: Longest</option>' +
            '<option value="len-asc"' + (state.sort === "len-asc" ? " selected" : "") + '>Sort: Shortest</option>' +
            '<option value="price-asc"' + (state.sort === "price-asc" ? " selected" : "") + '>Sort: Price Low→High</option>' +
            '<option value="price-desc"' + (state.sort === "price-desc" ? " selected" : "") + '>Sort: Price High→Low</option>' +
            '<option value="rank-desc"' + (state.sort === "rank-desc" ? " selected" : "") + '>Sort: Combat Rank</option>' +
            '<option value="name"' + (state.sort === "name" ? " selected" : "") + '>Sort: Name A–Z</option>' +
          "</select>" +
        "</div>" +
        '<div class="ship-count-bar"><span>Showing <strong>' + list.length + "</strong> of " + S.models.length + ' models · ' + S.models.filter(function(m){return !!m.img;}).length + ' concept art, ' + S.models.filter(function(m){return !m.img;}).length + ' silhouettes</span>' +
          (state.q || state.cls !== "all" || state.role !== "all" || state.maker !== "all" || state.grade !== "all" || state.op !== "all" ? '<button type="button" class="chip" id="ship-reset">Reset</button>' : "") +
        "</div>" +
      "</div>" +
      '<div class="ship-catalog-grid">' +
        (list.map(s => {
          const mk = makerById[s.maker];
          const cl = clsById[s.cls];
          return '<article class="card ship-card">' +
            '<a class="ship-card-link" href="#/ships/' + s.id + '">' + shipThumb(s) +
              '<div class="card-head"><h3>' + esc(s.name) + '</h3><span class="tag tag-amber">' + esc(s.fluxRank) + "</span></div>" +
              '<div class="badge-row"><span class="tag">' + esc(cl ? cl.name : s.cls) + '</span><span class="tag">' + esc(s.role) + '</span><span class="tag">Grade ' + esc(s.grade) + "</span></div>" +
              '<div class="ship-mini-specs"><span><strong>Len:</strong> ' + fmtLen(s.lengthM) + '</span><span><strong>Price:</strong> ' + fmtPrice(s.priceAc) + "</span></div>" +
              '<p class="muted-note">' + esc(mk ? mk.name : s.maker) + "</p>" +
              '<span class="org-more">Open full spec sheet ›</span>' +
            "</a>" +
            '<div class="ship-ops-row">' + (s.operators || []).slice(0, 3).map(entityBadge).join("") + "</div>" +
          "</article>";
        }).join("") || '<p class="muted-note">No ships match those filters.</p>') +
      "</div>";

    const bind = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("change", () => { state[key] = el.value; renderCatalog(); });
    };
    bind("ship-f-cls", "cls");
    bind("ship-f-role", "role");
    bind("ship-f-maker", "maker");
    bind("ship-f-grade", "grade");
    bind("ship-f-op", "op");
    bind("ship-f-sort", "sort");
    const qEl = document.getElementById("ship-q");
    if (qEl) qEl.addEventListener("input", () => {
      state.q = qEl.value;
      const pos = qEl.selectionStart;
      renderCatalog();
      const again = document.getElementById("ship-q");
      if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
    });
    const rst = document.getElementById("ship-reset");
    if (rst) rst.addEventListener("click", () => {
      state.q = ""; state.cls = "all"; state.role = "all"; state.maker = "all"; state.grade = "all"; state.op = "all";
      renderCatalog();
    });
  }

  function renderSpec(s) {
    const mk = makerById[s.maker];
    const cl = clsById[s.cls];
    const specRows = [
      ["Class & Role", (cl ? cl.name : s.cls) + " · " + s.role[0].toUpperCase() + s.role.slice(1)],
      ["Manufacturer", mk ? mk.name + " (" + mk.ownerLabel + ")" : s.maker],
      ["Tech Grade / Combat Rank", "Grade " + s.grade + " · Fights at " + s.fluxRank + "-Class"],
      ["Price (AC)", fmtPrice(s.priceAc)],
      ["Length & Mass", s.lengthM.toLocaleString() + " m (" + fmtLen(s.lengthM) + ") · " + s.massT.toLocaleString() + " metric tons"],
      ["Crew / Passengers", s.crew + " crew · " + s.passengers + " passengers"],
      ["Sublight Speed", s.sublight],
      ["FTL / Lattice Drive", s.ftl],
      ["Reactor Output", s.reactor],
      ["Shields", s.shields],
      ["Armor", s.armor],
      ["Weapon Hardpoints", s.hardpoints],
      ["Hangar / Bays", s.hangar],
      ["Cargo Capacity", s.cargo],
      ["Sensors", s.sensors],
      ["Stealth Profile", s.stealth],
      ["Known Variants", s.variants],
      ["Notable Vessels", s.notableShips]
    ];

    root.innerHTML =
      '<div class="org-detail-head"><a class="org-back" href="#/ships">‹ Back to Ship Catalog</a></div>' +
      '<article class="card ship-spec-card">' +
        shipThumb(s, "ship-hero-art") +
        '<div class="card-head mt-md"><h3>' + esc(s.name) + '</h3><span class="tag tag-amber">' + esc(s.fluxRank) + "-Class</span></div>" +
        '<div class="badge-row"><span class="tag">' + esc(cl ? cl.name : s.cls) + '</span><span class="tag">Grade ' + esc(s.grade) + '</span><span class="tag tag-green">' + fmtPrice(s.priceAc) + "</span></div>" +
        "<p>" + esc(s.lore) + "</p>" +
        '<div class="ship-ops-row mt-md">' + (s.operators || []).map(entityBadge).join("") + "</div>" +
        '<div class="ship-spec-actions">' +
          '<button type="button" class="chip active" id="add-to-cmp">Compare this ship ›</button>' +
          (mk ? '<a class="chip" href="#/ships/makers">Shipyard: ' + esc(mk.short) + "</a>" : "") +
        "</div>" +
        '<dl class="spec-dl">' + specRows.map(([k, v]) => "<dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd>").join("") + "</dl>" +
      "</article>";

    const cmpBtn = document.getElementById("add-to-cmp");
    if (cmpBtn) cmpBtn.addEventListener("click", () => {
      if (!state.cmp.includes(s.id)) state.cmp = [s.id, state.cmp[0], state.cmp[1]].filter(Boolean);
      location.hash = "#/ships/compare";
    });
  }

  function renderCompare() {
    const opts = sel => S.models.map(m => '<option value="' + m.id + '"' + (m.id === sel ? " selected" : "") + ">" + esc(m.name) + " (" + fmtLen(m.lengthM) + ")</option>").join("");
    const picks = [state.cmp[0], state.cmp[1], state.cmp[2] || "none"];
    const ships = picks.map(id => id && id !== "none" ? modelById[id] : null).filter(Boolean);
    const maxLen = Math.max(1, ...ships.map(s => Math.log10(Math.max(10, s.lengthM))));
    const maxRank = Math.max(1, ...ships.map(s => rankVal(s.fluxRank)));
    const rows = [
      ["Class", s => clsById[s.cls]?.name || s.cls],
      ["Maker", s => makerById[s.maker]?.short || s.maker],
      ["Tech Grade", s => "Grade " + s.grade],
      ["Combat Rank", s => s.fluxRank],
      ["Length", s => fmtLen(s.lengthM)],
      ["Mass", s => s.massT.toLocaleString() + " t"],
      ["Price", s => fmtPrice(s.priceAc)],
      ["Sublight", s => s.sublight],
      ["FTL", s => s.ftl],
      ["Reactor", s => s.reactor],
      ["Shields", s => s.shields],
      ["Armor", s => s.armor],
      ["Armament", s => s.hardpoints],
      ["Hangar", s => s.hangar],
      ["Stealth", s => s.stealth]
    ];

    root.innerHTML =
      '<div class="panel-box">' +
        '<h3 class="sub-title">Side-by-Side Comparison (2–3 Ships)</h3>' +
        '<div class="ship-cmp-pickers">' +
          '<select id="scmp-0" class="hud-select">' + opts(picks[0]) + "</select>" +
          '<select id="scmp-1" class="hud-select">' + opts(picks[1]) + "</select>" +
          '<select id="scmp-2" class="hud-select"><option value="none"' + (picks[2] === "none" ? " selected" : "") + ">— None (2-ship mode) —</option>" + opts(picks[2]) + "</select>" +
        "</div>" +
      "</div>" +
      '<div class="ship-cmp-cards" style="--cols:' + ships.length + '">' +
        ships.map(s => '<div class="card ship-cmp-head"><a href="#/ships/' + s.id + '">' + shipThumb(s) + "<h4>" + esc(s.name) + "</h4></a>" +
          '<div class="cmp-mini-bar"><small>Length</small><div class="ship-bar-bg"><div class="ship-bar-fg" style="width:' + Math.round((Math.log10(Math.max(10, s.lengthM)) / maxLen) * 100) + '%"></div></div></div>' +
          '<div class="cmp-mini-bar"><small>Combat Rank (' + esc(s.fluxRank) + ')</small><div class="ship-bar-bg"><div class="ship-bar-fg" style="width:' + Math.max(12, Math.round((rankVal(s.fluxRank) / maxRank) * 100)) + '%"></div></div></div>' +
        "</div>").join("") +
      "</div>" +
      '<div class="panel-box ship-cmp-table-wrap"><table class="ship-cmp-table"><tbody>' +
        rows.map(([label, fn]) => "<tr><th>" + esc(label) + "</th>" + ships.map(s => "<td>" + esc(fn(s)) + "</td>").join("") + "</tr>").join("") +
      "</tbody></table></div>";

    [0, 1, 2].forEach(i => {
      const el = document.getElementById("scmp-" + i);
      if (el) el.addEventListener("change", () => { state.cmp[i] = el.value; renderCompare(); });
    });
  }

  function renderMakers() {
    root.innerHTML = '<div class="card-grid">' + S.manufacturers.map(m => {
      const count = S.models.filter(s => s.maker === m.id).length;
      const e = entityInfo(m.owner);
      return '<article class="card">' +
        '<div class="card-head has-emblem">' +
          (e.emblem ? '<img class="emblem emblem-power" src="' + e.emblem + '" alt="" loading="lazy" />' : "") +
          '<h3>' + esc(m.name) + '</h3><span class="tag">Grade ' + esc(m.grade) + "</span>" +
        "</div>" +
        '<div class="badge-row"><span class="tag tag-amber">Share: ' + esc(m.share) + '</span><span class="tag">' + esc(m.tier) + "</span></div>" +
        '<p class="muted-note"><strong>HQ:</strong> ' + esc(m.hq) + "</p>" +
        "<p><strong>Owner:</strong> " + entityBadge(m.owner) + "</p>" +
        "<p><strong>Design Philosophy:</strong> " + esc(m.philosophy) + "</p>" +
        "<p><strong>Signature Lines:</strong> " + esc(m.signatures) + "</p>" +
        "<p><strong>Reputation:</strong> " + esc(m.reputation) + "</p>" +
        '<button type="button" class="chip active mt-sm" data-maker-jump="' + m.id + '">View ' + count + " models in catalog ›</button>" +
      "</article>";
    }).join("") + "</div>";
    root.querySelectorAll("[data-maker-jump]").forEach(b => b.addEventListener("click", () => {
      state.maker = b.dataset.makerJump;
      state.tab = "catalog";
      location.hash = "#/ships";
      render();
    }));
  }

  function renderWeapons() {
    const cats = ["all", "Kinetic", "Energy", "Missile", "Flux-Weapon", "Exotic", "Point Defense", "Spinal"];
    const list = S.weapons.filter(w => state.wCat === "all" || w.cat === state.wCat);
    root.innerHTML =
      '<div class="rg-filters">' + cats.map(c => '<button type="button" class="chip' + (state.wCat === c ? " active" : "") + '" data-wcat="' + c + '">' + (c === "all" ? "All (" + S.weapons.length + ")" : c) + "</button>").join("") + "</div>" +
      '<div class="card-grid">' + list.map(w =>
        '<article class="card">' +
          '<div class="card-head"><h3>' + esc(w.name) + '</h3><span class="tag tag-mag">' + esc(w.cat) + "</span></div>" +
          '<div class="badge-row"><span class="tag tag-amber">Dmg: ' + esc(w.damage) + '</span><span class="tag">Range: ' + esc(w.range) + '</span><span class="tag">Grade ' + esc(w.grade) + '</span><span class="tag tag-green">' + fmtPrice(w.priceAc) + "</span></div>" +
          '<p class="muted-note">Maker: ' + esc(w.maker) + "</p>" +
          "<p>" + esc(w.notes) + "</p>" +
        "</article>"
      ).join("") + "</div>" +
      '<h3 class="sub-title mt-lg">Ship Systems, Tuning &amp; Spacepunk Culture</h3>' +
      '<div class="card-grid">' + S.systems.map(g =>
        '<article class="card"><h3>' + esc(g.cat) + "</h3>" +
          g.items.map(it => '<p class="kv"><strong>' + esc(it.name) + "</strong> <em>(Grade " + esc(it.grade) + ")</em>: " + esc(it.desc) + "</p>").join("") +
        "</article>"
      ).join("") + "</div>";
    root.querySelectorAll("[data-wcat]").forEach(b => b.addEventListener("click", () => { state.wCat = b.dataset.wcat; renderWeapons(); }));
  }

  function renderFleets() {
    const groups = [["all", "All (36)"], ["power", "Great Powers (10)"], ["guild", "Guilds (10)"], ["criminal", "Criminal (10)"], ["family", "Noble Families (6)"]];
    const list = S.fleets.filter(f => state.fleetGroup === "all" || f.group === state.fleetGroup);
    const maxW = Math.max(1, ...list.map(f => f.warships || 1));
    const maxLog = Math.log10(maxW + 10);

    root.innerHTML =
      '<div class="rg-filters">' + groups.map(([k, l]) => '<button type="button" class="chip' + (state.fleetGroup === k ? " active" : "") + '" data-fg="' + k + '">' + l + "</button>").join("") + "</div>" +
      '<div class="panel-box">' +
        '<div class="row-between"><h3 class="sub-title">Order of Battle — Warship Strength</h3><span class="mono-tag">Log Scale Bar · Exact Counts</span></div>' +
        '<div class="fleet-bars">' + list.map(f => {
          const e = entityInfo(f.id);
          const pct = f.warships ? Math.max(8, Math.round((Math.log10(f.warships + 10) / maxLog) * 100)) : 2;
          const c = f.counts;
          const breakdown = [
            c.titan ? c.titan + " Titan" : "",
            c.dreadnought ? c.dreadnought + " Dread" : "",
            c.battleship ? c.battleship + " BB/CV" : "",
            c.cruiser ? c.cruiser.toLocaleString() + " Cr" : "",
            c.destroyer ? c.destroyer.toLocaleString() + " DD" : "",
            c.frigate ? c.frigate.toLocaleString() + " FF" : "",
            c.corvette ? c.corvette.toLocaleString() + " Corv" : ""
          ].filter(Boolean).join(" · ");
          return '<div class="fleet-row">' +
            '<div class="fleet-row-head">' +
              '<a class="fleet-entity" href="' + e.href + '">' + (e.emblem ? '<img src="' + e.emblem + '" alt="" loading="lazy" />' : "") + "<strong>" + esc(f.name) + "</strong></a>" +
              '<span class="mono-tag">' + (f.warships ? f.warships.toLocaleString() + " warships" : "No navy") + "</span>" +
            "</div>" +
            '<div class="ship-bar-bg"><div class="ship-bar-fg fleet-bar-' + f.group + '" style="width:' + pct + '%"></div></div>' +
            '<div class="fleet-sub">' + (breakdown ? "<span>" + esc(breakdown) + "</span>" : "") + '<span class="muted-note">Commercial/Support: ' + esc(f.commercial) + "</span></div>" +
          "</div>";
        }).join("") + "</div>" +
      "</div>" +
      '<h3 class="sub-title mt-lg">Notable Named Flagships (' + S.flagships.length + ")</h3>" +
      '<div class="card-grid">' + S.flagships.map(fl => {
        const s = modelById[fl.model];
        const e = entityInfo(fl.owner);
        return '<article class="card">' +
          '<a class="ship-card-link" href="#/ships/' + fl.model + '">' + (s ? shipThumb(s) : "") +
            '<div class="card-head"><h3>' + esc(fl.name) + '</h3><span class="tag tag-amber">' + esc(fl.rank) + "</span></div>" +
          "</a>" +
          '<p class="muted-note">Class: <a class="org-back" href="#/ships/' + fl.model + '">' + esc(s ? s.name : fl.model) + "</a></p>" +
          "<p><strong>Owner:</strong> " + entityBadge(fl.owner) + " · <strong>Captain:</strong> " + esc(fl.captain) + "</p>" +
          "<p>" + esc(fl.status) + "</p>" +
        "</article>";
      }).join("") + "</div>" +
      '<h3 class="sub-title mt-lg">Great Power Fleet Doctrines</h3>' +
      '<div class="card-grid">' + S.doctrines.map(d => {
        const e = entityInfo(d.id);
        return '<article class="card"><div class="card-head has-emblem">' + (e.emblem ? '<img class="emblem emblem-power" src="' + e.emblem + '" alt="" loading="lazy" />' : "") + "<h3>" + esc(d.name) + "</h3></div><p>" + esc(d.doctrine) + "</p></article>";
      }).join("") + "</div>";

    root.querySelectorAll("[data-fg]").forEach(b => b.addEventListener("click", () => { state.fleetGroup = b.dataset.fg; renderFleets(); }));
  }

  function renderScale() {
    const maxLog = Math.log10(420000);
    root.innerHTML =
      '<div class="panel-box">' +
        '<div class="row-between"><h3 class="sub-title">Hull Length Comparison (12 Classes)</h3><span class="mono-tag">Logarithmic Visual Scale</span></div>' +
        '<div class="ship-scale">' + S.classes.map(c => {
          const pct = Math.max(8, Math.round((Math.log10(c.lengthM) / maxLog) * 100));
          const mult = Math.round(c.lengthM / 14);
          return '<div class="ship-bar-row"><div class="ship-bar-top"><strong>' + esc(c.name) + '</strong><span class="mono-tag">' + esc(c.range) + " (" + mult.toLocaleString() + '× Skiff)</span></div><div class="ship-bar-bg"><div class="ship-bar-fg" style="width:' + pct + '%"></div></div></div>';
        }).join("") + "</div>" +
      "</div>" +
      '<div class="card-grid mt-md">' + S.classes.map(c =>
        '<article class="card"><div class="card-head"><h3>' + esc(c.name) + '</h3><span class="tag">' + esc(c.range) + '</span></div>' +
          '<div class="badge-row"><span class="tag tag-amber">Rank: ' + esc(c.rankBand) + '</span><span class="tag tag-green">' + esc(c.priceBand) + "</span></div>" +
          "<p><strong>Role:</strong> " + esc(c.role) + "</p>" +
          '<button type="button" class="chip active mt-sm" data-cls-jump="' + c.id + '">Browse ' + S.models.filter(m => m.cls === c.id).length + " models ›</button>" +
        "</article>"
      ).join("") + "</div>";
    root.querySelectorAll("[data-cls-jump]").forEach(b => b.addEventListener("click", () => {
      state.cls = b.dataset.clsJump;
      state.tab = "catalog";
      location.hash = "#/ships";
      render();
    }));
  }

  function render() {
    tabBar.querySelectorAll("[data-ship-tab]").forEach(b => {
      const active = state.detail ? b.dataset.shipTab === "catalog" : b.dataset.shipTab === state.tab;
      b.classList.toggle("active", active);
    });
    if (state.detail && modelById[state.detail]) return renderSpec(modelById[state.detail]);
    if (state.tab === "compare") return renderCompare();
    if (state.tab === "makers") return renderMakers();
    if (state.tab === "weapons") return renderWeapons();
    if (state.tab === "fleets") return renderFleets();
    if (state.tab === "scale") return renderScale();
    return renderCatalog();
  }

  tabBar.addEventListener("click", e => {
    const b = e.target.closest("[data-ship-tab]");
    if (!b) return;
    const k = b.dataset.shipTab;
    const target = "#/ships" + (k === "catalog" ? "" : "/" + k);
    if (location.hash === target) { state.detail = null; state.tab = k; render(); }
    else location.hash = target;
  });

  function syncFromHash() {
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    if (parts[0] !== "ships") return;
    const a = parts[1] || "catalog";
    state.detail = null;
    if (modelById[a]) state.detail = a;
    else if (["compare", "makers", "weapons", "fleets", "scale"].includes(a)) state.tab = a;
    else state.tab = "catalog";
    render();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
  if (!(location.hash || "").startsWith("#/ships")) render();
})();
