// Vastralis — expanded phone-first Bestiary
(function () {
  "use strict";
  const W = window.VASTRALIS_MONSTERS, D = window.VASTRALIS;
  if (!W) return;
  const M = W.monsters, byId = {};
  M.forEach(m => { byId[m.id] = m; });
  const RO = W.rankOrder;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clsName = id => (W.classes.find(c => c.id === id) || {}).name || id;
  const galName = id => ((D.galaxies || []).find(g => g.id === id) || {}).name || id;
  const habName = id => (W.habitatGroups.find(h => h.id === id) || {}).name || id;
  const seasonName = id => id === "all" ? "Year-round" : ((W.seasons.find(s => s.id === id) || {}).name || id);
  const ac = n => n == null ? "—" : n >= 1e9 ? (n / 1e9).toFixed(n % 1e9 ? 1 : 0) + "B AC" : n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + "M AC" : n.toLocaleString("en-US") + " AC";
  const bounty = m => !m.bounty || (!m.bounty[0] && !m.bounty[1]) ? "No bounty (unsanctioned)" : ac(m.bounty[0]) + " – " + ac(m.bounty[1]);
  const threatLabel = m => W.threatLabels[m.threatLevel];
  const sizeTxt = m => m.sizeM == null ? m.size : m.sizeM >= 1000 ? (m.sizeM / 1000).toLocaleString("en-US") + " km" : m.sizeM + " m";

  const root = document.getElementById("bestiary-app");
  if (!root) return;
  const state = { q: "", cls: "", rank: "", hab: "", gal: "", threat: "", season: "", sort: "rank", tab: "list", openFilters: false };

  function tabs(active) {
    const t = [["list", "List", "#/bestiary"], ["habitats", "Habitats", "#/bestiary/habitats"], ["calendar", "Calendar", "#/bestiary/calendar"], ["drops", "Drops & Bounties", "#/bestiary/drops"], ["size", "Size", "#/bestiary/size"]];
    return '<nav class="bx-tabs" aria-label="Bestiary views">' + t.map(x => '<a class="bx-tab' + (x[0] === active ? " active" : "") + '" href="' + x[2] + '">' + x[1] + "</a>").join("") + "</nav>";
  }
  function thumb(m, extra) {
    return '<img class="bx-img' + (m.art ? "" : " bx-sil") + (extra ? " " + extra : "") + '" src="' + m.img + '" alt="' + esc(m.name) + (m.art ? "" : " (silhouette placeholder)") + '" loading="lazy" data-lb-title="' + esc(m.name) + '" />';
  }
  function badges(m) {
    return '<span class="bx-rank r-' + m.rank.toLowerCase() + '">' + m.rank + "</span>" +
      '<span class="bx-badge">' + esc(clsName(m.cls)) + "</span>" +
      '<span class="bx-badge t' + m.threatLevel + '">' + esc(threatLabel(m)) + "</span>";
  }
  function card(m) {
    return '<a class="bx-card" href="#/bestiary/m/' + m.id + '">' + thumb(m) +
      '<div class="bx-card-body"><strong>' + esc(m.name) + "</strong>" +
      '<div class="bx-badges">' + badges(m) + "</div>" +
      '<small>' + esc(m.habitat) + " · " + esc(m.size) + "</small>" +
      '<small class="bx-when">' + esc(m.months.length >= 11 ? "Year-round" : m.seasons.map(seasonName).join(", ")) + "</small></div></a>";
  }
  function sel(key, label, opts) {
    return '<label class="bx-f"><span>' + label + '</span><select data-k="' + key + '"><option value="">Any</option>' +
      opts.map(o => '<option value="' + esc(o[0]) + '"' + (state[key] === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>").join("") + "</select></label>";
  }
  function filtered() {
    const q = state.q.trim().toLowerCase();
    let list = M.filter(m =>
      (!state.cls || m.cls === state.cls) &&
      (!state.rank || m.rank === state.rank) &&
      (!state.hab || m.habitatGroups.includes(state.hab)) &&
      (!state.gal || m.galaxies.includes(state.gal)) &&
      (!state.threat || String(m.threatLevel) === state.threat) &&
      (!state.season || m.seasons.includes(state.season) || (state.season !== "all" && m.seasons.includes("all"))) &&
      (!q || [m.name, m.habitat, m.desc, m.appearance, m.when, m.behavior, clsName(m.cls), ...m.biomes, ...m.drops.map(d => d.name), ...m.places.map(p => p.label), ...m.galaxies.map(galName)].join(" ").toLowerCase().includes(q)));
    const ri = m => RO.indexOf(m.rank);
    const dropV = m => m.drops.reduce((a, d) => a + (d.valueAc || 0), 0);
    const sorters = {
      rank: (a, b) => ri(a) - ri(b) || a.name.localeCompare(b.name),
      "rank-desc": (a, b) => ri(b) - ri(a) || a.name.localeCompare(b.name),
      name: (a, b) => a.name.localeCompare(b.name),
      size: (a, b) => (b.sizeM || 1e12) - (a.sizeM || 1e12),
      bounty: (a, b) => (b.bounty[1] || 0) - (a.bounty[1] || 0) || ri(b) - ri(a),
      drop: (a, b) => dropV(b) - dropV(a)
    };
    return list.sort(sorters[state.sort] || sorters.rank);
  }
  function activeCount() { return ["cls", "rank", "hab", "gal", "threat", "season"].filter(k => state[k]).length; }

  function renderList() {
    const list = filtered();
    root.innerHTML = tabs("list") +
      '<div class="bx-toolbar"><input type="search" id="bx-q" class="hud-input" placeholder="Search ' + M.length + ' monsters, habitats, drops…" value="' + esc(state.q) + '" />' +
      '<button type="button" class="chip bx-ftoggle" id="bx-ftoggle">Filters' + (activeCount() ? " (" + activeCount() + ")" : "") + "</button></div>" +
      '<div class="bx-filters' + (state.openFilters ? "" : " hidden") + '">' +
        sel("cls", "Class", W.classes.map(c => [c.id, c.name])) +
        sel("rank", "Rank", RO.map(r => [r, r])) +
        sel("hab", "Habitat", W.habitatGroups.map(h => [h.id, h.name])) +
        sel("gal", "Galaxy", (D.galaxies || []).map(g => [g.id, g.name])) +
        sel("threat", "Threat", [1, 2, 3, 4, 5].map(t => [String(t), W.threatLabels[t]])) +
        sel("season", "Season", [["all", "Year-round"]].concat(W.seasons.map(s => [s.id, s.name]))) +
        '<button type="button" class="chip" id="bx-clear">Clear filters</button></div>' +
      '<div class="bx-sortrow"><span id="bx-count">' + list.length + " of " + M.length + ' monsters</span><label>Sort <select id="bx-sort">' +
        [["rank", "Rank ↑"], ["rank-desc", "Rank ↓"], ["name", "Name"], ["size", "Size"], ["bounty", "Bounty"], ["drop", "Drop value"]].map(o => '<option value="' + o[0] + '"' + (state.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select></label></div>" +
      '<div class="bx-grid" id="bx-grid">' + (list.map(card).join("") || '<p class="muted-note">No monsters match.</p>') + "</div>" +
      '<p class="muted-note bx-foot">Painted art: ' + M.filter(m => m.art).length + (M.every(m => m.art) ? " of " + M.length + " monsters.</p>" : " monsters. The rest show class silhouettes until painted.</p>");
    const q = document.getElementById("bx-q");
    q.addEventListener("input", () => { state.q = q.value; refreshGrid(); });
    document.getElementById("bx-ftoggle").addEventListener("click", () => { state.openFilters = !state.openFilters; root.querySelector(".bx-filters").classList.toggle("hidden", !state.openFilters); });
    root.querySelectorAll(".bx-filters select").forEach(s => s.addEventListener("change", () => { state[s.dataset.k] = s.value; refreshGrid(); document.getElementById("bx-ftoggle").textContent = "Filters" + (activeCount() ? " (" + activeCount() + ")" : ""); }));
    document.getElementById("bx-clear").addEventListener("click", () => { ["cls", "rank", "hab", "gal", "threat", "season"].forEach(k => state[k] = ""); state.q = ""; renderList(); state.openFilters = true; root.querySelector(".bx-filters").classList.remove("hidden"); });
    document.getElementById("bx-sort").addEventListener("change", e => { state.sort = e.target.value; refreshGrid(); });
  }
  function refreshGrid() {
    const list = filtered();
    document.getElementById("bx-grid").innerHTML = list.map(card).join("") || '<p class="muted-note">No monsters match.</p>';
    document.getElementById("bx-count").textContent = list.length + " of " + M.length + " monsters";
  }

  function monthStrip(m) {
    return '<div class="bx-months" aria-label="Months active">' + W.months.map((n, i) => '<span class="' + (m.months.includes(i + 1) ? "on" : "") + '" title="' + n + '">' + (i + 1) + "</span>").join("") + "</div>";
  }
  function placeLinks(m) {
    if (!m.places.length) return '<p class="muted-note">No fixed catalogue site; roams unmapped space.</p>';
    return '<ul class="bx-places">' + m.places.map(p => '<li><a href="#/atlas/' + p.path + '">' + esc(p.label) + '</a> <a class="chip bx-map" href="#/starmap/at/' + p.path + '">View on map</a></li>').join("") + "</ul>";
  }
  function sizeCompare(m) {
    const refs = [["Human", 1.8], ["Hunter gunship", 60], ["Destroyer", 1200]];
    const mine = m.sizeM;
    const items = refs.map(r => ({ name: r[0], v: r[1] })).concat([{ name: m.name, v: mine, me: true }]);
    const max = Math.max(...items.map(i => i.v || 0), 1);
    return '<div class="bx-size">' + items.map(i => {
      const w = i.v == null ? 100 : Math.max(2, Math.sqrt(i.v / max) * 100);
      return '<div class="bx-size-row' + (i.me ? " me" : "") + '"><span>' + esc(i.name) + '</span><i style="width:' + w.toFixed(1) + '%"></i><b>' + (i.v == null ? esc(m.size) : i.v >= 1000 ? i.v / 1000 + " km" : i.v + " m") + "</b></div>";
    }).join("") + '<small class="muted-note">Bars use a square-root scale so small and huge creatures fit together.</small></div>';
  }
  function renderDetail(id) {
    const m = byId[id];
    if (!m) { root.innerHTML = tabs("") + '<p>Unknown monster. <a href="#/bestiary">Back to bestiary</a></p>'; return; }
    const idx = M.indexOf(m);
    const prev = M[(idx - 1 + M.length) % M.length], next = M[(idx + 1) % M.length];
    const same = M.filter(x => x !== m && x.cls === m.cls).slice(0, 6);
    root.innerHTML = tabs("") +
      '<a class="bx-back" href="#/bestiary">‹ Bestiary</a>' +
      '<article class="bx-detail">' +
      '<div class="bx-hero">' + thumb(m, "bx-hero-img") + (m.art ? "" : '<span class="bx-ph">Silhouette · art pending</span>') + "</div>" +
      "<h2>" + esc(m.name) + "</h2>" +
      '<div class="bx-badges">' + badges(m) + (m.canon ? '<span class="bx-badge canon">Canon</span>' : '<span class="bx-badge">New</span>') + "</div>" +
      (m.rankNote ? '<p class="muted-note">' + esc(m.rankNote) + "</p>" : "") +
      '<dl class="bx-facts"><div><dt>Size</dt><dd>' + esc(m.size) + "</dd></div><div><dt>Habitat</dt><dd>" + esc(m.habitat) + "</dd></div><div><dt>Bounty</dt><dd>" + bounty(m) + "</dd></div><div><dt>Party</dt><dd>" + esc(m.party) + "</dd></div></dl>" +
      '<section class="bx-sec"><h3>Appearance</h3><p>' + esc(m.appearance) + "</p></section>" +
      '<section class="bx-sec"><h3>Habitat &amp; Range</h3><div class="bx-chips">' + m.biomes.map(b => "<span class=\"chip\">" + esc(b) + "</span>").join("") + "</div>" +
        '<div class="bx-chips">' + m.habitatGroups.map(h => '<a class="chip" href="#/bestiary/habitats">' + esc(habName(h)) + "</a>").join("") + "</div>" +
        "<h4>Galaxies</h4><div class=\"bx-chips\">" + m.galaxies.map(g => '<a class="chip" href="#/atlas/' + g + '">' + esc(galName(g)) + "</a>").join("") + "</div>" +
        "<h4>Known places</h4>" + placeLinks(m) + "</section>" +
      '<section class="bx-sec"><h3>When It Appears</h3>' + monthStrip(m) + '<div class="bx-chips">' + m.seasons.map(s => '<a class="chip" href="#/bestiary/calendar">' + esc(seasonName(s)) + "</a>").join("") + "</div><p>" + esc(m.when) + "</p></section>" +
      '<section class="bx-sec"><h3>Behavior, Diet &amp; Ecology</h3><p>' + esc(m.behavior) + "</p><p><strong>Diet:</strong> " + esc(m.diet) + "</p></section>" +
      '<section class="bx-sec bx-two"><div><h3>Abilities</h3><ul>' + m.abilities.map(a => "<li>" + esc(a) + "</li>").join("") + '</ul></div><div><h3>Weaknesses</h3><ul>' + m.weaknesses.map(a => "<li>" + esc(a) + "</li>").join("") + "</ul></div></section>" +
      '<section class="bx-sec"><h3>Threat &amp; Hunt</h3><p>' + esc(m.threat) + "</p><p><strong>Recommended party:</strong> " + esc(m.party) + "<br><strong>Ships:</strong> " + esc(m.ships) + "<br><strong>Lodge bounty:</strong> " + bounty(m) + "</p></section>" +
      '<section class="bx-sec"><h3>Drops &amp; Materials</h3>' + (m.drops.length ? '<table class="bx-table"><tr><th>Material</th><th>Market value</th></tr>' + m.drops.map(d => "<tr><td>" + esc(d.name) + "</td><td>" + esc(d.valueLabel) + "</td></tr>").join("") + "</table>" : '<p class="muted-note">No certified drop recorded.</p>') + "</section>" +
      '<section class="bx-sec"><h3>Size Comparison</h3>' + sizeCompare(m) + "</section>" +
      '<section class="bx-sec"><h3>Lore &amp; Sightings</h3><p>' + esc(m.lore) + "</p>" + (m.variants.length ? "<p><strong>Variants:</strong> " + m.variants.map(esc).join("; ") + "</p>" : "") + "</section>" +
      (same.length ? '<section class="bx-sec"><h3>Same Class</h3><div class="bx-chips">' + same.map(x => '<a class="chip" href="#/bestiary/m/' + x.id + '">' + esc(x.name) + "</a>").join("") + "</div></section>" : "") +
      '<div class="bx-pn"><a href="#/bestiary/m/' + prev.id + '">‹ ' + esc(prev.name) + '</a><a href="#/bestiary/m/' + next.id + '">' + esc(next.name) + " ›</a></div>" +
      "</article>";
  }

  function renderHabitats() {
    root.innerHTML = tabs("habitats") + '<p class="bx-lead">Where monsters live. Each habitat lists its creatures; place names link to the Place Catalogue.</p>' +
      W.habitatGroups.map(h => {
        const list = M.filter(m => m.habitatGroups.includes(h.id)).sort((a, b) => RO.indexOf(a.rank) - RO.indexOf(b.rank));
        const places = {};
        list.forEach(m => m.places.forEach(p => { places[p.path] = p.label; }));
        return '<details class="bx-group"' + (h.id === "docks" ? " open" : "") + '><summary><strong>' + esc(h.name) + "</strong><span>" + list.length + "</span></summary>" +
          '<div class="bx-chips">' + Object.keys(places).slice(0, 10).map(p => '<a class="chip" href="#/atlas/' + p + '">' + esc(places[p]) + "</a>").join("") + "</div>" +
          '<div class="bx-mini">' + list.map(m => '<a href="#/bestiary/m/' + m.id + '">' + thumb(m) + "<span>" + esc(m.name) + "</span><b>" + m.rank + "</b></a>").join("") + "</div></details>";
      }).join("") +
      '<h3 class="sub-title mt-lg">By Galaxy</h3>' +
      '<div class="bx-galaxies">' + (D.galaxies || []).map(g => {
        const list = M.filter(m => m.galaxies.includes(g.id));
        return '<details class="bx-group"><summary><strong>' + esc(g.name) + "</strong><span>" + list.length + '</span></summary><div class="bx-chips"><a class="chip" href="#/atlas/' + g.id + '">Catalogue</a><a class="chip" href="#/starmap/at/' + g.id + '">View on map</a></div><div class="bx-chips">' + list.map(m => '<a class="chip" href="#/bestiary/m/' + m.id + '">' + esc(m.name) + " · " + m.rank + "</a>").join("") + "</div></details>";
      }).join("") + "</div>";
  }

  function renderCalendar() {
    const eco = W.ecology;
    root.innerHTML = tabs("calendar") + '<p class="bx-lead">The Known Reach Reckoning year has 12 months of 30 days. Monster activity follows six seasons.</p>' +
      '<div class="bx-cal">' + W.months.map((n, i) => {
        const mo = i + 1;
        const ss = W.seasons.filter(s => s.months.includes(mo)).map(s => s.name).join(" / ");
        const list = M.filter(m => m.months.includes(mo) && m.months.length < 11);
        return '<div class="bx-month"><div class="bx-month-h"><strong>' + n + "</strong><small>" + esc(ss) + '</small><b>' + list.length + '</b></div><div class="bx-chips">' + list.map(m => '<a class="chip" href="#/bestiary/m/' + m.id + '">' + esc(m.name) + "</a>").join("") + "</div></div>";
      }).join("") + "</div>" +
      '<h3 class="sub-title mt-lg">Seasons</h3>' + W.seasons.map(s => '<div class="bx-season"><strong>' + esc(s.name) + "</strong> <small>Months " + s.months.join(", ") + "</small><p>" + esc(s.desc) + '</p><div class="bx-chips">' + M.filter(m => m.seasons.includes(s.id)).map(m => '<a class="chip" href="#/bestiary/m/' + m.id + '">' + esc(m.name) + "</a>").join("") + "</div></div>").join("") +
      '<div class="bx-season"><strong>Year-round</strong><div class="bx-chips">' + M.filter(m => m.seasons.includes("all")).map(m => '<a class="chip" href="#/bestiary/m/' + m.id + '">' + esc(m.name) + "</a>").join("") + "</div></div>" +
      '<h3 class="sub-title mt-lg">Migration Routes</h3>' + eco.migrations.map(x => '<div class="bx-season"><strong>' + esc(x.name) + "</strong> <small>Months " + x.months.join(", ") + "</small><p>" + esc(x.route) + "</p><p class=\"muted-note\">" + esc(x.note) + "</p></div>").join("") +
      '<h3 class="sub-title mt-lg">Outbreaks</h3>' + eco.outbreaks.map(x => '<div class="bx-season"><strong>' + esc(x.name) + "</strong> <small>Months " + x.months.join(", ") + "</small><p>" + esc(x.note) + "</p></div>").join("") +
      '<h3 class="sub-title mt-lg">Food Web</h3><ul class="bx-list">' + eco.foodWeb.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" +
      '<h3 class="sub-title mt-lg">Hunters\' Lodge Rules</h3><ul class="bx-list">' + W.hunterRules.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  }

  function renderDrops() {
    const rows = M.slice().sort((a, b) => RO.indexOf(a.rank) - RO.indexOf(b.rank));
    root.innerHTML = tabs("drops") + '<p class="bx-lead">Harvestable materials, market value and Hunters\' Lodge bounties by rank.</p>' +
      '<div class="bx-tablewrap"><table class="bx-table" id="bx-drops"><tr><th>Monster</th><th>Rank</th><th>Drop</th><th>Value</th><th>Bounty</th></tr>' +
      rows.map(m => "<tr><td><a href=\"#/bestiary/m/" + m.id + '">' + esc(m.name) + "</a></td><td>" + m.rank + "</td><td>" + (m.drops.length ? m.drops.map(d => esc(d.name)).join(", ") : "—") + "</td><td>" + (m.drops.length ? m.drops.map(d => esc(d.valueLabel)).join(", ") : "—") + "</td><td>" + bounty(m) + "</td></tr>").join("") + "</table></div>";
  }

  function renderSize() {
    const list = M.filter(m => m.sizeM != null).sort((a, b) => a.sizeM - b.sizeM);
    const max = list[list.length - 1].sizeM;
    const unknown = M.filter(m => m.sizeM == null);
    root.innerHTML = tabs("size") + '<p class="bx-lead">Smallest to largest. Bar length uses a square-root scale; a human is 1.8 m.</p>' +
      '<div class="bx-size bx-size-all">' + list.map(m => '<a class="bx-size-row" href="#/bestiary/m/' + m.id + '"><span>' + esc(m.name) + '</span><i style="width:' + Math.max(2, Math.sqrt(m.sizeM / max) * 100).toFixed(1) + '%"></i><b>' + esc(sizeTxt(m)) + "</b></a>").join("") + "</div>" +
      (unknown.length ? '<h3 class="sub-title mt-lg">Beyond Measure</h3><div class="bx-chips">' + unknown.map(m => '<a class="chip" href="#/bestiary/m/' + m.id + '">' + esc(m.name) + " · " + esc(m.size) + "</a>").join("") + "</div>" : "");
  }

  function sync() {
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    if (parts[0] !== "bestiary") return;
    if (parts[1] === "m") renderDetail(decodeURIComponent(parts[2] || ""));
    else if (parts[1] === "habitats") renderHabitats();
    else if (parts[1] === "calendar") renderCalendar();
    else if (parts[1] === "drops") renderDrops();
    else if (parts[1] === "size") renderSize();
    else renderList();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", sync);
  sync();
})();
