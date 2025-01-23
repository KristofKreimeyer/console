import { useState } from "react";

const Terminal: React.FC = () => {
  const [output, setOutput] = useState<string[]>([]);
  const [input, setInput] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleInputSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      processCommand(input);
      setInput("");
    }
  };

  const processCommand = (command: string) => {
    // Beispiel für einfache Befehlsverarbeitung
    let response = "";
    switch (command.toLowerCase()) {
      case "help":
        response = "Available commands: help, clear, about";
        break;
      case "clear":
        setOutput([]);
        return;
      case "about":
        response = "This is a console-like web app built with React.";
        break;
      case "projects":
        response = "Projects: Project A, Project B, Project C";
        break;
      case "contact":
        response = "Contact: Email - example@example.com";
        break;
      default:
        response = `Unknown command: ${command}`;
    }
    setOutput((prevOutput) => [...prevOutput, `> ${command}`, response]);
  };

  return (
    <div
      style={{
        backgroundColor: "#0d0d0d",
        color: "#00ff00",
        fontFamily: "Fira Code, monospace",
        padding: "20px",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
        {output.map((line, index) => (
          <p key={index} style={{ margin: 0 }}>
            {line}
          </p>
        ))}
      </div>
      <input
        type="text"
        style={{
          backgroundColor: "transparent",
          color: "#00ff00",
          border: "none",
          outline: "none",
          fontFamily: "inherit",
          fontSize: "16px",
        }}
        placeholder="Type a command..."
        onChange={handleInputChange}
        onKeyDown={handleInputSubmit}
      />
    </div>
  );
};

export default Terminal;
