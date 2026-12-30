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

// 2. Certificate Viewer Modal & CV Download Handler
(function () {
  "use strict";

  const showToast = (msg) => window.HASHAM_PORTFOLIO_UI?.showToast(msg);
  const modal = document.getElementById("ha-cert-modal");
  const modalTitle = document.getElementById("ha-cert-modal-title");
  const modalMeta = document.getElementById("ha-cert-modal-meta");
  const modalPreview = document.getElementById("ha-cert-modal-preview");
  const closeBtn = document.getElementById("ha-cert-modal-close");
  let lastTrigger = null;

  function openCertModal(btn) {
    if (!modal || !modalTitle || !modalMeta || !modalPreview) return;
    lastTrigger = btn;
    const title = btn.getAttribute("data-cert-title") || "Certificate";
    const issuer = btn.getAttribute("data-cert-issuer") || "Pending verification";
    const date = btn.getAttribute("data-cert-date") || "Date to be added";
    const id = btn.getAttribute("data-cert-id") || "Not provided yet";
    const file = btn.getAttribute("data-cert-file") || "";

    modalTitle.textContent = title;
    modalMeta.innerHTML =
      `<p><strong>Issuer:</strong> ${escapeText(issuer)}</p>` +
      `<p><strong>Issue Date:</strong> ${escapeText(date)}</p>` +
      `<p><strong>Credential ID:</strong> ${escapeText(id)}</p>`;

    if (file) {
      modalPreview.innerHTML =
        `<p>Verified certificate file linked.</p>` +
        `<a class="btn btn-gold btn-sm" href="${escapeText(file)}" target="_blank" rel="noopener noreferrer">Open Certificate File</a>`;
    } else {
      modalPreview.innerHTML =
        `<p>No certificate file has been uploaded yet. Place the verified PDF or image in <code>assets/docs/</code> and set <code>data-cert-file</code> on this card to enable direct preview and download.</p>`;
    }

    modal.hidden = false;
    closeBtn?.focus();
  }

  function closeCertModal() {
    if (!modal) return;
    modal.hidden = true;
    lastTrigger?.focus();
  }

  function escapeText(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.querySelectorAll("[data-open-cert]").forEach((btn) => {
    btn.addEventListener("click", () => openCertModal(btn));
  });

  closeBtn?.addEventListener("click", closeCertModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeCertModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeCertModal();
  });

  // CV Download buttons (graceful notice until assets/docs/CV-Hasham-Asim.pdf is added)
  document.querySelectorAll("[data-cv-trigger]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const href = btn.getAttribute("data-cv-file");
      if (!href) {
        e.preventDefault();
        showToast("CV PDF not uploaded yet — add assets/docs/CV-Hasham-Asim.pdf to enable download.");
      }
    });
  });
})();

// 3. Contact Form Validation & mailto Draft Composer
(function () {
  "use strict";

  const form = document.getElementById("ha-contact-form");
  const statusEl = document.getElementById("ha-form-status");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (form.querySelector("#ha-name")?.value || "").trim();
    const email = (form.querySelector("#ha-email")?.value || "").trim();
    const subject = (form.querySelector("#ha-subject")?.value || "").trim() || "Internship / Collaboration Inquiry";
    const message = (form.querySelector("#ha-message")?.value || "").trim();

    if (!name || !email || !message) {
      if (statusEl) statusEl.textContent = "Please fill in your name, email address, and message.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (statusEl) statusEl.textContent = "Please enter a valid email address.";
      return;
    }

    const body = `Hi Hasham,\n\n${message}\n\n— ${name}\n${email}`;
    const mailtoUrl =
      `mailto:hashamasim62@gmail.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    if (statusEl) {
      statusEl.textContent = "Opening your email client with a pre-filled draft to hashamasim62@gmail.com...";
    }
    window.HASHAM_PORTFOLIO_UI?.showToast("Opening email draft to Hasham Asim...");
    window.location.href = mailtoUrl;
  });
})();
