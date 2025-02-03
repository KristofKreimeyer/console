import React, { useEffect } from "react";
import { FormattedMessage } from "react-intl";
import { getThemeByPreference } from "../utils/getThemeByPreference";

interface ScreensaverProps {
  setShowScreensaver: React.Dispatch<React.SetStateAction<boolean>>;
}

const ScreensaverComponent: React.FC<ScreensaverProps> = ({
  setShowScreensaver,
}) => {
  // Hole das aktuelle Theme basierend auf der Nutzerpräferenz
  const prefersDarkMode = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  const theme = getThemeByPreference(prefersDarkMode);

  useEffect(() => {
    const exitScreensaver = () => setShowScreensaver(false);

    window.addEventListener("mousemove", exitScreensaver);
    window.addEventListener("keydown", exitScreensaver);

    return () => {
      window.removeEventListener("mousemove", exitScreensaver);
      window.removeEventListener("keydown", exitScreensaver);
    };
  }, [setShowScreensaver]);

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center text-2xl px-6 lg:px-0 text-center`}
      style={{
        backgroundColor: theme.black,
        color: theme.green,
      }}
    >
      <div className="animate-pulse">
        <FormattedMessage id="screensaver.text" />
      </div>
    </div>
  );
};

export default ScreensaverComponent;
