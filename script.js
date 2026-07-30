const header = document.getElementById("header");
const scrollLine = document.getElementById("scrollLine");
const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

function updateScrollState() {
  const currentScroll = window.scrollY;
  const totalScrollable =
    document.documentElement.scrollHeight - window.innerHeight;
  const percentage =
    totalScrollable > 0 ? (currentScroll / totalScrollable) * 100 : 0;

  header.classList.toggle("scrolled", currentScroll > 20);
  scrollLine.style.width = `${percentage}%`;
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

menuButton.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  menuButton.classList.toggle("active", open);
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((section) => activeSectionObserver.observe(section));
