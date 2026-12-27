(() => {
  const root = document.documentElement;
  const languageButton = document.querySelector("#lang");
  const menuButton = document.querySelector("#menu-toggle");
  const siteNav = document.querySelector("#site-nav");
  const progress = document.querySelector(".reading-progress span");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentLanguage = root.lang === "pl" ? "pl" : "en";

  const translations = {
    repoConnecting: { en: "Connecting to GitHub…", pl: "Łączenie z GitHubem…" },
    repoLoaded: (count) => ({
      en: `Loaded ${count} public repositories from GitHub.`,
      pl: `Pobrano ${count} publicznych repozytoriów z GitHuba.`
    }),
    repoEmpty: { en: "No repositories match these filters.", pl: "Brak repozytoriów pasujących do filtrów." },
    repoError: { en: "Live data is unavailable right now. You can still browse the public GitHub profile.", pl: "Dane na żywo są chwilowo niedostępne. Nadal możesz otworzyć publiczny profil GitHub." },
    repoRateLimit: { en: "GitHub API rate limit reached. Try again later or open the profile directly.", pl: "Osiągnięto limit GitHub API. Spróbuj później lub otwórz profil bezpośrednio." },
    repoUpdated: { en: "Updated", pl: "Aktualizacja" },
    repoStars: { en: "stars", pl: "gwiazdek" },
    repoForks: { en: "forks", pl: "forków" },
    repoNoDescription: { en: "No description provided.", pl: "Brak opisu repozytorium." },
    repoView: { en: "OPEN REPOSITORY", pl: "OTWÓRZ REPOZYTORIUM" },
    repoLanguageAll: { en: "All languages", pl: "Wszystkie języki" },
    repoNoLanguage: { en: "Not specified", pl: "Nie określono" }
  };

  function setLanguage(language) {
    currentLanguage = language;
    root.lang = language;
    document.querySelectorAll("[data-en][data-pl]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll("[data-en-placeholder][data-pl-placeholder]").forEach((element) => {
      element.placeholder = element.dataset[language === "pl" ? "plPlaceholder" : "enPlaceholder"];
    });
    if (languageButton) {
      languageButton.textContent = language === "en" ? "PL" : "EN";
      languageButton.setAttribute("aria-label", language === "en" ? "Switch to Polish" : "Przełącz na angielski");
    }
    renderSkills(activeSkill);
    if (repositoryLoadState === "loaded") renderRepositories();
    if (repositoryLoadState === "error" && repoStatus) {
      repoStatus.textContent = translations[repositoryRateLimited ? "repoRateLimit" : "repoError"][currentLanguage];
      const fallback = repoGrid?.querySelector(".repo-fallback-link");
      if (fallback) fallback.textContent = currentLanguage === "pl" ? "Przeglądaj publiczne repozytoria ↗" : "Browse public repositories ↗";
    }
    updateLanguageOption();
  }

  languageButton?.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "pl" : "en"));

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
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

  // Curated project category filters.
  const projectFilters = [...document.querySelectorAll("[data-project-filter]")];
  const projects = [...document.querySelectorAll(".project[data-category]")];
  projectFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.projectFilter;
      projectFilters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      projects.forEach((project) => {
        project.classList.toggle("is-filtered-out", !(selected === "all" || project.dataset.category === selected));
      });
    });
  });

  // Interactive toolkit explorer. It intentionally shows topics, not claimed proficiency ratings.
  const skillCatalog = {
    offensive: {
      kicker: "01 / OFFENSIVE SECURITY",
      title: { en: "Offensive security", pl: "Bezpieczeństwo ofensywne" },
      description: {
        en: "Web and network assessment tooling explored in controlled labs and authorized environments.",
        pl: "Narzędzia do testowania aplikacji webowych i sieci poznawane w kontrolowanych laboratoriach i autoryzowanych środowiskach."
      },
      context: {
        en: "Focus: understand findings, validate impact and document results responsibly.",
        pl: "Cel: rozumieć wyniki, weryfikować wpływ i odpowiedzialnie dokumentować rezultaty."
      },
      items: ["Nmap", "Nuclei", "Metasploit", "OWASP ZAP", "Web Security"]
    },
    engineering: {
      kicker: "02 / ENGINEERING",
      title: { en: "Security engineering", pl: "Inżynieria bezpieczeństwa" },
      description: {
        en: "The operating systems and development foundations used to build, automate and maintain repeatable lab environments.",
        pl: "Systemy i podstawy tworzenia oprogramowania wykorzystywane do budowy, automatyzacji i utrzymania powtarzalnych środowisk laboratoryjnych."
      },
      context: {
        en: "Focus: scripting, reproducible environments and practical troubleshooting.",
        pl: "Cel: skrypty, odtwarzalne środowiska i praktyczne rozwiązywanie problemów."
      },
      items: ["Python", "Linux", "Docker", "Git", "Windows"]
    },
    intelligence: {
      kicker: "03 / INTELLIGENCE",
      title: { en: "OSINT & research", pl: "OSINT i analiza" },
      description: {
        en: "Open-source collection and research workflows with attention to source quality, context and responsible handling.",
        pl: "Procesy zbierania informacji z otwartych źródeł z uwzględnieniem jakości źródeł, kontekstu i odpowiedzialnego przetwarzania."
      },
      context: {
        en: "Focus: reconnaissance, source validation and structured research notes.",
        pl: "Cel: rozpoznanie, weryfikacja źródeł i uporządkowane notatki badawcze."
      },
      items: ["OSINT", "Reconnaissance", "Research", "Automation"]
    },
    ai: {
      kicker: "04 / AI & LABS",
      title: { en: "Local AI & security labs", pl: "Lokalne AI i laboratoria" },
      description: {
        en: "Self-hosted AI experimentation and isolated environments for hands-on security learning.",
        pl: "Eksperymenty ze sztuczną inteligencją uruchamianą lokalnie oraz odizolowane środowiska do praktycznej nauki bezpieczeństwa."
      },
      context: {
        en: "Focus: local models, containerized services and controlled experiments.",
        pl: "Cel: modele lokalne, usługi w kontenerach i kontrolowane eksperymenty."
      },
      items: ["Ollama", "Local LLMs", "Self-hosting", "CTF"]
    }
  };
  let activeSkill = "offensive";
  const skillTabs = [...document.querySelectorAll("[data-skill-tab]")];
  const skillKicker = document.querySelector("#skill-kicker");
  const skillTitle = document.querySelector("#skill-title");
  const skillDescription = document.querySelector("#skill-description");
  const skillContext = document.querySelector("#skill-context");
  const skillTags = document.querySelector("#skill-tags");
  const skillPanel = document.querySelector("#skill-panel");

  function renderSkills(key, focus = false) {
    const item = skillCatalog[key];
    if (!item) return;
    activeSkill = key;
    skillTabs.forEach((tab) => {
      const selected = tab.dataset.skillTab === key;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    });
    if (skillPanel) skillPanel.setAttribute("aria-labelledby", `skill-tab-${key}`);
    if (skillKicker) skillKicker.textContent = item.kicker;
    if (skillTitle) skillTitle.textContent = item.title[currentLanguage];
    if (skillDescription) skillDescription.textContent = item.description[currentLanguage];
    if (skillContext) skillContext.textContent = item.context[currentLanguage];
    if (skillTags) {
      skillTags.replaceChildren();
      item.items.forEach((name) => {
        const tag = document.createElement("span");
        tag.textContent = name;
        skillTags.append(tag);
      });
    }
  }
  skillTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => renderSkills(tab.dataset.skillTab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % skillTabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + skillTabs.length) % skillTabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = skillTabs.length - 1;
      renderSkills(skillTabs[next].dataset.skillTab, true);
    });
  });
  renderSkills(activeSkill);

  // Read-only public GitHub API. No personal token is sent to visitors' browsers.
  const repoEndpoint = "https://api.github.com/users/localhost-sec/repos?per_page=100&sort=updated&type=owner";
  const repoGrid = document.querySelector("#repo-grid");
  const repoStatus = document.querySelector("#repo-status");
  const repoSearch = document.querySelector("#repo-search");
  const repoLanguage = document.querySelector("#repo-language");
  const repoCount = document.querySelector("#repo-count");
  const repoStars = document.querySelector("#repo-stars");
  const repoForks = document.querySelector("#repo-forks");
  const repoScopeButtons = [...document.querySelectorAll("[data-repo-scope]")];
  let repositoryData = [];
  let repositoryLoadState = "loading";
  let repositoryRateLimited = false;
  let activeRepoScope = "all";

  const message = (key) => {
    const value = translations[key];
    return typeof value === "function" ? value(repositoryData.length)[currentLanguage] : value[currentLanguage];
  };
  function updateLanguageOption() {
    if (!repoLanguage) return;
    const allOption = repoLanguage.querySelector('option[value="all"]');
    if (allOption) allOption.textContent = translations.repoLanguageAll[currentLanguage];
  }
  function makeRepoCard(repository) {
    const card = document.createElement("article");
    card.className = "repo-card";
    const top = document.createElement("div");
    top.className = "repo-card-top";
    const kind = document.createElement("span");
    kind.textContent = repository.fork ? (currentLanguage === "pl" ? "FORK" : "FORK") : (currentLanguage === "pl" ? "WŁASNE" : "SOURCE");
    const updated = document.createElement("span");
    const date = new Date(repository.updated_at);
    const dateText = Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString(currentLanguage === "pl" ? "pl-PL" : "en-US", { year: "numeric", month: "short", day: "numeric" });
    updated.textContent = dateText ? `${translations.repoUpdated[currentLanguage]} · ${dateText}` : "";
    top.append(kind, updated);

    const title = document.createElement("h4");
    const link = document.createElement("a");
    link.href = `https://github.com/localhost-sec/${encodeURIComponent(repository.name)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repository.name;
    title.append(link);

    const description = document.createElement("p");
    description.textContent = repository.description || translations.repoNoDescription[currentLanguage];

    const footer = document.createElement("div");
    footer.className = "repo-card-footer";
    const language = document.createElement("span");
    language.className = "repo-language-pill";
    language.textContent = repository.language || translations.repoNoLanguage[currentLanguage];
    const meta = document.createElement("span");
    meta.className = "repo-meta";
    meta.textContent = `★ ${repository.stargazers_count || 0} · 🍴 ${repository.forks_count || 0}`;
    footer.append(language, meta);

    const action = document.createElement("a");
    action.className = "repo-card-action";
    action.href = link.href;
    action.target = "_blank";
    action.rel = "noopener noreferrer";
    action.textContent = translations.repoView[currentLanguage] + " ↗";
    card.append(top, title, description, footer, action);
    return card;
  }
  function renderRepositories() {
    if (!repoGrid || repositoryLoadState !== "loaded") return;
    const query = (repoSearch?.value || "").trim().toLowerCase();
    const language = repoLanguage?.value || "all";
    const filtered = repositoryData.filter((repository) => {
      const matchesScope = activeRepoScope === "all" ||
        (activeRepoScope === "source" && !repository.fork) ||
        (activeRepoScope === "forks" && repository.fork);
      const matchesLanguage = language === "all" || (repository.language || "") === language;
      const matchesQuery = !query ||
        [repository.name, repository.description || "", repository.language || ""].join(" ").toLowerCase().includes(query);
      return matchesScope && matchesLanguage && matchesQuery;
    });
    repoGrid.replaceChildren();
    filtered.forEach((repository) => repoGrid.append(makeRepoCard(repository)));
    if (repoStatus && repositoryData.length) {
      repoStatus.textContent = filtered.length ? message("repoLoaded") : message("repoEmpty");
    }
  }
  repoScopeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeRepoScope = button.dataset.repoScope;
      repoScopeButtons.forEach((candidate) => {
        const selected = candidate === button;
        candidate.classList.toggle("is-active", selected);
        candidate.setAttribute("aria-pressed", String(selected));
      });
      renderRepositories();
    });
  });
  repoSearch?.addEventListener("input", renderRepositories);
  repoLanguage?.addEventListener("change", renderRepositories);

  async function loadRepositories() {
    if (!repoGrid || !repoStatus) return;
    repoStatus.textContent = message("repoConnecting");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(repoEndpoint, {
        headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
        signal: controller.signal
      });
      if (response.status === 403 || response.status === 429) {
        throw new Error("rate_limit");
      }
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Unexpected GitHub API response");
      repositoryData = data.filter((item) =>
        item && typeof item.name === "string" && /^[A-Za-z0-9._-]+$/.test(item.name)
      );
      repositoryLoadState = "loaded";
      const stars = repositoryData.reduce((sum, item) => sum + (Number(item.stargazers_count) || 0), 0);
      const forks = repositoryData.reduce((sum, item) => sum + (Number(item.forks_count) || 0), 0);
      if (repoCount) repoCount.textContent = repositoryData.length.toLocaleString();
      if (repoStars) repoStars.textContent = stars.toLocaleString();
      if (repoForks) repoForks.textContent = forks.toLocaleString();

      if (repoLanguage) {
        const languages = [...new Set(repositoryData.map((item) => item.language).filter(Boolean))]
          .sort((a,b) => a.localeCompare(b));
        repoLanguage.replaceChildren();
        const all = document.createElement("option");
        all.value = "all";
        all.textContent = translations.repoLanguageAll[currentLanguage];
        repoLanguage.append(all);
        languages.forEach((name) => {
          const option = document.createElement("option");
          option.value = name;
          option.textContent = name;
          repoLanguage.append(option);
        });
      }
      renderRepositories();
    } catch (error) {
      console.warn("Unable to load public GitHub repositories:", error);
      repositoryLoadState = "error";
      repositoryRateLimited = error.message === "rate_limit";
      repoStatus.textContent = translations[repositoryRateLimited ? "repoRateLimit" : "repoError"][currentLanguage];
      if (repoGrid) {
        const link = document.createElement("a");
        link.href = "https://github.com/localhost-sec?tab=repositories";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "repo-fallback-link";
        link.textContent = currentLanguage === "pl" ? "Przeglądaj publiczne repozytoria ↗" : "Browse public repositories ↗";
        repoGrid.replaceChildren(link);
      }
    } finally {
      window.clearTimeout(timeout);
    }
  }
  loadRepositories();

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
    const revealTargets = document.querySelectorAll(".section, .hero-grid, .project, .repo-dashboard, .ctf-card, .research-card");
    revealTargets.forEach((element) => element.classList.add("reveal"));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
    revealTargets.forEach((element) => revealObserver.observe(element));

    const navLinks = [...document.querySelectorAll("#site-nav a")];
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    document.querySelectorAll("main section[id], #repositories").forEach((section) => sectionObserver.observe(section));
  }

  const glow = document.querySelector(".cursor-glow");
  if (glow && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }
})();