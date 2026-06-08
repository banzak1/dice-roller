import { useState, useCallback, useRef, useEffect } from 'react';

export interface UseDiceRollerProps {
  rollDelayMs?: number;
}

export function useDiceRoller({ rollDelayMs = 1500 }: UseDiceRollerProps = {}) {
  // Initial state: Must show face 6
  const [value, setValue] = useState<number>(6);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const rollDice = useCallback(() => {
    if (isRolling) return;

    setIsRolling(true);

    // Simulates the rolling delay before resolving the outcome
    timerRef.current = setTimeout(() => {
      // Calculates a random number between 1 and 6
      const newValue = Math.floor(Math.random() * 6) + 1;
      setValue(newValue);
      setIsRolling(false);
      timerRef.current = null;
    }, rollDelayMs);
  }, [isRolling, rollDelayMs]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return {
    value,
    isRolling,
    rollDice,
  };
}
