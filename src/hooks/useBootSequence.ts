import { useState, useEffect } from "react";
import { asciiLogo, bootMessages, getBootDelay } from "../utils/bootMessage";

export const useBootSequence = () => {
  const [isBooting, setIsBooting] = useState(
    localStorage.getItem("hasBooted") !== "true"
  );
  const [bootOutput, setBootOutput] = useState<string[]>([]);

  useEffect(() => {
    if (!isBooting) return;

    setBootOutput([...asciiLogo]); // Starte mit dem ASCII-Logo
    let index = 0;

    const interval = setInterval(() => {
      setBootOutput((prev) => [...prev, bootMessages[index]]);
      index++;

      if (index >= bootMessages.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsBooting(false);
          localStorage.setItem("hasBooted", "true");
        }, getBootDelay()); // Nutzt getBootDelay für die Verzögerung
      }
    }, getBootDelay()); // Zufällige Verzögerung für jede Boot-Nachricht

    return () => clearInterval(interval);
  }, [isBooting]);

  return [isBooting, bootOutput] as const;
};
