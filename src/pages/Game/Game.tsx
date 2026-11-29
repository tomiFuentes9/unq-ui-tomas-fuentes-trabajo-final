import GameInput from "../../components/GameInput/GameInput";
import { useCallback, useState } from "react";
import Timer from "../../components/Timer/Timer.tsx";
import { WordChain } from "../../components/WordChain/WordChain.tsx";
import FinalScore from "../../components/FinalScore/FinalScore.tsx";

export default function Game() {
  const [lastWord, setLastWord] = useState("");
  const [words, setWords] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [checking, setChecking] = useState(false);

  const [running, setRunning] = useState(false);

  const [resetKey, setResetKey] = useState(0);

  const handleFinish = useCallback(() => {
    setRunning(false);
    setFinished(true);
  }, []);

  const handleReset = () => {
    setResetKey((prev) => prev + 1);
    setRunning(true);
  };

  const handleValidWord = (word: string) => {
    setScore((prev) => prev + word.length);
    setWords((prev) => [...prev, word.toUpperCase()]);
    setLastWord(word);
    handleReset();
  };

  return finished ? (
    <FinalScore words={words} score={score} />
  ) : (
    <div className="container">
      <h1 className="title">PALABRAS ENCADENADAS</h1>
      <div className="pointsContainer">
        <span className="points">Puntos: {score}</span>
      </div>

      <GameInput
        lastWord={lastWord}
        handleValidWord={handleValidWord}
        finished={finished}
        words={words}
        checking={checking}
        setChecking={setChecking}
      />
      <Timer
        duration={15}
        running={running}
        resetKey={resetKey}
        onFinish={handleFinish}
        checking={checking}
      />
      <WordChain words={words} />
    </div>
  );
}
