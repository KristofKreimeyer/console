import { useEffect } from "react";
import Themes from "../../themes.json";

export const useThemeListener = (
  setCurrentTheme: React.Dispatch<
    React.SetStateAction<(typeof Themes)[0] | null>
  >
) => {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const prefersDarkMode = mediaQuery.matches;
      setCurrentTheme(
        prefersDarkMode
          ? Themes.find((t) => t.name.toLowerCase() === "3024night") ||
              Themes[0]
          : Themes.find((t) => t.name.toLowerCase() === "3024day") || Themes[0]
      );
    };

    // Initiale Überprüfung und Listener hinzufügen
    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [setCurrentTheme]);
};
