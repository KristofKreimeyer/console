import Themes from "../../themes.json";
import config from "../../config.json";

export const getThemeByPreference = (
  prefersDarkMode: boolean
): (typeof Themes)[0] => {
  return (
    (prefersDarkMode
      ? Themes.find((t) => t.name.toLowerCase() === config.themeDark)
      : Themes.find((t) => t.name.toLowerCase() === config.themeLight)) ||
    Themes[0]
  );
};
