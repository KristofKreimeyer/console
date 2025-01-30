import { useEffect } from "react";

const systemMessages = [
  "Warning: High memory usage detected.",
  "System check complete. No issues found.",
  "Network connection unstable.",
  "New updates available. Run 'update' to install.",
  "Security scan in progress...",
  "Background processes running smoothly.",
  "Reminder: Backup your files regularly.",
  "Performance optimized for best experience.",
  "Caution: Disk space running low.",
  "No security threats detected.",
];

export const useSystemMessages = (
  setOutput: React.Dispatch<
    React.SetStateAction<{ command: string; result: string }[]>
  >
) => {
  useEffect(() => {
    const showMessage = () => {
      const randomMessage =
        systemMessages[Math.floor(Math.random() * systemMessages.length)];
      setOutput((prev) => [
        ...prev,
        { command: "[SYS]", result: randomMessage },
      ]);
    };

    const interval = setInterval(
      showMessage,
      Math.random() * (600000 - 300000) + 300000
    ); // Zwischen 30-60 Sekunden
    return () => clearInterval(interval);
  }, [setOutput]);
};
