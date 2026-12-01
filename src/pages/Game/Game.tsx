import { useCallback, useState } from "react";
import GameInput from "../../components/GameInput/GameInput";
import Timer from "../../components/Timer/Timer.tsx";
import { WordChain } from "../../components/WordChain/WordChain.tsx";
import FinalScore from "../../components/FinalScore/FinalScore.tsx";

const ROUND_DURATION_SECONDS = 15;

type GameStatus = "idle" | "playing" | "finished";

export default function Game() {
  const [words, setWords] = useState<string[]>([]);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [checking, setChecking] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  const score = words.reduce((total, word) => total + word.length, 0);

  const handleFinish = useCallback(() => setStatus("finished"), []);

  const handleValidWord = (word: string) => {
    setWords((prev) => [...prev, word.toUpperCase()]);
    setTimerKey((prev) => prev + 1); // reinicia el timer
    setStatus("playing");
  };

  const handleRetry = () => {
    setWords([]);
    setStatus("idle");
  };

  if (status === "finished") {
    return <FinalScore words={words} score={score} onRetry={handleRetry} />;
  }

  return (
    <div className="container">
      <h1 className="title">PALABRAS ENCADENADAS</h1>

      <div className="pointsContainer">
        <span className="points">Puntos: {score}</span>
      </div>

      <GameInput
        onValidWord={handleValidWord}
        words={words}
        checking={checking}
        onCheckingChange={setChecking}
      />
      <Timer
        key={timerKey}
        duration={ROUND_DURATION_SECONDS}
        running={status === "playing"}
        checking={checking}
        onFinish={handleFinish}
      />
      <WordChain words={words} />
    </div>
  );
}
