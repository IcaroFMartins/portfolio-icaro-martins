/* Controles comuns do site: menu acessível, preferência de movimento reduzido e faixa de caracteres leve */
(function () {
  const root = document.documentElement;
  const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function getStoredMotion() {
    try {
      return window.localStorage.getItem("ifm_reduced_motion");
    } catch {
      return null;
    }
  }

  function isReducedMotion() {
    const stored = getStoredMotion();
    if (stored === "true") return true;
    if (stored === "false") return false;
    return mediaReduced.matches;
  }

  function applyMotionState() {
    const reduced = isReducedMotion();
    root.dataset.reducedMotion = reduced ? "true" : "false";
    document.querySelectorAll("[data-motion-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", reduced ? "true" : "false");
      btn.textContent = reduced ? "Movimento: reduzido" : "Movimento: ativo";
    });
    window.dispatchEvent(new CustomEvent("ifm:motionchange", { detail: { reduced } }));
  }

  window.IFM = {
    isReducedMotion,
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyMotionState();

    document.querySelectorAll("[data-motion-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = !isReducedMotion();
        try {
          window.localStorage.setItem("ifm_reduced_motion", next ? "true" : "false");
        } catch {
          /* Sem persistência disponível */
        }
        applyMotionState();
      });
    });

    if (typeof mediaReduced.addEventListener === "function") {
      mediaReduced.addEventListener("change", () => {
        if (getStoredMotion() === null) applyMotionState();
      });
    }

    const menuBtn = document.querySelector("[data-menu-toggle]");
    const mobileNav = document.querySelector("[data-mobile-nav]");
    if (menuBtn && mobileNav) {
      function setMenu(open) {
        mobileNav.classList.toggle("is-open", open);
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.textContent = open ? "Fechar" : "Menu";
      }

      menuBtn.addEventListener("click", () => {
        setMenu(!mobileNav.classList.contains("is-open"));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
          setMenu(false);
          menuBtn.focus();
        }
      });
    }

    const strip = document.querySelector("[data-ascii-footer]");
    if (strip) {
      const cols = 48;
      const rows = 3;
      const glyphs = ["·", ":", "-", "=", "+", "*", "#"];
      let pointerX = 0.5;
      let phase = 0;
      let timer = null;

      function renderStrip() {
        let out = "";
        for (let r = 0; r < rows; r++) {
          let line = "";
          for (let c = 0; c < cols; c++) {
            const norm = c / (cols - 1);
            const dist = Math.abs(norm - pointerX);
            const wave = Math.sin(c * 0.35 + phase + r * 0.9) * 0.5 + 0.5;
            const focus = Math.max(0, 1 - dist * 2.6);
            const idx = Math.min(
              glyphs.length - 1,
              Math.floor((wave * 0.5 + focus * 0.5) * glyphs.length)
            );
            line += glyphs[idx];
          }
          out += line + (r < rows - 1 ? "\n" : "");
        }
        strip.textContent = out;
      }

      function syncStrip() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        renderStrip();
        if (!isReducedMotion()) {
          timer = setInterval(() => {
            phase += 0.25;
            renderStrip();
          }, 180);
        }
      }

      strip.addEventListener("pointermove", (e) => {
        const rect = strip.getBoundingClientRect();
        if (rect.width > 0) {
          pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          renderStrip();
        }
      });

      window.addEventListener("ifm:motionchange", syncStrip);
      syncStrip();
    }
  });
})();
