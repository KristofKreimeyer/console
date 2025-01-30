import { getFileAndFolderNames } from "./fileSystem";

const bin: Record<string, () => string> = {
  help: () => "Shows available commands.",
  clear: () => "Clears the terminal.",
  about: () => "Shows information about the app.",
  theme: () => "Change the terminal theme.",
  socials: () => "Open social media profiles.",
  "set name": () => "Set the username.",
  ls: () => "List files and directories.",
  cd: () => "Change directory.",
  cat: () => "Read a file.",
  touch: () => "Create a file.",
  mkdir: () => "Create a directory.",
  rm: () => "Remove a file or directory.",
  pwd: () => "Show current directory path.",
  echo: () => "Write text to a file.",
};

export const handleTabCompletion = (
  command: string,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
  setOutput: React.Dispatch<
    React.SetStateAction<{ command: string; result: string }[]>
  >
) => {
  const words = command.split(" ");
  const lastWord = words[words.length - 1];

  // Befehle + Dateisystem-Namen abrufen
  const allEntries = [...Object.keys(bin), ...getFileAndFolderNames()];
  const matches = allEntries.filter((entry) => entry.startsWith(lastWord));

  if (matches.length === 1) {
    words[words.length - 1] = matches[0];
    setCommand(words.join(" "));
  } else if (matches.length > 1) {
    const commonPrefix = matches.reduce((prefix, match) => {
      let i = 0;
      while (i < prefix.length && prefix[i] === match[i]) i++;
      return prefix.slice(0, i);
    }, matches[0]);
    words[words.length - 1] = commonPrefix;
    setCommand(words.join(" "));
    setOutput((prev) => [
      ...prev,
      { command, result: `Possible completions: ${matches.join(", ")}` },
    ]);
  } else {
    setOutput((prev) => [
      ...prev,
      { command, result: "No matching commands or files found." },
    ]);
  }
};
