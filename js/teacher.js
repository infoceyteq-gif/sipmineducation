/* ============================================================
   සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය — teacher.js
   Teacher profile page (teacher.html?id=N) — bilingual
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const lang = () => getLang();

  applyI18n();
  $$("[data-brand-name]").forEach((el) => { el.textContent = SITE.name[lang()]; });
  const langToggle = $("#lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      setLang(lang() === "si" ? "en" : "si");
      location.reload();
    });
  }

  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get("id"), 10);
  const teacher = TEACHERS.find((t2) => t2.id === id);
  const wrap = $("#teacher-profile");
  if (!wrap) return;

  if (!teacher) {
    wrap.innerHTML = `
      <div class="form-card" style="text-align:center">
        <h1 data-i18n="tp.notFound">${t("tp.notFound")}</h1>
        <a class="btn btn-primary" href="index.html#teachers">${t("tp.back")}</a>
      </div>`;
    return;
  }

  // classes this teacher teaches
  const classes = TIMETABLE.filter((r) => r.teacher === teacher.name);
  const grades = [...new Set(classes.map((r) => r.grade))];

  const initials = teacher.name.replace(/[^\u0D80-\u0DFFA-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  const subjectLabel = lang() === "si" ? teacher.subject : teacher.subjectEn;
  const bio = tFmt("tp.bio", { subject: subjectLabel });

  const rowsHtml = classes.length
    ? classes.map((r) => `
        <tr>
          <td class="tt-day">${lang() === "si" ? r.day : r.dayEn}</td>
          <td class="tt-time">${r.time}</td>
          <td>${lang() === "si" ? r.subject : r.subjectEn}</td>
          <td><span class="grade-badge">${(lang() === "si" ? r.grade : (r.gradeEn || r.grade))}</span></td>
        </tr>`).join("")
    : "";

  const cardsHtml = classes.length
    ? classes.map((r) => `
        <div class="tt-card">
          <div class="t">
            <span class="tt-day">${lang() === "si" ? r.day : r.dayEn}</span>
            <span class="grade-badge">${(lang() === "si" ? r.grade : (r.gradeEn || r.grade))}</span>
          </div>
          <div class="sub">${lang() === "si" ? r.subject : r.subjectEn}</div>
          <div class="meta">${r.time}</div>
        </div>`).join("")
    : "";

  wrap.innerHTML = `
    <div class="profile-hero reveal visible">
      <div class="profile-id">
        <div class="teacher-avatar xl" aria-hidden="true">${initials}</div>
        <div>
          <span class="subject-tag">${subjectLabel}</span>
          <h1>${teacher.name}</h1>
          <p class="profile-bio">${teacher.name} — ${bio}</p>
          <div class="profile-meta">
            <span><svg width="18" height="18" aria-hidden="true"><use href="#i-clock"></use></svg> ${t("tp.avail")}: ${lang() === "si" ? teacher.availability : teacher.availabilityEn}</span>
            ${grades.length ? `<span><svg width="18" height="18" aria-hidden="true"><use href="#i-cap"></use></svg> ${t("tp.teaches")}: ${grades.map((g) => (lang() === "si" ? g : (g === "සියල්ල" ? "All" : g))).join(", ")}</span>` : ""}
          </div>
          <div class="profile-cta">
            <a class="btn btn-primary" href="register.html">${t("tp.cta")} <svg aria-hidden="true"><use href="#i-arrow"></use></svg></a>
            <a class="btn btn-ghost" href="tel:${SITE.phones[1].number.replace(/\s/g, "")}"><svg aria-hidden="true"><use href="#i-phone"></use></svg> ${t("tp.call")}</a>
            <a class="btn btn-wa" href="https://wa.me/${SITE.primaryWhatsApp}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"></use></svg> WhatsApp</a>
          </div>
        </div>
      </div>
    </div>

    <div class="form-card" style="margin-top:26px">
      <h2 class="section-title" style="font-size:1.45rem">${t("tp.classes")}</h2>
      ${classes.length ? `
        <div class="tt-table-wrap" style="box-shadow:none;border:1px solid var(--line);margin-top:14px">
          <table class="tt-table">
            <thead><tr><th>${t("tt.day")}</th><th>${t("tt.time")}</th><th>${t("tt.subject")}</th><th>${t("tt.grade")}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <div class="tt-cards">${cardsHtml}</div>
        </div>
        <p class="section-sub" style="margin-top:12px">${t("tt.note")}</p>
      ` : `<p class="section-sub" style="margin-top:8px">${t("tp.emptyClasses")}</p>`}
    </div>
  `;
})();
