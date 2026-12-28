document.addEventListener("DOMContentLoaded", () => {
  const config = window.PORTFOLIO_CONFIG || {};

  // 1. Hydrate configurable profile photo & optional CV PDF button
  hydrateProfile(config.profile || {});

  // 2. Render projects & videos from config.js
  const projectsGrid = document.getElementById("projects-grid");
  const videosGrid = document.getElementById("videos-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const allProjects = Array.isArray(config.projects) ? config.projects : [];
  const allVideos = Array.isArray(config.videos) ? config.videos : [];

  renderProjects(projectsGrid, allProjects, "all");
  renderVideos(videosGrid, allVideos);

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      const filter = btn.dataset.filter || "all";
      renderProjects(projectsGrid, allProjects, filter);
      observeRevealElements(projectsGrid.querySelectorAll(".reveal"));
      refreshIcons();
    });
  });

  // 3. Mobile navigation drawer
  setupMobileNav();

  // 4. Back to top button
  setupBackToTop();

  // 5. Scroll reveal animations (respects prefers-reduced-motion)
  setupScrollReveal();

  // 6. Automatic copyright year
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 7. Cursor spotlight & electric click spark
  setupCursorEffects();

  // 8. Initialize Lucide icons
  refreshIcons();
});

function hydrateProfile(profile) {
  const photoEl = document.getElementById("profile-photo");
  const placeholderEl = document.getElementById("profile-placeholder");
  if (photoEl && placeholderEl && profile.profilePhotoUrl) {
    photoEl.src = profile.profilePhotoUrl;
    photoEl.hidden = false;
    placeholderEl.hidden = true;
    photoEl.addEventListener("error", () => {
      photoEl.hidden = true;
      placeholderEl.hidden = false;
    });
  }

  const cvBtn = document.getElementById("cv-download-btn");
  if (cvBtn && profile.cvPdfUrl) {
    cvBtn.href = profile.cvPdfUrl;
    cvBtn.hidden = false;
  }
}

function renderProjects(container, projects, filter) {
  if (!container) return;

  const filtered = filter === "all"
    ? projects
    : projects.filter((item) => item.category === filter);

  if (filtered.length === 0) {
    container.innerHTML = `<p class="section-intro">Tidak ada proyek pada kategori ini.</p>`;
    return;
  }

  container.innerHTML = filtered.map((project) => {
    const isFeatured = Boolean(project.featured) && filter === "all";
    const cardClass = isFeatured ? "project-card project-card--featured" : "project-card";

    const mediaMarkup = project.image
      ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" width="640" height="400" loading="lazy">`
      : `<div class="project-preview-fallback">
           <div class="preview-topbar">
             <span>PROJECT ${escapeHtml(project.number)}</span>
             <span>${escapeHtml(project.badge)}</span>
           </div>
           <div>
             <p class="preview-title">${escapeHtml(project.previewLabel || project.title)}</p>
             <p class="preview-meta">${escapeHtml(project.previewMeta || "")}</p>
           </div>
         </div>`;

    const techMarkup = (project.tech || [])
      .map((tag) => `<li>${escapeHtml(tag)}</li>`)
      .join("");

    const actionsMarkup = project.liveUrl
      ? `<div class="project-actions">
           <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
             <span>${escapeHtml(project.liveLabel || "LIHAT PROYEK")}</span>
             <i data-lucide="external-link" aria-hidden="true"></i>
           </a>
           ${project.repoUrl ? `
             <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
               <i data-lucide="github" aria-hidden="true"></i>
               <span>Repositori GitHub</span>
             </a>` : ""}
         </div>`
      : `<div class="project-actions">
           <span class="exploration-note">
             <i data-lucide="compass" aria-hidden="true"></i>
             <span>Eksplorasi Proyek (Belum Ada Demo Publik)</span>
           </span>
         </div>`;

    return `
      <article class="${cardClass} reveal">
        <div class="project-media">
          ${mediaMarkup}
        </div>
        <div class="project-body">
          <div>
            <div class="project-meta-top">
              <span class="project-num">PROYEK ${escapeHtml(project.number)}</span>
              <span class="project-status">${escapeHtml(project.badge)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-desc">${escapeHtml(project.description)}</p>
            <ul class="project-tech">${techMarkup}</ul>
          </div>
          ${actionsMarkup}
        </div>
      </article>
    `;
  }).join("");
}

