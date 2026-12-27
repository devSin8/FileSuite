const $ = id => document.getElementById(id);
let toastTimer = null;

(function initUI() {
  // Theme toggle (shared across FileSuite pages via localStorage)
  const themeBtn = $("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("filesuite-theme", next); } catch (e) {}
    });
  }

  // Dropdown menus
  const groups = [...document.querySelectorAll(".nav-group")];
  const closeAllDropdowns = () => {
    groups.forEach(g => {
      g.classList.remove("is-open");
      const btn = g.querySelector(".nav-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  };

  groups.forEach(group => {
    const trigger = group.querySelector(".nav-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", e => {
      e.stopPropagation();
      const willOpen = !group.classList.contains("is-open");
      closeAllDropdowns();
      if (willOpen) {
        group.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".nav-group")) closeAllDropdowns();
  });

  // Mobile drawer
  const mobileBtn = $("mobileMenuBtn");
  const mobileDrawer = $("mobileDrawer");
  const closeMobileDrawer = () => {
    if (!mobileBtn || !mobileDrawer) return;
    mobileDrawer.hidden = true;
    mobileBtn.setAttribute("aria-expanded", "false");
    mobileBtn.setAttribute("aria-label", "Open menu");
  };

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
      mobileBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    mobileDrawer.addEventListener("click", e => {
      if (e.target.closest("a")) closeMobileDrawer();
    });
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeAllDropdowns();
      closeMobileDrawer();
    }
  });

  // Toast helper
  const showToast = msg => {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3800);
  };

  // Upcoming tool placeholder notifications
  document.addEventListener("click", e => {
    const toolLink = e.target.closest("[data-tool]");
    if (!toolLink) return;
    const name = toolLink.getAttribute("data-tool");
    closeAllDropdowns();
    closeMobileDrawer();

    showToast(`${name} is coming soon — PDF Analyzer and Merge PDF are live now.`);
    if (toolLink.classList.contains("tool-card") || toolLink.classList.contains("dropdown-item")) {
      e.preventDefault();
    }
  });

  // Combined category filter + live search
  const tabs = [...document.querySelectorAll(".filter-tab")];
  const cards = [...document.querySelectorAll("#toolsGrid .tool-card")];
  const searchInput = $("toolSearch");
  const searchEmpty = $("searchEmpty");
  let activeCategory = "all";

  const applyFilters = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visible = 0;

    cards.forEach(card => {
      const catMatch = activeCategory === "all" || card.dataset.category === activeCategory;
      const textMatch = !query || card.textContent.toLowerCase().includes(query) || (card.dataset.category || "").includes(query);
      const show = catMatch && textMatch;
      card.hidden = !show;
      if (show) visible++;
    });

    if (searchEmpty) searchEmpty.hidden = visible > 0;
  };

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.filter;
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }
})();
