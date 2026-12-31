const THEME_KEY = "nodeflow_theme";

const THEMES = ["light", "dark", "high-contrast"];

function getPreferredTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
}

function getSavedTheme() {
  const saved = localStorage.getItem(THEME_KEY);

  return THEMES.includes(saved) ? saved : getPreferredTheme();
}

export function initThemeSwitcher() {
  applyTheme(getSavedTheme());

  const button = document.querySelector("#theme-toggle");

  if (!button) return;

  function updateButton(theme) {
    const nextIndex = (THEMES.indexOf(theme) + 1) % THEMES.length;
    const nextTheme = THEMES[nextIndex];

    button.textContent = `Theme: ${theme}`;
    button.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  }

  button.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const currentIndex = THEMES.indexOf(currentTheme);
    const nextTheme = THEMES[(currentIndex + 1) % THEMES.length];

    applyTheme(nextTheme);
    updateButton(nextTheme);
  });

  updateButton(document.documentElement.dataset.theme);
}
