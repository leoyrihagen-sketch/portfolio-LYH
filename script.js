// ─── INJECT BARBED WIRE ───────────────────────────
function makeWire(id, offsetBarbs = 0) {
  const el = document.getElementById(id);
  if (!el) return;

  // stagger barb positions per wire instance
  const bPos = [
    80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120,
  ];
  const barbs = bPos
    .map((x) => {
      const ox = x + offsetBarbs;
      return `<line x1="${ox}" y1="4" x2="${ox + 8}" y2="16"/>
            <line x1="${ox + 8}" y1="4" x2="${ox}" y2="16"/>`;
    })
    .join("");

  el.innerHTML = `
    <svg class="wire-svg" viewBox="0 0 1200 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path class="wire-strand" fill="none"
        d="M0,10 Q30,5 60,10 Q90,15 120,10 Q150,5 180,10 Q210,15 240,10 Q270,5 300,10
           Q330,15 360,10 Q390,5 420,10 Q450,15 480,10 Q510,5 540,10 Q570,15 600,10
           Q630,5 660,10 Q690,15 720,10 Q750,5 780,10 Q810,15 840,10 Q870,5 900,10
           Q930,15 960,10 Q990,5 1020,10 Q1050,15 1080,10 Q1110,5 1140,10 Q1170,15 1200,10"/>
      <path class="wire-strand wire-strand-2" fill="none"
        d="M0,10 Q30,15 60,10 Q90,5 120,10 Q150,15 180,10 Q210,5 240,10 Q270,15 300,10
           Q330,5 360,10 Q390,15 420,10 Q450,5 480,10 Q510,15 540,10 Q570,5 600,10
           Q630,15 660,10 Q690,5 720,10 Q750,15 780,10 Q810,5 840,10 Q870,15 900,10
           Q930,5 960,10 Q990,15 1020,10 Q1050,5 1080,10 Q1110,15 1140,10 Q1170,5 1200,10"/>
      <g class="wire-barbs">${barbs}</g>
    </svg>`;
}

makeWire("wire-header", 0);
makeWire("wire-nav-bot", 40);
makeWire("wire-1", 20);
makeWire("wire-2", 60);
makeWire("wire-3", 10);
makeWire("wire-4", 50);

// ─── BURGER MENU ──────────────────────────────────
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
const mobileClose = document.getElementById("mobileClose");
const mobileLinks = document.querySelectorAll(".mobile-nav-link");

function openMenu() {
  burger.classList.add("open");
  mobileMenu.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  burger.classList.remove("open");
  mobileMenu.classList.remove("open");
  document.body.style.overflow = "";
}

burger.addEventListener("click", () => {
  mobileMenu.classList.contains("open") ? closeMenu() : openMenu();
});

mobileClose.addEventListener("click", closeMenu);

mobileLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// ─── DARK MODE ────────────────────────────────────
const html = document.documentElement;
const toggle = document.getElementById("themeToggle");

const saved = localStorage.getItem("theme") || "dark";
html.setAttribute("data-theme", saved);

toggle.addEventListener("click", () => {
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// ─── CATEGORY FILTER ──────────────────────────────
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");

function applyFilter(filter) {
  cards.forEach((card) => {
    if (filter === "alle") {
      card.classList.toggle("hidden", card.dataset.featured !== "true");
    } else {
      card.classList.toggle("hidden", card.dataset.category !== filter);
    }
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilter(btn.dataset.filter);
  });
});

applyFilter("alle");

// ─── SCROLL REVEAL ────────────────────────────────
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.animationPlayState = "running";
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".project-card").forEach((el) => {
  el.style.animationPlayState = "paused";
  observer.observe(el);
});

console.log("LYH Carcass ✓");
