// Theme persistence and switching. Kept independent of rendering and translations.

function setTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme:dark)").matches;

  root.dataset.theme = dark ? "light" : "dark";

  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch (error) {}
}

function restoreTheme() {
  try {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  } catch (error) {}
}
