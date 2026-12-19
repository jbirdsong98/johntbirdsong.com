const root = document.documentElement;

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
