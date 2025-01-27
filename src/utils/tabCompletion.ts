const bin: Record<string, () => string> = {
  help: () => "Shows available commands.",
  clear: () => "Clears the terminal.",
  about: () => "Shows information about the app.",
  theme: () => "Change the terminal theme.",
  socials: () => "Open social media profiles.",
  "set name": () => "Set the username.",
};

export const handleTabCompletion = (
  command: string,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
  setOutput: React.Dispatch<
    React.SetStateAction<{ command: string; result: string }[]>
  >
) => {
  const commands = Object.keys(bin).filter((entry) =>
    entry.startsWith(command)
  );

  if (commands.length === 1) {
    setCommand(commands[0]);
  } else if (commands.length > 1) {
    const commonPrefix = commands.reduce((prefix, cmd) => {
      let i = 0;
      while (i < prefix.length && prefix[i] === cmd[i]) i++;
      return prefix.slice(0, i);
    }, commands[0]);
    setCommand(commonPrefix); // Gemeinsames Präfix setzen
    setOutput((prev) => [
      ...prev,
      { command, result: `Possible commands: ${commands.join(", ")}` },
    ]);
  } else {
    setOutput((prev) => [
      ...prev,
      { command, result: "No matching commands found." },
    ]);
  }
};
