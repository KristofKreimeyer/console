import React from 'react';
import { handleInputSubmit } from '../utils/handleInput';
import { InputProps } from '../types/types';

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
  projects, // Projekte als neuen Prop hinzufügen
  blogEntries,
  setIsProcessing,
  fuelData,
  fuelLoading,
  fuelError,
  fuelErrorMessage,
}) => {
  return (
    <input
      type="text"
      value={input}
      onChange={e => {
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
          intl,
          projects, // Übergib die Projekte an handleInputSubmit
          blogEntries,
          setIsProcessing,
          fuelData,
          fuelLoading,
          fuelError,
          fuelErrorMessage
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
      aria-labelledby="Input Field for Terminal"
    />
  );
};

export default Input;
