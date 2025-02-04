import { OutputEntry } from "../types/types";
import { processCommand } from "./command";
import { handleTabCompletion } from "./tabCompletion";
import Themes from "../../themes.json";
import { IntlShape } from "react-intl";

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
  intl: IntlShape,
  projects: { title: string; description: string; link: string }[],
  blogEntries: { title: string; date: string; content: string; link: string }[],
  setIsProcessing: React.Dispatch<React.SetStateAction<boolean>>
) => {
  if (e.key === "Enter") {
    processCommand(
      input,
      intl,
      setOutput,
      setLanguage,
      setCurrentTheme,
      setUsername,
      projects, // Übergabe der Projekte
      blogEntries,
      setIsProcessing
    );
    setInput("");
  } else if (e.key === "Tab") {
    e.preventDefault();
    handleTabCompletion(input, setInput, setOutput);
  }
};
