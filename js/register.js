/* ============================================================
   සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය — register.js
   Registration form: validation + WhatsApp submission
   රීති: on-blur සහ on-submit validation, දෝෂය ක්ෂේත්‍රය අසල,
   error summary links සමඟ, submit බොත්තම සැමවිටම enabled.
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const form = $("#reg-form");
  if (!form) return;

  /* ---------- Fill phone select from data ---------- */
  const waTarget = $("#wa-target");
  if (waTarget && window.SITE) {
    waTarget.innerHTML = SITE.phones
      .filter((p) => p.wa)
      .map((p) => `<option value="${p.wa}" ${p.wa === SITE.primaryWhatsApp ? "selected" : ""}>${p.number} — ${p.label}</option>`)
      .join("");
  }

  /* ---------- Side phones ---------- */
  const sidePhones = $("#side-phones");
  if (sidePhones && window.SITE) {
    sidePhones.innerHTML = SITE.phones.map((p) => `
      <a class="side-phone" href="tel:${p.number.replace(/\s/g, "")}">
        <div>
          <div class="num">${p.number}</div>
          <div class="lbl">${p.label}</div>
        </div>
        <svg aria-hidden="true"><use href="#i-phone"></use></svg>
      </a>`).join("");
  }

  /* ---------- Subject checkboxes ---------- */
  const subjectsGrid = $("#subjects-grid");
  if (subjectsGrid && window.SUBJECTS) {
    subjectsGrid.innerHTML = SUBJECTS.map((s) => `
      <label class="subject-chip">
        <input type="checkbox" name="subjects" value="${s.si} (${s.en})" />
        <span>${s.si}</span>
      </label>`).join("");
  }

  /* ---------- Validation rules ---------- */
  const fields = {
    "student-name": {
      wrap: "#f-name", err: "#e-student-name", label: "ශිෂ්‍යයාගේ සම්පූර්ණ නම",
      validate: (v) => v.trim().length >= 2 ? "" : "ශිෂ්‍යයාගේ සම්පූර්ණ නම ඇතුළත් කරන්න (අවම අකුරු 2ක්).",
    },
    "grade": {
      wrap: "#f-grade", err: "#e-grade", label: "ශ්‍රේණිය",
      validate: (v) => v ? "" : "ශ්‍රේණිය තෝරන්න (6 – 11).",
    },
    "address": {
      wrap: "#f-address", err: "#e-address", label: "ලිපිනය",
      validate: (v) => v.trim().length >= 4 ? "" : "ලිපිනය ඇතුළත් කරන්න (ගම/නගරය සමඟ).",
    },
    "mother-name": {
      wrap: "#f-mother", err: "#e-mother-name", label: "මවගේ නම",
      validate: (v) => v.trim().length >= 2 ? "" : "මවගේ නම ඇතුළත් කරන්න.",
    },
    "phone1": {
      wrap: "#f-phone1", err: "#e-phone1", label: "දුරකථන අංකය",
      validate: (v) => {
        const digits = v.replace(/[^\d]/g, "");
        if (!digits) return "දුරකථන අංකය ඇතුළත් කරන්න.";
        if (digits.length < 9 || digits.length > 11) return "දුරකථන අංකය සම්පූර්ණ නොවේ. උදා: 077 123 4567";
        return "";
      },
    },
    "phone2": {
      wrap: "#f-phone2", err: "#e-phone2", label: "දෙවන දුරකථන අංකය", optional: true,
      validate: (v) => {
        if (!v.trim()) return "";
        const digits = v.replace(/[^\d]/g, "");
        return (digits.length >= 9 && digits.length <= 11) ? "" : "දුරකථන අංකය සම්පූර්ණ නොවේ. උදා: 077 123 4567";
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

  // on-blur validation (validate late, report close)
  Object.keys(fields).forEach((id) => {
    const input = $("#" + id);
    if (!input) return;
    input.addEventListener("blur", () => validateField(id));
    // while typing: only clear an error already shown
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
      if (err) {
        err.querySelector("span").textContent = "විෂයන් එකක් හෝ කිහිපයක් තෝරන්න.";
      }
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

  function showSummary(items) {
    if (!summary || !summaryList) return;
    if (items.length === 0) {
      summary.classList.remove("visible");
      return;
    }
    summaryList.innerHTML = items
      .map((it) => `<li><a href="#${it.id}" data-focus="${it.id}">${it.label}: ${it.message}</a></li>`)
      .join("");
    summary.classList.add("visible");
    summary.focus();
    summaryList.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = $("#" + a.dataset.focus) || $("#subjects-grid input");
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
    const subjects = $$('input[name="subjects"]:checked').map((c) => c.value);
    const lines = [
      "*ළමා ලියාපදිංචිය — සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය (2026)*",
      "———————————————",
      "ශිෂ්‍යයාගේ නම: " + val("student-name"),
      "ශ්‍රේණිය: " + val("grade"),
    ];
    if (val("school")) lines.push("පාසල: " + val("school"));
    lines.push("ලිපිනය: " + val("address"));
    lines.push("මවගේ නම: " + val("mother-name"));
    if (val("father-name")) lines.push("පියාගේ නම: " + val("father-name"));
    lines.push("දුරකථන අංක: " + val("phone1"));
    if (val("phone2")) lines.push("දෙවන දුරකථන අංක: " + val("phone2"));
    lines.push("ලියාපදිංචි විෂයන්: " + subjects.join(", "));
    if (val("notes")) lines.push("විශේෂ දැනුම්දීම්: " + val("notes"));
    lines.push("———————————————");
    lines.push("_sipmineducation.lk වෙබ් අඩවිය හරහා යවන ලදී._");
    return lines.join("\n");
  }

  /* ---------- Submit ---------- */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const invalidItems = [];
    Object.keys(fields).forEach((id) => {
      const ok = validateField(id);
      if (!ok) {
        const input = $("#" + id);
        invalidItems.push({
          id,
          label: fields[id].label,
          message: fields[id].validate(input.value),
        });
      }
    });

    if (!validateSubjects()) {
      invalidItems.push({
        id: "subjects-grid",
        label: "විෂයන්",
        message: "විෂයන් එකක් හෝ කිහිපයක් තෝරන්න.",
      });
    }

    showSummary(invalidItems);
    if (invalidItems.length > 0) return;

    // Success — build message and show panel (input is preserved in the form)
    const message = buildMessage();
    const target = waTarget ? waTarget.value : (SITE.primaryWhatsApp || "");
    const waLink = `https://wa.me/${target}?text=${encodeURIComponent(message)}`;

    const waSend = $("#wa-send");
    if (waSend) waSend.href = waLink;
    const details = $("#success-details");
    if (details) details.textContent = message;

    $("#success-panel").classList.add("visible");
    const live = $("#live-msg");
    if (live) live.textContent = "ලියාපදිංචි තොරතුරු සාර්ථකව සකසන ලදී. WhatsApp බොත්තම ඔබා යවන්න.";
    const panel = $("#success-panel");
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
    panel.focus();
  });

  /* ---------- Copy button ---------- */
  const copyBtn = $("#copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const details = $("#success-details");
      const text = details ? details.textContent : "";
      try {
        await navigator.clipboard.writeText(text);
        const live = $("#live-msg");
        if (live) live.textContent = "විස්තර copy කරන ලදී.";
        copyBtn.classList.add("copied");
        const original = copyBtn.lastChild.textContent;
        copyBtn.lastChild.textContent = " copy විය!";
        setTimeout(() => { copyBtn.lastChild.textContent = original; }, 1600);
      } catch (_) {
        const live = $("#live-msg");
        if (live) live.textContent = "copy කළ නොහැකි විය. විස්තර තෝරාගෙන copy කරන්න.";
      }
    });
  }

  /* ---------- Print button ---------- */
  const printBtn = $("#print-btn");
  if (printBtn) printBtn.addEventListener("click", () => window.print());
})();
