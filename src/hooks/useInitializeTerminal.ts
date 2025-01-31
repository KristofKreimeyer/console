import { useEffect, useRef } from "react";
import { processCommand } from "../utils/command";
import Themes from "../../themes.json";
import { IntlShape } from "react-intl";

export const useInitializeTerminal = (
  setOutput: React.Dispatch<
    React.SetStateAction<{ command: string; result: string }[]>
  >,
  setCurrentTheme: React.Dispatch<
    React.SetStateAction<(typeof Themes)[0] | null>
  >,
  setLanguage: React.Dispatch<React.SetStateAction<string>>,
  setUsername: React.Dispatch<React.SetStateAction<string>>,
  inputRef: React.RefObject<HTMLInputElement>,
  intl: IntlShape
) => {
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      processCommand(
        "hello",
        intl,
        setOutput,
        setLanguage,
        setCurrentTheme,
        setUsername
      );
      hasInitialized.current = true;
    }

    inputRef.current?.focus();

    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername || "guest");
    }
  }, [setOutput, setCurrentTheme, setLanguage, setUsername, inputRef, intl]); // intl in den Dependencies
};
