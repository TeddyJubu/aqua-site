// The collection: every product in ai/products.json, shown as a filterable grid under the gallery slider.
// The slider cards are Framer-rendered from the handover data in index.html (the 20 bottles only, kept in sync by hand).
(() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let items = null;
  let catalog = [];

  // Category filter chips: key matches product.category in ai/products.json.
  const CATS = [
    ["bottles", "Bottles"], ["tumblers", "Tumblers & mugs"], ["kids", "Kids"], ["filter", "Filter bottles"],
    ["carafes", "Carafes & pitchers"], ["lids", "Lids & caps"], ["straws", "Straws & cleaning"],
    ["carry", "Slings & sleeves"], ["flavour", "Flavour & hydration"], ["bundles", "Gift sets"],
  ];

  // Decides which catalog products appear in the grid, and in what order. The default keeps catalog order.
  function pickProducts(products) {
    return products.slice();
  }

  // Cards with a hoverImage get a second, stacked <img> that crossfades in on hover/focus (CSS in aqua-bg.css).
  // Cards without one render the original single <img>, unchanged.
  function media(p) {
    const alt = `${esc(p.name)} ${esc(p.type)}`;
    const main = `<img src=".${esc(p.image)}" alt="${alt}" loading="lazy" width="1024" height="1024">`;
    if (!p.hoverImage) return main;
    return `<span class="aqua-new__media">${main}<img class="aqua-new__hover" src=".${esc(p.hoverImage)}" alt="" aria-hidden="true" loading="lazy" decoding="async" width="1024" height="1024"></span>`;
  }

  function render() {
    const gallery = document.getElementById("gallery");
    if (!gallery || !items || document.getElementById("new-arrivals")) return;
    const counts = {};
    items.forEach((p) => { counts[p.category || "bottles"] = (counts[p.category || "bottles"] || 0) + 1; });
    const cats = CATS.filter(([k]) => counts[k]);
    const section = document.createElement("section");
    section.id = "new-arrivals";
    section.className = "aqua-new";
    section.innerHTML = `
      <div class="aqua-new__head">
        <p class="framer-text framer-styles-preset-1fkrsf9">The collection</p>
        <h2 class="framer-text framer-styles-preset-1imxy1j">Everything for every sip</h2>
      </div>
      <div class="aqua-new__filters" role="group" aria-label="Filter products by category">
        ${[["all", "All", items.length]].concat(cats.map(([k, l]) => [k, l, counts[k]])).map(([k, l, n], i) =>
          `<button type="button" class="aqua-chip" data-cat="${k}" aria-pressed="${i === 0}">${esc(l)} <span class="aqua-chip__n">${n}</span></button>`).join("")}
      </div>
      <p class="aqua-new__status" role="status" aria-live="polite"></p>
      <div class="aqua-new__grid">${items.map((p) => `
        <a class="aqua-new__card" data-cat="${esc(p.category || "bottles")}" href=".${esc(p.page)}">
          ${media(p)}
          <span class="aqua-new__name">${esc(p.name)}</span>
          <span class="aqua-new__type">${esc(p.type)} · $${esc(p.price)}</span>
        </a>`).join("")}
      </div>
      <button type="button" class="aqua-new__more" hidden>Load more</button>`;
    gallery.after(section);

    const chips = [...section.querySelectorAll(".aqua-chip")];
    const cards = [...section.querySelectorAll(".aqua-new__card")];
    const status = section.querySelector(".aqua-new__status");
    const grid = section.querySelector(".aqua-new__grid");
    const more = section.querySelector(".aqua-new__more");
    // Show 4 rows at a time. The column count (2/3/4) comes from the live grid, so "4 rows" holds at every width.
    const ROWS = 4;
    let cat = "all", rows = ROWS;
    const cols = () => getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    function apply() {
      const match = cards.filter((c) => cat === "all" || c.dataset.cat === cat);
      const cap = rows * cols();
      cards.forEach((c) => { c.hidden = true; });
      match.forEach((c, i) => { c.hidden = i >= cap; });
      const shown = Math.min(cap, match.length);
      more.hidden = shown >= match.length;
      more.textContent = `Load more (${match.length - shown} left)`;
      const name = cat === "all" ? "all categories" : (CATS.find(([k]) => k === cat) || [, cat])[1];
      status.textContent = `Showing ${shown} of ${match.length} products in ${name}`;
    }
    function filter(key) {
      cat = key;
      rows = ROWS;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.cat === key)));
      apply();
    }
    more.addEventListener("click", () => {
      const next = cards.filter((c) => (cat === "all" || c.dataset.cat === cat) && !c.hidden).length;
      rows += ROWS;
      apply();
      // Keyboard users continue from the first new card instead of jumping back to the button.
      cards.filter((c) => cat === "all" || c.dataset.cat === cat)[next]?.focus({ preventScroll: true });
    });
    let lastCols = cols();
    addEventListener("resize", () => { if (cols() !== lastCols) { lastCols = cols(); apply(); } });
    chips.forEach((c) => c.addEventListener("click", () => filter(c.dataset.cat)));
    // Arrow keys move between chips (Tab still works).
    section.querySelector(".aqua-new__filters").addEventListener("keydown", (e) => {
      const i = chips.indexOf(document.activeElement);
      if (i < 0 || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      const n = e.key === "Home" ? 0 : e.key === "End" ? chips.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + chips.length) % chips.length;
      chips[n].focus();
    });
    // Preload the hover photo as soon as a card is pointed at or focused.
    cards.forEach((c) => { const h = c.querySelector(".aqua-new__hover"); if (h) { const warm = () => { h.loading = "eager"; }; c.addEventListener("pointerenter", warm, { once: true }); c.addEventListener("focus", warm, { once: true }); } });

    // Item pages link back here with #cat-<key>.
    const fromHash = () => {
      const m = location.hash.match(/^#cat-([a-z]+)$/);
      if (m && chips.some((c) => c.dataset.cat === m[1])) { filter(m[1]); section.scrollIntoView(); return true; }
      return false;
    };
    if (!fromHash()) filter("all");
    addEventListener("hashchange", fromHash);
  }

  // The gallery slider is a canvas (its <a> cards sit in an inert measuring copy), so a click or Enter on a bottle goes through
  // Framer's client router via history.pushState to ./products/<id>.html, a CMS route this export lacks (Framer shows its 404).
  // Catch that push and load the shared item page for real. A pointer click has already committed /products/<id>.html as a
  // same-document entry (Navigation API) by now, so replace it; otherwise add a new entry. Either way Back returns home.
  // Framer's own events script wraps history.pushState and runs setters (like ours) on a low-priority scheduler, so on a busy page
  // the override below can fire late or never. The Navigation API (Chromium, Safari) reports the push synchronously, so use it first.
  const toItem = (u) => {
    const m = u.pathname.match(/\/products\/([a-z0-9-]+)\.html$/i);
    return m && new URL("item.html?id=" + encodeURIComponent(m[1]), u).href;
  };
  if (window.navigation && navigation.addEventListener) {
    navigation.addEventListener("navigate", (e) => {
      if (e.navigationType !== "push" || !e.destination.sameDocument) return;
      const item = toItem(new URL(e.destination.url));
      if (!item) return;
      // Framer intercepts every same-origin navigation until its own route transition has ended, and a replace fired inside that window
      // is swallowed into another in-page 404 route. Hide the throwaway route, wait for the transition, then replace; if Framer still
      // swallows it, retry (a real navigation unloads this page, which ends the loop).
      document.documentElement.classList.add("aqua-leaving");
      let tries = 0;
      const go = () => { if (tries++ < 30) { location.replace(item); setTimeout(go, 700); } };
      setTimeout(() => {
        const t = navigation.transition;
        (t ? t.finished.catch(() => {}) : Promise.resolve()).then(() => setTimeout(go, 0));
      }, 0);
    });
  }
  const push = history.pushState;
  history.pushState = function (state, title, url) {
    const u = url != null && new URL(url, location.href);
    const item = u && toItem(u);
    if (!item) return push.apply(this, arguments);
    location.pathname === u.pathname ? location.replace(item) : location.assign(item);
  };


  // ---- Extra feature rows after the Framer "Technology" rows (kids, carafes, gift sets). All facts come from ai/products.json. ----
  const money = (n) => "$" + n;
  function featRows() {
    const by = (id) => catalog.find((p) => p.id === id);
    const need = ["pebbo", "nibble", "waddle", "kiko", "elma", "vessa", "brio", "nori", "commute-set", "trail-set", "gift-set", "tumbler-trio"];
    if (need.some((id) => !by(id))) return [];
    const setSaving = (id) => {
      const b = by(id), sum = (b.includes || []).reduce((t, i) => t + ((by(i) || {}).price || 0), 0);
      return { sum, save: sum - b.price };
    };
    const cs = by("commute-set"), csv = setSaving("commute-set");
    const caption = (p) => p.category === "bundles" ? `gift set · ${money(p.price)} · save ${money(setSaving(p.id).save)}` : null;
    return [
      { rev: true, eyebrow: "04 \u2014 Kids\u2019 sippy & lunch bottles", title: by("pebbo").tagline.replace(/\.$/, ""),
        body: `PEBBO is an 8 oz sippy cup with two removable handles and a soft silicone spout, for ages ${by("pebbo").specs.ageRange}. The double-wall body keeps water cool for 6 hours.`,
        specs: "Soft silicone spout \u00b7 Spill-resistant valve \u00b7 BPA-free",
        links: [[`PEBBO \u2014 ${money(by("pebbo").price)}`, "products/item.html?id=pebbo"], ["All kids\u2019 bottles \u2192", "#cat-kids"]],
        tiles: ["pebbo", "nibble", "waddle", "kiko"] },
      { rev: false, eyebrow: "05 \u2014 Glass carafes & pitchers", title: by("elma").tagline.replace(/\.$/, ""),
        body: "ELMA is a 1.2 litre borosilicate glass carafe with a bamboo lid and a slim neck that pours without drips. VESSA (1.5 L) and BRIO (2.2 L) add a removable infuser core for fruit and herbs.",
        specs: "Borosilicate glass \u00b7 Top-rack safe glass \u00b7 BPA-free",
        links: [[`ELMA \u2014 ${money(by("elma").price)}`, "products/item.html?id=elma"], [`VESSA \u2014 ${money(by("vessa").price)}`, "products/item.html?id=vessa"], ["All carafes & pitchers \u2192", "#cat-carafes"]],
        tiles: ["elma", "vessa", "brio", "nori"] },
      { rev: true, eyebrow: "06 \u2014 Gift sets & bundles", title: "Bought together, boxed",
        body: `${cs.name} boxes the ONYX bottle, SLEEVA sleeve and REEDA straw lid for ${money(cs.price)}, which is ${money(csv.save)} less than the ${money(csv.sum)} the items cost separately. It ships together in a recycled kraft gift box.`,
        specs: "Recycled kraft gift box \u00b7 Ships together \u00b7 Priced below the items alone",
        links: [[`${cs.name} \u2014 ${money(cs.price)}`, "products/item.html?id=commute-set"], ["All gift sets \u2192", "#cat-bundles"]],
        tiles: ["commute-set", "trail-set", "gift-set", "tumbler-trio"], caption },
    ].map((r) => ({ ...r, by }));
  }
  function renderFeatures() {
    const anchor = document.getElementById("technology");
    if (!anchor || !catalog.length || document.getElementById("feat-extra")) return;
    const rows = featRows();
    if (!rows.length) return;
    const sec = document.createElement("section");
    sec.id = "feat-extra";
    sec.className = "aqua-feat";
    sec.setAttribute("aria-label", "More from the collection");
    sec.innerHTML = rows.map((r) => `
      <div class="aqua-feat__row${r.rev ? " aqua-feat__row--rev" : ""}">
        <div class="aqua-feat__text">
          <p class="framer-text framer-styles-preset-1fkrsf9 aqua-feat__eyebrow">${esc(r.eyebrow)}</p>
          <h2 class="framer-text framer-styles-preset-1imxy1j">${esc(r.title)}</h2>
          <p class="framer-text framer-styles-preset-k075xg">${esc(r.body)}</p>
          <div class="aqua-feat__divider"></div>
          <p class="framer-text framer-styles-preset-16i7p1o">${esc(r.specs)}</p>
          <div class="aqua-feat-links">${r.links.map(([t, h]) => `<a href="${esc(h)}">${esc(t)}</a>`).join("")}</div>
        </div>
        <div class="aqua-feat__tiles">${r.tiles.map((id) => { const p = r.by(id); const cap = r.caption && r.caption(p);
          return `<a class="aqua-new__card" href=".${esc(p.page)}">${media(p)}<span class="aqua-new__name">${esc(p.name)}</span><span class="aqua-new__type">${esc(cap || `${p.type} \u00b7 ${money(p.price)}`)}</span></a>`; }).join("")}</div>
      </div>`).join("");
    anchor.after(sec);
  }

  // The three Framer feature images link to their lead product.
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const lead = { "framer-1ti3k85": "twirl", "framer-1ierxbc": "clario", "framer-1be1mqp": "stoke" };
    const hit = e.target.closest && e.target.closest(".framer-1ti3k85, .framer-1ierxbc, .framer-1be1mqp");
    if (!hit) return;
    const id = Object.keys(lead).find((c) => hit.classList.contains(c));
    if (id) location.href = "products/item.html?id=" + lead[id];
  });

  // ---- Scroll-linked sand backdrop: --aqua-sand goes 0 -> 1 as the bottle gallery scrolls into view (CSS in aqua-bg.css). ----
  (() => {
    const root = document.documentElement;
    let start = 0, span = 1, queued = false;
    const measure = () => {
      const g = document.getElementById("gallery");
      if (!g) return;
      const vh = innerHeight;
      start = g.getBoundingClientRect().top + scrollY - vh;
      span = vh * 1.1;
    };
    const update = () => {
      queued = false;
      const t = Math.min(1, Math.max(0, (scrollY - start) / span));
      root.style.setProperty("--aqua-sand", (t * t * (3 - 2 * t)).toFixed(3));
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    const remeasure = () => { measure(); queue(); };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", remeasure);
    addEventListener("load", () => { remeasure(); setTimeout(remeasure, 1500); });
    remeasure();
  })();

  // Insert only after Framer has hydrated #main; an extra node during hydration is a React mismatch.
  // ponytail: fixed delays, swap for a hydration signal if Framer ever exposes one.
  const ready = fetch("ai/products.json").then((r) => r.json()).then((all) => { catalog = all; items = pickProducts(all); });
  addEventListener("load", () => ready.then(() => { setTimeout(() => { render(); renderFeatures(); }, 600); setTimeout(() => { render(); renderFeatures(); }, 2500); }));
})();
