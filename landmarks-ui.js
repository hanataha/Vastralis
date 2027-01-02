// Vastralis Landmarks UI — #/landmarks and #/landmarks/<id>
(() => {
  const LD = window.VASTRALIS_LANDMARKS;
  const root = document.getElementById("landmarks-root");
  if (!LD || !root) return;

  const esc = s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let activeCat = "All";
  let searchQ = "";

  function getRouteLandmarkId() {
    const parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    if (parts[0] === "landmarks" && parts[1]) return decodeURIComponent(parts[1]);
    return null;
  }

  function render() {
    const id = getRouteLandmarkId();
    if (id) {
      const lm = LD.landmarks.find(x => x.id === id);
      if (lm) return renderDetail(lm);
    }
    renderIndex();
  }

  function renderIndex() {
    const featured = LD.landmarks.find(x => x.featured) || LD.landmarks[0];
    const q = searchQ.trim().toLowerCase();
    const list = LD.landmarks.filter(lm => {
      if (activeCat !== "All" && lm.category !== activeCat) return false;
      if (!q) return true;
      return (lm.name + " " + (lm.cnName || "") + " " + lm.address + " " + lm.category + " " + lm.summary).toLowerCase().includes(q);
    });

    root.innerHTML = `
      <article class="lm-hero">
        <div class="lm-hero-media">
          <img src="${esc(featured.image)}" alt="${esc(featured.name)}" class="lm-zoomable" loading="eager" />
          <span class="lm-hero-pill">✦ FEATURED LANDMARK · GRADE ${esc(featured.grade)}</span>
        </div>
        <div class="lm-hero-body">
          <div class="lm-hero-head">
            ${featured.emblemImage ? `<img src="${esc(featured.emblemImage)}" alt="${esc(featured.name)} crest" class="lm-emblem lm-zoomable" />` : ""}
            <div>
              <div class="lm-kicker">${esc(featured.status)}</div>
              <h3>${esc(featured.name)} <span class="lm-cn">${esc(featured.cnName)}</span></h3>
              <div class="lm-addr">${esc(featured.address)}</div>
            </div>
          </div>
          <p class="lm-lead">${esc(featured.summary)}</p>
          <div class="lm-quick-grid">
            <div><small>Founded</small><strong>${esc(featured.founded)}</strong></div>
            <div><small>Scale</small><strong>Planetary (~11,400 km)</strong></div>
            <div><small>Enrollment</small><strong>~18,000 · Female-Only</strong></div>
            <div><small>Headmistress</small><strong>Lady Seraphina Veyl (Region)</strong></div>
          </div>
          <div class="lm-actions">
            <a href="#/landmarks/${esc(featured.id)}" class="btn btn-cyan">Open Full Academy Dossier →</a>
            <a href="#/starmap/landmark/${esc(featured.id)}" class="btn btn-ghost">Locate on 3D Star-Map ◈</a>
          </div>
        </div>
      </article>

      <div class="lm-toolbar">
        <div class="lm-pills" role="tablist">
          ${LD.categories.map(c => `<button type="button" class="pill ${c === activeCat ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
        </div>
        <input type="search" id="lm-search" class="hud-input lm-search" placeholder="Search landmarks, galaxies, or megastructures..." value="${esc(searchQ)}" />
      </div>

      <div class="lm-grid">
        ${list.map(lm => `
          <article class="card lm-card" style="--lm-accent:${esc(lm.color)}">
            <div class="lm-card-media">
              <img src="${esc(lm.image)}" alt="${esc(lm.name)}" loading="lazy" decoding="async" class="lm-zoomable" />
              <span class="lm-grade-badge">Grade ${esc(lm.grade)}</span>
              <span class="lm-cat-badge">${esc(lm.category)}</span>
            </div>
            <div class="lm-card-body">
              <h4><a href="#/landmarks/${esc(lm.id)}">${esc(lm.name)}</a> ${lm.cnName ? `<span class="lm-cn-sm">${esc(lm.cnName)}</span>` : ""}</h4>
              <div class="lm-addr-sm">${esc(lm.address)}</div>
              <p>${esc(lm.summary)}</p>
              <div class="lm-card-actions">
                <a href="#/landmarks/${esc(lm.id)}" class="btn btn-sm btn-cyan">Dossier →</a>
                <a href="#/starmap/landmark/${esc(lm.id)}" class="btn btn-sm btn-ghost">3D Map ◈</a>
              </div>
            </div>
          </article>
        `).join("") || '<p class="muted-note">No landmarks match that filter.</p>'}
      </div>
    `;

    root.querySelectorAll(".lm-pills .pill").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderIndex();
      });
    });
    const inp = document.getElementById("lm-search");
    if (inp) {
      inp.addEventListener("input", () => {
        searchQ = inp.value;
        renderIndex();
        const nextInp = document.getElementById("lm-search");
        if (nextInp) { nextInp.focus(); nextInp.selectionStart = nextInp.selectionEnd = searchQ.length; }
      });
    }
  }

  function renderDetail(lm) {
    const isAcademy = lm.id === "astral-lunaris-academy";
    const others = LD.landmarks.filter(x => x.id !== lm.id).slice(0, 4);

    let extraHtml = "";
    if (isAcademy) {
      extraHtml = `
        <section class="panel-box lm-section">
          <h3 class="sub-title">Visual Archive — Exterior, Campus &amp; Uniform</h3>
          <div class="lm-gallery">
            <figure>
              <img src="${esc(lm.image)}" alt="Lunaris Prime orbital exterior" class="lm-zoomable" loading="lazy" />
              <figcaption>Lunaris Prime — Planetary artificial world &amp; Three Halos</figcaption>
            </figure>
            <figure>
              <img src="${esc(lm.campusImage)}" alt="Lunaris Academy campus courtyard" class="lm-zoomable" loading="lazy" />
              <figcaption>Aurelia-Sylva Terrace &amp; Silver Spire campus courtyard</figcaption>
            </figure>
            <figure class="lm-fig-portrait">
              <img src="${esc(lm.uniformImage)}" alt="Lunaris Academy student uniform" class="lm-zoomable" loading="lazy" />
              <figcaption>Standard Academy Uniform (Crescent silver capelet)</figcaption>
            </figure>
            <figure class="lm-fig-emblem">
              <img src="${esc(lm.emblemImage)}" alt="Lunaris Academy heraldic crest" class="lm-zoomable" loading="lazy" />
              <figcaption>Official Heraldic Crest — Crescent, Eight-Point Star &amp; Three Halos</figcaption>
            </figure>
          </div>
          <p class="muted-note" style="margin-top:0.75rem;"><strong>Uniform Code:</strong> ${esc(lm.uniform)}</p>
        </section>

        <section class="panel-box lm-section">
          <h3 class="sub-title">Founders &amp; High Board of Patrons</h3>
          <div class="lm-two-col">
            ${lm.founders.map(f => `
              <div class="lm-mini-card">
                <div class="lm-mini-title">${f.figureId ? `<a href="#/figures/${esc(f.figureId)}">${esc(f.name)}</a>` : esc(f.name)}</div>
                <div class="lm-mini-sub">${esc(f.role)}</div>
                <span class="tag">${esc(f.affiliation)}</span>
              </div>
            `).join("")}
          </div>
          <div class="lm-callout" style="margin-top:0.9rem;">
            <strong>Headmistress: ${esc(lm.headmistress.name)}</strong> <span class="tag tag-cyan">Rank: ${esc(lm.headmistress.rank)}</span> <span class="tag">${esc(lm.headmistress.race)}</span>
            <p style="margin-top:0.4rem;">${esc(lm.headmistress.bio)}</p>
          </div>
        </section>

        <section class="panel-box lm-section">
          <h3 class="sub-title">Admission &amp; Four Student Ranks</h3>
          <div class="lm-callout">
            <strong>${esc(lm.admission.title)}</strong>
            <p style="margin-top:0.35rem;">${esc(lm.admission.desc)}</p>
            <p class="muted-note" style="margin-top:0.35rem;"><strong>Enrollment:</strong> ${esc(lm.studentBody)}</p>
          </div>
          <div class="lm-two-col" style="margin-top:0.9rem;">
            ${lm.tiers.map(t => `
              <div class="lm-mini-card">
                <div class="lm-mini-title">${esc(t.tier)}</div>
                <div class="badge-row" style="margin:0.3rem 0;"><span class="tag tag-cyan">${esc(t.rank)}</span><span class="tag">${esc(t.cape)}</span></div>
                <p>${esc(t.desc)}</p>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="panel-box lm-section">
          <h3 class="sub-title">Six Faculties &amp; Famous Programs</h3>
          <div class="lm-two-col">
            ${lm.faculties.map(fac => `
              <div class="lm-mini-card">
                <div class="lm-mini-title">${esc(fac.name)}</div>
                <div class="lm-mini-sub">${esc(fac.lead)}</div>
                <p>${esc(fac.desc)}</p>
              </div>
            `).join("")}
          </div>
          <h4 class="lm-h4">Signature Programs</h4>
          <ul class="lm-list">${lm.programs.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        </section>

        <section class="panel-box lm-section">
          <h3 class="sub-title">Six Campus Districts</h3>
          <div class="lm-two-col">
            ${lm.districts.map(dist => `
              <div class="lm-mini-card">
                <div class="lm-mini-title">${esc(dist.name)}</div>
                <p>${esc(dist.desc)}</p>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="panel-box lm-section">
          <h3 class="sub-title">Neutrality Charter &amp; Planetary Defenses</h3>
          <p><strong>Defenses:</strong> ${esc(lm.defenses)}</p>
          <div class="lm-charter-grid">
            <div class="lm-mini-card">
              <div class="lm-mini-title">Signatories (${esc(lm.charter.name)})</div>
              <ul class="lm-list">${lm.charter.signatories.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
            <div class="lm-mini-card">
              <div class="lm-mini-title">Grudgingly Respecting Powers</div>
              <ul class="lm-list">${lm.charter.respecters.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
            <div class="lm-mini-card">
              <div class="lm-mini-title">Watchful / Non-Signatory</div>
              <ul class="lm-list">${lm.charter.watchful.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </div>
        </section>

        <section class="panel-box lm-section">
          <h3 class="sub-title">Notable Faculty, Fellows &amp; Students</h3>
          <div class="lm-two-col">
            ${lm.notablePeople.map(p => `
              <div class="lm-mini-card">
                <div class="lm-mini-title">${p.figureId ? `<a href="#/figures/${esc(p.figureId)}">${esc(p.name)} →</a>` : esc(p.name)}</div>
                <div class="lm-mini-sub">${esc(p.role)}</div>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="panel-box lm-section">
          <h3 class="sub-title">Diplomatic Relations &amp; Rumors</h3>
          <p>${esc(lm.relations)}</p>
          <h4 class="lm-h4">Whispers Across the Known Reach</h4>
          <ul class="lm-list">${lm.rumors.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
        </section>
      `;
    } else {
      extraHtml = `
        <section class="panel-box lm-section">
          <h3 class="sub-title">Appearance &amp; Architecture</h3>
          <p>${esc(lm.appearance)}</p>
          <h4 class="lm-h4">Key Facts</h4>
          <ul class="lm-list">${(lm.highlights || []).map(h => `<li>${esc(h)}</li>`).join("")}</ul>
        </section>
      `;
    }

    root.innerHTML = `
      <div class="lm-breadcrumb">
        <a href="#/landmarks" class="btn btn-sm btn-ghost">← All Landmarks</a>
        <a href="#/starmap/landmark/${esc(lm.id)}" class="btn btn-sm btn-cyan">Show on 3D Star-Map ◈</a>
      </div>

      <article class="lm-detail-head">
        <div class="lm-detail-banner">
          <img src="${esc(lm.image)}" alt="${esc(lm.name)}" class="lm-zoomable" />
        </div>
        <div class="lm-detail-meta">
          <div class="badge-row">
            <span class="tag tag-cyan">${esc(lm.category)}</span>
            <span class="tag">Grade ${esc(lm.grade)}</span>
            <span class="tag">${esc(lm.galaxyName)}</span>
          </div>
          <h2>${esc(lm.name)} ${lm.cnName ? `<span class="lm-cn">${esc(lm.cnName)}</span>` : ""}</h2>
          <div class="lm-addr">${esc(lm.address)}</div>
          <p class="lm-lead">${esc(lm.summary)}</p>
          <div class="lm-quick-grid">
            <div><small>Status</small><strong>${esc(lm.status)}</strong></div>
            <div><small>Scale</small><strong>${esc(lm.size)}</strong></div>
            <div><small>Founded / Era</small><strong>${esc(lm.founded)}</strong></div>
            <div><small>3D Reach Coords</small><strong>[${lm.pos.join(", ")}]</strong></div>
          </div>
        </div>
      </article>

      ${extraHtml}

      <section class="panel-box lm-section">
        <h3 class="sub-title">More Landmarks in Vastralis</h3>
        <div class="lm-two-col">
          ${others.map(o => `
            <a class="lm-mini-card lm-mini-link" href="#/landmarks/${esc(o.id)}">
              <div class="lm-mini-title">${esc(o.name)}</div>
              <div class="lm-mini-sub">${esc(o.galaxyName)} · Grade ${esc(o.grade)}</div>
            </a>
          `).join("")}
        </div>
      </section>
    `;
  }

  window.addEventListener("hashchange", () => {
    if ((location.hash || "").startsWith("#/landmarks")) render();
  });
  render();
})();
