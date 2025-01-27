import React, { useState, useRef, useEffect } from "react";
import Themes from "../../themes.json";
import { theme } from "../utils/theme";
import { handleTabCompletion } from "../utils/tabCompletion";
import { instagram, github, linkedin } from "../utils/socials";

const Terminal: React.FC = () => {
  const [output, setOutput] = useState<{ command: string; result: string }[]>(
    []
  );
  const [input, setInput] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const hasInitialized = useRef(false);
  const getDefaultTheme = () => {
    const prefersDarkMode = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const theme = prefersDarkMode
      ? Themes.find((t) => t.name.toLowerCase() === "3024night")
      : Themes.find((t) => t.name.toLowerCase() === "3024day");
    return theme || Themes[0]; // Fallback: Erstes Theme in der Liste
  };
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
      processCommand("hello");
      hasInitialized.current = true; // Markiert den Effekt als ausgeführt
    }
    // Fokus auf das aktive Eingabefeld setzen
    inputRef.current?.focus();
    if (localStorage.getItem("username")) {
      setUsername(localStorage.getItem("username") || "guest");
    }
  }, []);

  const processCommand = async (command: string) => {
    const [cmd, ...args] = command.split(" ");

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

    let response = "";
    switch (command.toLowerCase()) {
      case "help":
        response = `Available commands:
          - help: Shows this help message.
          - clear: Clears the terminal.
          - about: Shows information about the app.
          - theme: Change the terminal theme.
          - set name [name]: Set your username.
          - instagram: Opens the Instagram profile.
          - github: Opens the GitHub profile.
          - linkedin: Opens the LinkedIn profile.`;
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
        response = `Unknown command: ${command}`;
    }
    setOutput((prev) => [...prev, { command, result: response }]);
  };

  const handleInputSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      processCommand(input);
      setInput(""); // Eingabe leeren
    } else if (e.key === "Tab") {
      e.preventDefault(); // Verhindert das Standardverhalten des Tabs
      handleTabCompletion(input, setInput, setOutput);
    }
  };

  return (
    <div
      style={{
        backgroundColor: currentTheme?.background,
        color: currentTheme?.foreground,
        fontFamily: "Fira Code, monospace",
        padding: "20px",
        height: "100vh",
        overflowY: "auto",
      }}
    >
      {output.map((line, index) => (
        <div key={index}>
          <div className="flex">
            <h2>
              <span style={{ color: currentTheme?.yellow }}>{username}</span>
              <span style={{ color: currentTheme?.white }}>@</span>
              <span style={{ color: currentTheme?.green }}>
                kristofkreimeyer.de
              </span>
              <span style={{ color: currentTheme?.white }}>:~$</span>
            </h2>
            <span className="ml-2">{line.command}</span>
          </div>
          <p className="whitespace-pre-line leading-tight text-base">
            {line.result}
          </p>
        </div>
      ))}
      <div className="flex items-center justify-center">
        <h2>
          <span style={{ color: currentTheme?.yellow }}>{username}</span>
          <span style={{ color: currentTheme?.white }}>@</span>
          <span style={{ color: currentTheme?.green }}>
            kristofkreimeyer.de
          </span>
          <span style={{ color: currentTheme?.white }}>:~$</span>
        </h2>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleInputSubmit}
          ref={inputRef}
          style={{
            backgroundColor: currentTheme?.background,
            color: currentTheme?.foreground,
            border: "none",
            outline: "none",
            fontFamily: "inherit",
            fontSize: "16px",
            width: "80%",
            marginLeft: "10px",
            caretColor: currentTheme?.cursorColor,
          }}
          autoFocus
        />
      </div>
    </div>
  );
};

export default Terminal;
