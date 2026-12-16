const sectionLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"), (link) => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));
const header = document.querySelector(".site-header");
let currentLink;
let framePending = false;

function updateCurrentSection() {
  framePending = false;
  const headerHeight = header.offsetHeight;
  const readingLine = headerHeight + Math.min(160, window.innerHeight * 0.18);
  let current = sectionLinks[0];

  for (const entry of sectionLinks) {
    if (entry.section.getBoundingClientRect().top <= readingLine) current = entry;
  }

  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
    // Short sections near the footer can share a scroll destination.
    const target = sectionLinks.find(({ link }) => link.hash === window.location.hash);
    if (target && target.section.getBoundingClientRect().top >= headerHeight - 1) {
      current = target;
    } else if (window.scrollY > 0) {
      current = sectionLinks[sectionLinks.length - 1];
    }
  }

  if (current.link !== currentLink) {
    currentLink?.removeAttribute("aria-current");
    current.link.setAttribute("aria-current", "location");
    currentLink = current.link;
  }
}

function scheduleUpdate() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(updateCurrentSection);
}

window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("hashchange", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(document.querySelector("main"));
document.getElementById("copyright-year").textContent = new Date().getFullYear();
scheduleUpdate();
