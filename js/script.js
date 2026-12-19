// Robel Woldesirak — portfolio interactions
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-toggle");
  const themeIcon = themeButton?.querySelector(".theme-icon");
  const menuButton = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  const updateTheme = () => {
    const dark = root.dataset.theme === "dark";
    if (themeIcon) themeIcon.textContent = dark ? "☀" : "◐";
    themeButton?.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  updateTheme();
  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("robel-theme", next); } catch {}
    updateTheme();
  });

  menuButton?.addEventListener("click", () => {
    const open = navLinks?.classList.toggle("open") ?? false;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  }));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("visible"));

  const skills = document.getElementById("skills");
  const fills = document.querySelectorAll(".skill-fill");
  const animateSkills = () => fills.forEach(fill => {
    const level = Math.max(0, Math.min(100, Number(fill.dataset.level) || 0));
    fill.style.width = level + "%";
  });
  if (skills && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      if (entries.some(entry => entry.isIntersecting)) {
        animateSkills();
        obs.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(skills);
  } else animateSkills();

  const filters = document.querySelectorAll(".filter-button");
  const cards = document.querySelectorAll(".project-card");
  filters.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    cards.forEach(card => card.classList.toggle("is-hidden",
      filter !== "all" && card.dataset.category !== filter));
  }));

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const sections = document.querySelectorAll("main section[id]");
  const links = navLinks?.querySelectorAll("a[href^='#']") ?? [];
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.toggle("active",
          link.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => activeObserver.observe(section));
  }
});


  // Bring each decorative character layer gently into view as its section enters the viewport.
  const characterSections = document.querySelectorAll(".character-section");
  if ("IntersectionObserver" in window) {
    const characterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle("is-in-view", entry.isIntersecting);
      });
    }, { threshold: 0.18 });
    characterSections.forEach(section => characterObserver.observe(section));
  } else {
    characterSections.forEach(section => section.classList.add("is-in-view"));
  }

  // Subtle pointer response on desktop. It is disabled for touch and reduced-motion users.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    characterSections.forEach(section => {
      const art = section.querySelector(".section-character");
      if (!art) return;
      section.addEventListener("pointermove", event => {
        const rect = section.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        art.style.translate = `${x * -13}px ${y * -10}px`;
      });
      section.addEventListener("pointerleave", () => { art.style.translate = ""; });
    });
  }
