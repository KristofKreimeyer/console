/* eslint-disable @typescript-eslint/no-explicit-any */
import { OutputEntry } from "../types/types";
import { processCommand } from "./command";
import { handleTabCompletion } from "./tabCompletion";
import Themes from "../../themes.json";

export const handleInputSubmit = (
  e: React.KeyboardEvent<HTMLInputElement>,
  input: string,
  setInput: React.Dispatch<React.SetStateAction<string>>,
  setOutput: React.Dispatch<React.SetStateAction<OutputEntry[]>>,
  setCurrentTheme: React.Dispatch<
    React.SetStateAction<(typeof Themes)[0] | null>
  >,
  setUsername: React.Dispatch<React.SetStateAction<string>>,
  setLanguage: React.Dispatch<React.SetStateAction<string>>,
  intl: any
) => {
  if (e.key === "Enter") {
    console.log("typeof setLanguage:", typeof setLanguage);
    processCommand(
      input,
      intl,
      setOutput,
      setLanguage,
      setCurrentTheme,
      setUsername
    );
    setInput("");
  } else if (e.key === "Tab") {
    e.preventDefault();
    handleTabCompletion(input, setInput, setOutput);
  }
};
