import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY } from "./themes";

/** Inline script to apply saved theme before React hydrates (reduces flash). */
export const themeInitScript = `
(function () {
  try {
    var key = ${JSON.stringify(THEME_STORAGE_KEY)};
    var stored = localStorage.getItem(key);
    var themes = ${JSON.stringify(THEMES)};
    var fallback = ${JSON.stringify(DEFAULT_THEME)};
    var name = themes[stored] ? stored : fallback;
    var vars = themes[name];
    var root = document.documentElement;
    for (var k in vars) {
      if (Object.prototype.hasOwnProperty.call(vars, k)) {
        root.style.setProperty(k, vars[k]);
      }
    }
    root.dataset.lwTheme = name;
  } catch (e) {}
})();
`.trim();
