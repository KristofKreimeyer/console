import React, { useEffect } from "react";

interface ScreensaverProps {
  setShowScreensaver: React.Dispatch<React.SetStateAction<boolean>>;
}

const ScreensaverComponent: React.FC<ScreensaverProps> = ({
  setShowScreensaver,
}) => {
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
    <div className="fixed inset-0 flex items-center justify-center bg-black text-green-500 text-lg">
      <div className="animate-pulse">
        [ SCREENSAVER ACTIVE - PRESS ANY KEY TO EXIT ]
      </div>
    </div>
  );
};

export default ScreensaverComponent;
