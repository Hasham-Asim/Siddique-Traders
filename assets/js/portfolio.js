/**
 * ==========================================================================
 * SIDDIQUE TRADERS — DEDICATED LEADER PORTFOLIO PAGE RENDERER
 * Reads `data-member-id` on <body data-member-id="..."> and hydrates the
 * standalone portfolio page from window.SIDDIQUE_CONTENT.
 * ==========================================================================
 */

(function () {
  "use strict";

  const content = window.SIDDIQUE_CONTENT;
  const memberId = document.body.getAttribute("data-member-id");
  if (!content || !memberId) return;

  const ICONS = {
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function resolveFromSubdir(path) {
    if (!path) return "";
    if (/^(https?:|data:|\/|\.\.\/)/.test(path)) return path;
    return `../${path}`;
  }

  function resolveSiblingUrl(portfolioUrl) {
    if (!portfolioUrl) return "../index.html#leadership";
    return portfolioUrl.startsWith("team/") ? portfolioUrl.slice("team/".length) : `../${portfolioUrl}`;
  }

  // Collect all 5 leaders in hierarchy order
  const allMembers = [
    { ...content.leadership.founder, isMemorial: true },
    { ...content.leadership.ceo, isMemorial: false },
    ...(content.leadership.directors || []).map((d) => ({ ...d, isMemorial: false }))
  ];

  const member = allMembers.find((m) => m.id === memberId);
  if (!member) return;

  // Update page title & brand info
  document.title = `${member.name} | ${member.designation} — ${content.company.name}`;

  const headerLogo = document.getElementById("header-logo");
  const footerLogo = document.getElementById("footer-logo");
  function syncPortfolioHeaderLogo() {
    if (!headerLogo) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const src = isDark && content.company.logoReversedSrc ? content.company.logoReversedSrc : content.company.logoSrc;
    headerLogo.src = resolveFromSubdir(src);
  }
  syncPortfolioHeaderLogo();
  if (footerLogo) footerLogo.src = resolveFromSubdir(content.company.logoReversedSrc || content.company.logoSrc);

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  };

  setText("header-company-name", content.company.name);
  setText("header-company-tagline", content.company.tagline);
  setText("footer-company-name", content.company.name);
  setText("footer-company-tagline", content.company.tagline);
  setText("footer-address", content.contact.address);
  setText("footer-copyright", content.company.copyright);

  // Hero section
  const heroEl = document.getElementById("portfolio-hero");
  if (heroEl) {
    if (member.isMemorial) heroEl.classList.add("is-memorial");

    const chipsHtml = (member.specialties || [])
      .map((tag) => `<span class="specialty-chip">${escapeHtml(tag)}</span>`)
      .join("");

    const socialButtons = [];
    if (member.linkedin) {
      socialButtons.push(
        `<a href="${escapeHtml(member.linkedin)}" target="_blank" rel="noopener noreferrer" class="icon-btn-link" aria-label="${escapeHtml(member.name)} on LinkedIn">${ICONS.linkedin}</a>`
      );
    }
    if (member.email) {
      socialButtons.push(
        `<a href="mailto:${escapeHtml(member.email)}" class="icon-btn-link" aria-label="Email ${escapeHtml(member.name)}">${ICONS.mail}</a>`
      );
    }

    heroEl.innerHTML = `
      <div class="hero-backdrop" aria-hidden="true"></div>
      <div class="container" style="position: relative; z-index: 1;">
        <a href="../index.html#leadership" class="portfolio-breadcrumb">← Back to Siddique Traders Leadership</a>
        <div class="portfolio-hero-grid">
          <div class="portfolio-portrait-frame">
            <img src="${escapeHtml(resolveFromSubdir(member.photo))}" alt="${escapeHtml(member.photoAlt)}" />
          </div>
          <div>
            ${
              member.isMemorial
                ? `<div class="memorial-ribbon" style="color: var(--gold-light);">${escapeHtml(member.memorialLabel || "In Loving Memory")}</div>`
                : `<span class="section-eyebrow hero-eyebrow">Executive &amp; Specialist Portfolio</span>`
            }
            <h1 class="portfolio-name">${escapeHtml(member.name)}</h1>
            <p class="portfolio-designation">${escapeHtml(member.designation)}${member.yearsOrSublabel ? ` · ${escapeHtml(member.yearsOrSublabel)}` : ""}</p>
            <p class="portfolio-summary">${escapeHtml(member.shortBio)}</p>
            ${chipsHtml ? `<div class="specialty-chips">${chipsHtml}</div>` : ""}
            <div class="portfolio-hero-actions">
              <a href="../index.html#contact" class="btn btn-gold btn-sm">Contact ${escapeHtml(content.company.name)}</a>
              <a href="#portfolio-work" class="btn btn-outline-light btn-sm">${member.isMemorial ? "Legacy Milestones" : "Key Work & Highlights"}</a>
              ${socialButtons.join("")}
            </div>
          </div>
        </div>
      </div>`;
  }

  // Biography & Quote section
  const bioContainer = document.getElementById("portfolio-bio");
  if (bioContainer) {
    const bioParagraphs = (member.fullBio || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const highlightsHtml = (member.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("");

    bioContainer.innerHTML = `
      <div class="portfolio-bio-card ${member.isMemorial ? "is-memorial" : ""}">
        <span class="section-eyebrow">${member.isMemorial ? "Tribute &amp; Principles" : "Biography &amp; Overview"}</span>
        <h2 class="section-title" style="font-size: clamp(1.75rem, 3vw, 2.3rem);">${member.isMemorial ? "Vision &amp; Enduring Legacy" : `About ${escapeHtml(member.name)}`}</h2>
        <div class="portfolio-bio-text">${bioParagraphs}</div>
        ${member.quote ? `<blockquote class="founder-quote">“${escapeHtml(member.quote)}”</blockquote>` : ""}
        ${highlightsHtml ? `<ul class="modal-highlights">${highlightsHtml}</ul>` : ""}
      </div>`;
  }

  // Core Competencies / Skills section
  const skillsHeading = document.getElementById("skills-heading");
  if (skillsHeading) {
    skillsHeading.textContent = member.isMemorial ? "Guiding Pillars" : "Core Expertise & Capabilities";
  }

  const skillsGrid = document.getElementById("portfolio-skills-grid");
  if (skillsGrid && Array.isArray(member.skills)) {
    skillsGrid.innerHTML = member.skills
      .map(
        (sk) => `
        <article class="portfolio-skill-card">
          <h3>${escapeHtml(sk.title)}</h3>
          <p>${escapeHtml(sk.detail)}</p>
        </article>`
      )
      .join("");
  }

  // Featured Work / Projects / Milestones
  const workHeading = document.getElementById("work-heading");
  if (workHeading) {
    workHeading.textContent = member.isMemorial ? "Legacy Milestones" : "Featured Focus & Portfolio Highlights";
  }

  const projectsGrid = document.getElementById("portfolio-projects-grid");
  if (projectsGrid && Array.isArray(member.portfolioProjects)) {
    projectsGrid.innerHTML = member.portfolioProjects
      .map(
        (proj) => `
        <article class="portfolio-project-card">
          <span class="portfolio-project-cat">${escapeHtml(proj.category)}</span>
          <h3>${escapeHtml(proj.title)}</h3>
          <p>${escapeHtml(proj.description)}</p>
        </article>`
      )
      .join("");
  }

  // Other Leaders Switcher
  const othersGrid = document.getElementById("other-leaders-grid");
  if (othersGrid) {
    othersGrid.innerHTML = allMembers
      .filter((m) => m.id !== member.id)
      .map(
        (other) => `
        <a href="${escapeHtml(resolveSiblingUrl(other.portfolioUrl))}" class="other-leader-link">
          <img src="${escapeHtml(resolveFromSubdir(other.photo))}" alt="${escapeHtml(other.photoAlt)}" loading="lazy" />
          <span>
            <span class="other-leader-name">${escapeHtml(other.name)}</span>
            <span class="other-leader-role">${escapeHtml(other.designation)}</span>
          </span>
        </a>`
      )
      .join("");
  }

  // Footer Socials & WhatsApp
  const socialEl = document.getElementById("footer-social");
  if (socialEl && Array.isArray(content.social)) {
    socialEl.innerHTML = content.social
      .map(
        (item) => `
        <a
          href="${escapeHtml(item.url)}"
          class="social-link"
          ${item.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'}
          aria-label="${escapeHtml(item.name)}"
        >${ICONS[item.icon] || ICONS.globe}</a>`
      )
      .join("");
  }

  const waBtn = document.getElementById("whatsapp-float");
  if (waBtn && content.whatsapp && content.whatsapp.enabled) {
    const cleanDigits = String(content.whatsapp.phoneNumber || "").replace(/\D/g, "");
    const msg = encodeURIComponent(content.whatsapp.defaultMessage || "");
    waBtn.href = `https://wa.me/${cleanDigits}?text=${msg}`;
  } else if (waBtn) {
    waBtn.hidden = true;
  }

  // Theme Toggle
  const toggleBtn = document.getElementById("theme-toggle");
  toggleBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    syncPortfolioHeaderLogo();
    try {
      localStorage.setItem("st-theme", next);
    } catch (e) {
      // ignore
    }
  });

  // Mobile Menu Drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  menuBtn?.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    if (drawer) drawer.hidden = expanded;
  });
  drawer?.addEventListener("click", (e) => {
    if (e.target.closest("a") && menuBtn && drawer) {
      menuBtn.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    }
  });
})();
