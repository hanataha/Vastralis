// Vastralis — site-wide floating image preview (lightbox)
// Tap any <img> to open it large. Pinch / double-tap zoom, pan, swipe between images
// in the same gallery, close with ✕, backdrop tap, swipe-down or Esc.
(function () {
  "use strict";
  if (window.VASTRALIS_LIGHTBOX) return;

  const lb = document.createElement("div");
  lb.className = "lb hidden";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Image preview");
  lb.innerHTML =
    '<div class="lb-backdrop"></div>' +
    '<div class="lb-top">' +
      '<div class="lb-caption"><strong class="lb-title"></strong><span class="lb-sub"></span></div>' +
      '<span class="lb-count"></span>' +
      '<button type="button" class="lb-close" aria-label="Close preview">✕</button>' +
    '</div>' +
    '<div class="lb-stage"><img class="lb-img" alt="" draggable="false" /></div>' +
    '<button type="button" class="lb-nav lb-prev" aria-label="Previous image">‹</button>' +
    '<button type="button" class="lb-nav lb-next" aria-label="Next image">›</button>' +
    '<div class="lb-hint">Pinch or double-tap to zoom · swipe to browse · swipe down to close</div>';
  document.body.appendChild(lb);

  const stage = lb.querySelector(".lb-stage");
  const imgEl = lb.querySelector(".lb-img");
  const backdrop = lb.querySelector(".lb-backdrop");
  const titleEl = lb.querySelector(".lb-title");
  const subEl = lb.querySelector(".lb-sub");
  const countEl = lb.querySelector(".lb-count");
  const prevBtn = lb.querySelector(".lb-prev");
  const nextBtn = lb.querySelector(".lb-next");

  let open = false;
  let gallery = [];
  let index = 0;
  let scale = 1, tx = 0, ty = 0;
  let savedScroll = 0;
  let lastFocus = null;
  const pointers = new Map();
  let gesture = null;
  let lastTap = { t: 0, x: 0, y: 0 };

  const GALLERY_SEL = ".card-grid, .emblem-grid, .ship-grid, .ship-cmp, .atlas-grid, .atlas-list, .fleet-list, .tie-list, .panel-box, .fig-hits, .drawer-grid, .nav-grid, .hud-list, .map-overlay, .view";

  function isVisible(el) {
    return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  }
  function srcOf(img) {
    return img.currentSrc || img.getAttribute("src") || "";
  }
  function captionFor(img) {
    let title = (img.getAttribute("alt") || "").replace(/\s+emblem$/i, "").trim();
    const card = img.closest("article, .card, .ship-card, .atlas-card, .emblem-tile, .org-card, .fleet-row, figure, .tie-row, .map-overlay, .atlas-hero, .ship-art-wrap");
    if (!title && card) {
      const h = card.querySelector("h1, h2, h3, h4, strong, span");
      if (h) title = h.textContent.trim();
    }
    if (!title) {
      const fig = img.closest("figure");
      const fc = fig && fig.querySelector("figcaption");
      if (fc) title = fc.textContent.trim();
    }
    if (!title) {
      const f = srcOf(img).split("/").pop().replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ");
      title = f.replace(/\b\w/g, c => c.toUpperCase());
    }
    let sub = "";
    if (card) {
      const s = card.querySelector(".card-meta, .muted-note, .atlas-sub, .ship-card-meta, p");
      if (s) sub = s.textContent.trim().replace(/\s+/g, " ").slice(0, 110);
    }
    if (img.id === "hud-img") {
      const t = document.getElementById("hud-title");
      const a = document.getElementById("hud-address");
      if (t) title = t.textContent.trim();
      if (a) sub = a.textContent.trim();
    }
    return { title, sub };
  }

  function buildGallery(img) {
    const scope = img.closest(GALLERY_SEL) || document.body;
    let list = [...scope.querySelectorAll("img")].filter(i => !lb.contains(i) && srcOf(i) && isVisible(i) && !i.closest(".lb"));
    // De-duplicate identical sources that appear twice in one scope (e.g. repeated emblems)
    const seen = new Set();
    list = list.filter(i => { const s = srcOf(i); if (seen.has(s)) return false; seen.add(s); return true; });
    if (!list.includes(img)) list.unshift(img);
    return list;
  }

  function applyTransform(animate) {
    imgEl.style.transition = animate ? "transform 0.22s cubic-bezier(.2,.8,.2,1)" : "none";
    imgEl.style.transform = "translate3d(" + tx + "px," + ty + "px,0) scale(" + scale + ")";
  }
  function resetZoom(animate) { scale = 1; tx = 0; ty = 0; applyTransform(animate); }

  function clampPan() {
    const r = imgEl.getBoundingClientRect();
    const w = imgEl.offsetWidth * scale, h = imgEl.offsetHeight * scale;
    const maxX = Math.max(0, (w - stage.clientWidth) / 2 + 24);
    const maxY = Math.max(0, (h - stage.clientHeight) / 2 + 24);
    tx = Math.min(maxX, Math.max(-maxX, tx));
    ty = Math.min(maxY, Math.max(-maxY, ty));
    void r;
  }

  function show(i, dir) {
    index = (i + gallery.length) % gallery.length;
    const img = gallery[index];
    const src = srcOf(img);
    resetZoom(false);
    stage.classList.remove("slide-l", "slide-r");
    if (dir) {
      void stage.offsetWidth;
      stage.classList.add(dir > 0 ? "slide-l" : "slide-r");
    }
    imgEl.src = src;
    const cap = captionFor(img);
    titleEl.textContent = cap.title;
    subEl.textContent = cap.sub || "";
    imgEl.alt = cap.title;
    countEl.textContent = gallery.length > 1 ? (index + 1) + " / " + gallery.length : "";
    const multi = gallery.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    // preload neighbours
    [index - 1, index + 1].forEach(k => {
      if (gallery.length < 2) return;
      const n = gallery[(k + gallery.length) % gallery.length];
      const p = new Image(); p.src = srcOf(n);
    });
  }

  function lockScroll() {
    savedScroll = window.scrollY || window.pageYOffset || 0;
    const b = document.body;
    b.style.position = "fixed";
    b.style.top = -savedScroll + "px";
    b.style.left = "0";
    b.style.right = "0";
    b.style.width = "100%";
    document.documentElement.classList.add("lb-open");
  }
  function unlockScroll() {
    const b = document.body;
    b.style.position = "";
    b.style.top = "";
    b.style.left = "";
    b.style.right = "";
    b.style.width = "";
    document.documentElement.classList.remove("lb-open");
    window.scrollTo(0, savedScroll);
  }

  function openFor(img) {
    if (open) return;
    lastFocus = document.activeElement;
    gallery = buildGallery(img);
    open = true;
    lb.classList.remove("hidden");
    lockScroll();
    show(gallery.indexOf(img), 0);
    requestAnimationFrame(() => lb.classList.add("is-open"));
    lb.querySelector(".lb-close").focus({ preventScroll: true });
  }
  function close() {
    if (!open) return;
    open = false;
    lb.classList.remove("is-open");
    setTimeout(() => { if (!open) lb.classList.add("hidden"); }, 200);
    unlockScroll();
    pointers.clear();
    gesture = null;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  // ---------- Open triggers ----------
  document.addEventListener("click", e => {
    if (!open) {
      const img = e.target && e.target.closest && e.target.closest("img");
      if (!img || lb.contains(img)) return;
      if (img.hasAttribute("data-no-preview")) return;
      if (!srcOf(img) || img.classList.contains("no-preview")) return;
      e.preventDefault();
      e.stopPropagation();
      openFor(img);
      return;
    }
  }, true);

  // Keyboard access: Enter/Space on a focused image
  document.addEventListener("keydown", e => {
    if (open) {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowRight" && gallery.length > 1) show(index + 1, 1);
      else if (e.key === "ArrowLeft" && gallery.length > 1) show(index - 1, -1);
      return;
    }
  });

  lb.querySelector(".lb-close").addEventListener("click", close);
  prevBtn.addEventListener("click", () => show(index - 1, -1));
  nextBtn.addEventListener("click", () => show(index + 1, 1));

  // ---------- Gestures ----------
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function mid(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

  stage.addEventListener("pointerdown", e => {
    if (!open) return;
    stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      gesture = { type: "drag", sx: e.clientX, sy: e.clientY, tx0: tx, ty0: ty, t: performance.now(), moved: false, axis: null };
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      gesture = { type: "pinch", d0: dist(a, b), s0: scale, m0: mid(a, b), tx0: tx, ty0: ty };
    }
  });

  stage.addEventListener("pointermove", e => {
    if (!open || !pointers.has(e.pointerId) || !gesture) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (gesture.type === "pinch" && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const d = dist(a, b);
      const m = mid(a, b);
      scale = Math.min(5, Math.max(0.6, gesture.s0 * (d / Math.max(1, gesture.d0))));
      tx = gesture.tx0 + (m.x - gesture.m0.x);
      ty = gesture.ty0 + (m.y - gesture.m0.y);
      applyTransform(false);
      return;
    }
    if (gesture.type !== "drag") return;
    const dx = e.clientX - gesture.sx, dy = e.clientY - gesture.sy;
    if (scale > 1.02 && !gesture.moved) {
      const nowZ = performance.now();
      if (nowZ - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) { resetZoom(true); lastTap = { t: 0, x: 0, y: 0 }; }
      else lastTap = { t: nowZ, x: e.clientX, y: e.clientY };
      gesture = null;
      return;
    }
    if (scale > 1.02) { gesture = null; return; }
    if (Math.hypot(dx, dy) > 6) gesture.moved = true;
    if (scale > 1.02) {
      tx = gesture.tx0 + dx; ty = gesture.ty0 + dy;
      clampPan();
      applyTransform(false);
      return;
    }
    if (!gesture.axis && Math.hypot(dx, dy) > 8) gesture.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (gesture.axis === "x") {
      imgEl.style.transition = "none";
      imgEl.style.transform = "translate3d(" + dx + "px,0,0) scale(1)";
      imgEl.style.opacity = String(Math.max(0.35, 1 - Math.abs(dx) / 600));
    } else if (gesture.axis === "y" && dy > 0) {
      imgEl.style.transition = "none";
      imgEl.style.transform = "translate3d(0," + dy + "px,0) scale(" + Math.max(0.8, 1 - dy / 1400) + ")";
      backdrop.style.opacity = String(Math.max(0.2, 1 - dy / 420));
    }
  });

  function endPointer(e) {
    if (!open) return;
    const had = pointers.has(e.pointerId);
    pointers.delete(e.pointerId);
    if (!had || !gesture) return;
    if (gesture.type === "pinch") {
      if (pointers.size < 2) {
        if (scale < 1.02) resetZoom(true); else { clampPan(); applyTransform(true); }
        gesture = pointers.size === 1 ? null : gesture;
      }
      return;
    }
    if (pointers.size > 0) return;
    const dx = e.clientX - gesture.sx, dy = e.clientY - gesture.sy;
    const dt = performance.now() - gesture.t;
    imgEl.style.opacity = "";
    backdrop.style.opacity = "";
    if (gesture.axis === "x" && (Math.abs(dx) > 60 || (Math.abs(dx) > 30 && dt < 250)) && gallery.length > 1) {
      show(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      gesture = null;
      return;
    }
    if (gesture.axis === "y" && dy > 90) { close(); gesture = null; return; }
    if (gesture.moved) { applyTransform(true); gesture = null; return; }
    // tap: backdrop closes, double-tap toggles zoom
    const ir = imgEl.getBoundingClientRect();
      const onImage = e.clientX >= ir.left && e.clientX <= ir.right && e.clientY >= ir.top && e.clientY <= ir.bottom;
    const now = performance.now();
    if (onImage && now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
      if (scale > 1.02) resetZoom(true);
      else {
        scale = 2.6;
        const r = stage.getBoundingClientRect();
        tx = (r.left + r.width / 2 - e.clientX) * (scale - 1);
        ty = (r.top + r.height / 2 - e.clientY) * (scale - 1);
        clampPan();
        applyTransform(true);
      }
      lastTap = { t: 0, x: 0, y: 0 };
    } else {
      lastTap = { t: now, x: e.clientX, y: e.clientY };
      if (!onImage) {
        // single tap on empty stage area closes (after double-tap window to allow double-tap zoom)
        const tapTime = now;
        setTimeout(() => { if (open && lastTap.t === tapTime && scale <= 1.02) close(); }, 300);
      }
    }
    gesture = null;
  }
  stage.addEventListener("pointerup", endPointer);
  stage.addEventListener("pointercancel", e => { pointers.delete(e.pointerId); gesture = null; imgEl.style.opacity = ""; backdrop.style.opacity = ""; applyTransform(true); });

  // Desktop: wheel zoom
  stage.addEventListener("wheel", e => {
    if (!open) return;
    e.preventDefault();
    scale = Math.min(5, Math.max(1, scale * (e.deltaY < 0 ? 1.15 : 0.87)));
    if (scale <= 1.001) { resetZoom(true); return; }
    clampPan();
    applyTransform(false);
  }, { passive: false });

  // Block background scrolling gestures while open
  lb.addEventListener("touchmove", e => { if (open) e.preventDefault(); }, { passive: false });

  window.VASTRALIS_LIGHTBOX = { open: openFor, close, isOpen: () => open };
})();
