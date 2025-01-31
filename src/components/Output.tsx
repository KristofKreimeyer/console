import React from "react";
import Prompt from "./Prompt";

interface OutputProps {
  output: { command: string; result: string }[];
  username: string;
  currentTheme: {
    yellow: string;
    white: string;
    green: string;
  } | null;
}

const Output: React.FC<OutputProps> = ({ output, username, currentTheme }) => {
  return (
    <div>
      {output.map((line, index) => (
        <div key={index}>
          <div className="flex">
            <Prompt username={username} currentTheme={currentTheme} />
            <span className="ml-2">{line.command}</span>
          </div>
          <p className="whitespace-pre-line leading-tight">{line.result}</p>
        </div>
      ))}
    </div>
  );
};

export default Output;
