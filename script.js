(() => {
  const root = document.documentElement;
  const languageButton = document.querySelector("#lang");
  const menuButton = document.querySelector("#menu-toggle");
  const siteNav = document.querySelector("#site-nav");
  const progress = document.querySelector(".reading-progress span");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentLanguage = root.lang === "pl" ? "pl" : "en";
  const setLanguage = (language) => {
    currentLanguage = language;
    root.lang = language;
    document.querySelectorAll("[data-en][data-pl]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    if (languageButton) {
      languageButton.textContent = language === "en" ? "PL" : "EN";
      languageButton.setAttribute(
        "aria-label",
        language === "en" ? "Switch to Polish" : "Przełącz na angielski"
      );
    }
  };

  languageButton?.addEventListener("click", () => {
    setLanguage(currentLanguage === "en" ? "pl" : "en");
  });

  const closeMenu = () => {
    if (!menuButton || !siteNav) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    siteNav?.classList.toggle("is-open", !isOpen);
  });

  siteNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const filters = [...document.querySelectorAll("[data-project-filter]")];
  const projects = [...document.querySelectorAll(".project[data-category]")];
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.projectFilter;
      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      projects.forEach((project) => {
        const visible = selected === "all" || project.dataset.category === selected;
        project.classList.toggle("is-filtered-out", !visible);
      });
    });
  });

  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  const currentYear = document.querySelector("#current-year");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());

  if (!reducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(".section, .hero-grid, .project");
    revealTargets.forEach((element) => element.classList.add("reveal"));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -36px 0px" });
    revealTargets.forEach((element) => revealObserver.observe(element));

    const navLinks = [...document.querySelectorAll("#site-nav a")];
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
  }

  const glow = document.querySelector(".cursor-glow");
  if (glow && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }
})();