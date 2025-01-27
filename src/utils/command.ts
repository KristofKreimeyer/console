// command.ts
import Themes from "../../themes.json";
import { theme } from "../utils/theme";
import { instagram, github, linkedin } from "./socials";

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
  const [cmd, ...args] = command.split(" ");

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
    setUsername(newName); // Benutzernamen aktualisieren
    localStorage.setItem("username", newName); // Benutzernamen speichern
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
      response = `Available commands:\n  - help: Shows this help message.\n  - clear: Clears the terminal.\n  - about: Shows information about the app.\n  - theme: Change the terminal theme.\n  - set name [name]: Set your username.\n  - instagram: Opens the Instagram profile.\n  - github: Opens the GitHub profile.\n  - linkedin: Opens the LinkedIn profile.`;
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
    default:
      response = `Unknown command: ${cmd}`;
  }

  setOutput((prev) => [...prev, { command, result: response }]);
};
