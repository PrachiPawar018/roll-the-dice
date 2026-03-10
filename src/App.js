import React, { useState, useEffect } from 'react';
import './App.css';
import Dice from './components/Dice';
import History from './components/History';

function App() {
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  const rollDice = () => {
    if (isRolling) return;

    setIsRolling(true);
    
    // Simulate animation delay
    setTimeout(() => {
      const newValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(newValue);
      setIsRolling(false);
      setHistory(prev => [newValue, ...prev].slice(0, 10)); // Keep last 10 rolls
    }, 600);
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  return (
    <div className={`app-container ${darkMode ? 'dark' : 'light'}`}>
      <div className="content-wrapper">
        <header>
          <h1>Dice Roller</h1>
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>
        </header>

        <main>
          <div className="dice-section">
            <Dice value={diceValue} rolling={isRolling} />
            <div className="value-display">
              {isRolling ? 'Rolling...' : `Value: ${diceValue}`}
            </div>
            <button 
              className="roll-button" 
              onClick={rollDice}
              disabled={isRolling}
            >
              Roll Dice
            </button>
          </div>

          <History rolls={history} />
        </main>

        <footer>
          <p>© 2026 Dice Roller App</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
