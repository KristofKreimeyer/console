import React from "react";
import { handleInputSubmit } from "../utils/handleInput";
import { InputProps } from "../types/types";

const Input: React.FC<InputProps> = ({
  input,
  setInput,
  setOutput,
  setCurrentTheme,
  setUsername,
  currentTheme,
  inputRef,
  onChange,
  onKeyDown,
}) => {
  return (
    <input
      type="text"
      value={input}
      onChange={(e) => {
        setInput(e.target.value);
        onChange(e);
      }}
      onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
        handleInputSubmit(
          e,
          input,
          setInput,
          setOutput,
          setCurrentTheme,
          setUsername
        );
        onKeyDown(e);
      }}
      ref={inputRef}
      className="border-none outline-none text-base w-full ml-3"
      style={{
        backgroundColor: currentTheme?.background,
        color: currentTheme?.foreground,
        caretColor: currentTheme?.cursorColor,
      }}
      autoFocus
    />
  );
};

export default Input;
