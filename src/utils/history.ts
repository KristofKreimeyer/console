const MAX_HISTORY_SIZE = 50;

export const getHistory = (): string[] => {
  return JSON.parse(localStorage.getItem("commandHistory") || "[]");
};

export const addToHistory = (command: string) => {
  const history = getHistory();
  history.push(command);
  if (history.length > MAX_HISTORY_SIZE) {
    history.shift(); // Max 50 Einträge speichern
  }
  localStorage.setItem("commandHistory", JSON.stringify(history));
};
