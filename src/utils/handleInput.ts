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
  setUsername: React.Dispatch<React.SetStateAction<string>>
) => {
  if (e.key === "Enter") {
    processCommand(input, setOutput, setCurrentTheme, setUsername);
    setInput(""); // Eingabe leeren
  } else if (e.key === "Tab") {
    e.preventDefault(); // Verhindert das Standardverhalten des Tabs
    handleTabCompletion(input, setInput, setOutput);
  }
};
