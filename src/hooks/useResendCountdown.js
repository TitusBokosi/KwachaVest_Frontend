import { useEffect, useState } from 'react';

export function useResendCountdown(initialSeconds = 0) {
  const [secondsRemaining, setSecondsRemaining] = useState(initialSeconds);

  useEffect(() => {
    if (secondsRemaining <= 0) return undefined;

    const timerId = window.setTimeout(() => {
      setSecondsRemaining((seconds) => Math.max(0, seconds - 1));
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [secondsRemaining]);

  return {
    secondsRemaining,
    startCountdown: (seconds = 15) => setSecondsRemaining(seconds),
  };
}
