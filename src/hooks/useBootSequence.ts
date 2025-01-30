import { useState, useEffect } from "react";

import { asciiLogo } from "../utils/bootMessage";
import { bootMessages } from "../utils/bootMessage";

export const useBootSequence = () => {
  const [isBooting, setIsBooting] = useState(true);
  const [bootOutput, setBootOutput] = useState<string[]>([]);

  useEffect(() => {
    if (isBooting) {
      setBootOutput([...asciiLogo]);
      let index = 0;
      const interval = setInterval(() => {
        setBootOutput(() => [
          ...asciiLogo,
          ...bootMessages.slice(0, index + 1),
        ]);
        index++;
        if (index >= bootMessages.length) {
          clearInterval(interval);
          setTimeout(() => setIsBooting(false), 1000);
        }
      }, 800);
      return () => clearInterval(interval);
    }
  }, [isBooting]);

  return [isBooting, bootOutput] as const;
};
