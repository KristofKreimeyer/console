import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Terminal from "./Terminal";
import { getThemeByPreference } from "../utils/getThemeByPreference";

const StartScreen: React.FC = () => {
  const [showTerminal, setShowTerminal] = useState(false);

  // Hole das aktuelle Theme basierend auf der Nutzerpräferenz
  const prefersDarkMode = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  const theme = getThemeByPreference(prefersDarkMode);

  return (
    <AnimatePresence>
      {!showTerminal ? (
        <motion.div
          className="h-screen w-screen flex flex-col justify-center items-center relative"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1 }}
          style={{ backgroundColor: theme.background, color: theme.white }}
        >
          <div
            className="p-5 rounded text-center border-4 relative"
            style={{
              backgroundColor: theme.brightBlack,
              borderColor: theme.white,
              color: theme.white,
              fontFamily: "'Press Start 2P', monospace",
              boxShadow: `0px 0px 10px 2px ${theme.green}`,
            }}
          >
            <h1 className="text-3xl">🎮 Pixel Console</h1>
            <p className="my-2 text-lg">Press "Start" to enter the console</p>
            <button
              onClick={() => setShowTerminal(true)}
              className="mt-4 p-2 rounded border-4 cursor-pointer uppercase text-base"
              style={{
                backgroundColor: theme.brightGreen,
                color: theme.brightBlack,
                borderColor: theme.white,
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

            {/* Lichtreflexionseffekt für den Startbildschirm */}
            <div
              className="absolute top-0 left-1/2 w-3/4 h-2 opacity-50"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.1), rgba(255,255,255,0.5), rgba(255,255,255,0.1))",
                transform: "translateX(-50%)",
              }}
            ></div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="fixed top-0 left-0 w-full h-full flex justify-center items-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ backgroundColor: theme.background }}
        >
          {/* Terminal mit subtilem Lichtreflexionseffekt */}
          <div className="relative w-full h-full flex items-center">
            <Terminal />
            <div
              className="absolute top-0 left-1/2 w-1/2 h-1 opacity-30"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.05), rgba(255,255,255,0.3), rgba(255,255,255,0.05))",
                transform: "translateX(-50%)",
              }}
            ></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StartScreen;
