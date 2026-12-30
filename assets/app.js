
/* AB SOFTWARE - Shared loader & UI helpers */
(function () {
  "use strict";

  const STORAGE_KEY = "ab_software_catalog_override_v1";

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getOverride() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && Array.isArray(parsed.programs) ? parsed : null;
    } catch {
      return null;
    }
  }

  async function loadCatalog(opts) {
    const ignoreOverride = opts && opts.ignoreOverride;

    if (!ignoreOverride) {
      const ov = getOverride();
      if (ov) return ov;
    }

    try {
      const res = await fetch("data/programs.json", {
        cache: "no-store"
      });
      if (res.ok) return await res.json();
    } catch {}

    if (window.AB_DEFAULT_CATALOG) {
      return window.AB_DEFAULT_CATALOG;
    }

    return {
      brand: { name: "AB SOFTWARE" },
      programs: []
    };
  }

  function saveOverride(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function clearOverride() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function renderIcon(p, cls) {
    const initials = (p.name || "AB")
      .split(/\s+/)
      .slice(0, 2)
      .map(w => w[0] || "")
      .join("")
      .toUpperCase();

    if (p.icon) {
      return `<div class="${cls}" style="background:${escapeHtml(p.accent || "#071B33")}"><img src="${escapeHtml(p.icon)}" alt="${escapeHtml(p.name)}"></div>`;
    }

    return `<div class="${cls}" style="background:linear-gradient(135deg, ${escapeHtml(p.accent || "#0B7A75")}, #071B33)">${escapeHtml(initials)}</div>`;
  }

  function isReadyLink(url) {
    return !!(url && /^https?:\/\//i.test(url.trim()));
  }

  function renderProgramCard(p) {
    const hasServer = isReadyLink(p.download_url);
    const hasClient = isReadyLink(p.client_download_url);

    return `
      <article class="card hoverable">
        <div class="prog-head">
          ${renderIcon(p, "prog-icon")}
          <div>
            <h3 class="prog-title">${escapeHtml(p.name)}</h3>
            <div class="prog-meta">
              <span class="badge">${escapeHtml(p.category || "برنامج")}</span>
              ${p.badge ? `<span class="badge badge-navy">${escapeHtml(p.badge)}</span>` : ""}
            </div>
          </div>
        </div>

        <p class="prog-summary">${escapeHtml(p.summary || "")}</p>

        <div class="prog-specs">
          <span>الإصدار: <strong>v${escapeHtml(p.version || "1.0")}</strong></span>
          <span>الحجم: <strong>${escapeHtml(p.size || "—")}</strong></span>
        </div>

        <div class="prog-actions">
          <a class="btn btn-navy btn-sm"
             href="program.html?id=${encodeURIComponent(p.id)}">
             التفاصيل
          </a>

          ${hasServer ? `
            <a class="btn btn-teal btn-sm"
               href="${escapeHtml(p.download_url)}">
               ↓ تحميل Server
            </a>` : ""}

          ${hasClient ? `
            <a class="btn btn-teal btn-sm"
               href="${escapeHtml(p.client_download_url)}">
               ↓ تحميل Client
            </a>` : ""}
        </div>

        ${p.id === "orthocare-dz" ? `
          <div class="prog-actions">
            <a class="btn btn-outline btn-sm"
               href="https://wa.me/213657643018"
               target="_blank" rel="noopener">
               طلب المساعدة عبر واتساب
            </a>
          </div>` : ""}
      </article>
    `;
  }

  function renderFooter(brand) {
    const el = document.getElementById("site-footer");
    if (!el || !brand) return;

    el.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4>${escapeHtml(brand.name)}</h4>
            <p style="margin:0;font-size:0.9rem;color:#B5C8DC;">
              ${escapeHtml(brand.tagline || "")}
            </p>
          </div>

          <div>
            <h4>روابط سريعة</h4>
            <a href="index.html">الصفحة الرئيسية</a>
            <a href="programs.html">قائمة البرامج</a>
            <a href="about.html">المطور والاتصال</a>
            <a href="admin.html">لوحة الإدارة (إضافة/تحديث)</a>
          </div>

          <div>
            <h4>التواصل المباشر</h4>
            <a href="https://wa.me/${escapeHtml(brand.whatsapp || "")}"
               target="_blank" rel="noopener">
               واتساب: ${escapeHtml(brand.phone || "")}
            </a>
            <a href="mailto:${escapeHtml(brand.email || "")}">
              ${escapeHtml(brand.email || "")}
            </a>
          </div>
        </div>

        <div class="footer-bottom">
          ${escapeHtml(brand.copyright || "© 2026 AB SOFTWARE")}
        </div>
      </div>
    `;
  }

  window.ABSite = {
    escapeHtml,
    loadCatalog,
    getOverride,
    saveOverride,
    clearOverride,
    renderIcon,
    isReadyLink,
    renderProgramCard,
    renderFooter
  };

})();
