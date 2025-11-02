import React, { useState } from 'react';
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
  projects,
  blogEntries,
  setIsProcessing,
  fuelData,
  fuelLoading,
  fuelError,
  fuelErrorMessage,
}) => {
  const [flash, setFlash] = useState(false);

  const triggerFlash = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 150); // kurze Zeit sichtbar
  };

  return (
    <div
      className="flex items-center font-mono text-sm md:text-base lg:ml-3"
      style={{ color: currentTheme?.foreground }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Unsichtbares echtes Input-Feld */}
      <input
        type="text"
        ref={inputRef}
        value={input}
        onChange={e => {
          setInput(e.target.value);
          onChange(e);
          triggerFlash();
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
            projects,
            blogEntries,
            setIsProcessing,
            fuelData,
            fuelLoading,
            fuelError,
            fuelErrorMessage
          );
          onKeyDown(e);
          triggerFlash();
        }}
        className="absolute opacity-0 pointer-events-none"
        autoFocus
        aria-label="Input Field for Terminal"
      />

      {/* Sichtbare Textausgabe + Cursor */}
      <span>{input}</span>
      <span
        className={`custom-cursor ${flash ? 'cursor-flash' : ''}`}
        style={{
          backgroundColor: currentTheme?.cursorColor || currentTheme?.foreground || '#00ff00',
        }}
      ></span>
    </div>
  );
};

export default Input;
