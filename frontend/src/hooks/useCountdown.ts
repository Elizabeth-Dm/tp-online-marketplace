import { useEffect, useState } from "preact/hooks";

const pad = (value: number) => String(value).padStart(2, "0");

export function useCountdown(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSeconds((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds % 60)}`;
}