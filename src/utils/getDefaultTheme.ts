import { getThemeByPreference } from "./getThemeByPreference";

export const getDefaultTheme = (): ReturnType<typeof getThemeByPreference> => {
  const prefersDarkMode = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  return getThemeByPreference(prefersDarkMode);
};
