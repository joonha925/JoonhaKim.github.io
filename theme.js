const themeKey = "joonha-theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const toggle = document.querySelector(".theme-toggle");
const icon = toggle.querySelector("span");
let preference;

try {
  preference = localStorage.getItem(themeKey);
} catch {
  // The toggle still works when storage is unavailable.
}

function renderTheme() {
  const isDark = preference === "dark" ||
    (preference !== "light" && systemTheme.matches);

  if (preference === "light" || preference === "dark") {
    document.documentElement.dataset.theme = preference;
  }

  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  icon.textContent = isDark ? "☀︎" : "☾";
}

toggle.addEventListener("click", () => {
  preference = toggle.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  try {
    localStorage.setItem(themeKey, preference);
  } catch {
    // Keep the selection for this page when storage is unavailable.
  }
  renderTheme();
});

systemTheme.addEventListener("change", renderTheme);
renderTheme();
toggle.hidden = false;
