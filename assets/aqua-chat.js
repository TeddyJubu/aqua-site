// Ask Aqua: wires the hero chat box to /api/chat and renders replies as OpenUI generative UI.
// The OpenUI browser bundle (React + Renderer + chat library) loads only on first use (~900 KB gz).
(() => {
  const BUNDLE = "https://cdn.jsdelivr.net/npm/@openuidev/browser-bundle@0.2.2/dist/";
  // The home page ships the box in its hero; every other page gets the same box, floating only.
  let form = document.querySelector(".aqua-chat");
  const hasHero = !!form;
  if (!form) {
    document.body.insertAdjacentHTML("beforeend", `
      <form class="aqua-chat" role="search" aria-label="Ask Aqua">
        <div class="aqua-chat__head">
          <span class="aqua-chat__badge" aria-hidden="true"><span class="aqua-mark"></span></span>
          <span class="aqua-chat__title">Ask Aqua</span>
        </div>
        <textarea class="aqua-chat__input" rows="2" aria-label="Your question" placeholder="Ask anything — which bottle keeps ice the longest?"></textarea>
        <div class="aqua-chat__foot">
          <div class="aqua-chat__chips">
            <button type="button" class="aqua-chat__chip">Which bottle fits my bag?</button>
            <button type="button" class="aqua-chat__chip">Cold all day</button>
          </div>
          <div class="aqua-chat__actions">
            <span class="aqua-chat__hint" aria-hidden="true"><kbd><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5v6a3 3 0 0 1-3 3H5"/><path d="m9 9.5-4.5 4.5L9 18.5"/></svg></kbd> to send</span>
            <button type="submit" class="aqua-chat__send" aria-label="Send"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          </div>
        </div>
      </form>`);
    form = document.body.lastElementChild;
  }
  form.id = "aqua-chat";
  const input = form.querySelector(".aqua-chat__input");

  const history = []; // { role, content } — assistant content is the raw OpenUI Lang
  let busy = null; // AbortController of the in-flight reply
  let openui = null;

  const placeholder = input.placeholder;
  // Replies sit on light cards, so pin OpenUI's light palette even when the OS is in dark mode.
  document.documentElement.dataset.openuiTheme = "light";

  // The conversation lives inside the hero box: a log between the header and the input.
  const log = document.createElement("div");
  log.className = "aqua-chat__log";
  log.setAttribute("role", "log");
  log.setAttribute("aria-live", "polite");
  log.setAttribute("aria-label", "Conversation");
  form.querySelector(".aqua-chat__head").after(log);

  // Header tools: previous chats (kept in localStorage) and new chat.
  const STORE = "aqua-chats";
  const saved = () => { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch { return []; } };
  let chatId = null;

  const icon = (d) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const tools = document.createElement("div");
  tools.className = "aqua-chat__tools";
  tools.innerHTML = `
    <button type="button" class="aqua-chat__icon" aria-label="Previous chats" title="Previous chats" aria-expanded="false" aria-controls="aqua-chat-history">${icon('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>')}</button>
    <button type="button" class="aqua-chat__icon" aria-label="New chat" title="New chat">${icon('<path d="M12 5v14M5 12h14"/>')}</button>
    <div class="aqua-chat__history" id="aqua-chat-history" hidden></div>`;
  form.querySelector(".aqua-chat__head").append(tools);
  const [historyBtn, newBtn, panel] = tools.children;
  historyBtn.onclick = () => toggleHistory();
  newBtn.onclick = newChat;
  document.addEventListener("click", (e) => { if (!tools.contains(e.target)) toggleHistory(false); });
  tools.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { e.stopPropagation(); toggleHistory(false); historyBtn.focus(); } });
  updateTools();

  // ---- Floating mode: "hero" (box in the hero) | "docked" (round button bottom-right) | "open" (floating panel).
  // On the home page scrolling past the hero docks the box; other pages start docked. CSS in aqua-chat.css.
  const html = document.documentElement;
  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "aqua-fab";
  fab.setAttribute("aria-controls", "aqua-chat");
  fab.innerHTML = `<span class="aqua-fab__drop aqua-mark" aria-hidden="true"></span>${icon('<path d="M6 6l12 12M18 6 6 18"/>').replace("<svg ", '<svg class="aqua-fab__close" ')}`;
  document.body.append(fab);
  let mode = null;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  // An empty glass "ghost" travels between the box and the button while the real form stays hidden,
  // so the chat's text never squeezes or rewraps mid-flight. Ending on the button's exact rect, radius
  // and colour makes the handoff invisible. Position is a transform (compositor); only the ghost's
  // own size is laid out, and contain:strict keeps that layout local to it.
  const ghost = Object.assign(document.createElement("div"), { className: "aqua-ghost" });
  ghost.setAttribute("aria-hidden", "true");
  document.body.append(ghost);
  let flight = null; // { anims, target } while a morph runs
  const EASE = "cubic-bezier(.32, .72, 0, 1)"; // fast start, long soft landing
  const DUR = { dock: 520, undock: 520, open: 420, close: 360 };

  const rectOf = (el) => {
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height, radius: getComputedStyle(el).borderTopLeftRadius };
  };
  const frame = (r, tint) => ({ transform: `translate(${r.left}px, ${r.top}px)`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: r.radius, "--tint": tint });

  function setMode(next) {
    if (next === mode) return;
    const prev = mode;
    // Interrupted mid-flight: start from where the ghost is now, not where it was headed.
    const from = flight ? { ...rectOf(ghost), tint: getComputedStyle(ghost).getPropertyValue("--tint") } : prev && { ...rectOf(prev === "docked" ? fab : form), tint: prev === "docked" ? 1 : 0 };
    stopFlight();
    mode = next;
    html.dataset.aquaChat = next;
    fab.setAttribute("aria-expanded", String(next === "open"));
    fab.setAttribute("aria-label", next === "open" ? "Close Ask Aqua" : "Open Ask Aqua chat");
    if (next === "docked") toggleHistory(false);
    if (next === "open") input.focus({ preventScroll: true });
    if (!prev || reduceMotion.matches) return;
    const kind = next === "docked" ? (prev === "open" ? "close" : "dock") : next === "open" ? "open" : "undock";
    fly(from, next === "docked" ? fab : form, kind);
  }

  function fly(from, target, kind) {
    // tint 1 = the button's own blue; only the hero <-> button trips change colour (open/close stay glass).
    const toTint = kind === "dock" ? 1 : 0;
    html.classList.add("is-morphing");
    html.classList.toggle("is-docking", kind === "dock");
    const to = { ...rectOf(target), tint: toTint };
    const anim = ghost.animate([frame(from, from.tint), frame(to, toTint)], { duration: DUR[kind], easing: EASE, fill: "forwards" });
    flight = { anim, target, toTint };
    anim.onfinish = () => {
      if (flight?.anim !== anim) return;
      flight = null;
      html.classList.remove("is-morphing", "is-docking");
      // The real box/button is now showing underneath; dissolve the ghost instead of cutting it.
      ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease-out" }).onfinish = () => anim.cancel();
    };
  }
  function stopFlight() {
    ghost.getAnimations().forEach((a) => a.cancel());
    flight = null;
    html.classList.remove("is-morphing", "is-docking");
  }
  // Scrolling back up mid-flight moves the hero box; keep the ghost aimed at where it is now.
  function retarget() {
    if (!flight || flight.target !== form) return;
    const [start] = flight.anim.effect.getKeyframes();
    flight.anim.effect.setKeyframes([start, frame({ ...rectOf(form) }, flight.toTint)]);
  }

  fab.onclick = () => setMode(mode === "open" ? "docked" : "open");
  form.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mode === "open" && panel.hidden) { setMode("docked"); fab.focus(); }
  });

  if (!hasHero) setMode("docked");
  else {
    // Dock once the box is a third of the screen up; undock a little lower (hysteresis, so it never flickers).
    let queued = false;
    const onScroll = () => {
      queued = false;
      const y = scrollY, h = innerHeight;
      if (mode === "hero" && y > h * 0.35) setMode("docked");
      else if (mode !== "hero" && y < h * 0.25) setMode("hero");
      else retarget();
    };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
    mode = "hero";
    html.dataset.aquaChat = "hero";
    onScroll(); // a reload mid-page starts docked
  }

  function updateTools() {
    historyBtn.hidden = !saved().length;
    newBtn.hidden = !form.classList.contains("is-active");
  }

  function toggleHistory(open = panel.hidden) {
    panel.hidden = !open;
    historyBtn.setAttribute("aria-expanded", open);
    if (!open) return;
    panel.replaceChildren(...saved().map((c) => Object.assign(document.createElement("button"), {
      type: "button", textContent: c.title, title: c.title, onclick: () => openChat(c),
      ariaCurrent: c.id === chatId ? "true" : null,
    })));
  }

  function newChat() {
    busy?.abort();
    history.length = 0;
    chatId = null;
    log.replaceChildren();
    form.classList.remove("is-active");
    input.placeholder = placeholder;
    toggleHistory(false);
    updateTools();
    input.focus();
  }

  // Saves after every finished reply; newest first, the 20 most recent are kept.
  function saveChat() {
    chatId ??= Date.now().toString(36);
    const chats = [{ id: chatId, title: history[0].content.slice(0, 60), messages: history }, ...saved().filter((c) => c.id !== chatId)];
    try { localStorage.setItem(STORE, JSON.stringify(chats.slice(0, 20))); } catch {} // ponytail: storage full or blocked, chat simply isn't saved
    updateTools();
  }

  async function openChat(c) {
    newChat();
    chatId = c.id;
    history.push(...c.messages);
    form.classList.add("is-active");
    input.placeholder = "Ask a follow-up…";
    updateTools();
    try {
      const { React, createRoot, Renderer, openuiChatLibrary } = await loadOpenUI();
      for (const m of c.messages) {
        if (m.role === "user") bubble("user", m.content);
        else createRoot(bubble("bot")).render(React.createElement(Renderer, { response: m.content, library: openuiChatLibrary, isStreaming: false, onAction }));
      }
    } catch (err) {
      bubble("error", err.message);
    }
  }

  // ---- Instant matches: as the user types (before Enter), /api/search returns hybrid keyword + meaning hits.
  const strip = document.createElement("div");
  strip.className = "aqua-instant";
  strip.setAttribute("role", "group");
  strip.setAttribute("aria-label", "Matching products");
  strip.hidden = true;
  input.before(strip);
  const hits = new Map(); // query -> results, so backspacing is instant
  let searching = null;
  input.addEventListener("input", async () => {
    const q = input.value.trim().toLowerCase();
    searching?.abort();
    if (q.length < 2) return showHits([]);
    if (hits.has(q)) return showHits(hits.get(q));
    const ctrl = (searching = new AbortController());
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
      hits.set(q, res.ok ? await res.json() : []);
      if (searching === ctrl) showHits(hits.get(q));
    } catch {} // aborted by the next keystroke, or offline: the AI answer on Enter still works
  });
  function showHits(list) {
    strip.hidden = !list.length;
    strip.replaceChildren(...list.map((p) => {
      const a = Object.assign(document.createElement("a"), { className: "aqua-instant__card", href: p.page });
      const img = Object.assign(document.createElement("img"), { src: p.image, alt: "", loading: "lazy" });
      const name = Object.assign(document.createElement("span"), { className: "aqua-instant__name", textContent: p.name });
      const price = Object.assign(document.createElement("span"), { className: "aqua-instant__price", textContent: `$${p.price}` });
      a.append(img, name, price);
      return a;
    }));
  }
  input.addEventListener("keydown", (e) => { if (e.key === "Escape" && !strip.hidden) { e.stopPropagation(); searching?.abort(); showHits([]); } });

  // Enter sends, Shift+Enter is a newline, chips send their label.
  form.onsubmit = (e) => { e.preventDefault(); searching?.abort(); showHits([]); send(input.value); input.value = ""; };
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
  });
  form.querySelectorAll(".aqua-chat__chip").forEach((chip) => (chip.onclick = () => send(chip.textContent)));

  function loadOpenUI() {
    if (openui) return openui;
    const css = Object.assign(document.createElement("link"), { rel: "stylesheet", href: BUNDLE + "openui-styles.css" });
    document.head.append(css);
    return (openui = new Promise((resolve, reject) => {
      const s = Object.assign(document.createElement("script"), { src: BUNDLE + "openui-bundle.min.js" });
      s.onload = () => resolve(window.__OpenUI);
      s.onerror = () => { openui = null; reject(new Error("Could not load the OpenUI renderer.")); };
      document.head.append(s);
    }));
  }

  function bubble(cls, text) {
    const el = document.createElement("div");
    el.className = `aqua-chat__msg aqua-chat__msg--${cls}`;
    if (text) el.textContent = text;
    log.append(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  async function send(raw) {
    const text = raw.trim();
    if (!text) return;
    busy?.abort();
    form.classList.add("is-active");
    input.placeholder = "Ask a follow-up…";
    updateTools();
    bubble("user", text);
    history.push({ role: "user", content: text });
    const slot = bubble("bot");
    slot.classList.add("is-loading");
    input.focus();

    const ctrl = (busy = new AbortController());
    let reply = "";
    let root = null;
    try {
      const [{ React, createRoot, Renderer, openuiChatLibrary }, res] = await Promise.all([
        loadOpenUI(),
        fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
          signal: ctrl.signal,
        }),
      ]);
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error || `Request failed (${res.status})`);

      root = createRoot(slot);
      const render = (isStreaming) =>
        root.render(React.createElement(Renderer, { response: reply, library: openuiChatLibrary, isStreaming, onAction }));

      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += value;
        slot.classList.remove("is-loading");
        render(true);
        log.scrollTop = log.scrollHeight;
      }
      render(false);
      if (!reply.trim()) throw new Error("No reply — check the server log.");
      history.push({ role: "assistant", content: reply });
      saveChat();
    } catch (err) {
      if (err.name === "AbortError") { if (!reply) slot.remove(); return; }
      root?.unmount();
      history.pop(); // drop the unanswered question so the next send stays valid
      slot.classList.remove("is-loading");
      slot.classList.add("aqua-chat__msg--error");
      slot.textContent = err.message;
    } finally {
      if (busy === ctrl) busy = null;
    }
  }

  // Buttons inside generated UI: @ToAssistant sends a message, @OpenUrl opens a link.
  function onAction(event) {
    if (event.type === "continue_conversation") return send(event.humanFriendlyMessage);
    if (event.type === "open_url") {
      // The URL comes from model output: allow only http(s); our own pages open in place, others in a new tab.
      let url;
      try { url = new URL(String(event.params.url), location.href); } catch { return; }
      if (url.protocol !== "https:" && url.protocol !== "http:") return;
      if (url.origin === location.origin) location.assign(url);
      else window.open(url, "_blank", "noopener");
    }
  }
})();
