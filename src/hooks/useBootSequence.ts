import { useState, useEffect } from "react";

import { asciiLogo } from "../utils/bootMessage";
import { bootMessages } from "../utils/bootMessage";

export const useBootSequence = () => {
  const [isBooting, setIsBooting] = useState(
    localStorage.getItem("hasBooted") !== "true"
  );
  const [bootOutput, setBootOutput] = useState<string[]>([]);

  useEffect(() => {
    if (!isBooting) return;

    setBootOutput([...asciiLogo]);
    let index = 0;
    const interval = setInterval(() => {
      setBootOutput((prev) => [...prev, bootMessages[index]]);
      index++;
      if (index >= bootMessages.length) {
        clearInterval(interval);
        setTimeout(() => {
          localStorage.setItem("hasBooted", "true");
          setIsBooting(false);
        }, 1000);
      }
    }, 800);
    return () => clearInterval(interval);
  }, [isBooting]);

  return [isBooting, bootOutput] as const;
};
