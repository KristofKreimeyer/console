import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Terminal from "./Terminal";
import { getThemeByPreference } from "../utils/getThemeByPreference";
import { FormattedMessage } from "react-intl";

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
              color: theme.brightWhite,
              fontFamily: "'Press Start 2P', monospace",
              boxShadow: `0px 0px 10px 2px ${theme.green}`,
            }}
          >
            <h1 className="text-xl md:text-2xl lg:text-3xl">
              <FormattedMessage id="startScreen.headline" />
            </h1>
            <p className="text-sm md:text-base lg:text-lg my-2">
              <FormattedMessage id="startScreen.subheadline" />
            </p>
            <button
              onClick={() => {
                setShowTerminal(true);
              }}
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
              <FormattedMessage id="startScreen.startButton" />
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="relative top-0 left-0 w-full h-full"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ backgroundColor: theme.background }}
        >
          <Terminal />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StartScreen;
