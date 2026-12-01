import "./FinalScore.css";
import RetryIcon from "../../assets/icons/RetryIcon";

interface FinalScoreProps {
  words: string[];
  score: number;
  onRetry: () => void;
}

export default function FinalScore({ words, score, onRetry }: FinalScoreProps) {
  const wordLabel = words.length === 1 ? "palabra" : "palabras";

  return (
    <div className="container">
      <div className="textContainer">
        <span className="finalText">
          ¡Terminaste con {score} puntos y encadenaste {words.length}{" "}
          {wordLabel}!
        </span>
      </div>
      <div className="buttonContainer">
        <button className="retryButton" onClick={onRetry}>
          <RetryIcon size={18} />
          <span>Jugar de nuevo</span>
        </button>
      </div>
    </div>
  );
}
