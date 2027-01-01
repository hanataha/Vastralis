// Vastralis — Guilds, Underworld, Relationship Graph & Emblems UI
(function () {
  const D = window.VASTRALIS;
  const O = window.VASTRALIS_ORGS;
  if (!D || !O) return;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const orgById = Object.fromEntries(O.orgs.map(o => [o.id, o]));
  const powerById = Object.fromEntries(O.powers.map(p => [p.id, p]));
  const baseGuild = Object.fromEntries(D.guilds.map((g, i) => [g.name, g]));
  const baseCrim = Object.fromEntries(D.criminals.map((c, i) => [c.name, c]));

  const REL = {
    alliance: { label: "Alliance", color: "#38f59f" },
    partnership: { label: "Partnership", color: "#2dd4bf" },
    contract: { label: "Contract", color: "#22d3ee" },
    rivalry: { label: "Rivalry", color: "#ffb020" },
    feud: { label: "Feud", color: "#ff2a9d" },
    enemy: { label: "Enmity", color: "#ff4d6d" },
    turf: { label: "Turf war", color: "#fb7185" },
    truce: { label: "Truce", color: "#60a5fa" },
    debt: { label: "Debt", color: "#c084fc" },
    patron: { label: "Secret patronage", color: "#f472b6", dash: true },
    ally: { label: "Ally", color: "#38f59f" },
    client: { label: "Client", color: "#22d3ee" },
    wary: { label: "Wary", color: "#fbbf24" },
    tolerated: { label: "Tolerated", color: "#94a3b8" },
    secret: { label: "Secret tie", color: "#e879f9", dash: true }
  };

  function monogram(name, color) {
    const letters = name.replace(/^The\s+/, "").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="50,4 93,27 93,73 50,96 7,73 7,27" fill="#070b18" stroke="' + color + '" stroke-width="4"/><text x="50" y="61" text-anchor="middle" font-family="Orbitron,sans-serif" font-size="30" fill="' + color + '">' + letters + '</text></svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  function emblemSrc(o) { return o.emblem || monogram(o.name, o.color || "#00f0ff"); }
  function emblemImg(o, cls) {
    return '<img class="' + (cls || "emblem") + '" src="' + emblemSrc(o) + '" alt="' + esc(o.name) + ' emblem" loading="lazy" />';
  }

  // ---------- Guilds page ----------
  const content = document.getElementById("guilds-content");
  const tabBar = document.querySelector("#view-guilds .seg-tabs");
  if (!content || !tabBar) return;
  tabBar.classList.add("seg-tabs-5");
  tabBar.innerHTML = [
    ["guilds", "Guilds"], ["criminals", "Criminals"], ["relations", "Relations"], ["emblems", "Emblems"], ["economy", "Economy &amp; Law"]
  ].map(([k, l], i) => '<button type="button" class="seg-btn' + (i === 0 ? " active" : "") + '" data-org-tab="' + k + '">' + l + "</button>").join("");

  const state = { tab: "guilds", q: "", kind: "all", detail: null, detailTab: "overview" };

  function orgCard(o) {
    const base = o.type === "guild" ? baseGuild[o.name] : baseCrim[o.name];
    const meta = o.type === "guild" ? "HQ: " + (base ? base.hq : "") : "Leader: " + o.leader + (base ? " · Threat: " + base.threat : "");
    return '<a class="card org-card" href="#/guilds/' + o.id + '">' + emblemImg(o, "emblem emblem-card") +
      '<div class="org-card-body"><div class="card-head"><h3>' + esc(o.name) + '</h3><span class="tag' + (o.type === "criminal" ? " tag-mag" : "") + '">' + esc(o.kind) + "</span></div>" +
      '<p class="muted-note">' + esc(meta) + "</p><p>" + esc(base ? base.desc : "") + '</p><span class="org-more">Open dossier ›</span></div></a>';
  }

  function matches(o, q) {
    if (!q) return true;
    const hay = [o.name, o.kind, o.leader, o.hq, o.reach, o.services].concat(o.figures.map(f => f.name + " " + f.race + " " + f.title)).join(" ").toLowerCase();
    return hay.includes(q);
  }

  function renderList(type) {
    const q = state.q.toLowerCase();
    const list = O.orgs.filter(o => o.type === type && matches(o, q));
    const figHits = q ? O.orgs.filter(o => o.type === type).flatMap(o => o.figures.filter(f => (f.name + " " + f.race + " " + f.title).toLowerCase().includes(q)).map(f => ({ f, o }))) : [];
    content.innerHTML = '<div class="org-tools"><input type="search" class="hud-input" id="org-search" placeholder="Search ' + (type === "guild" ? "guilds" : "groups") + ', services, figures…" value="' + esc(state.q) + '" /></div>' +
      '<div class="org-list">' + (list.map(orgCard).join("") || '<p class="muted-note">No matches.</p>') + "</div>" +
      (figHits.length ? '<h3 class="sub-title org-sub">Figures</h3><div class="fig-hits">' + figHits.map(({ f, o }) => '<a class="fig-hit" href="#/guilds/' + o.id + '/figures"><strong>' + esc(f.name) + "</strong><span>" + esc(f.title) + " · " + esc(o.name) + "</span></a>").join("") + "</div>" : "");
    const input = document.getElementById("org-search");
    input.addEventListener("input", () => {
      state.q = input.value;
      const pos = input.selectionStart;
      renderList(type);
      const again = document.getElementById("org-search");
      again.focus();
      try { again.setSelectionRange(pos, pos); } catch (e) {}
    });
  }

  function tiesFor(id) {
    return O.relations.filter(r => r.a === id || r.b === id).map(r => ({ other: r.a === id ? r.b : r.a, type: r.type, note: r.note }));
  }
  function nodeInfo(id) {
    if (id.startsWith("power:")) { const p = powerById[id.slice(6)]; return { name: p.name, short: p.name.replace(/^(The )/, ""), emblem: p.emblem, color: "#ffb84d", href: "#/powers", kind: "power" }; }
    const o = orgById[id];
    return { name: o.name, short: o.short, emblem: emblemSrc(o), color: o.color, href: "#/guilds/" + o.id, kind: o.type };
  }

  function tieRow(t) {
    const n = nodeInfo(t.other);
    const rel = REL[t.type] || { label: t.type, color: "#fff" };
    return '<a class="tie-row" href="' + n.href + '"><img src="' + n.emblem + '" alt="" loading="lazy" /><div><div class="tie-top"><strong>' + esc(n.name) + '</strong><span class="rel-pill" style="--rc:' + rel.color + '">' + esc(rel.label) + "</span></div><p>" + esc(t.note) + "</p></div></a>";
  }

  function figureCard(f) {
    return '<article class="card fig-card"><div class="card-head"><h3>' + esc(f.name) + '</h3><span class="tag">' + esc(f.rank) + "</span></div>" +
      '<p class="muted-note">' + esc(f.title) + " · " + esc(f.race) + "</p>" +
      "<p><strong>Role:</strong> " + esc(f.role) + "</p>" +
      "<p><strong>Appearance:</strong> " + esc(f.appearance) + "</p>" +
      "<p><strong>Personality:</strong> " + esc(f.personality) + "</p>" +
      "<p><strong>Abilities:</strong> " + esc(f.abilities) + "</p>" +
      "<p><strong>Relationships:</strong> " + esc(f.relationships) + "</p>" +
      '<details class="fig-secret"><summary>Secret</summary><p>' + esc(f.secret) + "</p></details></article>";
  }

  function renderDetail(o) {
    const base = o.type === "guild" ? baseGuild[o.name] : baseCrim[o.name];
    const tabs = [["overview", "Overview"], ["structure", "Structure"], ["economy", "Economy"], ["ties", "Ties"], ["figures", "Figures"]];
    const dt = tabs.some(t => t[0] === state.detailTab) ? state.detailTab : "overview";
    let body = "";
    if (dt === "overview") {
      body = '<article class="card"><p>' + esc(base ? base.desc : "") + "</p>" +
        kv("Founded", o.founded) + (o.leader ? kv("Leader", o.leader) : "") + kv("HQ address", o.hq) + kv("Size", o.size) + kv("Territory & reach", o.reach) +
        kv(o.type === "guild" ? "Services" : "Rackets", o.services) + kv("Culture, colors & symbols", o.culture) + kv("Ambitions & conflicts", o.ambitions) +
        '<div class="hook-box"><strong>Story hooks</strong>' + o.hooks.map(h => "<p>" + esc(h) + "</p>").join("") + "</div></article>";
    } else if (dt === "structure") {
      body = '<article class="card">' + kv("Structure & internal ranks", o.structure) + kv("Membership & initiation", o.membership) + kv("Laws / code", o.laws) + kv("Fleet & signature tech", o.fleet) + "</article>";
    } else if (dt === "economy") {
      body = '<article class="card">' + kv("Economy & prices", o.economy) + kv("Powers", o.powers) + '<p class="muted-note">Prices are in Astral Credits (AC); 1 g gold = 100 AC.</p></article>';
    } else if (dt === "ties") {
      const ties = tiesFor(o.id);
      const groups = [["Guilds", t => !t.other.startsWith("power:") && orgById[t.other].type === "guild"], ["Criminal groups", t => !t.other.startsWith("power:") && orgById[t.other].type === "criminal"], ["Great powers", t => t.other.startsWith("power:")]];
      body = groups.map(([label, fn]) => { const ts = ties.filter(fn); return ts.length ? '<h3 class="sub-title org-sub">' + label + "</h3>" + ts.map(tieRow).join("") : ""; }).join("") +
        '<p class="org-graph-link"><a href="#/guilds/relations/' + o.id + '">See ' + esc(o.short) + " in the relationship graph ›</a></p>";
    } else {
      body = '<div class="fig-list">' + o.figures.map(figureCard).join("") + "</div>";
    }
    content.innerHTML = '<div class="org-detail-head"><a class="org-back" href="#/guilds/' + (o.type === "criminal" ? "criminals" : "guilds") + '">‹ ' + (o.type === "criminal" ? "Criminal groups" : "Guilds") + "</a></div>" +
      '<div class="org-hero">' + emblemImg(o, "emblem emblem-hero") + '<div><span class="tag' + (o.type === "criminal" ? " tag-mag" : "") + '">' + esc(o.kind) + "</span><h3>" + esc(o.name) + "</h3>" +
      '<p class="muted-note">' + esc(o.type === "guild" ? (base ? base.hq : "") : "Leader: " + o.leader) + "</p></div></div>" +
      '<div class="seg-tabs org-detail-tabs">' + tabs.map(([k, l]) => '<button type="button" class="seg-btn' + (k === dt ? " active" : "") + '" data-detail-tab="' + k + '">' + l + (k === "figures" ? " (" + o.figures.length + ")" : "") + "</button>").join("") + "</div>" +
      body;
    content.querySelectorAll("[data-detail-tab]").forEach(b => b.addEventListener("click", () => {
      location.hash = "#/guilds/" + o.id + (b.dataset.detailTab === "overview" ? "" : "/" + b.dataset.detailTab);
    }));
  }
  function kv(k, v) { return '<p class="kv"><strong>' + esc(k) + ":</strong> " + esc(v) + "</p>"; }

  // ---------- Relationship graph ----------
  const graph = { focus: null, filter: "all", types: new Set(Object.keys(REL)) };
  function renderGraph() {
    const W = 400, H = 520;
    const nodes = [];
    const place = (arr, cx, cy, rx, ry, start) => arr.forEach((n, i) => {
      const a = start + (i / arr.length) * Math.PI * 2;
      nodes.push({ ...n, x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
    });
    const guilds = O.orgs.filter(o => o.type === "guild").map(o => ({ id: o.id, short: o.short, emblem: emblemSrc(o), color: o.color, group: "guild" }));
    const crims = O.orgs.filter(o => o.type === "criminal").map(o => ({ id: o.id, short: o.short, emblem: emblemSrc(o), color: o.color, group: "criminal" }));
    const powers = O.powers.map(p => ({ id: "power:" + p.id, short: p.name.replace(" Sovereign Empire", "").replace("United Stellar ", "").replace("Holy Kingdom of ", "").replace("Iron Hegemony of ", "").replace("Draconic Ascendancy of ", "").replace(" Trade Republic", "").replace(" Confederacy", "").replace(" Umbral Kingdom", "").replace(" Collective", "").replace(" Dominion", ""), emblem: p.emblem, color: "#ffb84d", group: "power" }));
    // Two columns: guilds on the left (labels to the left), criminals on the right (labels to the right)
    guilds.forEach((n, i) => nodes.push({ ...n, x: 150, y: 40 + i * 38, anchor: "end" }));
    crims.forEach((n, i) => nodes.push({ ...n, x: 250, y: 40 + i * 38, anchor: "start" }));
    powers.forEach((n, i) => nodes.push({ ...n, x: 40 + i * 35.5, y: 470, anchor: "middle", below: true }));
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const groupOf = id => byId[id] ? byId[id].group : "";
    const visible = r => {
      if (!graph.types.has(r.type)) return false;
      const ga = groupOf(r.a), gb = groupOf(r.b);
      if (graph.filter === "guilds") return ga === "guild" && gb === "guild";
      if (graph.filter === "criminals") return ga === "criminal" && gb === "criminal";
      if (graph.filter === "cross") return (ga !== gb) && ga !== "power" && gb !== "power";
      if (graph.filter === "powers") return ga === "power" || gb === "power";
      return true;
    };
    const focus = graph.focus && byId[graph.focus] ? graph.focus : null;
    let lines = "";
    O.relations.forEach(r => {
      if (!visible(r)) return;
      const a = byId[r.a], b = byId[r.b];
      if (!a || !b) return;
      const rel = REL[r.type];
      const on = !focus || r.a === focus || r.b === focus;
      let mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      if (a.group !== "power" && b.group !== "power") {
        if (a.group === b.group) { mx += (a.group === "guild" ? 1 : -1) * (28 + Math.abs(a.y - b.y) * 0.22); }
        else { mx += (a.y - b.y) * 0.05; }
      } else { my -= 10; }
      lines += '<path d="M' + a.x.toFixed(1) + " " + a.y.toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + b.x.toFixed(1) + " " + b.y.toFixed(1) + '" fill="none" stroke="' + rel.color + '" stroke-width="' + (on && focus ? 2.2 : 1.2) + '" stroke-opacity="' + (focus ? (on ? 0.95 : 0.05) : 0.28) + '"' + (rel.dash ? ' stroke-dasharray="4 3"' : "") + " />";
    });
    const linked = new Set();
    if (focus) O.relations.forEach(r => { if (!visible(r)) return; if (r.a === focus) linked.add(r.b); if (r.b === focus) linked.add(r.a); });
    const circles = nodes.map(n => {
      const on = !focus || n.id === focus || linked.has(n.id);
      const r = n.id === focus ? 19 : 15;
      return '<g class="rg-node" data-id="' + n.id + '" opacity="' + (on ? 1 : 0.42) + '" style="cursor:pointer">' +
        '<circle cx="' + n.x.toFixed(1) + '" cy="' + n.y.toFixed(1) + '" r="' + (r + 2) + '" fill="#070b18" stroke="' + (n.id === focus ? "#fff" : n.group === "criminal" ? "#ff2a9d" : n.group === "guild" ? "#00f0ff" : "#ffb84d") + '" stroke-width="' + (n.id === focus ? 2.5 : 1.2) + '" />' +
        '<clipPath id="clip-' + n.id.replace(":", "-") + '"><circle cx="' + n.x.toFixed(1) + '" cy="' + n.y.toFixed(1) + '" r="' + r + '" /></clipPath>' +
        '<image href="' + n.emblem + '" x="' + (n.x - r).toFixed(1) + '" y="' + (n.y - r).toFixed(1) + '" width="' + r * 2 + '" height="' + r * 2 + '" clip-path="url(#clip-' + n.id.replace(":", "-") + ')" preserveAspectRatio="xMidYMid slice" />' +
        '<text x="' + (n.below ? n.x : n.anchor === "end" ? n.x - r - 5 : n.x + r + 5).toFixed(1) + '" y="' + (n.below ? n.y + r + 11 : n.y + 3).toFixed(1) + '" text-anchor="' + (n.below ? "middle" : n.anchor) + '" fill="#e8f1ff" font-size="9" font-family="Inter,sans-serif" paint-order="stroke" stroke="#05070e" stroke-width="2.5">' + esc(n.short) + "</text></g>";
    }).join("");
    const titles = '<text x="150" y="16" text-anchor="middle" fill="#00f0ff" font-size="11" font-family="Orbitron,sans-serif">GUILDS</text><text x="250" y="16" text-anchor="middle" fill="#ff2a9d" font-size="11" font-family="Orbitron,sans-serif">CRIMINALS</text><text x="200" y="428" text-anchor="middle" fill="#ffb84d" font-size="11" font-family="Orbitron,sans-serif">GREAT POWERS</text>';

    const filters = [["all", "All ties"], ["guilds", "Guild ↔ Guild"], ["criminals", "Criminal ↔ Criminal"], ["cross", "Guild ↔ Criminal"], ["powers", "Powers"]];
    let detail = '<p class="muted-note">Tap a node to highlight its ties. Tap it again to open its dossier.</p>';
    if (focus) {
      const info = nodeInfo(focus);
      const ties = O.relations.filter(r => (r.a === focus || r.b === focus) && visible(r)).map(r => ({ other: r.a === focus ? r.b : r.a, type: r.type, note: r.note }));
      detail = '<div class="rg-focus"><img src="' + info.emblem + '" alt="" /><div><strong>' + esc(info.name) + '</strong><p class="muted-note">' + ties.length + ' ties shown · <a href="' + info.href + '">Open dossier ›</a></p></div></div>' + ties.map(tieRow).join("");
    }
    const usedTypes = Object.keys(REL);
    content.innerHTML = '<div class="rg-filters">' + filters.map(([k, l]) => '<button type="button" class="chip' + (graph.filter === k ? " active" : "") + '" data-rg-filter="' + k + '">' + l + "</button>").join("") + "</div>" +
      '<div class="rg-wrap"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Relationship graph of guilds, criminal groups and great powers">' + titles + lines + circles + "</svg></div>" +
      '<div class="rg-legend">' + usedTypes.map(k => '<button type="button" class="legend-item' + (graph.types.has(k) ? "" : " off") + '" data-rg-type="' + k + '"><span class="legend-line" style="--rc:' + REL[k].color + (REL[k].dash ? ";border-top-style:dashed" : "") + '"></span>' + REL[k].label + "</button>").join("") + "</div>" +
      '<div class="relations-detail" id="rg-detail">' + detail + "</div>";
    content.querySelectorAll("[data-rg-filter]").forEach(b => b.addEventListener("click", () => { graph.filter = b.dataset.rgFilter; renderGraph(); }));
    content.querySelectorAll("[data-rg-type]").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.rgType;
      if (graph.types.has(k)) graph.types.delete(k); else graph.types.add(k);
      renderGraph();
    }));
    content.querySelectorAll(".rg-node").forEach(g => g.addEventListener("click", () => {
      const id = g.dataset.id;
      if (graph.focus === id) { location.hash = nodeInfo(id).href; return; }
      graph.focus = id;
      renderGraph();
    }));
  }

  function renderEmblems() {
    const groups = [
      ["Great Powers", O.powers.map(p => ({ name: p.name, emblem: p.emblem, href: "#/powers" }))],
      ["Guilds", O.orgs.filter(o => o.type === "guild").map(o => ({ name: o.name, emblem: emblemSrc(o), href: "#/guilds/" + o.id, pending: !o.emblem }))],
      ["Criminal Groups", O.orgs.filter(o => o.type === "criminal").map(o => ({ name: o.name, emblem: emblemSrc(o), href: "#/guilds/" + o.id, pending: !o.emblem }))],
      ["Families", O.families.map(f => ({ name: f.name, emblem: f.emblem, href: "#/families/" + f.id }))]
    ];
    content.innerHTML = groups.map(([title, items]) => '<h3 class="sub-title org-sub">' + title + '</h3><div class="emblem-grid">' + items.map(it => '<a class="emblem-tile" href="' + it.href + '"><img src="' + it.emblem + '" alt="' + esc(it.name) + ' emblem" loading="lazy" /><span>' + esc(it.name) + "</span>" + (it.pending ? '<small>Emblem pending</small>' : "") + "</a>").join("") + "</div>").join("");
  }

  function renderEconomy() {
    content.innerHTML = '<article class="card"><h3>Intergalactic Economy</h3>' +
      "<p><strong>Astral Credits (AC)</strong> issued by the Celestial Exchange serve as universal digital currency across all nine galaxies, backed by quantum ledgers. Off-grid frontier deals and Black Worlds use crystallized <strong>Flux-Chips</strong>.</p>" +
      "<p><strong>High-Value Trade:</strong> Refined Flux Crystals, Unit+ Monster Cores, Star-Lotus Elixirs, Karn Star-Steel, Precursor Relics, and licensed Fold-Drive Cores.</p></article>" +
      '<article class="card mt-md"><h3>Concord Law &amp; Wartime Penal Servitude</h3>' +
      "<p>Under the <strong>Concord Accords</strong>, chattel slavery is outlawed in peacetime across the Federation, Sylvaran Dominion, and Kessari Republic. During declared wars, empires and frontier kingdoms legally sentence convicted felons to fixed-term penal labor.</p>" +
      "<p>Illegal trafficking by groups like <strong>The Chainmasters</strong> persists on unregistered Black Worlds; liberation contracts carry top bounties at the Iron Contract Guild.</p></article>";
  }

  function render() {
    tabBar.querySelectorAll("[data-org-tab]").forEach(b => {
      const k = b.dataset.orgTab;
      const active = state.detail ? (orgById[state.detail].type === "criminal" ? "criminals" : "guilds") === k : state.tab === k;
      b.classList.toggle("active", active);
    });
    if (state.detail) return renderDetail(orgById[state.detail]);
    if (state.tab === "guilds" || state.tab === "criminals") return renderList(state.tab === "guilds" ? "guild" : "criminal");
    if (state.tab === "relations") return renderGraph();
    if (state.tab === "emblems") return renderEmblems();
    return renderEconomy();
  }

  tabBar.addEventListener("click", e => {
    const b = e.target.closest("[data-org-tab]");
    if (!b) return;
    const k = b.dataset.orgTab;
    state.q = "";
    const target = "#/guilds" + (k === "guilds" ? "" : "/" + k);
    if (location.hash === target) { state.detail = null; state.tab = k; render(); }
    else location.hash = target;
  });

  function syncFromHash() {
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    if (parts[0] !== "guilds") return;
    const a = parts[1] || "guilds";
    state.detail = null;
    if (orgById[a]) {
      state.detail = a;
      state.detailTab = parts[2] || "overview";
    } else if (a === "relations") {
      state.tab = "relations";
      if (parts[2] && (orgById[parts[2]] || parts[2].startsWith("power:"))) graph.focus = parts[2];
    } else if (["criminals", "emblems", "economy"].includes(a)) {
      state.tab = a;
    } else {
      state.tab = "guilds";
    }
    render();
    if (state.detail || parts[1]) window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
  if (!(location.hash || "").startsWith("#/guilds")) render();

  // ---------- Emblems on power panels ----------
  const cards = document.querySelectorAll("#powers-list .card");
  cards.forEach((card, i) => {
    const p = D.powers[i];
    if (!p) return;
    const info = powerById[p.id];
    if (!info) return;
    const head = card.querySelector(".card-head");
    if (!head || head.querySelector(".emblem")) return;
    const img = document.createElement("img");
    img.className = "emblem emblem-power";
    img.src = info.emblem;
    img.alt = p.name + " emblem";
    img.loading = "lazy";
    head.insertBefore(img, head.firstChild);
    head.classList.add("has-emblem");
  });
})();
