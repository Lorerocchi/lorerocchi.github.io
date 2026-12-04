
const toggle = document.querySelector(".theme-toggle");
const root = document.documentElement;

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    console.warn("Unable to save the theme preference.", error);
  }
}

function updateTheme(theme, persist = false) {
  root.dataset.theme = theme;

  const isDark = theme === "dark";

  toggle.textContent = isDark ? "☀" : "☾";
  toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  if (persist) saveTheme(theme);
}

if (toggle) {
  let userChoice = false;
  updateTheme(root.dataset.theme || "light");

  toggle.addEventListener("click", () => {
    const nextTheme =
      root.dataset.theme === "dark" ? "light" : "dark";

    userChoice = true;
    updateTheme(nextTheme, true);
  });

  const colorScheme = window.matchMedia?.("(prefers-color-scheme: dark)");
  colorScheme?.addEventListener("change", (event) => {
    try {
      const savedTheme = localStorage.getItem("theme");
      if (!userChoice && savedTheme !== "light" && savedTheme !== "dark") {
        updateTheme(event.matches ? "dark" : "light");
      }
    } catch (error) {
      console.warn("Unable to read the saved theme preference.", error);
      if (!userChoice) updateTheme(event.matches ? "dark" : "light");
    }
  });
}
