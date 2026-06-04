export interface UseDiceRollerProps {
    rollDelayMs?: number;
}
export declare function useDiceRoller({ rollDelayMs }?: UseDiceRollerProps): {
    value: number;
    isRolling: boolean;
    rollDice: () => void;
};
