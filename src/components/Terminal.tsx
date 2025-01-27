import React, { useState, useRef, useEffect } from "react";
import Themes from "../../themes.json";
import Prompt from "./Prompt";
import Output from "./Output";
import { processCommand } from "../utils/command";
import { getDefaultTheme } from "../utils/getDefaultTheme";
import { handleInputSubmit } from "../utils/handleInput";

const Terminal: React.FC = () => {
  const [output, setOutput] = useState<{ command: string; result: string }[]>(
    []
  );
  const [input, setInput] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const hasInitialized = useRef(false);

  const [currentTheme, setCurrentTheme] = useState<(typeof Themes)[0] | null>(
    getDefaultTheme()
  );
  const [username, setUsername] = useState("guest");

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

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!hasInitialized.current) {
      processCommand("hello", setOutput, setCurrentTheme, setUsername);
      hasInitialized.current = true; // Markiert den Effekt als ausgeführt
    }
    // Fokus auf das aktive Eingabefeld setzen
    inputRef.current?.focus();
    if (localStorage.getItem("username")) {
      setUsername(localStorage.getItem("username") || "guest");
    }
  }, []);

  return (
    <div
      className="p-5 h-screen overflow-y-auto"
      style={{
        backgroundColor: currentTheme?.background,
        color: currentTheme?.foreground,
      }}
    >
      <Output output={output} username={username} currentTheme={currentTheme} />
      <div className="flex items-center justify-center">
        <Prompt username={username} currentTheme={currentTheme} />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) =>
            handleInputSubmit(
              e,
              input,
              setInput,
              setOutput,
              setCurrentTheme,
              setUsername
            )
          }
          ref={inputRef}
          className="border-none outline-none text-base w-full ml-3"
          style={{
            backgroundColor: currentTheme?.background,
            color: currentTheme?.foreground,
            caretColor: currentTheme?.cursorColor,
          }}
          autoFocus
        />
      </div>
    </div>
  );
};

export default Terminal;
