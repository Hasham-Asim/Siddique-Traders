/**
 * ==========================================================================
 * HASHAM ASIM — 9 POLISHED MICRO-INTERACTIONS ENGINE
 * 1. Search Expand       4. Toggle Squash      7. Velocity Tilt
 * 2. Skeleton Handoff    5. Origin-Aware Menu  8. Hold to Confirm
 * 3. Tab Pill Guide      6. Magnetic Button    9. Button to Progress
 * ==========================================================================
 */

(function () {
  "use strict";

  const reduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- 1. Search Expand (Live filter on Projects) ---
  function initSearchExpand() {
    const filterBar = document.querySelector("#projects .ha-filter-bar");
    const cards = Array.from(document.querySelectorAll("#projects .ha-project-card"));
    if (!filterBar || !cards.length) return;

    const wrap = document.createElement("div");
    wrap.className = "ha-search-wrap";
    wrap.innerHTML =
      `<div class="ha-search-expand" id="ha-project-search">` +
      `<button type="button" class="ha-search-trigger" aria-label="Search projects">` +
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>` +
      `</button>` +
      `<input type="search" class="ha-search-input" id="ha-project-search-input" placeholder="Search projects (e.g. Python, C++, Chess)..." aria-label="Search projects" />` +
      `</div>`;

    filterBar.parentNode.insertBefore(wrap, filterBar);

    const box = wrap.querySelector("#ha-project-search");
    const trigger = wrap.querySelector(".ha-search-trigger");
    const input = wrap.querySelector("#ha-project-search-input");

    trigger.addEventListener("click", () => {
      box.classList.add("is-open");
      input.focus();
    });

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      cards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.classList.toggle("is-hidden", Boolean(q) && !text.includes(q));
      });
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        input.value = "";
        input.dispatchEvent(new Event("input"));
        box.classList.remove("is-open");
        input.blur();
      }
    });

    input.addEventListener("blur", () => {
      if (!input.value.trim()) box.classList.remove("is-open");
    });
  }

  // --- 2. Skeleton Handoff (Smooth shimmer -> content fade) ---
  function initSkeletonHandoff() {
    const root = document.getElementById("ha-certs-root");
    if (!root || reduced) return;

    const realHtml = root.innerHTML;
    if (!realHtml.trim()) return;

    root.innerHTML =
      `<div class="ha-skeleton-grid" aria-hidden="true">` +
      `<div class="ha-skeleton-card"></div>` +
      `<div class="ha-skeleton-card"></div>` +
      `<div class="ha-skeleton-card"></div>` +
      `</div>`;

    window.setTimeout(() => {
      root.innerHTML = realHtml;
      root.classList.add("ha-handoff-fade");
    }, 340);
  }

  // --- 3. Tab Pill Guide ---
  function attachTabPill(bar) {
    if (!bar) return;
    const buttons = Array.from(bar.querySelectorAll(".ha-filter-btn"));
    if (!buttons.length) return;

    bar.classList.add("has-pill-guide");
    const pill = document.createElement("span");
    pill.className = "ha-tab-pill-guide";
    pill.setAttribute("aria-hidden", "true");
    bar.insertBefore(pill, bar.firstChild);

    function moveTo(btn) {
      if (!btn) return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.height = `${btn.offsetHeight}px`;
      pill.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
      pill.style.opacity = "1";
    }

    const active = bar.querySelector(".ha-filter-btn.is-active") || buttons[0];
    window.requestAnimationFrame(() => moveTo(active));

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".ha-filter-btn");
      if (btn) moveTo(btn);
    });

    window.addEventListener("resize", () => {
      const cur = bar.querySelector(".ha-filter-btn.is-active");
      if (cur) moveTo(cur);
    });
  }

  // --- 4. Toggle Squash ---
  function initToggleSquash() {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle || reduced) return;
    toggle.addEventListener("click", () => {
      toggle.classList.remove("is-squashing");
      void toggle.offsetWidth;
      toggle.classList.add("is-squashing");
    });
  }

  // --- 5. Origin-Aware Modal Trigger Origin ---
  function initOriginAwareModal() {
    const dialog = document.querySelector("#ha-cert-modal .ha-modal-dialog");
    if (!dialog) return;

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-cert-v2]");
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const ox = Math.round(((rect.left + rect.width / 2) / window.innerWidth) * 100);
      const oy = Math.round(((rect.top + rect.height / 2) / window.innerHeight) * 100);
      dialog.style.transformOrigin = `${ox}% ${oy}%`;
    });
  }

  // --- 6. Magnetic Button ---
  function initMagneticButtons() {
    if (reduced) return;
    const targets = document.querySelectorAll(".ha-hero-actions .btn-gold, .header-cta");
    targets.forEach((btn) => {
      btn.classList.add("ha-magnetic");
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // --- 7. Velocity Tilt ---
  function initVelocityTilt() {
    if (reduced) return;
    document.querySelectorAll(".ha-project-card, .ha-showcase-card").forEach((card) => {
      card.classList.add("ha-tilt-card");
      let lastX = 0;
      let lastY = 0;

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const vx = Math.max(-8, Math.min(8, (e.clientX - lastX) * 0.25));
        const vy = Math.max(-8, Math.min(8, (e.clientY - lastY) * 0.25));
        lastX = e.clientX;
        lastY = e.clientY;
        const rx = (-ny * 7 + vy * 0.4).toFixed(2);
        const ry = (nx * 9 + vx * 0.4).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // --- 8. Hold to Confirm (Contact Form Submit) ---
  function initHoldToConfirm() {
    const form = document.getElementById("ha-contact-form");
    const submitBtn = form?.querySelector('button[type="submit"]');
    if (!form || !submitBtn) return;

    const originalText = submitBtn.textContent.trim();
    submitBtn.classList.add("ha-hold-btn");
    submitBtn.innerHTML =
      `<span class="ha-hold-fill" aria-hidden="true"></span>` +
      `<span class="ha-hold-label">Hold to Confirm (${originalText})</span>`;

    let timer = null;
    let confirmed = false;

    function startHold(e) {
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      if (confirmed) return;
      submitBtn.classList.add("is-holding");
      timer = window.setTimeout(() => {
        confirmed = true;
        submitBtn.classList.remove("is-holding");
        submitBtn.classList.add("is-success");
        form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true }));
        window.setTimeout(() => {
          confirmed = false;
          submitBtn.classList.remove("is-success");
        }, 1200);
      }, 750);
    }

    function cancelHold() {
      window.clearTimeout(timer);
      submitBtn.classList.remove("is-holding");
    }

    submitBtn.addEventListener("pointerdown", startHold);
    submitBtn.addEventListener("pointerup", cancelHold);
    submitBtn.addEventListener("pointerleave", cancelHold);
    submitBtn.addEventListener("pointercancel", cancelHold);
    submitBtn.addEventListener("keydown", startHold);
    submitBtn.addEventListener("keyup", cancelHold);
    submitBtn.addEventListener("click", (e) => {
      if (!confirmed) e.preventDefault();
    });
  }

  // --- 9. Button to Progress (Download CV buttons) ---
  function initButtonToProgress() {
    document.querySelectorAll('a[download]').forEach((btn) => {
      btn.classList.add("ha-progress-btn");
      const bar = document.createElement("span");
      bar.className = "ha-btn-progress-bar";
      bar.setAttribute("aria-hidden", "true");
      btn.appendChild(bar);

      btn.addEventListener("click", () => {
        btn.classList.remove("is-progressing");
        void btn.offsetWidth;
        btn.classList.add("is-progressing");
        window.setTimeout(() => {
          btn.classList.remove("is-progressing");
          btn.classList.add("is-success");
          window.setTimeout(() => btn.classList.remove("is-success"), 1100);
        }, 900);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSearchExpand();
    initSkeletonHandoff();
    attachTabPill(document.querySelector("#projects .ha-filter-bar"));
    attachTabPill(document.getElementById("ha-certs-filter-bar"));
    initToggleSquash();
    initOriginAwareModal();
    initMagneticButtons();
    initVelocityTilt();
    initHoldToConfirm();
    initButtonToProgress();
  });
})();
