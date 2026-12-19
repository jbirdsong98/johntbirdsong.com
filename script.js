const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
  root.dataset.theme = theme;
  const isLight = theme === "light";
  themeToggle.textContent = isLight ? "Dark mode" : "Light mode";
  themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} theme`);
  themeToggle.setAttribute("aria-pressed", String(isLight));
}

try {
  if (localStorage.getItem("theme") === "light") setTheme("light");
} catch {
  // The site remains usable when storage is unavailable.
}

themeToggle.addEventListener("click", () => {
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  setTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Theme changes still work for the current page view.
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const navLinks = [...document.querySelectorAll('.site-header nav a[href^="#"]')];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href")));

function updateActiveNav() {
  let activeIndex = -1;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= 120) activeIndex = index;
  });
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 1) {
    activeIndex = sections.length - 1;
  }
  navLinks.forEach((link, index) => {
    if (index === activeIndex) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();
