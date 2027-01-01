(() => {
  const D = window.VASTRALIS;
  if (!D) return;

  // 1. Background Animated Starfield
  const bgCanvas = document.getElementById("bg-starfield");
  const bgCtx = bgCanvas.getContext("2d");
  const bgStars = [];
  function resizeBg() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener("resize", resizeBg);
  for (let i = 0; i < 110; i++) {
    bgStars.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      r: Math.random() * 1.5 + 0.3,
      vy: Math.random() * 0.18 + 0.04,
      hue: i % 5 === 0 ? "#00f0ff" : i % 7 === 0 ? "#ff2a9d" : "#dce9ff",
      a: Math.random() * 0.7 + 0.25
    });
  }
  function tickBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    for (const s of bgStars) {
      s.y += s.vy;
      if (s.y > bgCanvas.height) { s.y = 0; s.x = Math.random() * bgCanvas.width; }
      bgCtx.globalAlpha = s.a;
      bgCtx.fillStyle = s.hue;
      bgCtx.beginPath();
      bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      bgCtx.fill();
    }
    bgCtx.globalAlpha = 1;
    requestAnimationFrame(tickBg);
  }
  requestAnimationFrame(tickBg);

  // 2. Hash Router
  const validViews = ["home", "starmap", "atlas", "powers", "families", "races", "bestiary", "ranks", "ships", "guilds", "figures", "nobility", "resources", "economy", "market", "customs", "archive"];
  const views = document.querySelectorAll(".view");
  const navLinks = document.querySelectorAll(".nav-links a");
  const tabLinks = document.querySelectorAll(".mobile-tabbar a, .mobile-tabbar button");

  const drawer = document.getElementById("more-drawer");
  const drawerBack = document.getElementById("more-drawer-backdrop");
  const closeDrawer = () => { drawer.classList.add("hidden"); drawerBack.classList.add("hidden"); };
  document.getElementById("more-drawer-btn").addEventListener("click", () => {
    const open = drawer.classList.contains("hidden");
    drawer.classList.toggle("hidden", !open);
    drawerBack.classList.toggle("hidden", !open);
  });
  document.getElementById("more-drawer-close").addEventListener("click", closeDrawer);
  drawerBack.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", closeDrawer));

  function route() {
    closeDrawer();
    const raw = (location.hash || "#/").replace(/^#\/?/, "").split("/")[0];
    const target = validViews.includes(raw) ? raw : "home";
    views.forEach(v => v.classList.toggle("active", v.dataset.view === target));
    navLinks.forEach(a => a.classList.toggle("active", a.dataset.nav === target));
    const mainTabs = ["home", "starmap", "powers", "ranks"];
    tabLinks.forEach(el => {
      const k = el.dataset.tab;
      el.classList.toggle("active", mainTabs.includes(target) ? k === target : k === "more");
    });
    window.scrollTo(0, 0);
    if (window.VASTRALIS_MAP3D) {
      if (target === "starmap") window.VASTRALIS_MAP3D.activate();
      else window.VASTRALIS_MAP3D.deactivate();
    }
  }
  window.addEventListener("hashchange", route);

  // 3. Home Hooks
  document.getElementById("home-hooks").innerHTML = D.hooks.map(h =>
    `<article class="card"><h4>${h.title}</h4><p>${h.desc}</p></article>`
  ).join("");

  // 4. 3D Star-Map handled by starmap3d.js

  // 5. Powers: List, Relations Web, Faction Comparison
  document.getElementById("powers-list").innerHTML = D.powers.map(p => `
    <article class="card">
      <div class="card-head">
        <h3>${p.name}</h3>
        <span class="tag" style="color:${p.color};border-color:${p.color}">Grade ${p.grade}</span>
      </div>
      <div class="card-meta">
        <span><strong>Leader:</strong> ${p.leader} (${p.leaderRank})</span>
        <span><strong>Capital:</strong> ${p.capital}</span>
        <span><strong>Territory:</strong> ${p.territory}</span>
      </div>
      <p><strong>Government:</strong> ${p.gov}</p>
      <p><strong>Doctrine:</strong> ${p.doctrine}</p>
      <p><strong>Signature Ships:</strong> ${p.ships}</p>
      <p>${p.culture}</p>
      <div class="deep-details">
        <p><strong>Expansion:</strong> ${p.expansion || ""}</p>
        <p><strong>Military &amp; Fleets:</strong> ${p.militaryDetail || ""}</p>
        <p><strong>Major Cities:</strong> ${p.majorCities || ""}</p>
        <p><strong>Internal Factions:</strong> ${p.internalFactions || ""}</p>
        <p><strong>Current Conflicts:</strong> ${p.conflicts || ""}</p>
      </div>
    </article>
  `).join("");

  // Diplomatic Relations Web SVG
  const webEl = document.getElementById("relations-web");
  const relDetail = document.getElementById("relations-detail");
  let activeRelId = "aurelian";
  function renderWeb() {
    const cx = 200, cy = 180, rad = 132;
    const pts = D.powers.map((p, i) => {
      const a = (i / D.powers.length) * Math.PI * 2 - Math.PI / 2;
      return { ...p, x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad };
    });
    const byId = Object.fromEntries(pts.map(p => [p.id, p]));
    const active = byId[activeRelId];
    let lines = "";
    for (const [tid, stance] of Object.entries(active.relations || {})) {
      const t = byId[tid];
      if (!t) continue;
      const isBad = /Enemy|Rival|Hostile|Skirmish/i.test(stance);
      const col = isBad ? "#ff2a9d" : "#38f59f";
      lines += `<line x1="${active.x}" y1="${active.y}" x2="${t.x}" y2="${t.y}" stroke="${col}" stroke-width="2.2" stroke-opacity="0.85" />`;
    }
    const circles = pts.map(p => {
      const isAct = p.id === activeRelId;
      return `<g class="rel-node" data-id="${p.id}" style="cursor:pointer">
        <circle cx="${p.x}" cy="${p.y}" r="${isAct ? 15 : 11}" fill="${p.color}" fill-opacity="${isAct ? 1 : 0.78}" stroke="${isAct ? '#fff' : 'rgba(255,255,255,0.4)'}" stroke-width="${isAct ? 2.5 : 1}" />
        <text x="${p.x}" y="${p.y + 24}" text-anchor="middle" fill="#e8f1ff" font-size="10.5" font-family="Inter,sans-serif">${p.short}</text>
      </g>`;
    }).join("");
    webEl.innerHTML = `<svg viewBox="0 0 400 365" role="img" aria-label="Diplomatic relations web">${lines}${circles}</svg>`;
    webEl.querySelectorAll(".rel-node").forEach(g => g.addEventListener("click", () => {
      activeRelId = g.dataset.id;
      renderWeb();
    }));
    const entries = Object.entries(active.relations || {}).map(([tid, st]) => `<span class="tag ${/Enemy|Rival|Hostile|Skirmish/i.test(st) ? 'tag-mag' : 'tag-green'}">${byId[tid]?.short || tid}: ${st}</span>`).join(" ");
    relDetail.innerHTML = `<strong>${active.name}</strong><div class="badge-row" style="margin-top:6px">${entries}</div>`;
  }
  renderWeb();

  // Faction Comparison
  const cmpA = document.getElementById("cmp-a");
  const cmpB = document.getElementById("cmp-b");
  const cmpOut = document.getElementById("compare-output");
  D.powers.forEach((p, idx) => {
    cmpA.add(new Option(p.name, p.id, idx === 0, idx === 0));
    cmpB.add(new Option(p.name, p.id, idx === 1, idx === 1));
  });
  function renderCompare() {
    const a = D.powers.find(p => p.id === cmpA.value);
    const b = D.powers.find(p => p.id === cmpB.value);
    const metrics = [["Military", "military"], ["Economy", "economy"], ["Tech Level", "tech"], ["Territory", "territory"]];
    cmpOut.innerHTML = metrics.map(([label, key]) => `
      <div class="compare-row">
        <div class="compare-label">
          <span style="color:var(--cyan)">${a.short}: ${a.stats[key]}</span>
          <span>${label}</span>
          <span style="color:var(--magenta)">${b.short}: ${b.stats[key]}</span>
        </div>
        <div class="bar-pair">
          <div class="bar-track"><div class="bar-fill-a" style="width:${a.stats[key]}%"></div></div>
          <div class="bar-track"><div class="bar-fill-b" style="width:${b.stats[key]}%"></div></div>
        </div>
      </div>
    `).join("");
  }
  cmpA.addEventListener("change", renderCompare);
  cmpB.addEventListener("change", renderCompare);
  renderCompare();

  // 6. Families
  document.getElementById("families-list").innerHTML = D.families.map((f, idx) => `
    <article class="card">
      <div class="card-head">
        <h3>${f.name}</h3>
        <span class="tag">${f.faction}</span>
      </div>
      <p><strong>Head:</strong> ${f.head} · <strong>Heir:</strong> ${f.heir}</p>
      <p><strong>Assets:</strong> ${f.assets}</p>
      <button type="button" class="secret-btn" data-sec="${idx}">Reveal Classified Secret</button>
      <div class="secret-box hidden" id="sec-${idx}">${f.secret}</div>
    </article>
  `).join("");
  document.querySelectorAll(".secret-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const box = document.getElementById("sec-" + btn.dataset.sec);
      const hidden = box.classList.toggle("hidden");
      btn.textContent = hidden ? "Reveal Classified Secret" : "Hide Classified Secret";
    });
  });

  // 7. Races & Flora
  const racesList = document.getElementById("races-list");
  function renderRaces(q = "") {
    const term = q.trim().toLowerCase();
    const list = D.races.filter(r => !term || (r.name + r.tag + r.home + r.power + r.desc).toLowerCase().includes(term));
    racesList.innerHTML = list.map(r => `
      <article class="card">
        <div class="card-head">
          <h3>${r.name} <small style="color:var(--muted);font-weight:400">(${r.tag})</small></h3>
          <span class="tag tag-amber">${r.rank}</span>
        </div>
        <p><strong>Homeworld:</strong> ${r.home}</p>
        <p><strong>Innate Power:</strong> ${r.power}</p>
        <p>${r.desc}</p>
      </article>
    `).join("");
  }
  renderRaces();
  document.getElementById("race-search").addEventListener("input", e => renderRaces(e.target.value));
  document.getElementById("flora-list").innerHTML = D.floraFauna.map(ff => `
    <article class="card">
      <div class="card-head"><h4>${ff.name}</h4><span class="tag tag-green">${ff.place}</span></div>
      <p>${ff.note}</p>
    </article>
  `).join("");

  // 8. Bestiary with Full Rank Filters & Search (42 Monsters)
  const bFilters = document.getElementById("bestiary-filters");
  const bList = document.getElementById("bestiary-list");
  const bSearch = document.getElementById("bestiary-search");
  const filterGroups = ["All", "F", "E", "D", "C", "B", "A", "Unit", "Sector", "Planet", "System", "Region", "Galaxy"];
  let activeThreat = "All";
  function renderBestiary() {
    const q = (bSearch?.value || "").trim().toLowerCase();
    bFilters.innerHTML = filterGroups.map(g => `<button type="button" class="pill ${g === activeThreat ? 'active' : ''}" data-g="${g}">${g}</button>`).join("");
    bFilters.querySelectorAll(".pill").forEach(btn => btn.addEventListener("click", () => {
      activeThreat = btn.dataset.g;
      renderBestiary();
    }));
    const list = D.monsters.filter(m => {
      const okRank = activeThreat === "All" || m.rank === activeThreat;
      const okQ = !q || (m.name + m.habitat + m.desc + (m.drops || "") + (m.behavior || "")).toLowerCase().includes(q);
      return okRank && okQ;
    });
    bList.innerHTML = list.map(m => `
      <article class="card">
        <div class="card-head">
          <h3>${m.name}</h3>
          <span class="tag tag-mag">Rank: ${m.rank}</span>
        </div>
        <div class="card-meta">
          <span><strong>Habitat:</strong> ${m.habitat}</span>
          <span><strong>Size:</strong> ${m.size}</span>
          ${m.value ? `<span style="color:var(--amber)"><strong>Value:</strong> ${m.value}</span>` : ""}
        </div>
        <p>${m.desc}</p>
        ${m.drops ? `<p class="muted-note" style="margin:4px 0 0"><strong>Behavior:</strong> ${m.behavior} · <strong>Drops:</strong> ${m.drops} · <strong>Threat:</strong> ${m.threat}</p>` : ""}
      </article>
    `).join("");
  }
  if (bSearch) bSearch.addEventListener("input", renderBestiary);
  renderBestiary();

  // 9. Universal Rank Scale, Power Paths & Tech Grades
  const ladderEl = document.getElementById("rank-ladder");
  const rankInsp = document.getElementById("rank-inspector");
  let activeRankId = "Planet";
  function renderRanks() {
    ladderEl.innerHTML = D.ranks.map(r => `<button type="button" class="rank-step ${r.id === activeRankId ? 'active' : ''}" data-r="${r.id}">${r.id}</button>`).join("");
    ladderEl.querySelectorAll(".rank-step").forEach(btn => btn.addEventListener("click", () => {
      activeRankId = btn.dataset.r;
      renderRanks();
    }));
    const r = D.ranks.find(x => x.id === activeRankId);
    const figs = D.figures.filter(f => f.rank === r.id).map(f => f.name);
    const mons = D.monsters.filter(m => m.rank === r.id).map(m => m.name);
    rankInsp.innerHTML = `
      <div class="row-between">
        <h4 style="margin:0;font-family:var(--font-display);font-size:17px;color:var(--cyan)">${r.id}-Class</h4>
        <span class="tag tag-amber">${r.band} Tier</span>
      </div>
      <p style="margin:8px 0">${r.benchmark}</p>
      <p class="muted-note"><strong>Notable Figures here:</strong> ${figs.length ? figs.join(", ") : r.examples}</p>
      <p class="muted-note" style="margin-bottom:0"><strong>Space Monsters here:</strong> ${mons.length ? mons.join(", ") : "Rare / Unrecorded"}</p>
    `;
  }
  renderRanks();

  document.getElementById("paths-list").innerHTML = D.powerPaths.map(p => `
    <article class="card">
      <div class="card-head"><h3>${p.name}</h3><span class="tag">${p.share}</span></div>
      <p>${p.desc}</p>
      <p><strong>Internal Ranks:</strong> ${p.internal}</p>
      <p style="color:#ffb3d9"><strong>Cost / Limit:</strong> ${p.cost}</p>
    </article>
  `).join("");

  document.getElementById("tech-timeline").innerHTML = D.techGrades.map(t => `
    <div class="timeline-item">
      <div class="row-between"><strong>Grade ${t.grade} · ${t.name}</strong><span class="mono-tag">${t.ex}</span></div>
      <p style="margin:5px 0 0;font-size:13.5px;color:#cbd9f0">${t.desc}</p>
    </div>
  `).join("");

  // 10. Ship Classes & Size Comparison
  const maxLog = Math.log10(65000);
  document.getElementById("ship-scale").innerHTML = D.ships.map(s => {
    const pct = Math.max(8, Math.round((Math.log10(s.lengthM) / maxLog) * 100));
    const mult = Math.round(s.lengthM / 14);
    return `<div class="ship-bar-row">
      <div class="ship-bar-top"><strong>${s.name}</strong><span class="mono-tag">${s.range} (${mult}× Skiff)</span></div>
      <div class="ship-bar-bg"><div class="ship-bar-fg" style="width:${pct}%"></div></div>
    </div>`;
  }).join("");
  document.getElementById("ships-list").innerHTML = D.ships.map(s => `
    <article class="card">
      <div class="card-head"><h3>${s.name}</h3><span class="tag">${s.range}</span></div>
      <p><strong>Role:</strong> ${s.role}</p>
      <p><strong>Typical Owners:</strong> ${s.owners}</p>
    </article>
  `).join("");

  // 11. Guilds & Underworld
  const gContent = document.getElementById("guilds-content");
  const gBtns = document.querySelectorAll("[data-guild-tab]");
  function renderGuildTab(tab) {
    gBtns.forEach(b => b.classList.toggle("active", b.dataset.guildTab === tab));
    if (tab === "guilds") {
      gContent.innerHTML = `<div class="card-grid">${D.guilds.map(g => `
        <article class="card">
          <div class="card-head"><h3>${g.name}</h3><span class="tag">${g.kind}</span></div>
          <p class="muted-note">HQ: ${g.hq}</p>
          <p>${g.desc}</p>
        </article>
      `).join("")}</div>`;
    } else if (tab === "criminals") {
      gContent.innerHTML = `<div class="card-grid">${D.criminals.map(c => `
        <article class="card">
          <div class="card-head"><h3>${c.name}</h3><span class="tag tag-mag">Threat: ${c.threat}</span></div>
          <p class="muted-note">Leader: ${c.leader} · Base: ${c.base}</p>
          <p>${c.desc}</p>
        </article>
      `).join("")}</div>`;
    } else {
      gContent.innerHTML = `
        <article class="card">
          <h3>Intergalactic Economy</h3>
          <p><strong>Astral Credits (AC)</strong> issued by the Celestial Exchange serve as universal digital currency across all nine galaxies, backed by quantum ledgers. Off-grid frontier deals and Black Worlds use crystallized <strong>Flux-Chips</strong>.</p>
          <p><strong>High-Value Trade:</strong> Refined Flux Crystals, Unit+ Monster Cores, Star-Lotus Elixirs, Karn Star-Steel, Precursor Relics, and licensed Fold-Drive Cores.</p>
        </article>
        <article class="card mt-md">
          <h3>Concord Law &amp; Wartime Penal Servitude</h3>
          <p>Under the <strong>Concord Accords</strong>, chattel slavery is outlawed in peacetime across the Federation, Sylvaran Dominion, and Kessari Republic. During declared wars, empires and frontier kingdoms legally sentence convicted felons to fixed-term penal labor.</p>
          <p>Illegal trafficking by groups like <strong>The Chainmasters</strong> persists on unregistered Black Worlds; liberation contracts carry top bounties at the Iron Contract Guild.</p>
        </article>
      `;
    }
  }
  gBtns.forEach(b => b.addEventListener("click", () => renderGuildTab(b.dataset.guildTab)));
  renderGuildTab("guilds");

  // 12. Notable Figures
  const figRankSel = document.getElementById("figure-rank-filter");
  D.ranks.forEach(r => figRankSel.add(new Option(r.id + "-Class", r.id)));
  function renderFigures() {
    const q = document.getElementById("figure-search").value.trim().toLowerCase();
    const rf = figRankSel.value;
    const list = D.figures.filter(f => {
      const okR = rf === "all" || f.rank === rf;
      const okQ = !q || (f.name + f.faction + f.path + f.role).toLowerCase().includes(q);
      return okR && okQ;
    });
    document.getElementById("figures-list").innerHTML = list.map(f => `
      <article class="card">
        <div class="card-head">
          <h3>${f.name}</h3>
          <span class="tag tag-amber">${f.rank}</span>
        </div>
        <div class="card-meta"><span>${f.faction}</span> · <span>${f.path}</span></div>
        <p>${f.role}</p>
      </article>
    `).join("");
  }
  document.getElementById("figure-search").addEventListener("input", renderFigures);
  figRankSel.addEventListener("change", renderFigures);
  renderFigures();

  // 13. Archive: Glossary, Eras, Canon Log
  function renderGlossary(q = "") {
    const term = q.trim().toLowerCase();
    const list = D.glossary.filter(g => !term || (g.term + g.def).toLowerCase().includes(term));
    document.getElementById("glossary-list").innerHTML = list.map(g => `
      <article class="card"><h4>${g.term}</h4><p>${g.def}</p></article>
    `).join("");
  }
  renderGlossary();
  document.getElementById("glossary-search").addEventListener("input", e => renderGlossary(e.target.value));

  document.getElementById("eras-list").innerHTML = D.eras.map(e => `
    <div class="timeline-item">
      <div class="row-between"><strong>${e.name}</strong><span class="mono-tag">${e.span}</span></div>
      <p style="margin:5px 0 0;font-size:13.5px;color:#cbd9f0">${e.desc}</p>
    </div>
  `).join("");

  document.getElementById("canon-list").innerHTML = D.canonLog.map(c => `
    <div class="canon-item ${c.tag === 'Expanded' ? 'expanded' : ''}">
      <div class="row-between"><span class="mono-tag">${c.date}</span><span class="tag ${c.tag === 'Expanded' ? 'tag-mag' : ''}">${c.tag}</span></div>
      <p style="margin:5px 0 0;font-size:13.5px">${c.entry}</p>
    </div>
  `).join("");


  // 14. Star-Map Quick-Jump handled by starmap3d.js

  // 15. Nobility & Royalty Page
  const nobRoot = document.getElementById("nobility-root");
  if (nobRoot && D.nobility) {
    const N = D.nobility;
    nobRoot.innerHTML = `
      <div class="panel-box">
        <h3 class="sub-title">Imperial Succession &amp; Royal Family</h3>
        <p>${N.succession}</p>
        <div class="card-grid mt-md">${N.royalFamily.map(r => `<article class="card"><h4>${r.role}</h4><p>${r.note}</p></article>`).join("")}</div>
      </div>
      <h3 class="sub-title mt-lg">Full Imperial Noble Title Ladder</h3>
      <div class="card-grid">${N.ladder.map(l => `
        <article class="card">
          <div class="card-head"><h3>${l.title}</h3><span class="tag tag-amber">Rank: ${l.rank}</span></div>
          <div class="card-meta"><span><strong>Domain:</strong> ${l.domain}</span> · <span><strong>Style:</strong> <em>${l.style}</em></span></div>
          <p>${l.privilege}</p>
        </article>
      `).join("")}</div>
      <h3 class="sub-title mt-lg">Granting, Heraldry, Academies &amp; Power Rank</h3>
      <div class="card-grid">${N.rules.map(r => `<article class="card"><h4>${r.head}</h4><p>${r.text}</p></article>`).join("")}</div>
      <h3 class="sub-title mt-lg">Equivalent Hierarchies of the Other 9 Great Powers</h3>
      <div class="card-grid">${N.equivalents.map(e => `<article class="card"><h4>${e.power}</h4><p style="font-family:var(--font-mono);font-size:12px;color:var(--cyan)">${e.chain}</p></article>`).join("")}</div>
    `;
  }

  // 16. Resources Page
  const resList = document.getElementById("resources-list");
  const resSearch = document.getElementById("res-search");
  const resRarity = document.getElementById("res-rarity");
  function renderResources() {
    if (!resList || !D.resources) return;
    const q = (resSearch?.value || "").trim().toLowerCase();
    const rr = resRarity?.value || "all";
    const list = D.resources.filter(r => (rr === "all" || r.rarity === rr) && (!q || (r.name + r.cat + r.source + r.uses).toLowerCase().includes(q)));
    resList.innerHTML = list.map(r => `
      <article class="card">
        <div class="card-head">
          <h3>${r.name}</h3>
          <span class="tag ${r.rarity === 'Mythic' || r.rarity === 'Very Rare' ? 'tag-mag' : r.rarity === 'Rare' ? 'tag-amber' : ''}">${r.rarity}</span>
        </div>
        <div class="card-meta"><span>${r.cat}</span> · <span style="color:var(--green)">${r.price}</span></div>
        <p><strong>Main Sources:</strong> ${r.source}</p>
        <p><strong>Uses:</strong> ${r.uses}</p>
      </article>
    `).join("");
  }
  if (resSearch) resSearch.addEventListener("input", renderResources);
  if (resRarity) resRarity.addEventListener("change", renderResources);
  renderResources();

  // 17. Economy & Price Guide Page
  const ecoRoot = document.getElementById("economy-root");
  if (ecoRoot && D.economy) {
    const E = D.economy;
    ecoRoot.innerHTML = `
      <div class="panel-box">
        <h3 class="sub-title">Universal Peg &amp; Local Currencies</h3>
        <p><strong>Fixed Gold Reference:</strong> 1 gram of refined standard gold = <span style="color:var(--amber);font-family:var(--font-mono)">100 AC</span> (1 Troy oz ≈ 3,110 AC · 1 kg bar = 100,000 AC).</p>
        <div class="card-grid mt-md">${E.currencies.map(c => `
          <article class="card">
            <div class="card-head"><h4>${c.name} (${c.code})</h4><span class="tag tag-amber">1 = ${c.rateToAc} AC</span></div>
            <p class="muted-note">Issuer: ${c.issuer}</p>
            <p>${c.note}</p>
          </article>
        `).join("")}</div>
      </div>
      <h3 class="sub-title mt-lg">Common-Sense Price Guide</h3>
      <div class="card-grid">${E.priceGuide.map(g => `
        <article class="card">
          <h3>${g.cat}</h3>
          <ul class="price-list">${g.items.map(it => `<li><span>${it.item}</span><strong>${it.price}</strong></li>`).join("")}</ul>
        </article>
      `).join("")}</div>
      <h3 class="sub-title mt-lg">Wages by Job &amp; Rank · Taxes</h3>
      <div class="card-grid">
        <article class="card">
          <h3>Monthly Wages</h3>
          <ul class="price-list">${E.wages.map(w => `<li><span>${w.job}</span><strong>${w.pay}</strong></li>`).join("")}</ul>
        </article>
        <article class="card">
          <h3>Major Tax Regimes</h3>
          <ul class="price-list">${E.taxes.map(t => `<li><span>${t.power}</span><strong style="white-space:normal;max-width:58%">${t.rate}</strong></li>`).join("")}</ul>
        </article>
      </div>
    `;
  }

  // 18. Interactive Trade Terminal & Currency Converter
  const fxAmt = document.getElementById("fx-amount");
  const fxFrom = document.getElementById("fx-from");
  const fxTo = document.getElementById("fx-to");
  const fxRes = document.getElementById("fx-result");
  if (fxFrom && fxTo && D.economy) {
    D.economy.currencies.forEach((c, idx) => {
      fxFrom.add(new Option(`${c.code} — ${c.name}`, c.code, idx === 0, idx === 0));
      fxTo.add(new Option(`${c.code} — ${c.name}`, c.code, idx === 1, idx === 1));
    });
    function calcFx() {
      const amt = parseFloat(fxAmt.value) || 0;
      const c1 = D.economy.currencies.find(c => c.code === fxFrom.value);
      const c2 = D.economy.currencies.find(c => c.code === fxTo.value);
      const inAc = amt * c1.rateToAc;
      const out = inAc / c2.rateToAc;
      const goldG = inAc / D.economy.goldPegAcPerGram;
      fxRes.innerHTML = `${amt.toLocaleString()} ${c1.code} = <span style="color:var(--cyan)">${out.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${c2.code}</span> <small style="display:block;color:var(--muted);margin-top:4px">(= ${inAc.toLocaleString(undefined, { maximumFractionDigits: 2 })} AC · ${goldG.toLocaleString(undefined, { maximumFractionDigits: 3 })} g Gold)</small>`;
    }
    fxAmt.addEventListener("input", calcFx);
    fxFrom.addEventListener("change", calcFx);
    fxTo.addEventListener("change", calcFx);
    calcFx();
  }

  const hubSel = document.getElementById("market-hub");
  const hubNote = document.getElementById("market-hub-note");
  const mBoard = document.getElementById("market-board");
  function sparklineSvg(arr) {
    const min = Math.min(...arr), max = Math.max(...arr), span = max - min || 1;
    const pts = arr.map((v, i) => `${(i / (arr.length - 1)) * 76 + 2},${24 - ((v - min) / span) * 20}`).join(" ");
    const up = arr[arr.length - 1] >= arr[0];
    return `<svg width="80" height="28" viewBox="0 0 80 28" aria-hidden="true"><polyline fill="none" stroke="${up ? '#38f59f' : '#ff2a9d'}" stroke-width="2" points="${pts}" /></svg>`;
  }
  if (hubSel && D.market) {
    D.market.hubs.forEach(h => hubSel.add(new Option(h.name, h.id)));
    function renderMarket() {
      const hub = D.market.hubs.find(h => h.id === hubSel.value) || D.market.hubs[0];
      hubNote.textContent = `${hub.name}: ${hub.note} (Regional Index: ${Math.round(hub.mult * 100)}%)`;
      mBoard.innerHTML = D.market.commodities.map(c => {
        const m = (c.hubBias && c.hubBias[hub.id]) ? c.hubBias[hub.id] : hub.mult;
        const buy = Math.round(c.baseBuy * m);
        const sell = Math.round(c.baseSell * m);
        const delta = Math.round((m - 1) * 100);
        return `<div class="market-row">
          <div>
            <span class="market-sym">${c.sym}</span> <strong>${c.name}</strong>
            <div class="market-prices">
              <span class="price-buy">Buy: ${buy.toLocaleString()} AC</span>
              <span class="price-sell">Sell: ${sell.toLocaleString()} AC</span>
              <span class="mono-tag">${delta >= 0 ? '+' : ''}${delta}% vs Halcyon</span>
            </div>
          </div>
          <div>${sparklineSvg(c.trend)}</div>
        </div>`;
      }).join("");
    }
    hubSel.addEventListener("change", renderMarket);
    renderMarket();
  }

  // 19. Customs, Common Sense & Daily Life Page
  const cusRoot = document.getElementById("customs-root");
  if (cusRoot && D.customs) {
    cusRoot.innerHTML = `
      <h3 class="sub-title">General Vastralis Common Sense &amp; Daily Life</h3>
      <div class="card-grid">${D.customs.general.map(g => `<article class="card"><h4>${g.title}</h4><p>${g.text}</p></article>`).join("")}</div>
      <h3 class="sub-title mt-lg">Customs of the 10 Great Powers</h3>
      <div class="card-grid">${D.customs.byPower.map(c => `
        <article class="card">
          <h3>${c.power}</h3>
          <p><strong>Greeting:</strong> ${c.greeting}</p>
          <p><strong>Taboo:</strong> ${c.taboo}</p>
          <p><strong>Major Holiday:</strong> ${c.holiday}</p>
          <p><strong>Daily Life &amp; Law:</strong> ${c.life}</p>
        </article>
      `).join("")}</div>
    `;
  }

  // Initial route
  route();
})();