function renderVideos(container, videos) {
  if (!container) return;

  if (!videos.length) {
    container.innerHTML = `<p class="section-intro">Belum ada video yang ditambahkan.</p>`;
    return;
  }

  container.innerHTML = videos.map((video) => {
    const tagsMarkup = (video.tags || [])
      .map((tag) => `<li>${escapeHtml(tag)}</li>`)
      .join("");

    return `
      <article class="video-card reveal">
        <div class="video-player-wrap">
          <video controls preload="metadata" playsinline width="640" height="360">
            <source src="${escapeHtml(video.videoUrl)}" type="video/mp4">
            Browser Anda tidak mendukung pemutaran video HTML5.
          </video>
        </div>
        <div class="video-body">
          <div class="project-meta-top">
            <span class="project-num">VIDEO ${escapeHtml(video.number)}</span>
            <span class="project-status">${escapeHtml(video.badge)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(video.title)}</h3>
          <p class="project-desc">${escapeHtml(video.description)}</p>
          <ul class="project-tech">${tagsMarkup}</ul>
        </div>
      </article>
    `;
  }).join("");
}

function setupMobileNav() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav-drawer");
  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    drawer.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Buka menu navigasi");
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    drawer.hidden = isExpanded;
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    toggleBtn.setAttribute("aria-label", isExpanded ? "Buka menu navigasi" : "Tutup menu navigasi");
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      closeDrawer();
      toggleBtn.focus();
    }
  });
}

function setupBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  const toggleVisibility = () => {
    btn.hidden = window.scrollY < 480;
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

let revealObserver = null;

function setupScrollReveal() {
  const autoTargets = document.querySelectorAll(
    ".hero-content > *, .hero-profile-card, .about-narrative p, .character-list li, .education-pillars li, .contact-detail-item"
  );
  autoTargets.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
  });

  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
  );

  observeRevealElements(items);
}

function observeRevealElements(elements) {
  if (!elements || !elements.length) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !revealObserver) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  elements.forEach((el, index) => {
    if (!el.style.getPropertyValue("--reveal-delay")) {
      el.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    }
    revealObserver.observe(el);
  });
}

function setupCursorEffects() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reducedMotion || !finePointer) return;

  const spotlight = document.createElement("div");
  spotlight.className = "cursor-spotlight";
  spotlight.setAttribute("aria-hidden", "true");
  document.body.appendChild(spotlight);

  let rafPending = false;
  let lastX = -999;
  let lastY = -999;

  document.addEventListener("pointermove", (event) => {
    lastX = event.clientX;
    lastY = event.clientY;
    if (!spotlight.classList.contains("is-active")) {
      spotlight.classList.add("is-active");
    }
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(() => {
        spotlight.style.setProperty("--cursor-x", `${lastX}px`);
        spotlight.style.setProperty("--cursor-y", `${lastY}px`);
        rafPending = false;
      });
    }
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    spotlight.classList.remove("is-active");
  });

  document.addEventListener("pointerdown", (event) => {
    spawnElectricBurst(event.clientX, event.clientY);
  }, { passive: true });
}

function spawnElectricBurst(x, y) {
  const burst = document.createElement("div");
  burst.className = "electric-click-burst";
  burst.setAttribute("aria-hidden", "true");
  burst.style.left = `${x}px`;
  burst.style.top = `${y}px`;

  const angleOffset = Math.floor(Math.random() * 45);
  burst.innerHTML = `
    <span class="electric-click-ring"></span>
    <svg class="electric-click-svg" viewBox="0 0 96 96" style="transform: rotate(${angleOffset}deg)">
      <path d="M48 44 L44 26 L51 23 L46 6" fill="none" stroke="#93C5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 48 L69 42 L72 48 L88 43" fill="none" stroke="#60A5FA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M48 52 L53 69 L46 73 L51 89" fill="none" stroke="#93C5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 48 L27 54 L24 47 L8 52" fill="none" stroke="#60A5FA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 44 L31 32 L36 28 L23 16" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 52 L65 65 L60 69 L73 81" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  document.body.appendChild(burst);
  window.setTimeout(() => {
    burst.remove();
  }, 480);
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
