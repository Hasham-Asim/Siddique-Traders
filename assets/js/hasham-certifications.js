/**
 * ==========================================================================
 * HASHAM ASIM — REUSABLE CERTIFICATIONS RENDERER & VIEWER
 * Reads centralized data from window.HASHAM_CERTIFICATIONS.
 * - Renders only categories containing at least 1 certificate.
 * - Never invents dates, credential IDs, or fake verification URLs.
 * - Supports PDF and image certificate previews in an accessible modal.
 * ==========================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_CERTIFICATIONS || window.HASHAM_CERTIFICATIONS;
  const root = document.getElementById("ha-certs-root");
  const filterBar = document.getElementById("ha-certs-filter-bar");
  const countBadge = document.getElementById("ha-certs-count-badge");
  if (!data || !Array.isArray(data.items) || !root) return;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeExternalUrl(url) {
    return typeof url === "string" && /^https:\/\//i.test(url.trim());
  }

  function getMonogram(org) {
    const words = String(org || "CT")
      .replace(/[^A-Za-z0-9\s]/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return (words.slice(0, 2).map((w) => w[0]).join("") || "CT").toUpperCase();
  }

  function renderCertificateCard(cert) {
    const hasFile = Boolean(cert.certificateFile && cert.certificateFile.trim());
    const hasUrl = isSafeExternalUrl(cert.credentialUrl);
    const hasDate = Boolean(cert.issueDate && cert.issueDate.trim());
    const hasId = Boolean(cert.credentialId && cert.credentialId.trim());
    const hasThumb = Boolean(cert.thumbnail && cert.thumbnail.trim());
    const monogram = escapeHtml(cert.orgMonogram || getMonogram(cert.organization));

    const skillsHtml = Array.isArray(cert.skills) && cert.skills.length
      ? `<div class="ha-chip-row">${cert.skills.map((s) => `<span class="ha-chip">${escapeHtml(s)}</span>`).join("")}</div>`
      : "";

    const metaRows = [];
    if (hasDate) {
      metaRows.push(`<span><strong>Issued:</strong> ${escapeHtml(cert.issueDate)}</span>`);
    }
    if (hasId) {
      metaRows.push(`<span><strong>Credential ID:</strong> ${escapeHtml(cert.credentialId)}</span>`);
    }

    const verifyBtn = hasUrl
      ? `<a class="btn btn-sm" style="border: 1px solid var(--border-strong); color: var(--text-primary);" href="${escapeHtml(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer">Verify Credential</a>`
      : "";

    return `
      <article class="ha-cert-card-v2 reveal is-visible">
        <div
          class="ha-cert-thumb ${hasThumb ? "has-image" : ""}"
          ${hasThumb ? `role="button" tabindex="0" aria-label="View ${escapeHtml(cert.title)} certificate" data-open-cert-v2 data-cert-title="${escapeHtml(cert.title)}" data-cert-issuer="${escapeHtml(cert.organization)}" data-cert-date="${escapeHtml(cert.issueDate || "")}" data-cert-id="${escapeHtml(cert.credentialId || "")}" data-cert-url="${escapeHtml(hasUrl ? cert.credentialUrl : "")}" data-cert-file="${escapeHtml(cert.certificateFile || "")}"` : ""}
        >
          ${hasThumb ? `<img src="${escapeHtml(cert.thumbnail)}" alt="${escapeHtml(cert.title)} certificate thumbnail" loading="lazy" />` : `<span class="ha-cert-org-mark" aria-hidden="true">${monogram}</span>`}
        </div>
        <div class="ha-cert-body">
          <div class="ha-cert-meta-top">
            <span class="ha-cert-issuer">${escapeHtml(cert.organization)}</span>
            <span class="ha-cert-status-pill">${hasFile ? "File Available" : "Pending Upload"}</span>
          </div>
          <h4>${escapeHtml(cert.title)}</h4>
          ${metaRows.length ? `<div class="ha-cert-meta">${metaRows.join("")}</div>` : ""}
          ${skillsHtml}
          <div class="ha-cert-btn-row">
            <button
              type="button"
              class="btn btn-gold btn-sm"
              data-open-cert-v2
              data-cert-title="${escapeHtml(cert.title)}"
              data-cert-issuer="${escapeHtml(cert.organization)}"
              data-cert-date="${escapeHtml(cert.issueDate || "")}"
              data-cert-id="${escapeHtml(cert.credentialId || "")}"
              data-cert-url="${escapeHtml(hasUrl ? cert.credentialUrl : "")}"
              data-cert-file="${escapeHtml(cert.certificateFile || "")}"
            >
              View Certificate
            </button>
            ${verifyBtn}
          </div>
        </div>
      </article>`;
  }

  // Group items strictly into non-empty categories
  const grouped = (data.categories || [])
    .map((cat) => ({
      ...cat,
      certs: data.items.filter((item) => item.category === cat.id)
    }))
    .filter((g) => g.certs.length > 0);

  const totalCount = data.items.length;
  if (countBadge) {
    countBadge.textContent = `${totalCount} ${totalCount === 1 ? "Certificate" : "Certificates"}`;
  }

  if (filterBar) {
    const allBtn = `<button type="button" class="ha-filter-btn is-active" data-cert-filter="all" aria-pressed="true">All (${totalCount})</button>`;
    const catBtns = grouped
      .map(
        (g) =>
          `<button type="button" class="ha-filter-btn" data-cert-filter="${escapeHtml(g.id)}" aria-pressed="false">${escapeHtml(g.label)} (${g.certs.length})</button>`
      )
      .join("");
    filterBar.innerHTML = allBtn + catBtns;
  }

  root.innerHTML = grouped
    .map(
      (g) => `
      <div class="ha-cert-group" data-cert-group="${escapeHtml(g.id)}">
        <div class="ha-cert-group-head">
          <h3>${escapeHtml(g.label)}</h3>
          <span class="ha-cert-group-count">${g.certs.length}</span>
        </div>
        <div class="ha-certs-grid">
          ${g.certs.map(renderCertificateCard).join("")}
        </div>
      </div>`
    )
    .join("");

  // Category filter interaction
  if (filterBar) {
    const filterButtons = Array.from(filterBar.querySelectorAll("[data-cert-filter]"));
    const groups = Array.from(root.querySelectorAll(".ha-cert-group"));

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-cert-filter") || "all";
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        groups.forEach((group) => {
          const match = selected === "all" || group.getAttribute("data-cert-group") === selected;
          group.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  // Accessible PDF / Image Certificate Modal
  const modal = document.getElementById("ha-cert-modal");
  const dialog = modal?.querySelector(".ha-modal-dialog");
  const modalTitle = document.getElementById("ha-cert-modal-title");
  const modalMeta = document.getElementById("ha-cert-modal-meta");
  const modalPreview = document.getElementById("ha-cert-modal-preview");
  const closeBtn = document.getElementById("ha-cert-modal-close");
  let lastTrigger = null;

  function openModal(btn) {
    if (!modal || !modalTitle || !modalMeta || !modalPreview) return;
    lastTrigger = btn;
    if (dialog) dialog.classList.add("ha-cert-modal-wide");

    const title = btn.getAttribute("data-cert-title") || "Certificate";
    const issuer = btn.getAttribute("data-cert-issuer") || "";
    const date = btn.getAttribute("data-cert-date") || "";
    const id = btn.getAttribute("data-cert-id") || "";
    const url = btn.getAttribute("data-cert-url") || "";
    const file = btn.getAttribute("data-cert-file") || "";

    modalTitle.textContent = title;

    const metaParts = [];
    if (issuer) metaParts.push(`<p><strong>Issuing Organization:</strong> ${escapeHtml(issuer)}</p>`);
    if (date) metaParts.push(`<p><strong>Issue Date:</strong> ${escapeHtml(date)}</p>`);
    if (id) metaParts.push(`<p><strong>Credential ID:</strong> ${escapeHtml(id)}</p>`);
    modalMeta.innerHTML = metaParts.join("");

    let previewHtml = "";
    if (file) {
      const lower = file.toLowerCase();
      if (lower.endsWith(".pdf")) {
        previewHtml =
          `<iframe class="ha-cert-iframe" src="${escapeHtml(file)}" title="${escapeHtml(title)} PDF"></iframe>` +
          `<div style="margin-top: 1rem; display: flex; flex-wrap: wrap; gap: 0.65rem; justify-content: center;">` +
          `<a class="btn btn-gold btn-sm" href="${escapeHtml(file)}" target="_blank" rel="noopener noreferrer">Open Full-Size PDF</a>` +
          (isSafeExternalUrl(url) ? `<a class="btn btn-sm" style="border: 1px solid var(--border-strong); color: var(--text-primary);" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Verify Credential</a>` : "") +
          `</div>`;
      } else {
        previewHtml =
          `<div class="ha-zoom-bar" role="group" aria-label="Image zoom controls">` +
          `<button type="button" class="btn btn-sm" style="border: 1px solid var(--border-strong); color: var(--text-primary);" data-zoom-out aria-label="Zoom out">−</button>` +
          `<button type="button" class="btn btn-sm" style="border: 1px solid var(--border-strong); color: var(--text-primary);" data-zoom-reset>100%</button>` +
          `<button type="button" class="btn btn-sm" style="border: 1px solid var(--border-strong); color: var(--text-primary);" data-zoom-in aria-label="Zoom in">+</button>` +
          `</div>` +
          `<div class="ha-zoom-viewport"><img class="ha-cert-full-img" id="ha-zoom-img" src="${escapeHtml(file)}" alt="${escapeHtml(title)} certificate" /></div>` +
          `<div style="margin-top: 1rem; display: flex; flex-wrap: wrap; gap: 0.65rem; justify-content: center;">` +
          `<a class="btn btn-gold btn-sm" href="${escapeHtml(file)}" target="_blank" rel="noopener noreferrer">Open Full-Size Image</a>` +
          (isSafeExternalUrl(url) ? `<a class="btn btn-sm" style="border: 1px solid var(--border-strong); color: var(--text-primary);" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Verify Credential</a>` : "") +
          `</div>`;
      }
    } else {
      previewHtml =
        `<p>Certificate document has not been uploaded yet.</p>` +
        `<p>Add the verified PDF or image file under <code>assets/docs/</code> and update <code>certificateFile</code> in <code>data/hasham-certifications.js</code> to enable direct viewing.</p>` +
        (isSafeExternalUrl(url) ? `<div style="margin-top: 1rem;"><a class="btn btn-gold btn-sm" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Verify Credential</a></div>` : "");
    }

    modalPreview.innerHTML = previewHtml;
    modal.hidden = false;
    closeBtn?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    lastTrigger?.focus();
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-cert-v2]");
    if (trigger) {
      openModal(trigger);
      return;
    }

    const zoomImg = document.getElementById("ha-zoom-img");
    if (!zoomImg) return;
    const current = Number(zoomImg.getAttribute("data-zoom") || "1");
    const resetBtn = modal?.querySelector("[data-zoom-reset]");

    if (e.target.closest("[data-zoom-in]")) {
      const next = Math.min(2.5, +(current + 0.25).toFixed(2));
      zoomImg.setAttribute("data-zoom", String(next));
      zoomImg.style.transform = `scale(${next})`;
      if (resetBtn) resetBtn.textContent = `${Math.round(next * 100)}%`;
    } else if (e.target.closest("[data-zoom-out]")) {
      const next = Math.max(0.75, +(current - 0.25).toFixed(2));
      zoomImg.setAttribute("data-zoom", String(next));
      zoomImg.style.transform = `scale(${next})`;
      if (resetBtn) resetBtn.textContent = `${Math.round(next * 100)}%`;
    } else if (e.target.closest("[data-zoom-reset]")) {
      zoomImg.setAttribute("data-zoom", "1");
      zoomImg.style.transform = "scale(1)";
      if (resetBtn) resetBtn.textContent = "100%";
    }
  });

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });
})();
