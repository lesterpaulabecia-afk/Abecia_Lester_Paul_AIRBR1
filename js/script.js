(() => {
  "use strict";

  const DATA_PATH = "./data/portfolio.json";
  const elements = {};
  let portfolioData = null;
  let allProjects = [];
  let selectedCategory = "All";

  document.addEventListener("DOMContentLoaded", () => {
    [
      "loading-state", "error-state", "error-message", "retry-button", "portfolio-content",
      "brand-name", "hero-name", "hero-eyebrow", "hero-role", "hero-tagline", "hero-cta", "hero-note",
      "profile-image", "hero-card-top", "hero-card-bottom", "about-intro", "about-background",
      "about-goals", "about-facts", "skills-grid", "project-filters", "project-search",
      "projects-grid", "projects-empty", "education-list", "contact-message", "contact-email",
      "social-links", "footer-brand", "footer-copyright", "menu-toggle", "primary-nav",
      "theme-toggle", "back-to-top"
    ].forEach((id) => {
      elements[id] = document.getElementById(id);
    });

    elements["retry-button"].addEventListener("click", loadPortfolio);
    elements["project-search"].addEventListener("input", updateProjectDisplay);
    setupThemeToggle();
    setupMobileNavigation();
    setupBackToTop();
    loadPortfolio();
  });

  async function loadPortfolio() {
    elements["loading-state"].hidden = false;
    elements["error-state"].hidden = true;
    elements["portfolio-content"].hidden = true;

    try {
      const response = await fetch(DATA_PATH, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`The JSON request returned HTTP ${response.status}.`);
      }

      const data = await response.json();
      validatePortfolio(data);
      portfolioData = data;
      allProjects = data.projects;
      renderPortfolio(data);

      elements["loading-state"].hidden = true;
      elements["portfolio-content"].hidden = false;
      setupActiveNavigation();
    } catch (error) {
      console.error("Unable to load portfolio data:", error);
      elements["loading-state"].hidden = true;
      elements["error-message"].textContent =
        "Check that data/portfolio.json is valid and that you opened the website using a local server or GitHub Pages. " +
        (error instanceof Error ? error.message : "Unknown loading error.");
      elements["error-state"].hidden = false;
    }
  }

  function validatePortfolio(data) {
    const requiredArrays = ["socialLinks", "skills", "education", "projects"];
    if (!data || typeof data !== "object" || !data.personalInfo) {
      throw new Error("The JSON file must contain a personalInfo object.");
    }
    requiredArrays.forEach((key) => {
      if (!Array.isArray(data[key])) {
        throw new Error(`The JSON file must contain a ${key} array.`);
      }
    });
    if (data.projects.some((project) => !project.title || !project.description || !project.image ||
      !Array.isArray(project.technologies) || typeof project.link !== "string")) {
      throw new Error("Each project needs a title, description, image, technologies array, and link.");
    }
  }

  function renderPortfolio(data) {
    const info = data.personalInfo;
    const shortName = info.shortName || info.fullName || "Portfolio";

    document.title = `${shortName} | Personal Portfolio`;
    elements["brand-name"].textContent = shortName;
    elements["hero-name"].replaceChildren(document.createTextNode("Hello, I'm "));
    const nameSpan = createElement("span", "accent-text", `${info.fullName || shortName}.`);
    elements["hero-name"].append(nameSpan);
    elements["hero-eyebrow"].textContent = info.heroEyebrow || "STUDENT PORTFOLIO";
    elements["hero-role"].textContent = info.role || "Student";
    elements["hero-tagline"].textContent = info.tagline || "Learning through projects and practice.";
    elements["hero-card-top"].textContent = info.heroCardTop || "Always learning";
    elements["hero-card-bottom"].textContent = info.heroCardBottom || "Building one idea at a time";
    elements["hero-note"].textContent = info.heroNote || "";

    if (info.profileImage) {
      elements["profile-image"].src = info.profileImage;
    }
    elements["profile-image"].alt = info.profileImageAlt || `Profile image of ${shortName}`;
    elements["profile-image"].addEventListener("error", () => {
      elements["profile-image"].src = "./images/profile.svg";
      elements["profile-image"].alt = "Illustrated profile image fallback";
    }, { once: true });

    const ctaHref = safeHref(info.ctaLink);
    if (ctaHref) elements["hero-cta"].href = ctaHref;
    elements["hero-cta"].replaceChildren(document.createTextNode(info.ctaLabel || "Explore my work"), createElement("span", "", "↗"));
    elements["about-intro"].textContent = info.aboutIntro || "";
    elements["about-background"].textContent = info.aboutBackground || "";
    elements["about-goals"].textContent = info.aboutGoals || "";
    elements["contact-message"].textContent = info.contactMessage || "Feel free to get in touch.";

    renderFacts(info.facts || []);
    renderSkills(data.skills);
    renderProjectFilters(data.projects);
    renderProjects(data.projects);
    renderEducation(data.education);
    renderContact(info, data.socialLinks);
    renderFooter(data.footer || {}, shortName);
  }

  function renderFacts(facts) {
    const container = elements["about-facts"];
    container.replaceChildren();
    facts.forEach((fact) => {
      const card = createElement("div", "fact-card");
      card.append(createElement("span", "", fact.label || ""));
      card.append(createElement("strong", "", fact.value || ""));
      container.append(card);
    });
  }

  function renderSkills(skills) {
    const container = elements["skills-grid"];
    container.replaceChildren();

    skills.forEach((skill, index) => {
      const card = createElement("article", "skill-card");
      card.append(createElement("span", "skill-number", skill.number || String(index + 1).padStart(2, "0")));
      card.append(createElement("span", "skill-decoration", "✳"));
      card.append(createElement("h3", "", skill.category || "Skill category"));
      card.append(createElement("p", "", skill.description || ""));

      const list = createElement("ul", "skill-items");
      (Array.isArray(skill.items) ? skill.items : []).forEach((item) => {
        list.append(createElement("li", "", item));
      });
      card.append(list);
      container.append(card);
    });
  }

  function renderProjectFilters(projects) {
    const categories = [...new Set(projects.map((project) => project.category).filter(Boolean))].sort();
    const container = elements["project-filters"];
    container.replaceChildren();
    ["All", ...categories].forEach((category) => {
      const button = createElement("button", "filter-button", category);
      button.type = "button";
      button.dataset.category = category;
      button.setAttribute("aria-pressed", String(category === selectedCategory));
      if (category === selectedCategory) button.classList.add("is-selected");
      button.addEventListener("click", () => {
        selectedCategory = category;
        container.querySelectorAll(".filter-button").forEach((item) => {
          const isSelected = item.dataset.category === selectedCategory;
          item.classList.toggle("is-selected", isSelected);
          item.setAttribute("aria-pressed", String(isSelected));
        });
        updateProjectDisplay();
      });
      container.append(button);
    });
  }

  function renderProjects(projects) {
    allProjects = projects;
    updateProjectDisplay();
  }

  function updateProjectDisplay() {
    const container = elements["projects-grid"];
    const term = elements["project-search"].value.trim().toLowerCase();
    const filtered = allProjects.filter((project) => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
      const searchable = [project.title, project.category, project.status, project.description,
        ...(project.technologies || [])].join(" ").toLowerCase();
      return matchesCategory && searchable.includes(term);
    });

    container.replaceChildren();
    filtered.forEach((project) => container.append(createProjectCard(project)));
    elements["projects-empty"].hidden = filtered.length !== 0;
  }

  function createProjectCard(project) {
    const card = createElement("article", "project-card");
    const imageWrap = createElement("div", "project-image-wrap");
    const image = createElement("img");
    image.src = project.image;
    image.alt = project.imageAlt || `${project.title} project image`;
    image.loading = "lazy";
    image.addEventListener("error", () => {
      image.src = "./images/project-generic.svg";
      image.alt = "Generic project illustration";
    }, { once: true });
    imageWrap.append(image);
    imageWrap.append(createElement("span", "project-category", project.category || "Project"));

    const copy = createElement("div", "project-copy");
    copy.append(createElement("p", "project-status", project.status || "Project"));
    copy.append(createElement("h3", "", project.title));
    copy.append(createElement("p", "project-description", project.description));

    const technologyList = createElement("div", "project-tech");
    (Array.isArray(project.technologies) ? project.technologies : []).forEach((technology) => {
      technologyList.append(createElement("span", "", technology));
    });
    copy.append(technologyList);

    const href = safeHref(project.link);
    if (href) {
      const link = createElement("a", "project-link", project.linkLabel || "View project");
      link.href = href;
      if (/^https?:\/\//i.test(href)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.append(createElement("span", "", "↗"));
      copy.append(link);
    }

    card.append(imageWrap, copy);
    return card;
  }

  function renderEducation(records) {
    const container = elements["education-list"];
    container.replaceChildren();
    records.forEach((record) => {
      const card = createElement("article", "education-card");
      card.append(createElement("span", "education-marker"));
      const details = createElement("div");
      details.append(createElement("h3", "", record.institution || "Institution"));
      details.append(createElement("p", "education-program", record.program || "Program"));
      details.append(createElement("p", "education-description", record.description || ""));
      card.append(details);
      card.append(createElement("span", "education-dates", record.dates || ""));
      container.append(card);
    });
  }

  function renderContact(info, socialLinks) {
    const email = info.email || "";
    const emailLink = elements["contact-email"];
    emailLink.href = `mailto:${email}`;
    emailLink.replaceChildren(document.createTextNode(email), createElement("span", "", "↗"));

    const container = elements["social-links"];
    container.replaceChildren();
    socialLinks.forEach((social) => {
      const href = safeHref(social.url);
      if (!href) return;
      const link = createElement("a", "social-link", social.label || social.platform || "Profile");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.append(createElement("span", "social-arrow", "↗"));
      container.append(link);
    });
  }

  function renderFooter(footer, fallbackName) {
    const name = footer.siteIdentity || fallbackName;
    elements["footer-brand"].replaceChildren(document.createTextNode(name), createElement("span", "", "."));
    elements["footer-copyright"].textContent = footer.copyright || `© ${new Date().getFullYear()} ${name}. All rights reserved.`;
  }

  function setupThemeToggle() {
    const root = document.documentElement;
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem("portfolio-theme");
    } catch (error) {
      // The theme control still works when browser storage is unavailable.
    }
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(savedTheme || (prefersLight ? "light" : "dark"));

    elements["theme-toggle"].addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (error) {
        // The selected theme remains active for this page view.
      }
    });
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    elements["theme-toggle"].setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    elements["theme-toggle"].title = `Switch to ${isDark ? "light" : "dark"} theme`;
    elements["theme-toggle"].querySelector(".theme-symbol").textContent = isDark ? "☼" : "☾";
  }

  function setupMobileNavigation() {
    const menuButton = elements["menu-toggle"];
    const nav = elements["primary-nav"];

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) setMenuOpen(false);
    });
  }

  function setMenuOpen(isOpen) {
    elements["primary-nav"].classList.toggle("is-open", isOpen);
    elements["menu-toggle"].setAttribute("aria-expanded", String(isOpen));
    elements["menu-toggle"].setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }

  function setupActiveNavigation() {
    const sections = ["home", "about", "skills", "projects", "education", "contact"]
      .map((id) => document.getElementById(id)).filter(Boolean);
    const navLinks = [...document.querySelectorAll(".nav-link")];

    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  function setupBackToTop() {
    elements["back-to-top"].addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function safeHref(value) {
    if (typeof value !== "string" || value.trim() === "") return null;
    const href = value.trim();
    if (href.startsWith("#")) return href;
    if (/^https?:\/\//i.test(href)) return href;
    return null;
  }

  function createElement(tagName, className = "", text = "") {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== "") element.textContent = String(text);
    return element;
  }
})();
