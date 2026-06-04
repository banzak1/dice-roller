import { useDiceRoller } from '@dice-roller/core';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const { value, isRolling, rollDice } = useDiceRoller();

  return (
    <div className="container">
      <motion.div
        className="dice-container"
        onClick={rollDice}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {!isRolling ? (
            <motion.div
              key={value}
              initial={{ opacity: 0, rotateX: -90 }}
              animate={{ opacity: 1, rotateX: 0 }}
              exit={{ opacity: 0, rotateX: 90 }}
              transition={{ duration: 0.3 }}
              className="dice face"
            >
              {value}
            </motion.div>
          ) : (
            <motion.div
              key="rolling"
              animate={{ 
                rotateX: [0, 180, 360],
                rotateY: [0, 180, 360],
                rotateZ: [0, 180, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 0.5, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="dice rolling-face"
            >
              ?
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <div className="instructions">
        <p>Click on the dice to roll it!</p>
      </div>
    </div>
  );
}

export default App;
