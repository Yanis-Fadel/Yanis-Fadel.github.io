/* Logique du site : langue, thème, rendu des sections, interactions. */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = document.documentElement.lang === "en" ? "en" : "fr";
  let filter = "all";
  const t = (k) => I18N[lang][k] ?? I18N.fr[k] ?? k;
  // Les chiffres sont écrits à la française dans data.js ; on les adapte en anglais
  const num = (v) => (lang === "en" ? String(v).replace(/(\d),(\d)/g, "$1.$2").replace(/(\d) %/g, "$1%") : v);

  /* ---------- Icônes ---------- */
  const ICONS = {
    github: '<path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" fill="currentColor" stroke="none"/>',
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21H9z" fill="currentColor" stroke="none"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    kaggle: '<path d="M7 3v18M7 13l8-8M10 11l6 10"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    cv: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',
    brain: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="12" cy="10" r="2"/><path d="M7.5 7.3 10.5 9M16.5 7.3 13.5 9M12 12v4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    cloud: '<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.78A6 6 0 0 0 4.5 13 3.5 3.5 0 0 0 6 19z"/>',
  };
  const icon = (n, s = 18) =>
    `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.link}</svg>`;
  const isExternal = (u) => /^https?:/.test(u);
  const linkAttrs = (u) => (isExternal(u) ? ' target="_blank" rel="noopener"' : u.endsWith(".pdf") ? " download" : "");

  /* ---------- Rendu ---------- */
  function renderStatic() {
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.documentElement.lang = lang;
    $("#langBtn").textContent = lang === "fr" ? "EN" : "FR";
    $("#langBtn").setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    document.title = lang === "fr" ? "Yanis Fadel SOMDA — Élève ingénieur Data & IA" : "Yanis Fadel SOMDA — Data & AI Engineering Student";
    const tc = $("#term .c");
    if (tc) tc.textContent = lang === "fr" ? '# → "Stage PFE · 4–6 mois · Data & IA"' : '# → "Internship · 4–6 months · Data & AI"';
  }

  function renderLinks() {
    $("#heroLinks").innerHTML = LINKS.map(
      (l) => `<a class="social" href="${esc(l.url)}"${linkAttrs(l.url)} aria-label="${esc(l.label)}" title="${esc(l.label)}">${icon(l.icon)}</a>`
    ).join("");
    $("#contactLinks").innerHTML = LINKS.filter((l) => l.icon !== "mail").map(
      (l) => `<a href="${esc(l.url)}"${linkAttrs(l.url)}>${icon(l.icon, 17)}${esc(l.label)}</a>`
    ).join("");
    const m = $("#mailLink");
    m.href = "mailto:" + EMAIL;
    m.textContent = EMAIL;
  }

  function renderSkills() {
    $("#skillsGrid").innerHTML = SKILLS.map(
      (s) => `<article class="skill-card reveal">
        <div class="skill-head"><span class="skill-icon">${icon(s.icon, 20)}</span><h3>${esc(s.title[lang])}</h3></div>
        <div class="chips">${s.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div>
      </article>`
    ).join("");
  }

  function renderExperience() {
    $("#timeline").innerHTML = EXPERIENCE.map(
      (e) => `<li class="tl-item reveal">
        <span class="tl-date">${esc(e.date[lang])}</span>
        <h3>${esc(e.role[lang])}</h3>
        <p class="tl-org">${esc(e.org)}</p>
        <ul>${e.bullets[lang].map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        <div class="chips">${e.tags.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
      </li>`
    ).join("");
  }

  function renderFilters() {
    const count = (c) => (c === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat.includes(c)).length);
    const keys = ["all", ...Object.keys(CATEGORIES)];
    $("#filters").innerHTML = keys.map((k) => {
      const label = k === "all" ? t("projects.all") : CATEGORIES[k][lang];
      return `<button class="filter${k === filter ? " active" : ""}" role="tab" aria-selected="${k === filter}" data-filter="${k}">${esc(label)}<span class="count">${count(k)}</span></button>`;
    }).join("");
  }

  function renderProjects() {
    $("#projectsGrid").innerHTML = PROJECTS.map(
      (p) => `<button class="project reveal${matches(p) ? "" : " hide"}" data-id="${p.id}" aria-haspopup="dialog">
        ${p.featured ? `<span class="featured-badge">${lang === "fr" ? "À la une" : "Featured"}</span>` : ""}
        <div class="project-top">
          <div class="cat-tags">${p.cat.map((c) => `<span class="cat-tag">${esc(CATEGORIES[c][lang])}</span>`).join("")}</div>
          <span class="year">${esc(p.year)}</span>
        </div>
        <h3>${esc(p.title[lang])}</h3>
        <p>${esc(p.summary[lang])}</p>
        <div class="metric"><strong>${esc(num(p.metric.value))}</strong><span>${esc(p.metric.label[lang])}</span></div>
        <div class="project-foot"><span class="more">${esc(t("projects.more"))}</span><span class="mini-stack">${esc(p.stack.slice(0, 2).join(" · "))}</span></div>
      </button>`
    ).join("");
  }
  const matches = (p) => filter === "all" || p.cat.includes(filter);

  function renderEducation() {
    $("#eduList").innerHTML = EDUCATION.map(
      (e) => `<article class="edu reveal">
        <span class="edu-date">${esc(e.date)}</span>
        <div><h3>${esc(e.school[lang])}</h3><p>${esc(e.degree[lang])}</p></div>
        <span class="edu-place">${esc(e.place[lang])}</span>
      </article>`
    ).join("");
  }

  function renderCerts() {
    const list = typeof CERTIFICATIONS !== "undefined" ? CERTIFICATIONS : [];
    const show = list.length > 0;
    $("#certifications").hidden = !show;
    $('.nav-links a[href="#certifications"]').hidden = !show;
    $("#contactNum").textContent = show ? "07" : "06";
    if (!show) return;
    $("#certsGrid").innerHTML = list.map((c) => {
      const title = typeof c.title === "string" ? c.title : c.title[lang] || c.title.fr;
      return `<article class="cert reveal">
        <span class="cert-icon">${icon("award", 20)}</span>
        <div class="cert-body">
          <h3>${esc(title)}</h3>
          <p>${esc(c.org || "")}${c.date ? ` · <span class="year">${esc(c.date)}</span>` : ""}</p>
          <div class="cert-links">
            ${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(t("certs.verify"))} ↗</a>` : ""}
            ${c.file ? `<a href="${esc(c.file)}" target="_blank" rel="noopener">${esc(t("certs.view"))} ↗</a>` : ""}
          </div>
        </div>
      </article>`;
    }).join("");
  }

  function renderAll() {
    renderStatic(); renderLinks(); renderSkills(); renderExperience();
    renderFilters(); renderProjects(); renderEducation(); renderCerts();
    observeReveal();
    if (modal.open && openId) openProject(openId);
  }

  /* ---------- Modale projet ---------- */
  const modal = $("#modal");
  let openId = null;
  function openProject(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    openId = id;
    const list = (arr, cls = "") => `<ul class="${cls}">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    $("#modalBody").innerHTML = `
      <div class="cat-tags">${p.cat.map((c) => `<span class="cat-tag">${esc(CATEGORIES[c][lang])}</span>`).join("")}<span class="year" style="margin-left:6px">${esc(p.year)}</span></div>
      <h3 id="modalTitle">${esc(p.title[lang])}</h3>
      <p class="lead">${esc(p.summary[lang])}</p>
      <div class="modal-metric"><strong>${esc(num(p.metric.value))}</strong><span>${esc(p.metric.label[lang])}</span></div>
      ${p.media ? `<figure class="modal-media"><img src="${esc(p.media.src)}" alt="${esc(p.title[lang])}" loading="lazy"><figcaption>${esc(p.media.caption[lang])}</figcaption></figure>` : ""}
      <h4>${esc(t("modal.problem"))}</h4><p>${esc(p.problem[lang])}</p>
      <h4>${esc(t("modal.approach"))}</h4>${list(p.approach[lang])}
      <h4>${esc(t("modal.results"))}</h4>${list(p.results[lang], "results")}
      <h4>${esc(t("modal.stack"))}</h4><div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
      <div class="modal-actions">
        ${p.repo ? `<a class="btn btn-primary" href="${esc(p.repo)}" target="_blank" rel="noopener">${icon("github", 16)}${esc(t("projects.code"))}</a>` : `<span class="private">${esc(t("projects.private"))}</span>`}
        ${p.demo ? `<a class="btn btn-ghost" href="${esc(p.demo)}" target="_blank" rel="noopener">${icon("link", 16)}Demo</a>` : ""}
      </div>`;
    if (!modal.open) modal.showModal();
    history.replaceState(null, "", "#projet-" + id);
  }
  function closeModal() {
    modal.close();
  }
  modal.addEventListener("close", () => { openId = null; history.replaceState(null, "", location.pathname + "#projects"); });
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  /* ---------- Événements ---------- */
  $("#projectsGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".project");
    if (card) openProject(card.dataset.id);
  });
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    filter = b.dataset.filter;
    $$(".filter").forEach((f) => { const on = f === b; f.classList.toggle("active", on); f.setAttribute("aria-selected", on); });
    $$(".project").forEach((c) => c.classList.toggle("hide", !matches(PROJECTS.find((p) => p.id === c.dataset.id))));
  });
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "fr" ? "en" : "fr";
    localStorage.setItem("lang", lang);
    rotIndex = 0;
    renderAll();
  });
  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
  const menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });

  const toast = $("#toast");
  let toastTimer;
  $("#copyBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(EMAIL); }
    catch { const ta = Object.assign(document.createElement("textarea"), { value: EMAIL }); document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast.textContent = t("contact.copied");
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  });

  /* ---------- Défilement : barre de progression, nav active ---------- */
  const nav = $("#nav"), progress = $("#progress");
  const sections = $$("main section[id]");
  function onScroll() {
    const h = document.documentElement;
    progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
    nav.classList.toggle("scrolled", h.scrollTop > 8);
    let current = "";
    for (const s of sections) if (s.getBoundingClientRect().top < 120) current = s.id;
    $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  }
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Apparition des éléments ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 })
    : null;
  function observeReveal() {
    $$(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  }

  /* ---------- Compteurs ---------- */
  function animateCounters() {
    const els = $$("[data-count]");
    const run = (el) => {
      const target = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0);
      const fmt = (v) => (dec ? v.toFixed(dec).replace(".", lang === "fr" ? "," : ".") : Math.round(v));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = fmt(target); return; }
      const t0 = performance.now(), dur = 1200;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(target * e);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!io) return els.forEach(run);
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); } }), { threshold: 0.5 });
    els.forEach((el) => obs.observe(el));
  }

  /* ---------- Texte rotatif (effet machine à écrire) ---------- */
  let rotIndex = 0;
  const rot = $("#rotator");
  function typeLoop() {
    const words = t("rotator");
    const word = words[rotIndex % words.length];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { rot.textContent = word; rotIndex++; return setTimeout(typeLoop, 2500); }
    let i = 0, deleting = false;
    const tick = () => {
      const current = t("rotator")[rotIndex % t("rotator").length];
      if (current !== word) { rot.textContent = ""; return setTimeout(typeLoop, 200); }
      if (!deleting) {
        rot.textContent = word.slice(0, ++i);
        if (i === word.length) { deleting = true; return setTimeout(tick, 1800); }
        return setTimeout(tick, 55);
      }
      rot.textContent = word.slice(0, --i);
      if (i === 0) { rotIndex++; return setTimeout(typeLoop, 300); }
      setTimeout(tick, 28);
    };
    tick();
  }

  /* ---------- Démarrage ---------- */
  $("#year").textContent = new Date().getFullYear();
  renderAll();
  animateCounters();
  typeLoop();
  onScroll();
  const m = location.hash.match(/^#projet-(.+)$/);
  if (m) openProject(m[1]);
})();
