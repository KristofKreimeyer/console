import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import Themes from "../../themes.json";
import Prompt from "./Prompt";
import Output from "./Output";
import Input from "./Input";
import { getDefaultTheme } from "../utils/getDefaultTheme";
import { useThemeListener } from "../hooks/useThemeListener";
import { useInitializeTerminal } from "../hooks/useInitializeTerminal";
import { useBootSequence } from "../hooks/useBootSequence";

const Terminal: React.FC = () => {
  const [output, setOutput] = useState<{ command: string; result: string }[]>(
    []
  );
  const [input, setInput] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [isBooting, bootOutput] = useBootSequence();

  const [currentTheme, setCurrentTheme] = useState<(typeof Themes)[0] | null>(
    getDefaultTheme()
  );
  const [username, setUsername] = useState("guest");

  useThemeListener(setCurrentTheme);
  useInitializeTerminal(setOutput, setCurrentTheme, setUsername, inputRef);
  useBootSequence();

  return (
    <motion.div
      className="p-5 h-screen overflow-y-auto relative"
      style={{
        backgroundColor: currentTheme?.background,
        color: currentTheme?.foreground,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Boot-Sequenz ohne Prompt */}
      {isBooting ? (
        <div>
          {bootOutput.map((line, index) => (
            <p key={index} className="font-mono whitespace-pre">
              {line}
            </p>
          ))}
        </div>
      ) : (
        <>
          <Output
            output={output}
            username={username}
            currentTheme={currentTheme}
          />
          <div className="flex items-center w-fulljustify-center">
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
        </>
      )}
      {/* Scanline-Effekt */}
      <div className="absolute inset-0 pointer-events-none scanline"></div>
    </motion.div>
  );
};

export default Terminal;
