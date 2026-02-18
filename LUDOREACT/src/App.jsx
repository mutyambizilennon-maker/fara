import { useState } from "react";
import "./App.css";

const colors = ["red", "green", "yellow", "blue"];

export default function App() {
  const [dice, setDice] = useState(1);
  const [currentPlayer, setCurrentPlayer] = useState(0);

  const rollDice = () => {
    const value = Math.floor(Math.random() * 6) + 1;
    setDice(value);
    setCurrentPlayer((prev) => (prev + 1) % 4);
  };

  return (
    <div className="container">
      <h1 className="title">🎮 Ludo Game</h1>

      <div className="board">
        {colors.map((color) => (
          <div key={color} className={`home ${color}`}>
            <div className="tokens">
              {[1, 2, 3, 4].map((t) => (
                <div key={t} className="token"></div>
              ))}
            </div>
          </div>
        ))}

        <div className="center">
          <div className="dice">{dice}</div>
          <button onClick={rollDice} className="roll-btn">
            Roll Dice
          </button>
          <p className="turn">
            Turn: <span>{colors[currentPlayer].toUpperCase()}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
