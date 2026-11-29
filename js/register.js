/* ============================================================
   සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය — register.js
   Registration form: bilingual validation + WhatsApp submission
   රීති: on-blur සහ on-submit validation, දෝෂය ක්ෂේත්‍රය අසල,
   error summary links සමඟ, submit බොත්තම සැමවිටම enabled.
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const lang = () => getLang();

  const form = $("#reg-form");
  if (!form) return;

  /* ---------- i18n + brand ---------- */
  applyI18n();
  $$("[data-brand-name]").forEach((el) => { el.textContent = SITE.name[lang()]; });

  /* ---------- Fill phone select from data ---------- */
  const waTarget = $("#wa-target");
  if (waTarget) {
    waTarget.innerHTML = SITE.phones
      .filter((p) => p.wa)
      .map((p) => `<option value="${p.wa}" ${p.wa === SITE.primaryWhatsApp ? "selected" : ""}>${p.number} — ${p.label[lang()]}</option>`)
      .join("");
  }

  /* ---------- Side phones ---------- */
  const sidePhones = $("#side-phones");
  if (sidePhones) {
    sidePhones.innerHTML = SITE.phones.map((p) => `
      <a class="side-phone" href="tel:${p.number.replace(/\s/g, "")}">
        <div>
          <div class="num">${p.number}</div>
          <div class="lbl">${p.label[lang()]}</div>
        </div>
        <svg aria-hidden="true"><use href="#i-phone"></use></svg>
      </a>`).join("");
  }

  /* ---------- Subject checkboxes ---------- */
  const subjectsGrid = $("#subjects-grid");
  if (subjectsGrid) {
    subjectsGrid.innerHTML = SUBJECTS.map((s) => `
      <label class="subject-chip">
        <input type="checkbox" name="subjects" value="${s.id}" />
        <span data-subject-label="${s.id}">${s[lang()]}</span>
      </label>`).join("");
  }

  /* ---------- Validation rules ---------- */
  const fields = {
    "student-name": {
      wrap: "#f-name", err: "#e-student-name", labelKey: "r.name", errKey: "e.name",
      validate: (v) => v.trim().length >= 2 ? "" : t("e.name"),
    },
    "grade": {
      wrap: "#f-grade", err: "#e-grade", labelKey: "r.grade", errKey: "e.grade",
      validate: (v) => v ? "" : t("e.grade"),
    },
    "address": {
      wrap: "#f-address", err: "#e-address", labelKey: "r.address", errKey: "e.address",
      validate: (v) => v.trim().length >= 4 ? "" : t("e.address"),
    },
    "mother-name": {
      wrap: "#f-mother", err: "#e-mother-name", labelKey: "r.mother", errKey: "e.mother",
      validate: (v) => v.trim().length >= 2 ? "" : t("e.mother"),
    },
    "phone1": {
      wrap: "#f-phone1", err: "#e-phone1", labelKey: "r.phone1", errKey: "e.phone",
      validate: (v) => {
        const digits = v.replace(/[^\d]/g, "");
        if (!digits) return t("e.phone");
        if (digits.length < 9 || digits.length > 11) return t("e.phoneBad");
        return "";
      },
    },
    "phone2": {
      wrap: "#f-phone2", err: "#e-phone2", labelKey: "r.phone2", errKey: "e.phoneBad", optional: true,
      validate: (v) => {
        if (!v.trim()) return "";
        const digits = v.replace(/[^\d]/g, "");
        return (digits.length >= 9 && digits.length <= 11) ? "" : t("e.phoneBad");
      },
    },
  };

  function setFieldError(id, message) {
    const rule = fields[id];
    const wrap = $(rule.wrap);
    const err = $(rule.err);
    const input = $("#" + id);
    if (!wrap || !err || !input) return;
    if (message) {
      wrap.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
      err.querySelector("span").textContent = message;
    } else {
      wrap.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
      err.querySelector("span").textContent = "";
    }
  }

  function validateField(id) {
    const rule = fields[id];
    const input = $("#" + id);
    if (!rule || !input) return true;
    const message = rule.validate(input.value);
    setFieldError(id, message);
    return !message;
  }

  Object.keys(fields).forEach((id) => {
    const input = $("#" + id);
    if (!input) return;
    input.addEventListener("blur", () => validateField(id));
    input.addEventListener("input", () => {
      const wrap = $(fields[id].wrap);
      if (wrap && wrap.classList.contains("invalid")) validateField(id);
    });
  });

  function validateSubjects() {
    const checked = $$('input[name="subjects"]:checked');
    const gridWrap = $("#f-subjects");
    const err = $("#e-subjects");
    if (checked.length === 0) {
      if (gridWrap) gridWrap.classList.add("invalid");
      if (subjectsGrid) subjectsGrid.classList.add("invalid");
      if (err) err.querySelector("span").textContent = t("e.subjects");
      return false;
    }
    if (gridWrap) gridWrap.classList.remove("invalid");
    if (subjectsGrid) subjectsGrid.classList.remove("invalid");
    if (err) err.querySelector("span").textContent = "";
    return true;
  }

  subjectsGrid && subjectsGrid.addEventListener("change", () => {
    if ($$('input[name="subjects"]:checked').length) validateSubjects();
  });

  /* ---------- Error summary (form.errorSummary) ---------- */
  const summary = $("#error-summary");
  const summaryList = $("#error-summary-list");

  function showSummary(items, moveFocus) {
    if (!summary || !summaryList) return;
    if (items.length === 0) {
      summary.classList.remove("visible");
      return;
    }
    summaryList.innerHTML = items
      .map((it) => `<li><a href="#${it.id}" data-focus="${it.id}">${it.label}: ${it.message}</a></li>`)
      .join("");
    summary.classList.add("visible");
    if (moveFocus) summary.focus();
    summaryList.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = a.dataset.focus === "subjects-grid" ? $("#subjects-grid input") : $("#" + a.dataset.focus);
        if (target) {
          target.focus();
          target.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      });
    });
  }

  /* ---------- Build message ---------- */
  function buildMessage() {
    const val = (id) => ($("#" + id) ? $("#" + id).value.trim() : "");
    const subjects = $$('input[name="subjects"]:checked').map((c) => SUBJECTS.find((subject) => subject.id === c.value)[lang()]);
    const lines = [
      "*" + t("s.msgHead") + "*",
      "———————————————",
      t("s.mName") + ": " + val("student-name"),
      t("s.mGrade") + ": " + val("grade"),
    ];
    if (val("school")) lines.push(t("s.mSchool") + ": " + val("school"));
    lines.push(t("s.mAddress") + ": " + val("address"));
    lines.push(t("s.mMother") + ": " + val("mother-name"));
    if (val("father-name")) lines.push(t("s.mFather") + ": " + val("father-name"));
    lines.push(t("s.mPhone1") + ": " + val("phone1"));
    if (val("phone2")) lines.push(t("s.mPhone2") + ": " + val("phone2"));
    lines.push(t("s.mSubjects") + ": " + subjects.join(", "));
    if (val("notes")) lines.push(t("s.mNotes") + ": " + val("notes"));
    lines.push("———————————————");
    lines.push(t("s.mFoot"));
    return lines.join("\n");
  }

  function reviewForm(moveFocus) {
    const invalidItems = [];
    Object.keys(fields).forEach((id) => {
      const ok = validateField(id);
      if (!ok) {
        const input = $("#" + id);
        invalidItems.push({
          id,
          label: t(fields[id].labelKey),
          message: fields[id].validate(input.value),
        });
      }
    });

    if (!validateSubjects()) {
      invalidItems.push({ id: "subjects-grid", label: t("r.subjectsLabel"), message: t("e.subjects") });
    }

    showSummary(invalidItems, moveFocus);
    if (invalidItems.length > 0) {
      $("#success-panel").classList.remove("visible");
      return;
    }

    const message = buildMessage();
    const target = waTarget ? waTarget.value : (SITE.primaryWhatsApp || "");
    const waLink = `https://wa.me/${target}?text=${encodeURIComponent(message)}`;

    const waSend = $("#wa-send");
    if (waSend) waSend.href = waLink;
    const details = $("#success-details");
    if (details) details.textContent = message;

    $("#success-panel").classList.add("visible");
    const live = $("#live-msg");
    if (live) live.textContent = t("s.live1");
    const panel = $("#success-panel");
    if (moveFocus) {
      panel.scrollIntoView({ block: "start" });
      panel.focus();
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    reviewForm(true);
  });

  $("#lang-toggle").addEventListener("click", () => {
    setLang(lang() === "si" ? "en" : "si");
    applyI18n();
    $$("[data-brand-name]").forEach((el) => { el.textContent = SITE.name[lang()]; });
    $$("[data-subject-label]").forEach((el) => {
      el.textContent = SUBJECTS.find((subject) => subject.id === el.dataset.subjectLabel)[lang()];
    });
    SITE.phones.forEach((phone, index) => {
      const option = phone.wa && waTarget.querySelector(`option[value="${phone.wa}"]`);
      if (option) option.textContent = `${phone.number} — ${phone.label[lang()]}`;
      $$("#side-phones .lbl")[index].textContent = phone.label[lang()];
    });
    $("#footer-motto-2").textContent = `“${SITE.motto[lang()]}”`;
    if (summary.classList.contains("visible") || $("#success-panel").classList.contains("visible")) {
      reviewForm(false);
    } else {
      $$("[aria-invalid=\"true\"]", form).forEach((input) => validateField(input.id));
      if (subjectsGrid.classList.contains("invalid")) validateSubjects();
    }
  });

  /* ---------- Copy button ---------- */
  const copyBtn = $("#copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const details = $("#success-details");
      const text = details ? details.textContent : "";
      const label = $("#copy-label");
      try {
        await navigator.clipboard.writeText(text);
        const live = $("#live-msg");
        if (live) live.textContent = t("s.live2");
        if (label) {
          label.textContent = t("s.copied");
          setTimeout(() => { label.textContent = t("s.copy"); }, 1600);
        }
      } catch (_) {
        const live = $("#live-msg");
        if (live) live.textContent = t("s.live3");
      }
    });
  }

  /* ---------- Print button ---------- */
  const printBtn = $("#print-btn");
  if (printBtn) printBtn.addEventListener("click", () => window.print());
})();
