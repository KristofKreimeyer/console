/* eslint-disable @typescript-eslint/no-explicit-any */
import Themes from '../../themes.json';
import { IntlShape } from 'react-intl';
export interface OutputEntry {
  command: string;
  result: string;
}

export interface Theme {
  name: string;
  black: string;
  red: string;
  green: string;
  yellow: string;
  blue: string;
  purple: string;
  cyan: string;
  white: string;
  brightBlack: string;
  brightRed: string;
  brightGreen: string;
  brightYellow: string;
  brightBlue: string;
  brightPurple: string;
  brightCyan: string;
  brightWhite: string;
  foreground: string;
  background: string;
  cursorColor: string;
}

export interface InputProps {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  setOutput: React.Dispatch<React.SetStateAction<{ command: string; result: string }[]>>;
  setCurrentTheme: React.Dispatch<React.SetStateAction<(typeof Themes)[0] | null>>;
  setUsername: React.Dispatch<React.SetStateAction<string>>;
  currentTheme: {
    background: string;
    foreground: string;
    cursorColor: string;
  } | null;
  inputRef: React.RefObject<HTMLInputElement>;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
  intl: IntlShape;
  projects: { title: string; description: string; link: string }[];
  blogEntries: { title: string; date: string; content: string; link: string }[];
  setIsProcessing: React.Dispatch<React.SetStateAction<boolean>>;
  // ✅ Neue Props für Treibstoff-API
  fuelData: any;
  fuelLoading: boolean;
  fuelError: boolean;
  fuelErrorMessage: string | null;
}
