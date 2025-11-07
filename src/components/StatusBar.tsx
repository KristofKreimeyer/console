import React from 'react';
import { useUptime } from '../hooks/useUptime';

interface StatusBarProps {
  username: string;
  themeName: string;
  language: string;
}

const StatusBar: React.FC<StatusBarProps> = ({ username, themeName, language }) => {
  const uptime = useUptime();

  return (
    <div
      className="fixed bottom-0 left-0 right-0 px-4 py-1 text-xs font-mono opacity-60 
      border-t border-current select-none flex justify-center gap-6"
    >
      <span>USER: {username}</span>
      <span>THEME: {themeName}</span>
      <span>LANG: {language}</span>
      <span>UPTIME: {uptime}</span>
      <span>SYS: OK</span>
    </div>
  );
};

export default StatusBar;
