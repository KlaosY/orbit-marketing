/* =====================================================
   ORBIT — interactions
   ===================================================== */

(() => {
  "use strict";

  // Mobile nav
  const toggle = document.querySelector(".menu-toggle");
  const header = document.querySelector(".site-header");
  if (toggle && header) {
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Active link
  const path = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  document.querySelectorAll(".site-nav a, .site-footer a").forEach((a) => {
    const href = a.getAttribute("href") ?? "";
    const target = href.replace(/\.html$/, "").replace(/\/$/, "");
    const current = path.replace(/\/$/, "");
    if (target && target === current && href !== "/") a.classList.add("is-active");
    if (path === "/" && (href === "/" || href === "/index.html")) a.classList.add("is-active");
  });

  /* Count-up animation
     Any element with [data-count] will tick up to its value on first viewport entry.
     Supports: number, prefix (+, $), suffix (%, x, M, K).
     Format: data-count="340" data-prefix="+" data-suffix="%"
                  or data-count="2.4" data-prefix="$" data-suffix="M"
  */
  const countTargets = document.querySelectorAll("[data-count]");
  if (countTargets.length && "IntersectionObserver" in window) {
    const animate = (el) => {
      const final = parseFloat(el.dataset.count ?? "0");
      const prefix = el.dataset.prefix ?? "";
      const suffix = el.dataset.suffix ?? "";
      const isFloat = String(el.dataset.count).includes(".");
      const duration = 1600;
      const start = performance.now();

      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        const current = final * eased;
        const display = isFloat ? current.toFixed(1) : Math.round(current).toLocaleString("en-US");
        el.textContent = `${prefix}${display}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    countTargets.forEach((el) => {
      el.textContent = `${el.dataset.prefix ?? ""}0${el.dataset.suffix ?? ""}`;
      observer.observe(el);
    });
  }

  // Form: success state
  const form = document.querySelector(".form-card form");
  const success = document.querySelector(".form-success");
  if (form && success) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.style.display = "none";
      success.removeAttribute("hidden");
    });
  }

  // Work filter chips (visual only)
  document.querySelectorAll(".work-filter .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".work-filter .chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
    });
  });

  // Faux clock for "now" / live booking spots indicator (optional flourish)
  const clock = document.getElementById("now");
  if (clock) {
    const tick = () => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      clock.textContent = `${hh}:${mm}`;
    };
    tick();
    setInterval(tick, 30_000);
  }
})();
