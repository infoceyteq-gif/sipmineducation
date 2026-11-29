/* ============================================================
   සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය — main.js
   Home page: i18n, data render, timetable filters, particles, nav
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const lang = () => getLang();

  /* ---------- Header shadow on scroll ---------- */
  const header = $("#site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Language toggle ---------- */
  const langToggle = $("#lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      setLang(lang() === "si" ? "en" : "si");
      location.reload();
    });
  }

  /* ---------- Mobile nav ---------- */
  const navToggle = $("#nav-toggle");
  const navLinks = $("#nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- i18n static text ---------- */
  applyI18n();

  /* ---------- Brand data ---------- */
  const mottoEl = $("#hero-motto");
  if (mottoEl) mottoEl.textContent = SITE.motto[lang()];
  const yearEls = ["#year", "#badge-year"];
  yearEls.forEach((s) => { const el = $(s); if (el) el.textContent = String(SITE.year); });
  const brandNames = $$("[data-brand-name]");
  brandNames.forEach((el) => { el.textContent = SITE.name[lang()]; });

  /* ---------- Levels (education level images) ---------- */
  const levelsGrid = $("#levels-grid");
  if (levelsGrid) {
    levelsGrid.innerHTML = LEVELS.map((l) => `
      <article class="card level-card reveal">
        <div class="level-img"><img src="${l.img}" alt="${lang() === "si" ? l.si : l.en}" loading="lazy" /></div>
        <h3>${lang() === "si" ? l.si : l.en}</h3>
        <p>${lang() === "si" ? l.descSi : l.descEn}</p>
      </article>`).join("");
  }

  /* ---------- Subjects grid ---------- */
  const subjectsGrid = $("#subjects-grid");
  if (subjectsGrid) {
    subjectsGrid.innerHTML = SUBJECTS.map((s) => {
      const teachers = TEACHERS.filter((x) => x.subjectEn === s.en).map((teacher) => (lang() === "si" ? teacher.name : teacher.nameEn));
      return `
        <article class="card subject-card reveal">
          <div class="ic"><svg aria-hidden="true"><use href="#i-${s.icon}"></use></svg></div>
          <h3>${lang() === "si" ? s.si : s.en}</h3>
          <div class="teacher-line">
            <svg width="17" height="17" aria-hidden="true"><use href="#i-users"></use></svg>
            ${t("subjects.by")}: ${teachers.join(", ")}
          </div>
        </article>`;
    }).join("");
  }

  /* ---------- Teachers grid ---------- */
  const teachersGrid = $("#teachers-grid");
  if (teachersGrid) {
    teachersGrid.innerHTML = TEACHERS.map((tt) => `
      <article class="card teacher-card reveal">
        <div class="head">
          <div class="teacher-avatar" aria-hidden="true">${initials(lang() === "si" ? tt.name : tt.nameEn)}</div>
          <div>
            <h3>${lang() === "si" ? tt.name : tt.nameEn}</h3>
            <span class="subject-tag">${lang() === "si" ? tt.subject : tt.subjectEn}</span>
          </div>
        </div>
        <a class="teacher-link" href="teacher.html?id=${tt.id}">
          ${t("teachers.profile")}
          <svg width="16" height="16" aria-hidden="true"><use href="#i-arrow"></use></svg>
        </a>
      </article>`).join("");
  }

  function initials(name) {
    return name.replace(/[^\u0D80-\u0DFFA-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  }

  /* ---------- Timetable + filters ---------- */
  const ttBody = $("#tt-body");
  const ttCards = $("#tt-cards");
  const ttEmpty = $("#tt-empty");
  const ttCount = $("#tt-count");
  const chips = $$(".filter-chip");
  let activeGrade = "all";

  const gradeLabel = (g) => {
    const raw = lang() === "si" ? g : (g.gradeEn || g);
    return raw;
  };

  const matchesGrade = (row, grade) => {
    if (grade === "all") return true;
    const g = String(row.grade);
    if (g === "සියල්ල") return true;
    return g.split(/[–,]/).map((x) => x.trim()).some((part) => {
      if (part.includes("–")) {
        const [a, b] = part.split("–").map((x) => parseInt(x.trim(), 10));
        const n = parseInt(grade, 10);
        return !isNaN(a) && !isNaN(b) && n >= a && n <= b;
      }
      return part === String(grade);
    });
  };

  function gradeBadge(row) {
    const raw = lang() === "si" ? row.grade : (row.gradeEn || row.grade);
    if (raw === "සියල්ල" || raw === "All") return t("tt.gradeAll");
    return raw.includes("–") ? tFmt("tt.gradeMany", { g: raw }) : tFmt("tt.gradeOne", { g: raw });
  }

  function renderTimetable() {
    const rows = TIMETABLE.filter((r) => matchesGrade(r, activeGrade));
    if (ttBody) {
      ttBody.innerHTML = rows.map((r) => `
        <tr>
          <td class="tt-day">${lang() === "si" ? r.day : r.dayEn}</td>
          <td class="tt-time">${r.time}</td>
          <td>${lang() === "si" ? r.subject : r.subjectEn}</td>
          <td><span class="grade-badge">${gradeBadge(r)}</span></td>
          <td>${lang() === "si" ? r.teacher : (TEACHERS.find((teacher) => teacher.name === r.teacher)?.nameEn || r.teacherEn || "")}</td>
        </tr>`).join("");
    }
    if (ttCards) {
      ttCards.innerHTML = rows.map((r) => `
        <div class="tt-card">
          <div class="t">
            <span class="tt-day">${lang() === "si" ? r.day : r.dayEn}</span>
            <span class="grade-badge">${gradeBadge(r)}</span>
          </div>
          <div class="sub">${lang() === "si" ? r.subject : r.subjectEn}</div>
          <div class="meta">${r.time} · ${lang() === "si" ? r.teacher : (TEACHERS.find((teacher) => teacher.name === r.teacher)?.nameEn || r.teacherEn || "")}</div>
        </div>`).join("");
    }
    if (ttEmpty) ttEmpty.classList.toggle("visible", rows.length === 0);
    if (ttCount) ttCount.textContent = `${t("tt.count")}: ${rows.length} / ${TIMETABLE.length}`;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeGrade = chip.dataset.grade;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      renderTimetable();
    });
  });
  const ttReset = $("#tt-reset");
  if (ttReset) {
    ttReset.addEventListener("click", () => {
      activeGrade = "all";
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.grade === "all")));
      renderTimetable();
    });
  }
  if (TIMETABLE.length) {
    $(".tt-toolbar").hidden = false;
    $(".tt-table-wrap").hidden = false;
    renderTimetable();
  }

  /* ---------- Contact list + footer phones ---------- */
  const contactList = $("#contact-list");
  if (contactList) {
    contactList.innerHTML = SITE.phones.map((p) => `
      <div class="contact-item">
        <div class="ic ${p.wa ? "wa" : ""}">
          <svg aria-hidden="true"><use href="#i-${p.wa ? "wa" : "phone"}"></use></svg>
        </div>
        <div>
          <div class="num">${p.number}</div>
          <div class="lbl">${p.label[lang()]}</div>
        </div>
        <div class="acts">
          <a class="icon-btn" href="tel:${p.number.replace(/\s/g, "")}" aria-label="${tFmt("contact.call", { n: p.number })}">
            <svg aria-hidden="true"><use href="#i-phone"></use></svg>
          </a>
          ${p.wa ? `<a class="icon-btn" href="https://wa.me/${p.wa}" target="_blank" rel="noopener" aria-label="${tFmt("contact.wa", { n: p.number })}">
            <svg aria-hidden="true"><use href="#i-wa"></use></svg>
          </a>` : ""}
        </div>
      </div>`).join("");
  }

  const footerPhones = $("#footer-phones");
  if (footerPhones) {
    footerPhones.innerHTML = SITE.phones.map((p) => `
      <li><a href="tel:${p.number.replace(/\s/g, "")}">${p.number} — ${p.label[lang()]}</a></li>`).join("") +
      `<li>${SITE.address[lang()]}</li>`;
  }

  const addrText = $("#addr-text");
  if (addrText) addrText.textContent = SITE.address[lang()];
  const mapLink = $("#map-link");
  if (mapLink) {
    mapLink.href = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(SITE.name.en + " " + SITE.address.en);
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Hero particles (modern particle look) ---------- */
  const canvas = $("#hero-particles");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let w, h, particles = [], raf;

    function size() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width * (window.devicePixelRatio || 1);
      h = canvas.height = rect.height * (window.devicePixelRatio || 1);
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
    }

    function make() {
      const count = Math.min(70, Math.round((w * h) / 26000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 2.2 + 1.1) * (window.devicePixelRatio || 1),
        vx: (Math.random() - 0.5) * 0.25 * (window.devicePixelRatio || 1),
        vy: (Math.random() - 0.5) * 0.25 * (window.devicePixelRatio || 1),
        a: Math.random() * 0.35 + 0.12,
        hue: Math.random() > 0.6 ? "214,40,40" : (Math.random() > 0.5 ? "31,155,184" : "242,183,5"),
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    size(); make();
    if (reduceMotion) {
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.a})`;
        ctx.fill();
      }
    } else {
      draw();
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) cancelAnimationFrame(raf);
        else draw();
      });
    }
    window.addEventListener("resize", () => {
      cancelAnimationFrame(raf);
      size(); make();
      if (!reduceMotion) draw();
    }, { passive: true });
  }
})();
