// Preloader
window.addEventListener("load", () => {
  const fill = document.getElementById("loaderFill");
  const pre = document.getElementById("preloader");
  if (!fill || !pre) return;
  requestAnimationFrame(() => { fill.style.width = "100%"; });
  setTimeout(() => pre.classList.add("hide"), 700);
});

// Barra de progreso de scroll
const progressBar = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressBar.style.width = `${pct}%`;
}, { passive: true });

// Efecto typing
const roles = ["Desarrollador Web", "Marca & Diseño", "Sistemas Locales"];
const target = document.getElementById("typedRole");
let r = 0, c = 0, deleting = false;
function tick() {
  if (!target) return;
  const word = roles[r];
  target.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(tick, 85); }
  else if (!deleting && c === word.length) { deleting = true; setTimeout(tick, 1300); }
  else if (deleting && c > 0) { c--; setTimeout(tick, 45); }
  else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 240); }
}
tick();

// Revelar elementos al bajar
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Sincronizar enlace activo del navbar
const sections = [...document.querySelectorAll("section[id]")];
const navLinks = [...document.querySelectorAll("nav a")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);
sections.forEach((sec) => sectionObserver.observe(sec));