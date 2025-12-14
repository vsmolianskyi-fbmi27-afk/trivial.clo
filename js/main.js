// Helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* Mobile menu */
const burger = $("#burger");
const nav = $("#nav");
if (burger && nav) {
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });

  // Close menu on link click (mobile)
  $$("#nav a").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

/* Language toggle (UA/EN) */
const langBtn = $("#langBtn");
function applyLang(lang) {
  document.documentElement.setAttribute("data-lang", lang);
  localStorage.setItem("lang", lang);

  $$("[data-ua]").forEach(el => {
    el.textContent = (lang === "ua") ? el.dataset.ua : el.dataset.en;
  });

  if (langBtn) langBtn.textContent = (lang === "ua") ? "EN" : "UA";
}
if (langBtn) {
  const saved = localStorage.getItem("lang") || "ua";
  applyLang(saved);

  langBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-lang") || "ua";
    applyLang(current === "ua" ? "en" : "ua");
  });
}

/* Back to top */
const toTop = $("#toTop");
if (toTop) {
  const onScroll = () => {
    if (window.scrollY > 500) toTop.classList.add("is-visible");
    else toTop.classList.remove("is-visible");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* Instant form validation (contacts page) */
const form = $("#contactForm");
if (form) {
  const nameEl = $("#name");
  const emailEl = $("#email");
  const msgEl = $("#message");

  const validators = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    message: (v) => v.trim().length >= 10
  };

  function setInvalid(fieldId, invalid) {
    const field = $(`[data-field="${fieldId}"]`);
    if (!field) return;
    field.classList.toggle("is-invalid", invalid);
  }

  function validateField(id, value) {
    const ok = validators[id](value);
    setInvalid(id, !ok);
    return ok;
  }

  [nameEl, emailEl, msgEl].forEach(el => {
    el.addEventListener("input", () => validateField(el.id, el.value));
    el.addEventListener("blur", () => validateField(el.id, el.value));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const okName = validateField("name", nameEl.value);
    const okEmail = validateField("email", emailEl.value);
    const okMsg = validateField("message", msgEl.value);

    if (!(okName && okEmail && okMsg)) {
      const firstInvalid = $(".field.is-invalid input, .field.is-invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Покажемо введені дані (вимога ЛР4)
    alert(
      `Дані форми:\nІм'я: ${nameEl.value}\nEmail: ${emailEl.value}\nПовідомлення: ${msgEl.value}`
    );

    form.reset();
    ["name", "email", "message"].forEach(id => setInvalid(id, false));
  });
}

/* ====== ДОДАТКОВО ДЛЯ ЛР4 ====== */

/* 1) Дата у футері */
const todayEl = $("#today");
if (todayEl) {
  const d = new Date();
  todayEl.textContent = d.toLocaleDateString("uk-UA");
}

/* 2) JS hover-підсвітка меню */
$$(".nav a").forEach(link => {
  link.addEventListener("mouseenter", () => link.classList.add("is-hovered"));
  link.addEventListener("mouseleave", () => link.classList.remove("is-hovered"));
});

/* 3) “Показати більше” (акордеон) */
const moreBtn = $("#moreBtn");
const moreText = $("#moreText");
if (moreBtn && moreText) {
  moreBtn.addEventListener("click", () => {
    const isHidden = moreText.hasAttribute("hidden");
    if (isHidden) moreText.removeAttribute("hidden");
    else moreText.setAttribute("hidden", "");

    // Підтримка мови кнопки
    const lang = document.documentElement.getAttribute("data-lang") || "ua";
    moreBtn.textContent =
      isHidden
        ? (lang === "ua" ? "Приховати" : "Hide")
        : (lang === "ua" ? "Показати більше" : "Show more");
  });
}

/* 4) Тема + localStorage (бонус) */
const themeBtn = $("#themeBtn");
const savedTheme = localStorage.getItem("theme");
if (savedTheme) document.body.classList.toggle("light", savedTheme === "light");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
}

/* 5) ArrowUp / ArrowDown — зміна розміру шрифту */
let scale = Number(localStorage.getItem("fontScale") || "1");
document.documentElement.style.setProperty("--fontScale", String(scale));

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") scale = Math.min(1.3, +(scale + 0.05).toFixed(2));
  if (e.key === "ArrowDown") scale = Math.max(0.85, +(scale - 0.05).toFixed(2));

  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    document.documentElement.style.setProperty("--fontScale", String(scale));
    localStorage.setItem("fontScale", String(scale));
  }
});

/* 6) DOM createElement + append (додати елемент у main) */
const main = $("main");
if (main && !$("#labNote")) {
  const p = document.createElement("p");
  p.id = "labNote";
  p.className = "small";
  p.textContent = "Сайт створено в рамках лабораторних робіт.";
  main.append(p);
}
