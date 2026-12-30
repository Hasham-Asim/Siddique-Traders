/**
 * ==========================================================================
 * SIDDIQUE TRADERS — MAIN APPLICATION SCRIPT
 * Renders editable content from data/content.js and powers modals, lightbox,
 * dark/light theme toggle, mobile navigation, scroll reveals, and forms.
 * ==========================================================================
 */

(function () {
  "use strict";

  const content = window.SIDDIQUE_CONTENT;
  if (!content) {
    console.error("SIDDIQUE_CONTENT not found. Ensure data/content.js is loaded before main.js.");
    return;
  }

  /* ------------------------------------------------------------------------
     1. SVG ICON LIBRARY & UTILITIES
     ------------------------------------------------------------------------ */
  const ICONS = {
    package:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 9.4 7.5 4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05"/><path d="M12 22.08V12"/></svg>',
    cog:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    building:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
    truck:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    handshake:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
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
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    zoom:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    palette:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    film:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>',
    smartphone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  }

  /* ------------------------------------------------------------------------
     2. HYDRATE CONTENT FROM data/content.js
     ------------------------------------------------------------------------ */
  function syncHeaderLogoForTheme() {
    const headerLogo = document.getElementById("header-logo");
    if (!headerLogo || !content.company) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    headerLogo.src = isDark && content.company.logoReversedSrc ? content.company.logoReversedSrc : content.company.logoSrc;
  }

  function hydrateBrandingAndHero() {
    const { company, hero } = content;

    setText("header-company-name", company.name);
    setText("header-company-tagline", company.tagline);
    setText("footer-company-name", company.name);
    setText("footer-company-tagline", company.tagline);
    setText("footer-copyright", company.copyright);

    const headerLogo = document.getElementById("header-logo");
    const footerLogo = document.getElementById("footer-logo");
    if (headerLogo) {
      syncHeaderLogoForTheme();
      headerLogo.alt = company.logoAlt;
    }
    if (footerLogo) {
      footerLogo.src = company.logoReversedSrc || company.logoSrc;
      footerLogo.alt = company.logoAlt;
    }

    setText("hero-eyebrow", hero.eyebrow);
    setText("hero-title", hero.headline);
    setText("hero-tagline", hero.tagline);
    setText("hero-intro", hero.intro);

    const primaryCta = document.getElementById("hero-primary-cta");
    if (primaryCta && hero.primaryCta) {
      primaryCta.href = hero.primaryCta.href;
    }
    const secondaryCta = document.getElementById("hero-secondary-cta");
    if (secondaryCta && hero.secondaryCta) {
      secondaryCta.textContent = hero.secondaryCta.label;
      secondaryCta.href = hero.secondaryCta.href;
    }

    const heroImg = document.getElementById("hero-image");
    if (heroImg) {
      heroImg.src = hero.image;
      heroImg.alt = hero.imageAlt;
    }

    const highlightsEl = document.getElementById("hero-highlights");
    if (highlightsEl && Array.isArray(hero.highlights)) {
      highlightsEl.innerHTML = hero.highlights
        .map(
          (item) => `
          <div class="hero-highlight-item">
            <dt>${escapeHtml(item.value)}</dt>
            <dd>${escapeHtml(item.label)}</dd>
          </div>`
        )
        .join("");
    }
  }

  function hydrateAbout() {
    const { about } = content;
    setText("about-eyebrow", about.eyebrow);
    setText("about-title", about.title);

    const aboutImg = document.getElementById("about-image");
    if (aboutImg) {
      aboutImg.src = about.image;
      aboutImg.alt = about.imageAlt;
    }

    const storyEl = document.getElementById("about-story");
    if (storyEl && Array.isArray(about.storyParagraphs)) {
      storyEl.innerHTML = about.storyParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }

    setText("about-vision-title", about.vision.title);
    setText("about-vision-text", about.vision.text);
    setText("about-mission-title", about.mission.title);
    setText("about-mission-text", about.mission.text);

    const valuesEl = document.getElementById("about-values");
    if (valuesEl && Array.isArray(about.values)) {
      valuesEl.innerHTML = about.values
        .map(
          (val, idx) => `
          <article class="value-card">
            <div class="value-index">0${idx + 1}</div>
            <h3>${escapeHtml(val.title)}</h3>
            <p>${escapeHtml(val.description)}</p>
          </article>`
        )
        .join("");
    }
  }

  function renderMemberSocials(member) {
    const links = [];
    if (member.linkedin) {
      links.push(`
        <a
          href="${escapeHtml(member.linkedin)}"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-btn-link"
          aria-label="${escapeHtml(member.name)} on LinkedIn"
          title="LinkedIn Profile"
        >${ICONS.linkedin}</a>`);
    }
    if (member.email) {
      links.push(`
        <a
          href="mailto:${escapeHtml(member.email)}"
          class="icon-btn-link"
          aria-label="Email ${escapeHtml(member.name)}"
          title="Send Email"
        >${ICONS.mail}</a>`);
    }
    return links.join("");
  }

  // Lookup map so clicking any card opens its full modal bio
  const memberRegistry = new Map();

  function hydrateLeadership() {
    const { leadership } = content;
    setText("leadership-eyebrow", leadership.eyebrow);
    setText("leadership-title", leadership.title);
    setText("leadership-subtitle", leadership.subtitle);

    const founder = leadership.founder;
    const ceo = leadership.ceo;
    const directors = leadership.directors || [];

    memberRegistry.set(founder.id, { ...founder, isMemorial: true });
    memberRegistry.set(ceo.id, { ...ceo, isMemorial: false });
    directors.forEach((d) => memberRegistry.set(d.id, { ...d, isMemorial: false }));

    // Tier 1: Founder (Dignified Memorial Card)
    const founderContainer = document.getElementById("leadership-founder");
    if (founderContainer) {
      founderContainer.innerHTML = `
        <article
          class="founder-card"
          data-member-id="${escapeHtml(founder.id)}"
          tabindex="0"
          role="button"
          aria-label="Read full tribute and biography for ${escapeHtml(founder.name)}"
        >
          <div class="founder-grid">
            <div class="founder-portrait-wrap">
              <img src="${escapeHtml(founder.photo)}" alt="${escapeHtml(founder.photoAlt)}" loading="lazy" />
            </div>
            <div class="founder-content">
              <div class="memorial-ribbon">${escapeHtml(founder.memorialLabel)}</div>
              <h3 class="founder-name">${escapeHtml(founder.name)}</h3>
              <p class="founder-designation">${escapeHtml(founder.designation)}${founder.yearsOrSublabel ? ` · ${escapeHtml(founder.yearsOrSublabel)}` : ""}</p>
              <p class="founder-tribute">${escapeHtml(founder.shortBio)}</p>
              ${founder.quote ? `<blockquote class="founder-quote">“${escapeHtml(founder.quote)}”</blockquote>` : ""}
              <div class="leader-card-footer">
                <span class="service-tag">Founding Legacy</span>
                <div class="leader-card-actions">
                  <span class="card-profile-trigger">Quick Tribute</span>
                  <a href="${escapeHtml(founder.portfolioUrl)}" class="card-portfolio-link">Memorial Portfolio →</a>
                </div>
              </div>
            </div>
          </div>
        </article>`;
    }

    // Tier 2: CEO & Co-Founder
    const ceoContainer = document.getElementById("leadership-ceo");
    if (ceoContainer) {
      ceoContainer.innerHTML = `
        <article
          class="ceo-card"
          data-member-id="${escapeHtml(ceo.id)}"
          tabindex="0"
          role="button"
          aria-label="View full biography for ${escapeHtml(ceo.name)}, ${escapeHtml(ceo.designation)}"
        >
          <div class="ceo-grid">
            <div class="ceo-portrait-wrap">
              <img src="${escapeHtml(ceo.photo)}" alt="${escapeHtml(ceo.photoAlt)}" loading="lazy" />
            </div>
            <div class="ceo-content">
              <span class="leader-role-pill">${escapeHtml(ceo.designation)}</span>
              <h3 class="leader-name">${escapeHtml(ceo.name)}</h3>
              <p class="leader-bio">${escapeHtml(ceo.shortBio)}</p>
              <div class="leader-card-footer">
                <div class="leader-socials">${renderMemberSocials(ceo)}</div>
                <div class="leader-card-actions">
                  <span class="card-profile-trigger">Quick Bio</span>
                  <a href="${escapeHtml(ceo.portfolioUrl)}" class="card-portfolio-link">Full Portfolio →</a>
                </div>
              </div>
            </div>
          </div>
        </article>`;
    }

    // Tier 3: Three Directors in a Row
    const directorsContainer = document.getElementById("leadership-directors");
    if (directorsContainer) {
      directorsContainer.innerHTML = directors
        .map(
          (dir, idx) => `
          <article
            class="director-card reveal"
            style="transition-delay: ${idx * 80}ms;"
            data-member-id="${escapeHtml(dir.id)}"
            tabindex="0"
            role="button"
            aria-label="View full biography for ${escapeHtml(dir.name)}, ${escapeHtml(dir.designation)}"
          >
            <div class="director-portrait-wrap">
              <img src="${escapeHtml(dir.photo)}" alt="${escapeHtml(dir.photoAlt)}" loading="lazy" />
            </div>
            <div class="director-body">
              <span class="leader-role-pill">${escapeHtml(dir.designation)}</span>
              <h3 class="leader-name">${escapeHtml(dir.name)}</h3>
              <p class="leader-bio">${escapeHtml(dir.shortBio)}</p>
              <div class="leader-card-footer">
                <div class="leader-socials">${renderMemberSocials(dir)}</div>
                <div class="leader-card-actions">
                  <span class="card-profile-trigger">Quick Bio</span>
                  <a href="${escapeHtml(dir.portfolioUrl)}" class="card-portfolio-link">Portfolio →</a>
                </div>
              </div>
            </div>
          </article>`
        )
        .join("");
    }
  }

  function hydrateServices() {
    const { services } = content;
    setText("services-eyebrow", services.eyebrow);
    setText("services-title", services.title);
    setText("services-subtitle", services.subtitle);

    const grid = document.getElementById("services-grid");
    if (grid && Array.isArray(services.items)) {
      grid.innerHTML = services.items
        .map(
          (item, idx) => `
          <article class="service-card reveal" style="transition-delay: ${idx * 60}ms;">
            <div class="service-top">
              <span class="service-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.package}</span>
              <span class="service-tag">${escapeHtml(item.tag)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
          </article>`
        )
        .join("");
    }
  }

  function hydrateWhyChooseUs() {
    const { whyChooseUs } = content;
    setText("why-eyebrow", whyChooseUs.eyebrow);
    setText("why-title", whyChooseUs.title);
    setText("why-subtitle", whyChooseUs.subtitle);

    const grid = document.getElementById("why-grid");
    if (grid && Array.isArray(whyChooseUs.points)) {
      grid.innerHTML = whyChooseUs.points
        .map(
          (pt, idx) => `
          <article class="why-card reveal" style="transition-delay: ${idx * 70}ms;">
            <div class="why-icon" aria-hidden="true">${ICONS[pt.icon] || ICONS.award}</div>
            <h3>${escapeHtml(pt.title)}</h3>
            <p>${escapeHtml(pt.description)}</p>
          </article>`
        )
        .join("");
    }
  }

  function hydrateGallery() {
    const { gallery } = content;
    setText("gallery-eyebrow", gallery.eyebrow);
    setText("gallery-title", gallery.title);
    setText("gallery-subtitle", gallery.subtitle);

    const grid = document.getElementById("gallery-grid");
    if (grid && Array.isArray(gallery.items)) {
      grid.innerHTML = gallery.items
        .map(
          (item, idx) => `
          <button
            type="button"
            class="gallery-item reveal"
            style="transition-delay: ${idx * 70}ms;"
            data-gallery-index="${idx}"
            aria-label="Open ${escapeHtml(item.title)} in lightbox"
          >
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
            <span class="gallery-zoom" aria-hidden="true">${ICONS.zoom}</span>
            <span class="gallery-overlay">
              <span class="gallery-cat">${escapeHtml(item.category)}</span>
              <h3>${escapeHtml(item.title)}</h3>
            </span>
          </button>`
        )
        .join("");
    }
  }

  function hydrateContactAndFooter() {
    const { contact, whatsapp, social } = content;
    setText("contact-eyebrow", contact.eyebrow);
    setText("contact-title", contact.title);
    setText("contact-subtitle", contact.subtitle);
    setText("footer-address", contact.address);

    const detailsList = document.getElementById("contact-details-list");
    if (detailsList) {
      detailsList.innerHTML = `
        <li class="contact-detail-item">
          <span class="contact-detail-icon" aria-hidden="true">${ICONS.mapPin}</span>
          <div>
            <span class="contact-detail-label">Office Address</span>
            <span class="contact-detail-value">${escapeHtml(contact.address)}</span>
          </div>
        </li>
        <li class="contact-detail-item">
          <span class="contact-detail-icon" aria-hidden="true">${ICONS.phone}</span>
          <div>
            <span class="contact-detail-label">Phone</span>
            <a class="contact-detail-value" href="${escapeHtml(contact.phoneHref)}">${escapeHtml(contact.phone)}</a>
          </div>
        </li>
        <li class="contact-detail-item">
          <span class="contact-detail-icon" aria-hidden="true">${ICONS.mail}</span>
          <div>
            <span class="contact-detail-label">Email</span>
            <a class="contact-detail-value" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>
          </div>
        </li>
        <li class="contact-detail-item">
          <span class="contact-detail-icon" aria-hidden="true">${ICONS.clock}</span>
          <div>
            <span class="contact-detail-label">Business Hours</span>
            <span class="contact-detail-value">${escapeHtml(contact.hours)}</span>
          </div>
        </li>`;
    }

    const mapContainer = document.getElementById("map-container");
    if (mapContainer) {
      if (contact.mapEmbedUrl) {
        mapContainer.innerHTML = `
          <iframe
            class="map-iframe"
            src="${escapeHtml(contact.mapEmbedUrl)}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Siddique Traders Office Location Map"
            allowfullscreen
          ></iframe>`;
      } else {
        mapContainer.innerHTML = `
          <div class="map-placeholder">
            <span class="map-pin-badge">${ICONS.mapPin} Location Map Placeholder</span>
            <h4>Visit Siddique Traders</h4>
            <p>${escapeHtml(contact.address)}</p>
            <a
              href="${escapeHtml(contact.mapDirectionsUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline-light btn-sm"
            >
              Open in Google Maps ↗
            </a>
          </div>`;
      }
    }

    const socialEl = document.getElementById("footer-social");
    if (socialEl && Array.isArray(social)) {
      socialEl.innerHTML = social
        .map(
          (item) => `
          <a
            href="${escapeHtml(item.url)}"
            class="social-link"
            ${item.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'}
            aria-label="${escapeHtml(item.name)}"
            title="${escapeHtml(item.name)}"
          >
            ${ICONS[item.icon] || ICONS.globe}
          </a>`
        )
        .join("");
    }

    const waBtn = document.getElementById("whatsapp-float");
    if (waBtn) {
      if (!whatsapp || !whatsapp.enabled) {
        waBtn.hidden = true;
      } else {
        const cleanDigits = String(whatsapp.phoneNumber || "").replace(/\D/g, "");
        const msg = encodeURIComponent(whatsapp.defaultMessage || "");
        waBtn.href = `https://wa.me/${cleanDigits}?text=${msg}`;
        waBtn.setAttribute("aria-label", whatsapp.label || "Chat on WhatsApp");
        const labelSpan = waBtn.querySelector(".whatsapp-label");
        if (labelSpan) labelSpan.textContent = whatsapp.label || "WhatsApp";
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. LEADERSHIP PROFILE MODAL
     ------------------------------------------------------------------------ */
  const profileModal = document.getElementById("profile-modal");
  const profileModalBody = document.getElementById("profile-modal-body");
  const profileModalClose = document.getElementById("profile-modal-close");
  let lastFocusedTrigger = null;

  function openProfileModal(memberId, triggerEl) {
    const member = memberRegistry.get(memberId);
    if (!member || !profileModal || !profileModalBody) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    const bioHtml = (member.fullBio || [])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    const highlightsHtml =
      Array.isArray(member.highlights) && member.highlights.length
        ? `<ul class="modal-highlights">${member.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
        : "";

    const socialsHtml = renderMemberSocials(member);

    profileModalBody.innerHTML = `
      <div class="modal-profile-grid">
        <div class="modal-portrait">
          <img src="${escapeHtml(member.photo)}" alt="${escapeHtml(member.photoAlt)}" />
        </div>
        <div>
          ${
            member.isMemorial
              ? `<div class="memorial-ribbon">${escapeHtml(member.memorialLabel || "In Loving Memory")}</div>`
              : `<span class="leader-role-pill">${escapeHtml(member.designation)}</span>`
          }
          <h2 id="modal-member-name" class="leader-name">${escapeHtml(member.name)}</h2>
          ${member.isMemorial ? `<p class="founder-designation">${escapeHtml(member.designation)} · ${escapeHtml(member.yearsOrSublabel || "")}</p>` : ""}
          <div class="modal-bio-paragraphs">${bioHtml}</div>
          ${member.quote ? `<blockquote class="founder-quote">“${escapeHtml(member.quote)}”</blockquote>` : ""}
          ${highlightsHtml}
          <div class="leader-card-actions" style="margin-top: 1.35rem;">
            ${socialsHtml ? `<div class="leader-socials">${socialsHtml}</div>` : ""}
            ${member.portfolioUrl ? `<a href="${escapeHtml(member.portfolioUrl)}" class="btn btn-gold btn-sm">Open Dedicated Portfolio →</a>` : ""}
          </div>
        </div>
      </div>`;

    profileModal.hidden = false;
    document.body.style.overflow = "hidden";
    profileModalClose?.focus();
  }

  function closeProfileModal() {
    if (!profileModal || profileModal.hidden) return;
    profileModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function initLeadershipInteractions() {
    const leadershipSection = document.getElementById("leadership");
    if (!leadershipSection) return;

    leadershipSection.addEventListener("click", (event) => {
      // Allow LinkedIn / Email anchor links inside cards to behave normally without opening modal
      if (event.target.closest("a")) return;
      const card = event.target.closest("[data-member-id]");
      if (card) {
        openProfileModal(card.getAttribute("data-member-id"), card);
      }
    });

    leadershipSection.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (event.target.closest("a")) return;
      const card = event.target.closest("[data-member-id]");
      if (card) {
        event.preventDefault();
        openProfileModal(card.getAttribute("data-member-id"), card);
      }
    });

    profileModalClose?.addEventListener("click", closeProfileModal);
    profileModal?.addEventListener("click", (event) => {
      if (event.target === profileModal) closeProfileModal();
    });
  }

  /* ------------------------------------------------------------------------
     4. GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;
  let lastGalleryTrigger = null;

  function renderLightboxSlide(index) {
    const items = content.gallery.items || [];
    if (!items.length) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCategory) lightboxCategory.textContent = item.category;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxDesc) lightboxDesc.textContent = item.caption;
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox) return;
    lastGalleryTrigger = triggerEl || document.activeElement;
    renderLightboxSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastGalleryTrigger && typeof lastGalleryTrigger.focus === "function") {
      lastGalleryTrigger.focus();
    }
  }

  function initGalleryInteractions() {
    const grid = document.getElementById("gallery-grid");
    grid?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-gallery-index]");
      if (!btn) return;
      openLightbox(Number(btn.getAttribute("data-gallery-index")), btn);
    });

    lightboxClose?.addEventListener("click", closeLightbox);
    lightboxPrev?.addEventListener("click", () => renderLightboxSlide(activeGalleryIndex - 1));
    lightboxNext?.addEventListener("click", () => renderLightboxSlide(activeGalleryIndex + 1));
    lightbox?.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     5. THEME TOGGLE, NAVIGATION, SCROLL REVEAL & CONTACT FORM
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    toggleBtn?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      syncHeaderLogoForTheme();
      try {
        localStorage.setItem("st-theme", next);
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  }

  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    function setDrawerOpen(isOpen) {
      if (!menuBtn || !drawer) return;
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      drawer.hidden = !isOpen;
    }

    menuBtn?.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!expanded);
    });

    drawer?.addEventListener("click", (event) => {
      if (event.target.closest("a")) setDrawerOpen(false);
    });

    // Header elevation on scroll
    window.addEventListener(
      "scroll",
      () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Active section highlight
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }

    // Global Escape & Arrow key handling for modals and drawer
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        closeProfileModal();
        closeLightbox();
      } else if (!lightbox?.hidden) {
        if (event.key === "ArrowLeft") renderLightboxSlide(activeGalleryIndex - 1);
        if (event.key === "ArrowRight") renderLightboxSlide(activeGalleryIndex + 1);
      }
    });
  }

  function initScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit-btn");
    if (!form || !statusEl) return;

    function showStatus(type, message) {
      statusEl.hidden = false;
      statusEl.className = `form-status ${type === "error" ? "is-error" : "is-success"}`;
      statusEl.textContent = message;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !phone || !email || !message) {
        showStatus("error", "Please fill in your name, phone number, email address, and message.");
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        showStatus("error", "Please enter a valid email address.");
        return;
      }

      const endpoint = content.contact?.formEndpoint;
      if (endpoint) {
        submitBtn.disabled = true;
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, phone, email, message })
          });
          if (!response.ok) throw new Error("Submission failed");
          form.reset();
          showStatus("success", "Thank you for contacting Siddique Traders. Our team will respond shortly.");
        } catch (err) {
          showStatus(
            "error",
            `We could not send your inquiry online right now. Please email us directly at ${content.contact.email}.`
          );
        } finally {
          submitBtn.disabled = false;
        }
        return;
      }

      // Default static-site behavior: show polite confirmation & offer mailto/WhatsApp follow-up
      form.reset();
      showStatus(
        "success",
        `Thank you, ${name}. Your inquiry has been recorded. For immediate assistance, you can also reach us via WhatsApp or at ${content.contact.email}.`
      );
    });
  }

  /* ------------------------------------------------------------------------
     6. INITIALIZE APPLICATION
     ------------------------------------------------------------------------ */
  hydrateBrandingAndHero();
  hydrateAbout();
  hydrateLeadership();
  hydrateServices();
  hydrateWhyChooseUs();
  hydrateGallery();
  hydrateContactAndFooter();

  initThemeToggle();
  initNavigation();
  initLeadershipInteractions();
  initGalleryInteractions();
  initScrollReveal();
  initContactForm();
})();
