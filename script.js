// ============================================================
// Portfolio — script.js
// สลับภาษา / สลับธีม / เอฟเฟกต์พิมพ์ / เผยเนื้อหาตอนเลื่อน
// ============================================================

const root = document.documentElement;

// ---------- ธีม (มืด/สว่าง) ----------
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.dataset.theme = savedTheme;

function paintThemeBtn() {
  themeBtn.textContent = root.dataset.theme === "light" ? "🌙" : "☀️";
}
paintThemeBtn();

themeBtn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("theme", root.dataset.theme);
  paintThemeBtn();
});

// ---------- ภาษา (ไทย/อังกฤษ) ----------
const langBtn = document.getElementById("lang-toggle");
const savedLang = localStorage.getItem("lang");
if (savedLang) root.lang = savedLang;

function paintLangBtn() {
  langBtn.textContent = root.lang === "th" ? "EN" : "ไทย";
}
paintLangBtn();

langBtn.addEventListener("click", () => {
  root.lang = root.lang === "th" ? "en" : "th";
  localStorage.setItem("lang", root.lang);
  paintLangBtn();
  restartTyping();
});

// ---------- เอฟเฟกต์พิมพ์ในส่วน Hero ----------
// ✏️ แก้คำที่อยากให้พิมพ์วนได้ที่นี่
const ROLES = {
  th: ["นักพัฒนาซอฟต์แวร์", "ผู้สร้าง EcoSync", "คนรักเทคโนโลยี", "นักแก้ปัญหา"],
  en: ["Software Developer", "Creator of EcoSync", "Tech Enthusiast", "Problem Solver"],
};

const typedEl = document.querySelector(".typed");
let typeTimer = null;

function typeLoop(words, wordIdx = 0, charIdx = 0, deleting = false) {
  const word = words[wordIdx % words.length];
  typedEl.textContent = word.slice(0, charIdx);

  let delay = deleting ? 40 : 85;
  if (!deleting && charIdx === word.length) {
    delay = 1600;
    deleting = true;
  } else if (deleting && charIdx === 0) {
    deleting = false;
    wordIdx++;
    delay = 350;
  } else {
    charIdx += deleting ? -1 : 1;
  }
  typeTimer = setTimeout(() => typeLoop(words, wordIdx, charIdx, deleting), delay);
}

function restartTyping() {
  clearTimeout(typeTimer);
  typeLoop(ROLES[root.lang] || ROLES.th);
}
restartTyping();

// ---------- เผยเนื้อหาตอนเลื่อน ----------
const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---------- เมนูมือถือ ----------
const burger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    burger.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ---------- ไฮไลต์เมนูตาม section ที่กำลังดู ----------
const sections = [...document.querySelectorAll("section[id]")];
const linkMap = new Map(
  [...navLinks.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a])
);

const spy = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        linkMap.forEach((a) => a.classList.remove("active"));
        const link = linkMap.get(e.target.id);
        if (link) link.classList.add("active");
      }
    }
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => spy.observe(s));

// ---------- ปีใน footer ----------
document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));
