import "./FinalScore.css";
import RetryIcon from "../../assets/icons/RetryIcon";

interface FinalScoreProps {
  words: string[];
  score: number;
  handleRetry: () => void;
}

export default function FinalScore({
  words,
  score,
  handleRetry,
}: FinalScoreProps) {
  return (
    <div className="container">
      <div className="textContainer">
        <span className="finalText">
          ¡Terminaste con {score} puntos y encadenaste {words.length}{" "}
          {words.length === 1 ? "palabra" : "palabras"}!
        </span>
      </div>
      <div className="buttonContainer">
        <button className="retryButton" onClick={handleRetry}>
          <RetryIcon size={18} />
          <span>Jugar de nuevo</span>
        </button>
      </div>
    </div>
  );
}
