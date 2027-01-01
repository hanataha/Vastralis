// Vastralis — Figures roster with portraits and detail pages
(function () {
  "use strict";
  const F = window.VASTRALIS_FIGURES, D = window.VASTRALIS, S = window.VASTRALIS_SHIPS;
  if (!F) return;
  const figs = F.figures, byId = {};
  figs.forEach(f => { byId[f.id] = f; });
  const RO = F.rankOrder;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const root = document.getElementById("figures-app");
  if (!root) return;
  const state = { q: "", group: "", aff: "", race: "", rank: "", art: "", sort: "default" };

  function placeholder(f) {
    const initial = esc(f.name.replace(/^(The|Emperor|Crown Princess)\s+/, "").charAt(0) || "?");
    return '<div class="fg-ph" aria-label="Portrait pending"><span>' + initial + '</span><small>Portrait pending</small></div>';
  }
  function portrait(f, cls) {
    if (f.portrait) return '<img class="fg-img ' + (cls || "") + '" src="' + f.portrait + '" alt="Portrait of ' + esc(f.name) + '" loading="lazy" data-lb-title="' + esc(f.name) + '" />';
    return placeholder(f);
  }
  function card(f) {
    return '<a class="fg-card" href="#/figures/' + f.id + '"><div class="fg-thumb">' + portrait(f) + '<span class="fg-rank">' + esc(f.rank) + "</span>" + (f.new ? '<span class="fg-new">New</span>' : "") + "</div>" +
      '<div class="fg-body"><strong>' + esc(f.name) + "</strong><small>" + esc(f.title || "") + "</small>" + (f.title ? "" : "<small>" + esc(f.role || "") + "</small>") + "<small class=\"fg-aff\">" + esc(f.affiliation) + "</small></div></a>";
  }
  function sel(key, label, opts) {
    return '<label class="bx-f"><span>' + label + '</span><select data-k="' + key + '"><option value="">Any</option>' +
      opts.map(o => '<option value="' + esc(o[0]) + '"' + (state[key] === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>").join("") + "</select></label>";
  }
  function uniq(arr) { return [...new Set(arr.filter(Boolean))].sort((a, b) => a.localeCompare(b)); }
  function filtered() {
    const q = state.q.trim().toLowerCase();
    const list = figs.filter(f =>
      (!state.group || f.group === state.group) &&
      (!state.aff || f.affiliation === state.aff) &&
      (!state.race || f.raceGroup === state.race) &&
      (!state.rank || f.rank === state.rank) &&
      (!state.art || (state.art === "painted" ? !!f.portrait : !f.portrait)) &&
      (!q || [f.name, f.title, f.affiliation, f.race, f.role, f.group, f.path].join(" ").toLowerCase().includes(q)));
    const ri = f => RO.indexOf(f.rank);
    const order = f => f.headline ? f.headline : f.new ? 500 : 200;
    const sorters = {
      default: (a, b) => order(a) - order(b) || ri(b) - ri(a) || a.name.localeCompare(b.name),
      "rank-desc": (a, b) => ri(b) - ri(a) || a.name.localeCompare(b.name),
      rank: (a, b) => ri(a) - ri(b) || a.name.localeCompare(b.name),
      name: (a, b) => a.name.localeCompare(b.name)
    };
    return list.sort(sorters[state.sort] || sorters.default);
  }
  function renderList() {
    const list = filtered();
    const painted = figs.filter(f => f.portrait).length;
    root.innerHTML =
      '<div class="bx-toolbar"><input type="search" id="fg-q" class="hud-input" placeholder="Search ' + figs.length + ' figures, titles, affiliations…" value="' + esc(state.q) + '" />' +
      '<button type="button" class="chip" id="fg-ftoggle">Filters</button></div>' +
      '<div class="bx-filters hidden" id="fg-filters">' +
        sel("group", "Group", F.groups.map(g => [g, g])) +
        sel("aff", "Affiliation", uniq(figs.map(f => f.affiliation)).map(a => [a, a])) +
        sel("race", "Race", uniq(figs.map(f => f.raceGroup)).map(a => [a, a])) +
        sel("rank", "Rank", RO.map(r => [r, r])) +
        sel("art", "Portrait", [["painted", "Painted"], ["pending", "Pending"]]) +
        '<button type="button" class="chip" id="fg-clear">Clear filters</button></div>' +
      '<div class="bx-sortrow"><span id="fg-count">' + list.length + " of " + figs.length + ' figures · ' + painted + ' portraits</span><label>Sort <select id="fg-sort">' +
        [["default", "Featured"], ["rank-desc", "Rank ↓"], ["rank", "Rank ↑"], ["name", "Name"]].map(o => '<option value="' + o[0] + '"' + (state.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select></label></div>" +
      '<div class="fg-grid" id="fg-grid">' + (list.map(card).join("") || '<p class="muted-note">No figures match.</p>') + "</div>";
    const q = document.getElementById("fg-q");
    q.addEventListener("input", () => { state.q = q.value; refresh(); });
    document.getElementById("fg-ftoggle").addEventListener("click", () => document.getElementById("fg-filters").classList.toggle("hidden"));
    root.querySelectorAll("#fg-filters select").forEach(s => s.addEventListener("change", () => { state[s.dataset.k] = s.value; refresh(); }));
    document.getElementById("fg-clear").addEventListener("click", () => { ["group", "aff", "race", "rank", "art"].forEach(k => state[k] = ""); state.q = ""; renderList(); });
    document.getElementById("fg-sort").addEventListener("change", e => { state.sort = e.target.value; refresh(); });
  }
  function refresh() {
    const list = filtered();
    document.getElementById("fg-grid").innerHTML = list.map(card).join("") || '<p class="muted-note">No figures match.</p>';
    document.getElementById("fg-count").textContent = list.length + " of " + figs.length + " figures · " + figs.filter(f => f.portrait).length + " portraits";
  }
  function shipLink(name) {
    const fl = S && (S.flagships || []).find(x => x.name === name || name.startsWith(x.name));
    return fl ? '<a class="chip" href="#/ships">' + esc(name) + "</a>" : '<span class="chip">' + esc(name) + "</span>";
  }
  function renderDetail(id) {
    const f = byId[id];
    if (!f) { root.innerHTML = '<p>Unknown figure. <a href="#/figures">Back to figures</a></p>'; return; }
    const idx = figs.indexOf(f);
    const list = filtered();
    const li = list.indexOf(f);
    const pool = li >= 0 ? list : figs;
    const pi = pool.indexOf(f);
    const prev = pool[(pi - 1 + pool.length) % pool.length], next = pool[(pi + 1) % pool.length];
    const related = figs.filter(x => x !== f && x.affiliation && x.affiliation === f.affiliation).slice(0, 8);
    const links = [];
    if (f.power) links.push('<a class="chip" href="#/powers">' + esc(f.power.name) + "</a>");
    (f.powers || []).forEach(pid => { const p = (D.powers || []).find(x => x.id === pid); if (p && (!f.power || p.id !== f.power.id)) links.push('<a class="chip" href="#/powers">' + esc(p.name) + "</a>"); });
    (f.orgs || []).forEach(o => links.push('<a class="chip" href="#/guilds/' + o.id + '/figures">' + esc(o.name) + "</a>"));
    (f.families || []).forEach(fm => links.push('<a class="chip" href="#/families">' + esc(fm.name) + " · " + esc(fm.role) + "</a>"));
    root.innerHTML = '<a class="bx-back" href="#/figures">‹ Figures</a>' +
      '<article class="fg-detail"><div class="fg-hero">' + portrait(f, "fg-hero-img") + "</div>" +
      "<h2>" + esc(f.name) + "</h2>" +
      '<div class="bx-badges"><span class="bx-rank">' + esc(f.rank) + '</span><span class="bx-badge">' + esc(f.group) + "</span>" + (f.new ? '<span class="bx-badge canon">New</span>' : '<span class="bx-badge canon">Canon</span>') + "</div>" +
      '<dl class="bx-facts"><div><dt>Title</dt><dd>' + esc(f.title || "—") + "</dd></div><div><dt>Race</dt><dd>" + esc(f.race) + "</dd></div><div><dt>Affiliation</dt><dd>" + esc(f.affiliation) + "</dd></div><div><dt>Path</dt><dd>" + esc(f.path || "—") + "</dd></div></dl>" +
      (f.role ? '<section class="bx-sec"><h3>Role</h3><p>' + esc(f.role) + "</p></section>" : "") +
      (f.appearance ? '<section class="bx-sec"><h3>Appearance</h3><p>' + esc(f.appearance) + "</p></section>" : "") +
      (f.personality ? '<section class="bx-sec"><h3>Personality</h3><p>' + esc(f.personality) + "</p></section>" : "") +
      (f.abilities ? '<section class="bx-sec"><h3>Abilities</h3><p>' + esc(f.abilities) + "</p></section>" : "") +
      (f.relationships ? '<section class="bx-sec"><h3>Relationships</h3><p>' + esc(f.relationships) + "</p></section>" : "") +
      (f.secret ? '<section class="bx-sec"><details class="fig-secret"><summary>Secret</summary><p>' + esc(f.secret) + "</p></details></section>" : "") +
      (links.length ? '<section class="bx-sec"><h3>Affiliations</h3><div class="bx-chips">' + links.join("") + "</div></section>" : "") +
      ((f.ships || []).length ? '<section class="bx-sec"><h3>Ships</h3><div class="bx-chips">' + f.ships.map(shipLink).join("") + "</div></section>" : "") +
      ((f.places || []).length ? '<section class="bx-sec"><h3>Places</h3><div class="bx-chips">' + f.places.map(p => '<a class="chip" href="#/atlas/' + p.path + '">' + esc(p.label) + '</a> <a class="chip" href="#/starmap/at/' + p.path + '">View on map</a>').join("") + "</div></section>" : "") +
      (related.length ? '<section class="bx-sec"><h3>Same Affiliation</h3><div class="bx-chips">' + related.map(x => '<a class="chip" href="#/figures/' + x.id + '">' + esc(x.name) + "</a>").join("") + "</div></section>" : "") +
      '<div class="bx-pn"><a href="#/figures/' + prev.id + '">‹ ' + esc(prev.name) + '</a><a href="#/figures/' + next.id + '">' + esc(next.name) + " ›</a></div></article>";
  }
  function sync() {
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    if (parts[0] !== "figures") return;
    if (parts[1]) renderDetail(decodeURIComponent(parts[1]));
    else renderList();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", sync);
  sync();

  // Portraits inside guild / criminal dossiers
  const byOrgName = {};
  figs.forEach(f => { if (f.orgName) byOrgName[f.orgName] = f; else if ((f.orgs || []).length && !byOrgName[f.name]) byOrgName[f.name] = f; });
  function decorateOrgFigures() {
    document.querySelectorAll(".fig-card").forEach(cardEl => {
      if (cardEl.dataset.fgDone) return;
      const h = cardEl.querySelector("h3");
      if (!h) return;
      const f = byOrgName[h.textContent.trim()];
      if (!f) return;
      cardEl.dataset.fgDone = "1";
      const wrap = document.createElement("a");
      wrap.className = "fg-org-portrait";
      wrap.href = "#/figures/" + f.id;
      wrap.innerHTML = portrait(f);
      cardEl.insertBefore(wrap, cardEl.firstChild);
      cardEl.classList.add("fg-has-portrait");
    });
  }
  const mo = new MutationObserver(() => decorateOrgFigures());
  mo.observe(document.body, { childList: true, subtree: true });
  decorateOrgFigures();
})();
