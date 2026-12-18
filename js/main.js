/* GAL's Fitting — site script: layout, language toggle, intro video, wand sparkles, page rendering. */
(function () {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const page = body.dataset.page || "home";
  const I18N = window.GF_I18N || {};
  const PRODUCTS = window.GF_PRODUCTS || [];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  let lang = root.lang === "en" ? "en" : "ja";
  const t = (key) => (I18N[key] ? I18N[key][lang] : key);
  const L = (obj) => (obj ? obj[lang] || obj.en : "");
  const yen = (n) => "¥" + n.toLocaleString("ja-JP");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Header & footer ---------------- */
  const links = [
    ["home", "index.html"], ["shop", "shop.html"], ["about", "about.html"],
    ["contact", "contact.html"], ["location", "location.html"]
  ];
  const navItems = links.map(([k, href]) =>
    `<li><a href="${href}"${k === page ? ' aria-current="page"' : ""} data-i18n="nav.${k}"></a></li>`).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html"><img src="assets/img/logo-sm.webp" width="360" height="206" alt="GAL's Fitting ギャルの試着室"></a>
      <nav class="nav" id="site-nav"><ul>${navItems}</ul></nav>
      <div class="lang" role="group" translate="no" data-i18n-aria="lang.label">
        <button type="button" data-lang="en" lang="en">EN</button>
        <button type="button" data-lang="ja" lang="ja">日本語</button>
      </div>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-i18n-aria="nav.menu">☰</button>
    </div>`;
  body.prepend(header);

  const footer = document.createElement("footer");
  footer.innerHTML = `
    <svg class="footer-wave" viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 48 V24 Q50 0 100 24 T200 24 T300 24 T400 24 T500 24 T600 24 T700 24 T800 24 T900 24 T1000 24 T1100 24 T1200 24 V48 Z" fill="currentColor"/>
    </svg>
    <div class="site-footer">
      <div class="wrap">
        <img src="assets/img/logo-sm.webp" width="360" height="206" alt="" loading="lazy">
        <p data-i18n="footer.tag"></p>
        <nav aria-label="Footer"><ul>${links.map(([k, href]) => `<li><a href="${href}" data-i18n="nav.${k}"></a></li>`).join("")}</ul></nav>
        <address><span data-i18n="store.address"></span><br><span data-i18n="store.hours"></span> · <span data-i18n="store.phone"></span></address>
        <small data-i18n="footer.copy"></small>
      </div>
    </div>`;
  body.append(footer);

  const menuBtn = header.querySelector(".menu-btn");
  const nav = header.querySelector(".nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "✕" : "☰";
  });

  /* ---------------- Language ---------------- */
  function applyLang(next) {
    lang = next;
    root.lang = lang;
    store.set("gf-lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    header.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    const title = body.dataset["title" + (lang === "ja" ? "Ja" : "En")];
    if (title) document.title = title;
    renderPage();
  }
  header.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  /* ---------------- Page rendering ---------------- */
  function cardHTML(p) {
    const badge = p.badge ? `<span class="badge ${p.badge === "new" ? "badge--new" : ""}">${t("badge." + p.badge)}</span>` : "";
    return `<button type="button" class="card" data-id="${p.id}">
      <div class="thumb">${badge}<img src="${GF_IMG(p)}" alt="" loading="lazy" width="400" height="400"></div>
      <div class="body">
        <span class="cat">${t("cat." + p.cat)}</span>
        <h3>${esc(L(p.name))}</h3>
        <span class="price">${yen(p.price)} <small>${t("price.tax")}</small></span>
      </div></button>`;
  }

  let dialog;
  function openProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "product";
      body.append(dialog);
      dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => { if (location.hash.startsWith("#item=")) history.replaceState(null, "", location.pathname + location.search); });
    }
    dialog.dataset.id = id;
    dialog.innerHTML = `
      <div class="pd">
        <div class="thumb"><img src="${GF_IMG(p)}" alt="${esc(L(p.name))}"></div>
        <div class="info">
          <span class="cat" style="font-weight:800;color:var(--lav);letter-spacing:.1em">${t("cat." + p.cat)}</span>
          <h2>${esc(L(p.name))}</h2>
          <div class="price">${yen(p.price)} <small style="font-size:13px">${t("price.tax")}</small></div>
          <p>${esc(L(p.desc))}</p>
          <ul>${(p.details[lang] || p.details.en).map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
          <p class="note">${t("shop.instore")}</p>
          <div><a class="btn" href="contact.html?topic=hold&item=${encodeURIComponent(p.id)}">${t("shop.hold")} ♡</a></div>
        </div>
      </div>
      <button type="button" class="close" aria-label="${t("shop.close")}">✕</button>`;
    dialog.querySelector(".close").addEventListener("click", () => dialog.close());
    if (!dialog.open) dialog.showModal();
  }

  function bindCards(container) {
    container.querySelectorAll(".card[data-id]").forEach((c) =>
      c.addEventListener("click", () => {
        if (page === "shop") { history.replaceState(null, "", "#item=" + c.dataset.id); openProduct(c.dataset.id); }
        else location.href = "shop.html#item=" + c.dataset.id;
      }));
  }

  let shopFilter = "all";
  function renderPage() {
    if (page === "home") {
      const grid = document.getElementById("pickup");
      if (grid) {
        const picks = [...PRODUCTS.filter((p) => p.badge), ...PRODUCTS.filter((p) => !p.badge)].slice(0, 8);
        grid.innerHTML = picks.map(cardHTML).join("");
        bindCards(grid);
      }
      const sample = { jewelry: "rainbow-bear-earrings", apparel: "fluffy-bunny-hoodie", accessories: "big-ribbon-clip" };
      document.querySelectorAll("[data-tile]").forEach((a) => {
        const p = PRODUCTS.find((x) => x.id === sample[a.dataset.tile]);
        if (p) a.querySelector("img").src = GF_IMG(p);
      });
    }

    if (page === "shop") {
      const filters = document.getElementById("filters");
      const grid = document.getElementById("products");
      const cats = ["all", "jewelry", "apparel", "accessories"];
      filters.innerHTML = cats.map((c) =>
        `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === shopFilter}">${t("cat." + c)}</button>`).join("");
      filters.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => {
        shopFilter = b.dataset.cat;
        history.replaceState(null, "", shopFilter === "all" ? location.pathname : "#" + shopFilter);
        renderPage();
      }));
      const list = PRODUCTS.filter((p) => shopFilter === "all" || p.cat === shopFilter);
      grid.innerHTML = list.map(cardHTML).join("");
      document.getElementById("count").textContent = t("shop.count").replace("{n}", list.length);
      bindCards(grid);
      if (dialog && dialog.open) openProduct(dialog.dataset.id);
    }
  }

  if (page === "shop") {
    const h = decodeURIComponent(location.hash.slice(1));
    if (["jewelry", "apparel", "accessories"].includes(h)) shopFilter = h;
  }

  /* ---------------- Contact form ---------------- */
  if (page === "contact") {
    const form = document.getElementById("contact-form");
    const params = new URLSearchParams(location.search);
    const topic = params.get("topic");
    if (topic && form.topic.querySelector(`option[value="${topic}"]`)) form.topic.value = topic;
    const item = PRODUCTS.find((p) => p.id === params.get("item"));
    if (item) form.message.value = `${item.name.en} / ${item.name.ja}\n\n`;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      // No backend yet: hook this up to a form service or email endpoint before launch.
      form.hidden = true;
      document.getElementById("thanks").hidden = false;
      const r = form.getBoundingClientRect();
      burst(r.left + r.width / 2, Math.max(120, r.top + 80), 40);
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  /* ---------------- Wand sparkles ---------------- */
  const canvas = document.createElement("canvas");
  canvas.id = "sparkles";
  canvas.setAttribute("aria-hidden", "true");
  body.append(canvas);
  const ctx = canvas.getContext("2d");
  const COLORS = ["#ff5fae", "#ffe04a", "#3ccbf4", "#b99bff", "#ffffff", "#8fe3b0", "#ffa6d6"];
  const parts = [];
  let W = 0, H = 0, dpr = 1, running = false;
  const pointer = { x: -100, y: -100, seen: false };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener("resize", resize);

  function spawn(x, y, n, spread, vy) {
    if (reduceMotion) return;
    for (let i = 0; i < n && parts.length < 400; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * spread;
      parts.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s + (vy || 0),
        life: 1,
        decay: 0.012 + Math.random() * 0.02,
        size: 3 + Math.random() * 7,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.25,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        star: Math.random() < 0.7
      });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function burst(x, y, n) { spawn(x, y, n || 18, 5, -1.5); }

  function drawStar(p, r) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 ? r * 0.28 : r;
      const a = (i / 8) * Math.PI * 2;
      ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy;
      p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.06;
      p.rot += p.spin;
      p.life -= p.decay;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.min(1, p.life * 1.4);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      const r = p.size * (0.5 + p.life * 0.5);
      if (p.star) drawStar(p, r);
      else { ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.35, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    if (parts.length) requestAnimationFrame(tick);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }

  let lastX = 0, lastY = 0;
  addEventListener("pointermove", (e) => {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = true;
    const d = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (d > 6) {
      spawn(e.clientX, e.clientY, Math.min(4, 1 + (d / 18) | 0), 1.6, 0.4);
      lastX = e.clientX; lastY = e.clientY;
    }
  }, { passive: true });

  addEventListener("touchmove", (e) => {
    const tp = e.touches[0];
    if (!tp) return;
    pointer.x = tp.clientX; pointer.y = tp.clientY; pointer.seen = true;
    spawn(tp.clientX, tp.clientY, 2, 1.8, 0.4);
  }, { passive: true });

  let lastScroll = scrollY;
  addEventListener("scroll", () => {
    const dy = scrollY - lastScroll;
    lastScroll = scrollY;
    if (!pointer.seen || !dy) return;
    // sparkles trail away from the wand in the direction the page moves
    spawn(pointer.x, pointer.y, Math.min(6, 1 + Math.abs(dy) / 12 | 0), 2.2, dy > 0 ? -1.8 : 1.2);
  }, { passive: true });

  addEventListener("pointerdown", (e) => {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = true;
    burst(e.clientX, e.clientY, e.pointerType === "touch" ? 10 : 16);
  }, { passive: true });

  /* ---------------- Intro: logo bounces in with sparkles (~3s) ---------------- */
  function runIntro() {
    if (!root.classList.contains("intro-pending")) return;
    const overlay = document.createElement("div");
    overlay.id = "intro";
    overlay.innerHTML = `
      <img class="intro-logo" src="assets/img/logo.webp" width="900" height="515" alt="GAL's Fitting ギャルの試着室">
      <button type="button" class="skip" data-i18n="skip">${t("skip")}</button>`;
    body.append(overlay);
    root.classList.add("intro-live");
    const logo = overlay.querySelector(".intro-logo");
    let finished = false;
    const timers = [];

    // sparkles shoot out from random points around the logo's edge
    function sparkleFromLogo(n) {
      const r = logo.getBoundingClientRect();
      if (!r.width) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        spawn(cx + Math.cos(a) * r.width * 0.42, cy + Math.sin(a) * r.height * 0.42, 3, 6, -0.5);
      }
    }

    function finish() {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      try { sessionStorage.setItem("gf-intro", "1"); } catch (e) {}
      overlay.classList.add("done");
      root.classList.remove("intro-pending", "intro-live");
      setTimeout(() => overlay.remove(), 800);
    }

    overlay.querySelector(".skip").addEventListener("click", finish);
    addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });

    if (reduceMotion) { timers.push(setTimeout(finish, 1500)); return; }
    // big pop as the logo lands, then a steady shower while it settles
    timers.push(setTimeout(() => { burst(innerWidth / 2, innerHeight / 2, 60); sparkleFromLogo(10); }, 550));
    for (let ms = 700; ms < 2300; ms += 130) timers.push(setTimeout(() => sparkleFromLogo(3), ms));
    timers.push(setTimeout(finish, 2800));
  }

  /* ---------------- Go ---------------- */
  applyLang(lang);
  runIntro();
  if (page === "shop" && location.hash.startsWith("#item=")) openProduct(decodeURIComponent(location.hash.slice(6)));
})();
