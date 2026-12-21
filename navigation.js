(function () {
  "use strict";

  function initialiseNavigation() {
    const header = document.querySelector(".insights-header");
    const toggle = header && header.querySelector(".menu-toggle");
    const navigation = header && header.querySelector(".primary-navigation");
    if (!header || !toggle || !navigation) return;

    function setMenuOpen(open) {
      header.classList.toggle("menu-open", Boolean(open));
      toggle.setAttribute("aria-expanded", String(Boolean(open)));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    }

    function closeMenu(returnFocus) {
      const wasOpen = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(false);
      if (returnFocus && wasOpen && typeof toggle.focus === "function") {
        toggle.focus();
      }
    }

    setMenuOpen(false);

    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu(true);
    });

    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) closeMenu(false);
    });

    if (typeof window.matchMedia === "function") {
      const desktopQuery = window.matchMedia("(min-width: 901px)");
      const resetAtDesktop = function (event) {
        if (event.matches) closeMenu(false);
      };
      if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", resetAtDesktop);
      } else if (typeof desktopQuery.addListener === "function") {
        desktopQuery.addListener(resetAtDesktop);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseNavigation, { once: true });
  } else {
    initialiseNavigation();
  }
})();