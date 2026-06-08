import React, { type KeyboardEvent, useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

export interface DiceProps {
  value: number;
  isRolling: boolean;
  onRoll: () => void;
}

const getRotationForValue = (val: number) => {
  switch (val) {
    case 1: return { x: 0, y: 0 };
    case 6: return { x: 180, y: 0 };
    case 3: return { x: 0, y: -90 };
    case 4: return { x: 0, y: 90 };
    case 2: return { x: -90, y: 0 };
    case 5: return { x: 90, y: 0 };
    default: return { x: 0, y: 0 };
  }
};

const getNextAngle = (curr: number, targ: number) => {
  // Encontra o ângulo equivalente mais próximo para a frente (sempre girando no mesmo sentido)
  const mod = ((curr % 360) + 360) % 360;
  let diff = targ - mod;
  if (diff < 0) diff += 360; // Força a continuar o giro para a frente
  return curr + diff;
};

export const Dice: React.FC<DiceProps> = ({ value, isRolling, onRoll }) => {
  const [rotation, setRotation] = useState(() => getRotationForValue(value));
  const hasRolled = useRef(false);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onRoll();
    }
  };

  useEffect(() => {
    if (isRolling) {
      hasRolled.current = true;
      // Inicia um giro longo contínuo de 2 voltas enquanto aguarda o resultado
      setRotation(prev => ({
        x: prev.x + 720,
        y: prev.y + 720
      }));
    } else if (hasRolled.current) {
      // Quando parar de rolar, calcula a menor distância contínua até a face sorteada
      const target = getRotationForValue(value);
      setRotation(prev => ({
        x: getNextAngle(prev.x, target.x),
        y: getNextAngle(prev.y, target.y)
      }));
    }
  }, [value, isRolling]);

  return (
    <motion.div
      className="dice-container"
      onClick={onRoll}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Roll the dice"
      aria-disabled={isRolling}
    >
      <motion.div
        className="cube"
        initial={false}
        animate={{
          rotateX: isRolling ? rotation.x : rotation.x - 15,
          rotateY: isRolling ? rotation.y : rotation.y + 15,
          scale: isRolling ? 1.2 : 1
        }}
        transition={
          isRolling
            ? { duration: 1.5, ease: "linear" }
            : { type: "spring", stiffness: 80, damping: 12, mass: 1 }
        }
      >
        <div className="face front">1</div>
        <div className="face back">6</div>
        <div className="face right">3</div>
        <div className="face left">4</div>
        <div className="face top">2</div>
        <div className="face bottom">5</div>
      </motion.div>
    </motion.div>
  );
};
