interface FinalScoreProps {
  words: string[];
  score: number;
}

export default function FinalScore({ words, score }: FinalScoreProps) {
  return (
    <div className="container">
      <span>
        ¡Terminaste con {score} puntos y encadenaste {words.length} palabras!
      </span>
    </div>
  );
}
