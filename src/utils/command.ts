import Themes from "../../themes.json";
import { theme } from "../utils/theme";
import { instagram, github, linkedin } from "./socials";
import {
  navigate,
  listFiles,
  readFile,
  createFile,
  createDirectory,
  deleteFileOrDirectory,
  currentPath,
  fileSystem,
} from "./fileSystem";
import { getHistory, addToHistory } from "./history";
import React from "react";

// Persist FileSystem in localStorage
const saveFileSystem = () => {
  localStorage.setItem("fileSystem", JSON.stringify(fileSystem));
};

// Load FileSystem on initialization
(() => {
  const storedFS = localStorage.getItem("fileSystem");
  if (storedFS) {
    Object.assign(fileSystem, JSON.parse(storedFS));
  }
  localStorage.setItem("hasBooted", "true"); // Setze hasBooted auf true
})();

export const processCommand = async (
  command: string,
  setOutput: React.Dispatch<
    React.SetStateAction<{ command: string; result: string }[]>
  >,
  setCurrentTheme: React.Dispatch<
    React.SetStateAction<(typeof Themes)[0] | null>
  >,
  setUsername: React.Dispatch<React.SetStateAction<string>>
) => {
  addToHistory(command);

  const [cmd, ...args] = command.split(" ");

  if (cmd === "history") {
    setOutput((prev) => [
      ...prev,
      { command, result: getHistory().join("\n") },
    ]);
    return;
  }

  if (cmd === "theme") {
    theme(args, (selectedTheme) => {
      const theme = Themes.find(
        (t) => t.name.toLowerCase() === selectedTheme.toLowerCase()
      );
      if (theme) {
        setCurrentTheme(theme);
        return `Theme set to ${theme.name}`;
      } else {
        return `Theme "${selectedTheme}" not found. Type "theme ls" to see all themes.`;
      }
    })
      .then((result) => {
        setOutput((prev) => [...prev, { command, result }]);
      })
      .catch((err) => {
        setOutput((prev) => [...prev, { command, result: err.message }]);
      });
    return;
  }

  if (cmd === "set" && args[0] === "name") {
    if (args.length < 2) {
      setOutput((prev) => [
        ...prev,
        { command, result: "Error: Please provide a name." },
      ]);
      return;
    }
    const newName = args.slice(1).join(" ");
    setUsername(newName);
    localStorage.setItem("username", newName);
    setOutput((prev) => [
      ...prev,
      { command, result: `Username updated to "${newName}".` },
    ]);
    return;
  }

  if (cmd === "instagram") {
    const result = await instagram();
    setOutput((prev) => [...prev, { command, result }]);
    return;
  }

  if (cmd === "github") {
    const result = await github();
    setOutput((prev) => [...prev, { command, result }]);
    return;
  }

  if (cmd === "linkedin") {
    const result = await linkedin();
    setOutput((prev) => [...prev, { command, result }]);
    return;
  }

  let response = "";
  switch (cmd.toLowerCase()) {
    case "help":
      response = `Available commands:\n  - help: Shows this help message.\n  - clear: Clears the terminal.\n  - about: Shows information about the app.\n  - theme: Change the terminal theme.\n  - set name [name]: Set your username.\n  - instagram: Opens the Instagram profile.\n  - github: Opens the GitHub profile.\n  - linkedin: Opens the LinkedIn profile.\n  - history: Shows command history.\n  - ls: List files and directories.\n  - cd [dir]: Change directory.\n  - cat [file]: Read file content.\n  - touch [file]: Create a new file.\n  - mkdir [dir]: Create a new directory.\n  - rm [name]: Remove a file or directory.\n  - pwd: Show current directory path.\n  - echo "text" > file: Write text to a file.`;
      break;
    case "about":
      response = "This is a console-like web app built with React.";
      break;
    case "clear":
      setOutput([]);
      return;
    case "hello":
      response =
        'Welcome to the terminal! Type "help" to see available commands.';
      break;
    case "ls":
      response = listFiles().join("\n");
      break;
    case "cd":
      response =
        args.length === 0 ? "cd: missing argument" : navigate(args[0]) || "";
      break;
    case "cat":
      response =
        args.length === 0 ? "cat: missing argument" : readFile(args[0]);
      break;
    case "touch":
      response =
        args.length === 0 ? "touch: missing argument" : createFile(args[0]);
      break;
    case "mkdir":
      response =
        args.length === 0
          ? "mkdir: missing argument"
          : createDirectory(args[0]);
      break;
    case "rm":
      response =
        args.length === 0
          ? "rm: missing argument"
          : deleteFileOrDirectory(args[0]);
      break;
    case "pwd":
      response = `/${currentPath.join("/")}`;
      break;
    default:
      response = `Unknown command: ${command}`;
  }

  saveFileSystem(); // Speichert das Dateisystem nach jeder Änderung
  setOutput((prev) => [...prev, { command, result: response }]);
};
