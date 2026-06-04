import { useState, useCallback } from 'react';
export function useDiceRoller({ rollDelayMs = 1500 } = {}) {
    // Estado Inicial: Obrigatoriamente exibindo a face 6
    const [value, setValue] = useState(6);
    const [isRolling, setIsRolling] = useState(false);
    const rollDice = useCallback(() => {
        if (isRolling)
            return;
        setIsRolling(true);
        // Simula o delay da rolagem antes de resolver o sorteio
        setTimeout(() => {
            // Calcula número aleatório entre 1 e 6
            const newValue = Math.floor(Math.random() * 6) + 1;
            setValue(newValue);
            setIsRolling(false);
        }, rollDelayMs);
    }, [isRolling, rollDelayMs]);
    return {
        value,
        isRolling,
        rollDice,
    };
}
