(() => {
  const CATEGORY_LABELS = {
    stage: "Sân khấu",
    booth: "Gian hàng",
  };

  const state = {
    filter: "all",
    layout: localStorage.getItem("portfolio-layout") || "masonry",
    filtered: [],
    currentIndex: -1,
    observer: null,
    columnCount: getColumnCount(),
  };

  const els = {
    gallery: document.getElementById("gallery-root"),
    galleryNote: document.getElementById("gallery-note"),
    filterTabs: Array.from(document.querySelectorAll(".filter-tab")),
    layoutBtns: Array.from(document.querySelectorAll(".layout-btn")),
    themeToggle: document.getElementById("theme-toggle"),
    heroFigure: document.getElementById("hero-figure"),
    lb: document.getElementById("lightbox"),
    lbImage: document.getElementById("lb-image"),
    lbCounter: document.getElementById("lb-counter"),
    lbTitle: document.getElementById("lb-title"),
    lbCategory: document.getElementById("lb-category"),
    lbMeta: document.getElementById("lb-meta"),
    lbDownload: document.getElementById("lb-download"),
    lbPrev: document.getElementById("lb-prev"),
    lbNext: document.getElementById("lb-next"),
  };

  function getColumnCount() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  }

  function applyConfig() {
    if (!window.SITE_CONFIG) return;
    const cfg = window.SITE_CONFIG;
    document.title = `${cfg.brand} — Photo Portfolio`;
    const setText = (id, val) => {
      const node = document.getElementById(id);
      if (node && val) node.textContent = val;
    };
    setText("site-brand", cfg.brand);
    setText("hero-eyebrow", cfg.eyebrow);
    setText("hero-subtitle", cfg.subtitle);
    setText("stat-camera", cfg.camera);
    setText("stat-date", cfg.date);
    setText("footer-copy", cfg.copyright);

    const contacts = document.getElementById("contact-links");
    if (contacts && Array.isArray(cfg.links)) {
      contacts.innerHTML = cfg.links
        .map(
          (l) => `
          <a href="${escapeAttr(l.href)}" ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ""} class="contact-link">
            <span>${escapeHtml(l.label)}</span>
            <span class="arrow">${escapeHtml(l.display)} ↗</span>
          </a>`
        )
        .join("");
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function updateCounts() {
    const all = PHOTOS.length;
    const featured = PHOTOS.filter((p) => p.featured).length;
    const stage = PHOTOS.filter((p) => p.category === "stage").length;
    const booth = PHOTOS.filter((p) => p.category === "booth").length;
    const map = { all, featured, stage, booth };
    Object.entries(map).forEach(([key, val]) => {
      const node = document.querySelector(`[data-count="${key}"]`);
      if (node) node.textContent = val;
    });
    const statTotal = document.getElementById("stat-total");
    if (statTotal) statTotal.textContent = String(all);
  }

  function getFilteredPhotos(filter) {
    if (filter === "featured") return PHOTOS.filter((p) => p.featured);
    if (filter === "stage") return PHOTOS.filter((p) => p.category === "stage");
    if (filter === "booth") return PHOTOS.filter((p) => p.category === "booth");
    return [...PHOTOS];
  }

  function createCard(photo, listIndex) {
    const figure = document.createElement("figure");
    figure.className = "photo-card";

    const num = String(listIndex + 1).padStart(2, "0");
    const catLabel = CATEGORY_LABELS[photo.category] || photo.category;
    const title = photo.title || photo.file.replace(/\.jpg$/i, "");

    figure.innerHTML = `
      <button type="button" class="photo-trigger" data-index="${listIndex}" aria-label="Mở ảnh ${escapeAttr(title)}">
        <div class="photo-frame" ${state.layout === "masonry" ? `style="aspect-ratio: ${photo.width} / ${photo.height};"` : ""}>
          <img
            src="images/thumb/${encodeURIComponent(photo.file)}"
            alt="${escapeAttr(title)} — ${escapeAttr(catLabel)}"
            width="${photo.width}"
            height="${photo.height}"
            loading="lazy"
            decoding="async"
          >
        </div>
        <div class="photo-caption">
          <span class="photo-caption-title">${escapeHtml(title)}</span>
          <span class="photo-caption-num">${num}</span>
        </div>
      </button>
    `;

    figure.querySelector(".photo-trigger").addEventListener("click", () => {
      openLightbox(listIndex);
    });

    return figure;
  }

  function observeCards(cards) {
    if (state.observer) state.observer.disconnect();
    if (!("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }
    state.observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "80px 0px", threshold: 0.04 }
    );
    cards.forEach((c) => state.observer.observe(c));
  }

  function renderGallery() {
    state.filtered = getFilteredPhotos(state.filter);
    els.gallery.dataset.layout = state.layout;
    els.gallery.innerHTML = "";

    const noteMap = {
      all: `Hiển thị toàn bộ ${state.filtered.length} ảnh. Nhấn vào từng ảnh để xem lớn.`,
      featured: `${state.filtered.length} khung hình nổi bật được tuyển chọn từ sân khấu và gian hàng.`,
      stage: `${state.filtered.length} khoảnh khắc live performance trên sân khấu đêm.`,
      booth: `${state.filtered.length} khoảnh khắc tự nhiên tại gian hàng RMIT SGS Music Club.`,
    };
    if (els.galleryNote) els.galleryNote.textContent = noteMap[state.filter] || "";

    const cards = [];

    if (state.layout === "masonry") {
      const colCount = getColumnCount();
      state.columnCount = colCount;
      const cols = Array.from({ length: colCount }, () => {
        const div = document.createElement("div");
        div.className = "masonry-col";
        els.gallery.appendChild(div);
        return { el: div, height: 0 };
      });

      // Distribute photos to shortest column to keep bottom edge balanced
      state.filtered.forEach((photo, idx) => {
        let shortest = cols[0];
        for (let i = 1; i < cols.length; i++) {
          if (cols[i].height < shortest.height) shortest = cols[i];
        }
        const card = createCard(photo, idx);
        shortest.el.appendChild(card);
        shortest.height += photo.height / photo.width + 0.12;
        cards.push(card);
      });
    } else {
      state.filtered.forEach((photo, idx) => {
        const card = createCard(photo, idx);
        els.gallery.appendChild(card);
        cards.push(card);
      });
    }

    observeCards(cards);
  }

  // Lightbox
  function openLightbox(index) {
    if (index < 0 || index >= state.filtered.length) return;
    state.currentIndex = index;
    updateLightbox();
    els.lb.classList.add("is-open");
    els.lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("lb-locked");
  }

  function closeLightbox() {
    els.lb.classList.remove("is-open");
    els.lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lb-locked");
  }

  function stepLightbox(delta) {
    if (!state.filtered.length) return;
    state.currentIndex = (state.currentIndex + delta + state.filtered.length) % state.filtered.length;
    updateLightbox();
  }

  function updateLightbox() {
    const photo = state.filtered[state.currentIndex];
    if (!photo) return;
    const total = state.filtered.length;
    const src = `images/full/${encodeURIComponent(photo.file)}`;
    const catLabel = CATEGORY_LABELS[photo.category] || photo.category;
    const title = photo.title || photo.file.replace(/\.jpg$/i, "");

    els.lbImage.classList.add("is-loading");
    const preloader = new Image();
    preloader.onload = () => {
      if (state.filtered[state.currentIndex] === photo) {
        els.lbImage.src = src;
        els.lbImage.alt = `${title} — ${catLabel}`;
        els.lbImage.classList.remove("is-loading");
      }
    };
    preloader.src = src;

    els.lbCounter.textContent = `${String(state.currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    els.lbTitle.textContent = title;
    els.lbCategory.textContent = catLabel;
    els.lbMeta.textContent = `${photo.file} · ${photo.width}×${photo.height}`;
    els.lbDownload.href = src;
    els.lbDownload.setAttribute("download", photo.file);

    // Preload neighbors for instant keyboard navigation
    [-1, 1].forEach((offset) => {
      const neighbor = state.filtered[(state.currentIndex + offset + total) % total];
      if (neighbor) {
        const img = new Image();
        img.src = `images/full/${encodeURIComponent(neighbor.file)}`;
      }
    });
  }

  // Theme
  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    const theme = saved === "dark" ? "dark" : "light";
    setTheme(theme);
    els.themeToggle?.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0f0f0e" : "#faf9f7");
  }

  // Bind events
  function bindEvents() {
    els.filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.filter;
        if (filter === state.filter) return;
        state.filter = filter;
        els.filterTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderGallery();
      });
    });

    els.layoutBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.layout === state.layout);
      btn.addEventListener("click", () => {
        const layout = btn.dataset.layout;
        if (layout === state.layout) return;
        state.layout = layout;
        localStorage.setItem("portfolio-layout", layout);
        els.layoutBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderGallery();
      });
    });

    // Hero opens IMG_1566 directly in lightbox
    if (els.heroFigure) {
      const openHero = () => {
        const heroFile = (window.SITE_CONFIG && window.SITE_CONFIG.heroFile) || "IMG_1566.jpg";
        let idx = state.filtered.findIndex((p) => p.file === heroFile);
        if (idx === -1) {
          state.filter = "all";
          els.filterTabs.forEach((t) => {
            const active = t.dataset.filter === "all";
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });
          renderGallery();
          idx = state.filtered.findIndex((p) => p.file === heroFile);
        }
        if (idx !== -1) openLightbox(idx);
      };
      els.heroFigure.addEventListener("click", openHero);
      els.heroFigure.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHero();
        }
      });
    }

    // Lightbox controls
    els.lb.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeLightbox));
    els.lbPrev.addEventListener("click", () => stepLightbox(-1));
    els.lbNext.addEventListener("click", () => stepLightbox(1));

    document.addEventListener("keydown", (e) => {
      if (!els.lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    // Touch swipe in lightbox
    let touchStartX = 0;
    els.lb.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
      },
      { passive: true }
    );
    els.lb.addEventListener(
      "touchend",
      (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 48) {
          stepLightbox(dx > 0 ? -1 : 1);
        }
      },
      { passive: true }
    );

    // Re-balance masonry on resize crossing breakpoints
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.layout === "masonry" && getColumnCount() !== state.columnCount) {
          renderGallery();
        }
      }, 180);
    });
  }

  // Boot
  applyConfig();
  initTheme();
  updateCounts();
  bindEvents();
  renderGallery();
})();
