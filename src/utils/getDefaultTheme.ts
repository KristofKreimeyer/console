import Themes from "../../themes.json";

export const getDefaultTheme = (): (typeof Themes)[0] => {
  const prefersDarkMode = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  const theme = prefersDarkMode
    ? Themes.find((t) => t.name.toLowerCase() === "3024night")
    : Themes.find((t) => t.name.toLowerCase() === "3024day");
  return theme || Themes[0]; // Fallback: Erstes Theme in der Liste
};
