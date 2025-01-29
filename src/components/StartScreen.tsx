import React, { useState } from "react";
import Terminal from "./Terminal";
import { getThemeByPreference } from "../utils/getThemeByPreference";

const StartScreen: React.FC = () => {
  const [showTerminal, setShowTerminal] = useState(false);

  // Hole das aktuelle Theme basierend auf der Nutzerpräferenz
  const prefersDarkMode = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  const theme = getThemeByPreference(prefersDarkMode);

  if (showTerminal) {
    return <Terminal />;
  }

  return (
    <div
      className="h-screen w-screen flex flex-col justify-center items-center"
      style={{
        backgroundColor: theme.brightWhite, // Hintergrundfarbe aus dem aktuellen Theme
        color: theme.white, // Textfarbe auf Weiß setzen
        fontFamily: "'Press Start 2P', monospace", // Pixel-Schriftart
      }}
    >
      <div
        className="p-5 rounded"
        style={{
          backgroundColor: theme.brightBlack, // Fensterhintergrundfarbe mit Kontrast
          border: `4px solid ${theme.white}`,
          textAlign: "center",
          boxShadow: `0px 0px 10px 2px ${theme.green}`,
        }}
      >
        <h1 style={{ margin: 0, fontSize: "36px", color: theme.white }}>
          🎮 Pixel Console
        </h1>
        <p style={{ margin: "10px 0", fontSize: "18px", color: theme.white }}>
          Press "Start" to enter the console
        </p>
        <button
          onClick={() => setShowTerminal(true)}
          className="mt-4 p-2 rounded"
          style={{
            backgroundColor: theme.brightGreen, // Deutlich sichtbarer Button-Hintergrund
            color: theme.brightBlack, // Kontrastreicher Text auf dem Button
            border: `4px solid ${theme.white}`,
            cursor: "pointer",
            fontFamily: "'Press Start 2P', monospace",
            textTransform: "uppercase",
            fontSize: "16px",
            boxShadow: `0px 0px 8px 2px ${theme.green}`,
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = theme.yellow)
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = theme.brightGreen)
          }
        >
          Start
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
