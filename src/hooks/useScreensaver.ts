import { useEffect, useState } from "react";

export const useScreensaver = (
  setShowScreensaver: React.Dispatch<React.SetStateAction<boolean>>,
  timeout: number = 120000 // 2 Minuten Inaktivität
) => {
  const [lastActivity, setLastActivity] = useState(Date.now());

  useEffect(() => {
    const resetTimer = () => setLastActivity(Date.now());

    const checkInactivity = () => {
      if (Date.now() - lastActivity > timeout) {
        setShowScreensaver(true);
      }
    };

    const interval = setInterval(checkInactivity, 5000);
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);

    return () => {
      clearInterval(interval);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
    };
  }, [lastActivity, timeout, setShowScreensaver]);
};
