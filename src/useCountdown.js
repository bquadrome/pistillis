import { useEffect, useState } from 'react';

const split = (ms) => ({
  d: Math.floor(ms / 864e5),
  h: Math.floor(ms / 36e5) % 24,
  m: Math.floor(ms / 6e4) % 60,
  s: Math.floor(ms / 1e3) % 60,
});

export function useCountdown(target) {
  const end = new Date(target).getTime();
  const [left, setLeft] = useState(() => Math.max(0, end - Date.now()));

  useEffect(() => {
    if (left === 0) return undefined;
    const id = setInterval(() => {
      const next = Math.max(0, end - Date.now());
      setLeft(next);
      if (next === 0) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [end, left === 0]);

  return { ...split(left), done: left === 0 };
}
