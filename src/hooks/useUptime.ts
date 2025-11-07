import { useEffect, useState } from 'react';

export const useUptime = () => {
  const [startTime] = useState(Date.now());
  const [uptime, setUptime] = useState('0s');

  useEffect(() => {
    const update = () => {
      const diff = Date.now() - startTime;
      const seconds = Math.floor(diff / 1000);
      const mins = Math.floor(seconds / 60);
      const hrs = Math.floor(mins / 60);

      const formatted =
        hrs > 0
          ? `${hrs}h ${mins % 60}m ${seconds % 60}s`
          : mins > 0
          ? `${mins}m ${seconds % 60}s`
          : `${seconds}s`;

      setUptime(formatted);
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  return uptime;
};
