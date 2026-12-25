/**
 * GAYATHRI – ELEGANCE BRIDAL & MAKEUP STUDIO
 * Step 1: Landing Page Interactivity
 */

document.addEventListener("DOMContentLoaded", () => {
  initEntranceAnimations();
  initScrollReveal();
  initHeaderScrollEffect();
  initScrollSpy();
  initNavigationHandlers();
  initFloatingPetals();
});

/**
 * Staggered entrance animation for hero elements.
 */
function initEntranceAnimations() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  requestAnimationFrame(() => {
    setTimeout(() => {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    }, 80);
  });
}

/**
 * Reveals below-the-fold sections smoothly as they enter the viewport.
 */
function initScrollReveal() {
  const items = document.querySelectorAll(".scroll-reveal");
  if (!items.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/**
 * Updates active navigation link as the user scrolls between real sections.
 */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".navbar-nav .nav-link");
  if (!sections.length || !navItems.length) return;

  const setActiveLink = (activeId) => {
    navItems.forEach((link) => {
      const isMatch = link.getAttribute("data-nav") === activeId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateOnScroll = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = sections[0].id;
    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });
    setActiveLink(currentId);
  };

  updateOnScroll();
  window.addEventListener("scroll", updateOnScroll, { passive: true });
}

/**
 * Elevates the navigation bar subtly on scroll.
 */
function initHeaderScrollEffect() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 18);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/**
 * Handles navigation link states, mobile drawer close, smooth scrolling,
 * and tasteful Step 1 notice for sections that will be built next.
 */
function initNavigationHandlers() {
  const navLinks = document.querySelectorAll("[data-nav]");
  const navCollapseEl = document.getElementById("mainNavbar");
  const toastEl = document.getElementById("sectionToast");
  const toastTextEl = document.getElementById("sectionToastText");

  const toastInstance =
    toastEl && typeof bootstrap !== "undefined"
      ? new bootstrap.Toast(toastEl)
      : null;

  const collapseInstance =
    navCollapseEl && typeof bootstrap !== "undefined"
      ? new bootstrap.Collapse(navCollapseEl, { toggle: false })
      : null;

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("data-nav");
      const upcomingLabel = link.getAttribute("data-upcoming");
      const targetEl = document.getElementById(targetId);

      // Update active state on header links
      document.querySelectorAll(".navbar-nav .nav-link").forEach((navItem) => {
        const isMatch = navItem.getAttribute("data-nav") === targetId;
        navItem.classList.toggle("active", isMatch);
        if (isMatch) {
          navItem.setAttribute("aria-current", "page");
        } else {
          navItem.removeAttribute("aria-current");
        }
      });

      // Close mobile navbar after selecting a link
      if (navCollapseEl && navCollapseEl.classList.contains("show") && collapseInstance) {
        collapseInstance.hide();
      }

      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      // Upcoming sections (beyond Step 1 landing page)
      if (upcomingLabel) {
        event.preventDefault();
        if (toastInstance && toastTextEl) {
          toastTextEl.textContent = `${upcomingLabel} — to be crafted in the next step.`;
          toastInstance.show();
        }
      }
    });
  });
}

/**
 * Generates delicate, slow-drifting blush pink, sage green, and rose-gold
 * petals around the edges of the hero canvas. Respects reduced-motion settings.
 */
function initFloatingPetals() {
  const container = document.getElementById("floatingPetals");
  if (!container) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return;

  const petalCount = window.innerWidth < 576 ? 9 : 18;
  const variants = ["petal--blush", "petal--blush", "petal--rose", "petal--blush"];

  for (let i = 0; i < petalCount; i += 1) {
    const petal = document.createElement("span");
    const variant = variants[i % variants.length];
    const size = randomBetween(9, 17);
    const leftPercent = randomBetween(3, 97);
    const driftX = randomBetween(-48, 52);
    const duration = randomBetween(13, 22);
    const delay = randomBetween(-20, 4);

    petal.className = `petal ${variant}`;
    petal.style.width = `${size}px`;
    petal.style.height = `${(size * randomBetween(0.55, 0.78)).toFixed(1)}px`;
    petal.style.left = `${leftPercent}%`;
    petal.style.animationDuration = `${duration.toFixed(1)}s`;
    petal.style.animationDelay = `${delay.toFixed(1)}s`;
    petal.style.setProperty("--drift-x", `${driftX.toFixed(0)}px`);

    container.appendChild(petal);
  }
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}
