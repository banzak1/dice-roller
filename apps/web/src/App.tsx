import { useDiceRoller } from '@dice-roller/core';
import { Dice } from './components/Dice';
import './App.css';

function App() {
  const { value, isRolling, rollDice } = useDiceRoller();

  return (
    <div className="container">
      <Dice value={value} isRolling={isRolling} onRoll={rollDice} />
      <div className="instructions">
        <p>Click on the dice or press Enter to roll it!</p>
      </div>
    </div>
  );
}

export default App;
