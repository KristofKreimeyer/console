import { useEffect } from "react";
import { getThemeByPreference } from "../utils/getThemeByPreference";

export const useThemeListener = (
  setCurrentTheme: React.Dispatch<
    React.SetStateAction<ReturnType<typeof getThemeByPreference> | null>
  >
) => {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const prefersDarkMode = mediaQuery.matches;
      setCurrentTheme(getThemeByPreference(prefersDarkMode));
    };

    // Initiale Überprüfung und Listener hinzufügen
    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [setCurrentTheme]);
};
