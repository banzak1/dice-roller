import React, { KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface DiceProps {
  value: number;
  isRolling: boolean;
  onRoll: () => void;
}

export const Dice: React.FC<DiceProps> = ({ value, isRolling, onRoll }) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onRoll();
    }
  };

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
      <AnimatePresence mode="wait">
        {!isRolling ? (
          <motion.div
            key={`face-${value}`}
            initial={{ opacity: 0, rotateX: -90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            exit={{ opacity: 0, rotateX: 90 }}
            transition={{ duration: 0.3 }}
            className="cube"
          >
            <div className="face front">{value}</div>
            <div className="face back">?</div>
            <div className="face right">?</div>
            <div className="face left">?</div>
            <div className="face top">?</div>
            <div className="face bottom">?</div>
          </motion.div>
        ) : (
          <motion.div
            key="rolling"
            animate={{ 
              rotateX: [0, 180, 360, 540, 720],
              rotateY: [0, 180, 360, 540, 720],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 1.5, 
              ease: "linear",
              repeat: Infinity
            }}
            className="cube"
          >
            <div className="face front">?</div>
            <div className="face back">?</div>
            <div className="face right">?</div>
            <div className="face left">?</div>
            <div className="face top">?</div>
            <div className="face bottom">?</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
