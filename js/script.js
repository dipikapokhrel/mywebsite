/* ==========================================================================
   Dipika Pokhrel — Portfolio Shared JavaScript
   Pure Vanilla JS (no frameworks or external libraries)
   ========================================================================== */

(() => {
  "use strict";

  // Enable progressive-enhancement reveal styles only when JS runs
  document.documentElement.classList.add("js-ready");

  /**
   * Mobile Navigation Toggle
   */
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;

    const closeMenu = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when clicking a navigation link on mobile
    nav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside header
    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (!event.target.closest(".site-header")) {
        closeMenu();
      }
    });

    // Close menu on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /**
   * Active Page Navigation Indicator
   * Reinforces static aria-current="page" and handles "/" -> "index.html".
   */
  function initActiveNavLink() {
    const links = document.querySelectorAll(".site-nav .nav-link");
    if (!links.length) return;

    const pathSegments = window.location.pathname.split("/");
    const currentFile = (pathSegments.pop() || "index.html").toLowerCase();

    links.forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      const isActive = href === currentFile || (currentFile === "" && href === "index.html");

      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /**
   * Smooth Scrolling for Internal Section Anchors
   */
  function initSmoothScroll() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      anchor.addEventListener("click", (event) => {
        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    });
  }

  /**
   * Subtle Scroll Reveal Animations
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /**
   * Back-to-Top Floating Button
   */
  function initBackToTop() {
    const btn = document.querySelector(".back-to-top");
    if (!btn) return;

    const toggleVisibility = () => {
      btn.classList.toggle("is-visible", window.scrollY > 280);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener("click", () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /**
   * Friendly placeholder feedback for Download CV button before PDF is added
   */
  function initCvPlaceholderCheck() {
    const cvLink = document.querySelector("[data-cv-link]");
    const cvStatus = document.getElementById("cv-status");
    if (!cvLink || !cvStatus || !window.location.protocol.startsWith("http")) return;

    cvLink.addEventListener("click", async (event) => {
      event.preventDefault();
      const href = cvLink.getAttribute("href");

      try {
        const response = await fetch(href, { method: "HEAD" });
        if (response.ok) {
          const tempLink = document.createElement("a");
          tempLink.href = href;
          tempLink.download = "";
          document.body.appendChild(tempLink);
          tempLink.click();
          tempLink.remove();
          cvStatus.classList.remove("is-visible");
          cvStatus.textContent = "";
          return;
        }
      } catch {
        // Fall through to helpful notice
      }

      cvStatus.textContent =
        "No CV PDF is uploaded yet. Add your resume file at portfolio/assets/cv/dipika-pokhrel-cv.pdf to enable downloading.";
      cvStatus.classList.add("is-visible");
    });
  }

  /**
   * Keep Footer Copyright Year Up to Date
   */
  function initCurrentYear() {
    const currentYear = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = currentYear;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initActiveNavLink();
    initSmoothScroll();
    initScrollReveal();
    initBackToTop();
    initCvPlaceholderCheck();
    initCurrentYear();
  });
})();
