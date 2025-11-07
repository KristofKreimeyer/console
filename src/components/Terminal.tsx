import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Themes from '../../themes.json';
import Prompt from './Prompt';
import Output from './Output';
import Input from './Input';
import { getDefaultTheme } from '../utils/getDefaultTheme';
import { useThemeListener } from '../hooks/useThemeListener';
import { useInitializeTerminal } from '../hooks/useInitializeTerminal';
import { useBootSequence } from '../hooks/useBootSequence';
import { getHistory } from '../utils/history';
import { useSystemMessages } from '../hooks/useSystemMessages';
import { useScreensaver } from '../hooks/useScreensaver';
import ScreensaverComponent from './Screensaver';
import { useIntl } from 'react-intl';
import { useProjects } from '../hooks/useProjects';
import { useBlogEntries } from '../hooks/useBlogEntries';
import { useFuel } from '../hooks/useFuel';
import StatusBar from './StatusBar';

const Terminal: React.FC = () => {
  const [output, setOutput] = useState<{ command: string; result: string }[]>([]);

  const [input, setInput] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const [isBooting, bootOutput] = useBootSequence();
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const history = getHistory();
  const { data } = useProjects();
  const { data: blogEntries } = useBlogEntries();

  const [currentTheme, setCurrentTheme] = useState<(typeof Themes)[0] | null>(getDefaultTheme());
  const [username, setUsername] = useState(localStorage.getItem('username') || 'guest');
  const [showScreensaver, setShowScreensaver] = useState(false);
  const intl = useIntl();
  const [language, setLanguage] = useState<string>(
    localStorage.getItem('language') || navigator.language.split('-')[0] || 'en'
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    data: fuelData,
    isLoading: fuelLoading,
    isError: fuelError,
    error: fuelErrorMessage,
  } = useFuel('diesel');

  useThemeListener(setCurrentTheme);
  useInitializeTerminal(setOutput, setCurrentTheme, setUsername, setLanguage, inputRef, intl);
  useBootSequence();
  useSystemMessages(setOutput);
  useScreensaver(setShowScreensaver);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  if (showScreensaver) {
    return <ScreensaverComponent setShowScreensaver={setShowScreensaver} />;
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      if (history.length > 0) {
        const newIndex = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      if (history.length > 0 && historyIndex !== null) {
        const newIndex = Math.min(history.length, historyIndex + 1);
        setHistoryIndex(newIndex);
        setInput(history[newIndex] || '');
      }
    }
  };

  return (
    <motion.div
      className="p-5 h-screen overflow-y-auto relative flex flex-col"
      id="terminal"
      style={{
        backgroundColor: currentTheme?.background,
        color: currentTheme?.foreground,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      onClick={handleFocus}
    >
      <header>
        <h1 className="hidden">
          {language} {isProcessing}
        </h1>
      </header>

      {/* Boot-Sequenz ohne Prompt */}
      {isBooting ? (
        <div>
          {bootOutput.map((line, index) => (
            <p key={index} className="font-mono whitespace-pre">
              {line}
            </p>
          ))}
        </div>
      ) : (
        <>
          <Output output={output} username={username} currentTheme={currentTheme} />
          <div className="flex w-full flex-col lg:flex-row">
            <Prompt username={username} currentTheme={currentTheme} />
            <Input
              input={input}
              setInput={setInput}
              setOutput={setOutput}
              setCurrentTheme={setCurrentTheme}
              setUsername={setUsername}
              currentTheme={currentTheme}
              inputRef={inputRef}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              setLanguage={setLanguage}
              intl={intl}
              projects={data}
              blogEntries={blogEntries}
              setIsProcessing={setIsProcessing}
              fuelData={fuelData}
              fuelLoading={fuelLoading}
              fuelError={fuelError}
              fuelErrorMessage={fuelErrorMessage ? fuelErrorMessage.toString() : null}
            />
          </div>
        </>
      )}
      {/* Scanline-Effekt */}
      <div className="absolute inset-0 pointer-events-none scanline hidden lg:block"></div>
      <footer className="hidden">
        <p>&copy; {new Date().getFullYear()} Kristof Kreimeyer</p>
      </footer>

      <StatusBar
        username={username}
        themeName={currentTheme?.name || 'Default'}
        language={language}
      ></StatusBar>
    </motion.div>
  );
};

export default Terminal;
