import { useEffect, useRef } from "react";
import { processCommand } from "../utils/command";
import Themes from "../../themes.json";

export const useInitializeTerminal = (
  setOutput: React.Dispatch<
    React.SetStateAction<{ command: string; result: string }[]>
  >,
  setCurrentTheme: React.Dispatch<
    React.SetStateAction<(typeof Themes)[0] | null>
  >,
  setUsername: React.Dispatch<React.SetStateAction<string>>,
  inputRef: React.RefObject<HTMLInputElement>
) => {
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      processCommand("hello", setOutput, setCurrentTheme, setUsername);
      hasInitialized.current = true; // Markiert den Effekt als ausgeführt
    }

    // Setzt den Fokus auf das Eingabefeld
    inputRef.current?.focus();

    // Benutzernamen aus localStorage laden
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername || "guest");
    }
  }, [setOutput, setCurrentTheme, setUsername, inputRef]);
};
