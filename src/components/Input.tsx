import React from "react";
import { handleInputSubmit } from "../utils/handleInput";
import { InputProps } from "../types/types";

const Input: React.FC<InputProps> = ({
  input,
  setInput,
  setOutput,
  setCurrentTheme,
  setUsername,
  setLanguage,
  currentTheme,
  inputRef,
  onChange,
  onKeyDown,
  intl,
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
          setUsername,
          setLanguage,
          intl
        );
        onKeyDown(e);
      }}
      ref={inputRef}
      className="flex-1 border-none outline-none text-sm md:text-base bg-transparent lg:ml-3"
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
