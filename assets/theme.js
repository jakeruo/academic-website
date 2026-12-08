(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "jr-site-theme";
  let preference = null;
  let button;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "dark" || saved === "light") preference = saved;
  } catch {
    // Theme selection also works when the browser disables storage.
  }

  function renderTheme() {
    const theme = preference || (systemTheme.matches ? "dark" : "light");
    root.dataset.theme = theme;
    if (!button) return;
    button.setAttribute("aria-pressed", String(theme === "dark"));
    button.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }

  renderTheme();
  systemTheme.addEventListener("change", renderTheme);
  document.addEventListener("DOMContentLoaded", () => {
    button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.hidden = false;
    renderTheme();
    button.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      renderTheme();
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // The current tab keeps its selection without persistence.
      }
    });
  });
})();
