import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import Themes from "../../themes.json";
import Prompt from "./Prompt";
import Output from "./Output";
import Input from "./Input";
import { getDefaultTheme } from "../utils/getDefaultTheme";
import { useThemeListener } from "../hooks/useThemeListener";
import { useInitializeTerminal } from "../hooks/useInitializeTerminal";

const Terminal: React.FC = () => {
  const [output, setOutput] = useState<{ command: string; result: string }[]>(
    []
  );
  const [input, setInput] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  const [currentTheme, setCurrentTheme] = useState<(typeof Themes)[0] | null>(
    getDefaultTheme()
  );
  const [username, setUsername] = useState("guest");

  useThemeListener(setCurrentTheme);
  useInitializeTerminal(setOutput, setCurrentTheme, setUsername, inputRef);

  return (
    <motion.div
      className="p-5 h-screen w-full overflow-y-auto relative"
      style={{
        backgroundColor: currentTheme?.background,
        color: currentTheme?.foreground,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Output output={output} username={username} currentTheme={currentTheme} />
      <div className="flex items-center justify-center">
        <Prompt username={username} currentTheme={currentTheme} />
        <Input
          input={input}
          setInput={setInput}
          setOutput={setOutput}
          setCurrentTheme={setCurrentTheme}
          setUsername={setUsername}
          currentTheme={currentTheme}
          inputRef={inputRef}
        />
      </div>
      {/* Scanline-Effekt */}
      <div className="absolute inset-0 pointer-events-none scanline"></div>
      <style>
        {`
          @keyframes scanline {
            0% { transform: translateY(-100%); opacity: 0.3; }
            100% { transform: translateY(100%); opacity: 0.1; }
          }
          .scanline {
            background: linear-gradient(
              rgba(255,255,255,0.08) 0%,
              rgba(0,0,0,0.08) 50%,
              rgba(255,255,255,0.08) 100%
            );
            mix-blend-mode: overlay;
            height: 100%;
            width: 100%;
            position: absolute;
            top: 0;
            left: 0;
            opacity: 0.2;
            animation: scanline 5s linear infinite;
          }
        `}
      </style>
    </motion.div>
  );
};

export default Terminal;
