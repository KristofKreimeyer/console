import React from "react";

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
          <p className="whitespace-pre-line leading-tight">{line.result}</p>
        </div>
      ))}
    </div>
  );
};

export default Output;
