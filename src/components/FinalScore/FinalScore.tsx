import { useState } from "react";
import RetryIcon from "../../assets/icons/RetryIcon";
import { useLeaderboard } from "../../context/LeaderboardContext";
import Leaderboard from "../Leaderboard/Leaderboard";
import "./FinalScore.css";

interface FinalScoreProps {
  words: string[];
  score: number;
  onRetry: () => void;
}

export default function FinalScore({ words, score, onRetry }: FinalScoreProps) {
  const { addEntry } = useLeaderboard();
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  const wordLabel = words.length === 1 ? "palabra" : "palabras";

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    addEntry({ name: trimmed, score, wordCount: words.length });
    setSaved(true);
  };

  return (
    <div className="container">
      <div className="textContainer">
        <span className="finalText">
          ¡Terminaste con {score} puntos y encadenaste {words.length}{" "}
          {wordLabel}!
        </span>
      </div>

      {!saved && score > 0 && (
        <div className="saveScore">
          <input
            className="inputField"
            value={name}
            maxLength={16}
            placeholder="Tu nombre"
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
          <button onClick={handleSave}>Guardar puntaje</button>
        </div>
      )}

      <Leaderboard />

      <div className="buttonContainer">
        <button className="retryButton" onClick={onRetry}>
          <RetryIcon size={18} />
          <span>Jugar de nuevo</span>
        </button>
      </div>
    </div>
  );
}
