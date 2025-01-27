import React, { useState, useRef } from "react";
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

  console.log(currentTheme);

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
    </div>
  );
};

export default Terminal;
