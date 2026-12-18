/**
 * ==========================================================================
 * SIDDIQUE TRADERS — DEDICATED LEADER PORTFOLIO PAGE RENDERER
 * Reads `data-member-id` on <body data-member-id="..."> and hydrates the
 * standalone portfolio page from window.SIDDIQUE_CONTENT.
 * Supports both standard executive/memorial portfolios and full personal
 * academic/diplomatic portfolios (e.g. Sumbul Asim).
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
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    book:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    pen:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    graduation:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>'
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

  const allMembers = [
    { ...content.leadership.founder, isMemorial: true },
    { ...content.leadership.ceo, isMemorial: false },
    ...(content.leadership.directors || []).map((d) => ({ ...d, isMemorial: false }))
  ];

  const member = allMembers.find((m) => m.id === memberId);
  if (!member) return;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  };

  // Shared header/footer branding & theme logo swap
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

  setText("footer-company-name", content.company.name);
  setText("footer-company-tagline", content.company.tagline);
  setText("footer-copyright", content.company.copyright);

  // Other Leaders Switcher (shared across all portfolio pages)
  function renderOtherLeaders() {
    const othersGrid = document.getElementById("other-leaders-grid");
    if (!othersGrid) return;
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

  /* ------------------------------------------------------------------------
     MODE A: BESPOKE PERSONAL / ACADEMIC PORTFOLIO (Sumbul Asim)
     ------------------------------------------------------------------------ */
  function renderPersonalPortfolio() {
    const p = member.personalPortfolio;
    document.title = `${member.name} | ${p.degree} — Diplomacy & Policy Portfolio`;

    // Hero
    const heroEl = document.getElementById("ir-hero");
    if (heroEl) {
      const metricsHtml = (p.metrics || [])
        .map(
          (m) => `
          <div>
            <dt>${escapeHtml(m.value)}</dt>
            <dd>${escapeHtml(m.label)}</dd>
          </div>`
        )
        .join("");

      const linkedinHtml = p.linkedin
        ? `<a href="${escapeHtml(p.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm" aria-label="LinkedIn Profile">${ICONS.linkedin} LinkedIn</a>`
        : `<a href="#contact" class="btn btn-outline-light btn-sm">LinkedIn Profile</a>`;

      heroEl.innerHTML = `
        <div class="container">
          <a href="../index.html#leadership" class="portfolio-breadcrumb">← Siddique Traders Leadership</a>
          <div class="ir-hero-grid">
            <div class="reveal">
              <div class="ir-meta-pills">
                <span class="ir-meta-pill">${ICONS.mapPin} ${escapeHtml(p.location)}</span>
                <span class="ir-meta-pill">${ICONS.graduation} ${escapeHtml(p.degree)} · Class of ${escapeHtml(p.graduation)}</span>
              </div>
              <h1 class="portfolio-name" id="ir-hero-name">${escapeHtml(member.name)}</h1>
              <p class="ir-headline">${escapeHtml(p.headline)}</p>
              <p class="portfolio-summary">${escapeHtml(p.intro)}</p>
              <div class="portfolio-hero-actions">
                <a href="${escapeHtml(resolveFromSubdir(p.cvUrl))}" download="CV-Sumbul-Asim.pdf" class="btn btn-gold">
                  ${ICONS.download} Download CV
                </a>
                <a href="#contact" class="btn btn-outline-light">Contact Me</a>
                ${linkedinHtml}
              </div>
              <dl class="ir-metrics">${metricsHtml}</dl>
            </div>

            <div class="reveal reveal-delay">
              <div class="ir-portrait-card">
                <img src="${escapeHtml(resolveFromSubdir(member.photo))}" alt="${escapeHtml(member.photoAlt)}" />
                <div class="ir-portrait-caption">
                  <span>${escapeHtml(p.university)}</span>
                  <strong>CGPA ${escapeHtml(p.cgpa)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }

    // About Me + Pillars
    const aboutEl = document.getElementById("ir-about-container");
    if (aboutEl && p.aboutMe) {
      const paras = (p.aboutMe.paragraphs || []).map((t) => `<p>${escapeHtml(t)}</p>`).join("");
      const pillars = (p.aboutMe.pillars || [])
        .map(
          (pl) => `
          <article class="ir-pillar-card">
            <span class="ir-pillar-icon" aria-hidden="true">${ICONS[pl.icon] || ICONS.globe}</span>
            <h3>${escapeHtml(pl.title)}</h3>
            <p>${escapeHtml(pl.description)}</p>
          </article>`
        )
        .join("");

      aboutEl.innerHTML = `
        <div class="ir-about-grid">
          <div class="reveal">
            <span class="section-eyebrow">${escapeHtml(p.aboutMe.eyebrow)}</span>
            <h2 class="section-title" id="ir-about-title">${escapeHtml(p.aboutMe.title)}</h2>
            <div class="ir-about-story">${paras}</div>
          </div>
          <div class="ir-pillars-grid reveal reveal-delay">
            ${pillars}
          </div>
        </div>`;
    }

    // Education Timeline
    const eduEl = document.getElementById("ir-education-timeline");
    if (eduEl && Array.isArray(p.education)) {
      eduEl.innerHTML = p.education
        .map(
          (ed) => `
          <article class="ir-timeline-item ${ed.current ? "is-current" : ""} reveal">
            <span class="ir-timeline-dot" aria-hidden="true"></span>
            <div class="ir-timeline-head">
              <span class="ir-period-badge">${escapeHtml(ed.period)}</span>
              <span class="ir-grade-pill">${escapeHtml(ed.grade)}</span>
            </div>
            <h3>${escapeHtml(ed.institution)}</h3>
            <div class="ir-edu-sub">${escapeHtml(ed.credential)} · ${escapeHtml(ed.location)}</div>
            <p>${escapeHtml(ed.notes)}</p>
          </article>`
        )
        .join("");
    }

    // Professional Experience
    const expEl = document.getElementById("ir-experience-grid");
    if (expEl && Array.isArray(p.experience)) {
      expEl.innerHTML = p.experience
        .map(
          (exp, idx) => `
          <article class="ir-exp-card reveal" style="transition-delay: ${idx * 60}ms;">
            <div class="ir-exp-top">
              <div>
                <h3 class="ir-exp-org">${escapeHtml(exp.organization)}</h3>
                <div class="ir-exp-role">${escapeHtml(exp.role)}</div>
                ${exp.collaboration ? `<div class="ir-exp-collab">${escapeHtml(exp.collaboration)}</div>` : ""}
              </div>
              <span class="ir-period-badge">${escapeHtml(exp.period)}</span>
            </div>
            <ul class="ir-exp-bullets">
              ${(exp.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    // Leadership & Professional Development
    const devEl = document.getElementById("ir-dev-grid");
    if (devEl && Array.isArray(p.leadershipDevelopment)) {
      devEl.innerHTML = p.leadershipDevelopment
        .map(
          (item, idx) => `
          <article class="ir-award-card reveal" style="transition-delay: ${idx * 50}ms;">
            <span class="leader-role-pill">${escapeHtml(item.badge)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <div class="ir-award-issuer">${escapeHtml(item.issuer)}</div>
            <p>${escapeHtml(item.description)}</p>
          </article>`
        )
        .join("");
    }

    // Publications
    const pubEl = document.getElementById("ir-publications-container");
    if (pubEl && Array.isArray(p.publications)) {
      pubEl.innerHTML = p.publications
        .map(
          (pub) => `
          <article class="ir-pub-card reveal">
            <div class="ir-pub-meta">
              <span class="ir-pub-publisher">Published in ${escapeHtml(pub.publisher)}</span>
              <span class="ir-period-badge">${escapeHtml(pub.type)}</span>
            </div>
            <h3 class="ir-pub-title">“${escapeHtml(pub.title)}”</h3>
            <p class="ir-pub-excerpt">${escapeHtml(pub.excerpt)}</p>
            <div class="ir-pub-footer">
              ${
                pub.articleUrl
                  ? `<a href="${escapeHtml(pub.articleUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Read Published Article ↗</a>`
                  : `<span class="btn btn-outline-navy btn-sm" aria-disabled="true">Article Link Placeholder</span>
                     <span class="ir-pub-placeholder">${escapeHtml(pub.placeholderNote || "Add published article URL when available.")}</span>`
              }
            </div>
          </article>`
        )
        .join("");
    }

    // Projects
    const projEl = document.getElementById("ir-projects-grid");
    if (projEl && Array.isArray(p.projects)) {
      projEl.innerHTML = p.projects
        .map(
          (proj) => `
          <article class="portfolio-project-card reveal">
            <span class="portfolio-project-cat">${escapeHtml(proj.category)}</span>
            <h3>${escapeHtml(proj.title)}</h3>
            <ul class="ir-exp-bullets">
              ${(proj.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    // Skills, Languages & Interests
    const skillsEl = document.getElementById("ir-skills-layout");
    if (skillsEl) {
      const profTags = (p.skillsCategories?.professional || [])
        .map((s) => `<span class="ir-tag ir-tag-gold">${escapeHtml(s)}</span>`)
        .join("");
      const digTags = (p.skillsCategories?.digital || [])
        .map((s) => `<span class="ir-tag">${escapeHtml(s)}</span>`)
        .join("");
      const langCards = (p.languages || [])
        .map(
          (l) => `
          <div class="ir-lang-item">
            <div class="ir-lang-top">
              <strong>${escapeHtml(l.name)}</strong>
              <span>${escapeHtml(l.level)}</span>
            </div>
            <div class="ir-lang-bar" aria-hidden="true"><span style="width: ${Number(l.percent) || 80}%"></span></div>
          </div>`
        )
        .join("");
      const interestTags = (p.interests || [])
        .map((i) => `<span class="ir-tag">${escapeHtml(i)}</span>`)
        .join("");

      skillsEl.innerHTML = `
        <article class="ir-skill-box reveal">
          <h3>Professional Skills</h3>
          <div class="ir-tag-list">${profTags}</div>
        </article>
        <article class="ir-skill-box reveal reveal-delay">
          <h3>Digital &amp; Media Tools</h3>
          <div class="ir-tag-list">${digTags}</div>
        </article>
        <article class="ir-skill-box reveal">
          <h3>Languages</h3>
          <div class="ir-lang-grid">${langCards}</div>
        </article>
        <article class="ir-skill-box reveal reveal-delay">
          <h3>Academic &amp; Career Interests</h3>
          <div class="ir-tag-list">${interestTags}</div>
        </article>`;
    }

    // Personal Contact Details
    const contactDetails = document.getElementById("ir-contact-details");
    if (contactDetails) {
      contactDetails.innerHTML = `
        <h3>Direct Contact Information</h3>
        <ul class="contact-details-list">
          <li class="contact-detail-item">
            <span class="contact-detail-icon" aria-hidden="true">${ICONS.mail}</span>
            <div>
              <span class="contact-detail-label">Email</span>
              <a class="contact-detail-value" href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
            </div>
          </li>
          <li class="contact-detail-item">
            <span class="contact-detail-icon" aria-hidden="true">${ICONS.phone}</span>
            <div>
              <span class="contact-detail-label">Phone</span>
              <a class="contact-detail-value" href="${escapeHtml(p.phoneHref)}">${escapeHtml(p.phone)}</a>
            </div>
          </li>
          <li class="contact-detail-item">
            <span class="contact-detail-icon" aria-hidden="true">${ICONS.mapPin}</span>
            <div>
              <span class="contact-detail-label">Location</span>
              <span class="contact-detail-value">${escapeHtml(p.location)}</span>
            </div>
          </li>
          <li class="contact-detail-item">
            <span class="contact-detail-icon" aria-hidden="true">${ICONS.linkedin}</span>
            <div>
              <span class="contact-detail-label">LinkedIn</span>
              <a class="contact-detail-value" href="${escapeHtml(p.linkedin)}" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/sumbul-asim-a0b16a33b ↗
              </a>
            </div>
          </li>
        </ul>
        <div style="margin-top: 1.5rem;">
          <a href="${escapeHtml(resolveFromSubdir(p.cvUrl))}" download="CV-Sumbul-Asim.pdf" class="btn btn-outline-navy btn-sm">
            ${ICONS.download} Download PDF Resume
          </a>
        </div>`;
    }

    // Footer Contact Icons
    setText("ir-footer-location", p.location);
    const footerSocial = document.getElementById("ir-footer-social");
    if (footerSocial) {
      footerSocial.innerHTML = `
        <a href="${escapeHtml(p.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Sumbul Asim on LinkedIn">${ICONS.linkedin}</a>
        <a href="mailto:${escapeHtml(p.email)}" class="social-link" aria-label="Email Sumbul Asim">${ICONS.mail}</a>
        <a href="${escapeHtml(p.phoneHref)}" class="social-link" aria-label="Call Sumbul Asim">${ICONS.phone}</a>`;
    }

    // WhatsApp button (linked to Sumbul's contact number)
    const waBtn = document.getElementById("whatsapp-float");
    if (waBtn) {
      const digits = String(p.phone || "").replace(/\D/g, "");
      const msg = encodeURIComponent("Assalam-o-Alaikum Sumbul, I came across your portfolio and would like to connect.");
      waBtn.href = `https://wa.me/${digits}?text=${msg}`;
    }

    // Functional Personal Contact Form
    const form = document.getElementById("ir-contact-form");
    const statusEl = document.getElementById("ir-form-status");
    const submitBtn = document.getElementById("ir-submit-btn");
    if (form && statusEl) {
      const showStatus = (type, msg) => {
        statusEl.hidden = false;
        statusEl.className = `form-status ${type === "error" ? "is-error" : "is-success"}`;
        statusEl.textContent = msg;
      };
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();
        if (!name || !email || !message) {
          showStatus("error", "Please enter your name, email address, and message.");
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showStatus("error", "Please provide a valid email address.");
          return;
        }
        const endpoint = content.contact?.formEndpoint;
        if (endpoint) {
          submitBtn.disabled = true;
          try {
            const res = await fetch(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({ recipient: member.name, name, email, subject, message })
            });
            if (!res.ok) throw new Error("Request failed");
            form.reset();
            showStatus("success", `Thank you, ${name}. Your message for Sumbul Asim has been sent.`);
          } catch (e) {
            showStatus("error", `Unable to submit online right now. Please email directly at ${p.email}.`);
          } finally {
            submitBtn.disabled = false;
          }
          return;
        }
        form.reset();
        showStatus(
          "success",
          `Thank you, ${name}. Your message has been noted—you can also reach Sumbul Asim directly at ${p.email} or ${p.phone}.`
        );
      });
    }

    renderOtherLeaders();
  }

  /* ------------------------------------------------------------------------
     MODE B: STANDARD EXECUTIVE / MEMORIAL PORTFOLIO (Other 4 Leaders)
     ------------------------------------------------------------------------ */
  function renderStandardPortfolio() {
    document.title = `${member.name} | ${member.designation} — ${content.company.name}`;
    setText("header-company-name", content.company.name);
    setText("header-company-tagline", content.company.tagline);
    setText("footer-address", content.contact.address);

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

    renderOtherLeaders();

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
  }

  // Render appropriate mode
  if (member.personalPortfolio) {
    renderPersonalPortfolio();
  } else {
    renderStandardPortfolio();
  }

  // Shared UI Behavior: Theme Toggle, Mobile Drawer, Scroll Reveal, Header Scroll
  const toggleBtn = document.getElementById("theme-toggle");
  toggleBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    syncPortfolioHeaderLogo();
    try {
      localStorage.setItem("st-theme", next);
    } catch (e) {}
  });

  const header = document.getElementById("site-header");
  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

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

  // Scroll Reveal Animations
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach((el) => revealObs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // Active nav link highlighting on scroll for single-page portfolio sections
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link[href^="#"]'));
  if (navLinks.length && "IntersectionObserver" in window) {
    const sections = navLinks
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }
})();
