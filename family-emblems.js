// Vastralis — family emblems across the archive (star map excluded)
(function () {
  const O = window.VASTRALIS_ORGS;
  const D = window.VASTRALIS;
  if (!O || !O.families || !D) return;
  const byId = Object.fromEntries(O.families.map(f => [f.id, f]));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function img(f, cls) {
    return '<img class="' + cls + '" src="' + f.emblem + '" alt="' + esc(f.name) + ' emblem" loading="lazy" />';
  }
  function tile(f) {
    return '<a class="emblem-tile" href="#/families/' + f.id + '">' + img(f, "") + "<span>" + esc(f.name) + "</span></a>";
  }

  document.querySelectorAll("#families-list > .card").forEach((card, i) => {
    const f = O.families[i];
    const head = card.querySelector(".card-head");
    if (!f || !head) return;
    card.id = "family-" + f.id;
    head.insertAdjacentHTML("afterbegin", img(f, "emblem emblem-power"));
    head.classList.add("has-emblem");
  });

  const nob = document.getElementById("nobility-root");
  if (nob) {
    const first = nob.querySelector(".panel-box");
    if (first) {
      const h = first.querySelector("h3");
      if (h) h.insertAdjacentHTML("afterbegin", img(byId["house-aurelian"], "family-inline") );
    }
    const panel = document.createElement("div");
    panel.className = "panel-box";
    panel.innerHTML = '<h3 class="sub-title">Heraldry of the 10 Influential Families</h3><div class="emblem-grid">' + O.families.map(tile).join("") + "</div>";
    if (first && first.nextSibling) nob.insertBefore(panel, first.nextSibling);
    else nob.prepend(panel);
  }

  document.querySelectorAll("#figures-list, #compare-output, #powers-list").forEach(() => {});

  // Family members on the notable-figures pages
  const members = [
    ["house-aurelian", /Cassian VII|\bCassian\b|Seraia Aurelian|\bSeraia\b/],
    ["house-valcrest", /Marcus Valcrest|Vespera Valcrest/],
    ["house-seraphine", /Isadora Seraphine|Julian Seraphine|Elian Seraphine/],
    ["house-vaelith", /Lyraea Vaelith|Sylphira Vaelith/],
    ["house-okoro-vance", /Elena Okoro-Vance|Kofi Okoro-Vance/],
    ["house-vyrmhart", /Ignis Vyrmhart|Draka Vyrmhart/],
    ["house-marrow", /Viktor Marrow|Nadia Marrow/],
    ["house-kessari", /Aurelius Kessari|Mirabel Kessari|Liora Kessari/],
    ["house-tenebris", /Vaelor Tenebris|Nyxara Tenebris/],
    ["house-rook", /Silas Rook|Kira (?:'|‘|")Magpie(?:'|’|") Rook|Kira Rook/]
  ];
  const families = [
    ["house-aurelian", /House Aurelian|Aurelian (?:dynasty|royal family)/],
    ["house-valcrest", /House Valcrest/],
    ["house-seraphine", /House Seraphine/],
    ["house-vaelith", /(?:The )?Vaelith [Ll]ine|House Vaelith/],
    ["house-okoro-vance", /Okoro-Vance [Ff]amily|Okoro-Vance dynasty/],
    ["house-vyrmhart", /Clan Vyrmhart|House Vyrmhart/],
    ["house-marrow", /(?:The )?Marrow [Ff]amily|House Marrow/],
    ["house-kessari", /House Kessari/],
    ["house-tenebris", /(?:The )?Tenebris [Ff]amily|House Tenebris/],
    ["house-rook", /(?:The )?Rook [Ff]amily|House Rook/]
  ];
  const all = families.concat(members);
  const combined = new RegExp(all.map(([, re], i) => "(?<g" + i + ">" + re.source + ")").join("|"), "g");

  function decorateFigures(root) {
    root.querySelectorAll(".card").forEach(card => {
      if (card.dataset.familyEmblem || card.closest("#families-list, #powers-list")) return;
      const h = card.querySelector("h3");
      if (!h) return;
      const title = h.textContent || "";
      let f = null;
      for (const [id, re] of members) if (re.test(title)) { f = byId[id]; break; }
      if (!f) return;
      card.dataset.familyEmblem = f.id;
      const head = h.parentElement && h.parentElement.classList.contains("card-head") ? h.parentElement : null;
      if (head) {
        head.insertAdjacentHTML("afterbegin", img(f, "emblem emblem-power family-figure"));
        head.classList.add("has-emblem");
      }
    });
  }

  document.querySelectorAll("#powers-list > .card").forEach((card, i) => {
    const p = D.powers[i];
    if (!p) return;
    const fs = O.families.filter(f => f.power === p.id);
    if (!fs.length) return;
    card.insertAdjacentHTML("beforeend", '<div class="family-chips"><span class="family-chips-label">Families</span>' + fs.map(f => '<a class="family-chip" href="#/families/' + f.id + '">' + img(f, "family-inline") + esc(f.name) + "</a>").join("") + "</div>");
  });

  if (nob) {
    nob.querySelectorAll(".card").forEach(card => {
      const h = card.querySelector("h4");
      if (!h) return;
      const p = D.powers.find(p => p.name === h.textContent);
      if (!p) return;
      const fs = O.families.filter(f => f.power === p.id);
      if (fs.length) h.insertAdjacentHTML("afterbegin", fs.map(f => img(f, "family-inline")).join(""));
    });
  }

  const skip = "svg, script, style, button, select, option, textarea, .family-ref, .family-chip, .family-chips, .emblem-grid, #families-list, #view-starmap, #starmap-3d-wrap, nav, header, .mobile-tabbar, .secret-box";
  function decorate(root) {
    decorateFigures(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    const seen = new Set();
    for (const node of texts) {
      const parent = node.parentElement;
      if (!parent || parent.closest(skip)) continue;
      const text = node.nodeValue;
      if (!text || text.length < 4) continue;
      combined.lastIndex = 0;
      let m;
      const hits = [];
      const block = parent.closest("p, h3, h4, li, td, .card-meta, .tie-row, .org-hero, div") || parent;
      while ((m = combined.exec(text))) {
        let idx = -1;
        for (let i = 0; i < all.length; i++) if (m.groups["g" + i] !== undefined) { idx = i; break; }
        if (idx < 0) continue;
        const f = byId[all[idx][0]];
        const card = parent.closest(".card");
        if (card && card.dataset.familyEmblem === f.id && parent.closest("h3")) continue;
        let set = seenMap.get(block);
        if (!set) { set = new Set(); seenMap.set(block, set); }
        if (set.has(f.id)) continue;
        set.add(f.id);
        hits.push({ index: m.index, len: m[0].length, f });
      }
      if (!hits.length) continue;
      const frag = document.createDocumentFragment();
      let last = 0;
      for (const hit of hits) {
        frag.appendChild(document.createTextNode(text.slice(last, hit.index)));
        const span = document.createElement("span");
        span.className = "family-ref";
        const icon = document.createElement("img");
        icon.className = "family-inline";
        icon.src = hit.f.emblem;
        icon.alt = "";
        icon.title = hit.f.name;
        icon.loading = "lazy";
        span.appendChild(icon);
        span.appendChild(document.createTextNode(text.slice(hit.index, hit.index + hit.len)));
        frag.appendChild(span);
        last = hit.index + hit.len;
      }
      frag.appendChild(document.createTextNode(text.slice(last)));
      parent.replaceChild(frag, node);
    }
  }
  const seenMap = new WeakMap();

  const roots = Array.from(document.querySelectorAll(".view")).filter(v => v.dataset.view !== "starmap" && v.dataset.view !== "families");
  roots.forEach(decorate);
  const pending = new Set();
  let scheduled = false;
  const observer = new MutationObserver(records => {
    for (const rec of records) {
      const v = rec.target.closest ? rec.target.closest(".view") : null;
      if (v && roots.includes(v)) pending.add(v);
    }
    if (pending.size && !scheduled) {
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        const list = Array.from(pending);
        pending.clear();
        observer.disconnect();
        list.forEach(decorate);
        attach();
      });
    }
  });
  function attach() { roots.forEach(v => observer.observe(v, { childList: true, subtree: true })); }
  attach();

  function focusFamily() {
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    if (parts[0] !== "families" || !byId[parts[1]]) return;
    const card = document.getElementById("family-" + parts[1]);
    if (!card) return;
    document.querySelectorAll(".family-highlight").forEach(c => c.classList.remove("family-highlight"));
    card.classList.add("family-highlight");
    requestAnimationFrame(() => card.scrollIntoView({ block: "center" }));
  }
  window.addEventListener("hashchange", focusFamily);
  focusFamily();
})();
