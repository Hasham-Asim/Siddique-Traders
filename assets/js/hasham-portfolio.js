/**
 * ==========================================================================
 * HASHAM ASIM — PERSONAL PORTFOLIO INTERACTIVITY
 * Handles:
 *   1. Project category filtering
 *   2. Certificate viewer modal (accessible, Escape-key close)
 *   3. CV download fallback toast until verified PDF is uploaded
 *   4. Contact form validation & mailto draft composer
 * ==========================================================================
 */

(function () {
  "use strict";

  const toastEl = document.getElementById("ha-toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3600);
  }

  // 1. Project Category Filtering
  const filterButtons = Array.from(document.querySelectorAll(".ha-filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".ha-project-card"));

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        projectCards.forEach((card) => {
          const category = card.getAttribute("data-category") || "";
          const show = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  // Expose helper for later modules
  window.HASHAM_PORTFOLIO_UI = { showToast };
})();
