"use strict";

(() => {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

  function readSavedTheme() {
    try {
      const savedTheme = window.localStorage.getItem("danek-apps-theme");
      return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
    } catch {
      return null;
    }
  }

  function setTheme(theme, persist = false) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    if (themeColor) {
      themeColor.setAttribute("content", theme === "dark" ? "#101513" : "#f4f7f6");
    }

    const lightButton = document.getElementById("lightTheme");
    const darkButton = document.getElementById("darkTheme");

    lightButton?.setAttribute("aria-pressed", String(theme === "light"));
    darkButton?.setAttribute("aria-pressed", String(theme === "dark"));

    if (persist) {
      try {
        window.localStorage.setItem("danek-apps-theme", theme);
      } catch {
        // Motyw nadal działa, nawet gdy pamięć lokalna jest niedostępna.
      }
    }
  }

  const savedTheme = readSavedTheme();
  setTheme(savedTheme ?? (systemTheme.matches ? "dark" : "light"));

  document.addEventListener("DOMContentLoaded", () => {
    setTheme(root.dataset.theme === "dark" ? "dark" : "light");

    document.getElementById("lightTheme")?.addEventListener("click", () => setTheme("light", true));
    document.getElementById("darkTheme")?.addEventListener("click", () => setTheme("dark", true));

    systemTheme.addEventListener("change", (event) => {
      if (!readSavedTheme()) {
        setTheme(event.matches ? "dark" : "light");
      }
    });
  });
})();
