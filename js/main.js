/* ============================================================
   සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය — main.js
   Home page: render data, timetable filters, hero particles, nav
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------- Header shadow on scroll ---------- */
  const header = $("#site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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

  /* ---------- Fill brand data ---------- */
  const mottoEl = $("#hero-motto");
  if (mottoEl && SITE.motto) mottoEl.textContent = SITE.motto;
  const yearEls = ["#year", "#badge-year"];
  yearEls.forEach((s) => { const el = $(s); if (el) el.textContent = String(SITE.year); });

  /* ---------- Subjects grid ---------- */
  const subjectsGrid = $("#subjects-grid");
  if (subjectsGrid) {
    subjectsGrid.innerHTML = SUBJECTS.map((s) => {
      const teacher = TEACHERS.find((t) => t.subject === s.si);
      return `
        <article class="card subject-card reveal">
          <div class="ic"><svg aria-hidden="true"><use href="#i-${s.icon}"></use></svg></div>
          <h3>${s.si}</h3>
          <div class="en">${s.en}</div>
          <div class="teacher-line">
            <svg width="17" height="17" aria-hidden="true"><use href="#i-users"></use></svg>
            ${teacher ? teacher.name : "ගුරුමණ්ඩලය"}
          </div>
        </article>`;
    }).join("");
  }

  /* ---------- Teachers grid ---------- */
  const teachersGrid = $("#teachers-grid");
  if (teachersGrid) {
    teachersGrid.innerHTML = TEACHERS.map((t) => {
      const initials = t.name.replace(/[^\u0D80-\u0DFFA-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
      return `
        <article class="card teacher-card reveal">
          <div class="head">
            <div class="teacher-avatar" aria-hidden="true">${initials}</div>
            <div>
              <h3>${t.name}</h3>
              <span class="subject-tag">${t.subject}</span>
            </div>
          </div>
          <div class="avail">
            <svg aria-hidden="true"><use href="#i-clock"></use></svg>
            ලබා ගත හැකි දින: ${t.availability}
          </div>
        </article>`;
    }).join("");
  }

  /* ---------- Timetable + filters ---------- */
  const ttBody = $("#tt-body");
  const ttCards = $("#tt-cards");
  const ttEmpty = $("#tt-empty");
  const ttCount = $("#tt-count");
  const chips = $$(".filter-chip");
  let activeGrade = "all";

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

  function renderTimetable() {
    const rows = TIMETABLE.filter((r) => matchesGrade(r, activeGrade));
    if (ttBody) {
      ttBody.innerHTML = rows.map((r) => `
        <tr>
          <td class="tt-day">${r.day}</td>
          <td class="tt-time">${r.time}</td>
          <td>${r.subject}</td>
          <td><span class="grade-badge">${r.grade === "සියල්ල" ? "සියලුම ශ්‍රේණි" : r.grade + " ශ්‍රේණිය"}</span></td>
          <td>${r.teacher}</td>
        </tr>`).join("");
    }
    if (ttCards) {
      ttCards.innerHTML = rows.map((r) => `
        <div class="tt-card">
          <div class="t">
            <span class="tt-day">${r.day}</span>
            <span class="grade-badge">${r.grade === "සියල්ල" ? "සියලුම" : r.grade}</span>
          </div>
          <div class="sub">${r.subject}</div>
          <div class="meta">${r.time} · ${r.teacher}</div>
        </div>`).join("");
    }
    if (ttEmpty) ttEmpty.classList.toggle("visible", rows.length === 0);
    if (ttCount) ttCount.textContent = `පෙන්වන පේළි: ${rows.length} / ${TIMETABLE.length}`;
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
  if (ttBody || ttCards) renderTimetable();

  /* ---------- Contact list + footer phones ---------- */
  const contactList = $("#contact-list");
  if (contactList) {
    contactList.innerHTML = SITE.phones.map((p) => `
      <div class="contact-item">
        <div class="ic ${p.wa ? "wa" : ""}">
          <svg aria-hidden="true"><use href="#i-${p.label.includes("WhatsApp") ? "wa" : "phone"}"></use></svg>
        </div>
        <div>
          <div class="num">${p.number}</div>
          <div class="lbl">${p.label}</div>
        </div>
        <div class="acts">
          <a class="icon-btn" href="tel:${p.number.replace(/\s/g, "")}" aria-label="${p.number} ඇමතුම් අංකයට ඇමතුම් කරන්න">
            <svg aria-hidden="true"><use href="#i-phone"></use></svg>
          </a>
          <a class="icon-btn" href="https://wa.me/${p.wa}" target="_blank" rel="noopener" aria-label="${p.number} WhatsApp අංකයට WhatsApp පණිවිඩයක් යවන්න">
            <svg aria-hidden="true"><use href="#i-wa"></use></svg>
          </a>
        </div>
      </div>`).join("");
  }

  const footerPhones = $("#footer-phones");
  if (footerPhones) {
    footerPhones.innerHTML = SITE.phones.map((p) => `
      <li><a href="tel:${p.number.replace(/\s/g, "")}">${p.number} — ${p.label}</a></li>`).join("") +
      `<li>${SITE.address}</li>`;
  }

  const addrText = $("#addr-text");
  if (addrText) addrText.textContent = SITE.address;
  const mapLink = $("#map-link");
  if (mapLink) {
    mapLink.href = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(SITE.name + " " + SITE.address);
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
      // static frame only — no animation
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
