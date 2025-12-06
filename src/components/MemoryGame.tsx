import { useDispatch, useSelector } from "react-redux";
import "./MemoryGame.css";
import type { RootState } from "../store";
import { checkMath, flipCard, resetGame, tick } from "../store/gameSlice";
import { useEffect } from "react";

export default function Game() {
  const dispatch = useDispatch();
  const { deck, openCards, moves, timeLeft, showPopup } = useSelector(
    (state: RootState) => state.game
  );

  useEffect(() => {
    if (openCards.length === 2) {
      setTimeout(() => {
        dispatch(checkMath());
      }, 800);
    }
  }, [openCards, dispatch]);

  useEffect(() => {
    if (timeLeft < 0) return;

    const timer = setInterval(() => {
      dispatch(tick());
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, dispatch]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div>
      <div className="control">
        <span>Number of Moves: {moves}</span>
        <span className="timer">Time: {formatTime(timeLeft)}</span>
      </div>

      <div className="grid">
        {deck.map((card: any, index: number) => (
          <div
            key={index}
            className={`card ${
              openCards.includes(index) || card.matched ? "flipped" : ""
            }`}
            onClick={() => dispatch(flipCard(index))}
          >
            <div className="card-inner">
              <div className="front-card">?</div>
              <div className="back-card">
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${card.pokemonId}.png`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="btn">
        <button onClick={() => dispatch(resetGame())}>Reset</button>
      </div>

      {showPopup && (
        <div className="popup">
          <div className="content">
            <h2>Time's up!</h2>
            <p>You can reset the game to try again</p>
            <button onClick={() => dispatch(resetGame())}>Reset Game</button>
          </div>
        </div>
      )}
    </div>
  );
}
