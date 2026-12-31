/**
 * ==========================================================================
 * SIDDIQUE TRADERS — SITE-WIDE LOW-KEY SCENE TYPE & 9 MICRO-INTERACTIONS
 * Applies cleanly to index.html and all team/*.html pages.
 * Automatically skips duplicate bindings on pages that load hasham-interactions.js.
 * ==========================================================================
 */

(function () {
  "use strict";

  const reduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isHashamPage = document.body.getAttribute("data-member-id") === "hasham-asim";

  // Type in the Scene: inject monumental low-key backdrop word into each hero
  function initSceneType() {
    const hero = document.querySelector(".hero, .ir-hero, .portfolio-hero, .ha-hero");
    if (!hero || hero.querySelector(".st-scene-type")) return;

    const label =
      document.body.getAttribute("data-member-id") === "sumbul-asim"
        ? "DIPLOMACY"
        : document.body.getAttribute("data-member-id") === "hasham-asim"
          ? "ARTIFICIAL"
          : "LEGACY";

    const span = document.createElement("span");
    span.className = "st-scene-type";
    span.setAttribute("aria-hidden", "true");
    span.textContent = label;
    hero.appendChild(span);
  }

  // 1. Search Expand (filters leadership/services/experience cards on non-Hasham pages)
  function initSearchExpand() {
    if (isHashamPage) return;
    const targetGrid = document.querySelector("#services .services-grid, #ir-experience-grid, #certifications .ha-certs-filter-bar");
    if (!targetGrid) return;

    const wrap = document.createElement("div");
    wrap.className = "st-search-wrap";
    wrap.innerHTML =
      `<div class="st-search-expand">` +
      `<button type="button" class="st-search-trigger" aria-label="Search items">` +
      `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>` +
      `</button>` +
      `<input type="search" class="st-search-input" placeholder="Search..." aria-label="Search section" />` +
      `</div>`;

    targetGrid.parentNode.insertBefore(wrap, targetGrid);
    const box = wrap.querySelector(".st-search-expand");
    const trigger = wrap.querySelector(".st-search-trigger");
    const input = wrap.querySelector(".st-search-input");

    trigger.addEventListener("click", () => {
      box.classList.add("is-open");
      input.focus();
    });

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      Array.from(targetGrid.children).forEach((el) => {
        el.style.display = !q || el.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });

    input.addEventListener("blur", () => {
      if (!input.value.trim()) box.classList.remove("is-open");
    });
  }

  // 2. Skeleton Handoff (subtle entrance fade for main sections)
  function initSkeletonHandoff() {
    if (reduced || isHashamPage) return;
    document.querySelectorAll(".service-card, .leader-card, .ir-exp-card, .ir-award-card").forEach((el, idx) => {
      el.classList.add("st-skeleton-pulse");
      el.style.animationDelay = `${Math.min(idx * 40, 280)}ms`;
    });
  }

  // 3. Tab Pill Guide (for nav / cert filter bars on non-Hasham pages)
  function initTabPillGuide() {
    if (isHashamPage) return;
    const bar = document.getElementById("ha-certs-filter-bar");
    if (!bar) return;
    const buttons = Array.from(bar.querySelectorAll(".ha-filter-btn"));
    if (!buttons.length) return;
    bar.classList.add("has-pill-guide");
    const pill = document.createElement("span");
    pill.className = "ha-tab-pill-guide";
    pill.setAttribute("aria-hidden", "true");
    bar.insertBefore(pill, bar.firstChild);

    const move = (btn) => {
      if (!btn) return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.height = `${btn.offsetHeight}px`;
      pill.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
      pill.style.opacity = "1";
    };
    window.requestAnimationFrame(() => move(bar.querySelector(".is-active") || buttons[0]));
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".ha-filter-btn");
      if (btn) move(btn);
    });
  }

  // 4. Toggle Squash (all pages except Hasham where already bound)
  function initToggleSquash() {
    if (isHashamPage || reduced) return;
    const toggle = document.getElementById("theme-toggle");
    toggle?.addEventListener("click", () => {
      toggle.classList.remove("is-squashing");
      void toggle.offsetWidth;
      toggle.classList.add("is-squashing");
    });
  }

  // 5. Origin-Aware Menu (all pages)
  function initOriginAwareMenus() {
    const dialog = document.querySelector("#ha-cert-modal .ha-modal-dialog");
    if (!dialog || isHashamPage) return;
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-cert-v2]");
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      dialog.style.transformOrigin = `${Math.round(((rect.left + rect.width / 2) / window.innerWidth) * 100)}% ${Math.round(((rect.top + rect.height / 2) / window.innerHeight) * 100)}%`;
    });
  }

  // 6. Magnetic Buttons (all pages)
  function initMagneticButtons() {
    if (reduced || isHashamPage) return;
    document.querySelectorAll(".btn-gold, .header-cta").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.2;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.2;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // 7. Velocity Tilt (all pages)
  function initVelocityTilt() {
    if (reduced || isHashamPage) return;
    document.querySelectorAll(".service-card, .leader-card, .ir-exp-card, .ha-cert-card-v2").forEach((card) => {
      let lx = 0;
      let ly = 0;
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        const vx = Math.max(-6, Math.min(6, (e.clientX - lx) * 0.2));
        const vy = Math.max(-6, Math.min(6, (e.clientY - ly) * 0.2));
        lx = e.clientX;
        ly = e.clientY;
        card.style.transform = `perspective(900px) rotateX(${(-ny * 6 + vy * 0.35).toFixed(2)}deg) rotateY(${(nx * 8 + vx * 0.35).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 8. Hold to Confirm (contact forms on non-Hasham pages)
  function initHoldToConfirm() {
    if (isHashamPage) return;
    document.querySelectorAll('form button[type="submit"]').forEach((btn) => {
      const form = btn.closest("form");
      if (!form) return;
      btn.classList.add("st-hold-btn");
      const fill = document.createElement("span");
      fill.className = "st-hold-fill";
      fill.setAttribute("aria-hidden", "true");
      btn.insertBefore(fill, btn.firstChild);

      let t = null;
      let ok = false;
      const start = () => {
        if (ok) return;
        btn.classList.add("is-holding");
        t = window.setTimeout(() => {
          ok = true;
          btn.classList.remove("is-holding");
          form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true }));
          window.setTimeout(() => { ok = false; }, 1000);
        }, 700);
      };
      const stop = () => {
        window.clearTimeout(t);
        btn.classList.remove("is-holding");
      };
      btn.addEventListener("pointerdown", start);
      btn.addEventListener("pointerup", stop);
      btn.addEventListener("pointerleave", stop);
      btn.addEventListener("click", (e) => {
        if (!ok) e.preventDefault();
      });
    });
  }

  // 9. Button to Progress (download links on non-Hasham pages)
  function initButtonToProgress() {
    if (isHashamPage) return;
    document.querySelectorAll("a[download]").forEach((btn) => {
      btn.classList.add("st-progress-btn");
      const bar = document.createElement("span");
      bar.className = "st-progress-bar";
      bar.setAttribute("aria-hidden", "true");
      btn.appendChild(bar);
      btn.addEventListener("click", () => {
        btn.classList.remove("is-progressing");
        void btn.offsetWidth;
        btn.classList.add("is-progressing");
        window.setTimeout(() => btn.classList.remove("is-progressing"), 900);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSceneType();
    initSearchExpand();
    initSkeletonHandoff();
    initTabPillGuide();
    initToggleSquash();
    initOriginAwareMenus();
    initMagneticButtons();
    initVelocityTilt();
    initHoldToConfirm();
    initButtonToProgress();
  });
})();
