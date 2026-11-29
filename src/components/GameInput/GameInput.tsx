import { useState } from "react";
import { checkWord } from "../../services/wordService";
import "./GameInput.css";

interface GameInputProps {
  lastWord: string;
  handleValidWord: (word: string) => void;
  finished: boolean;
  words: string[];
}

export default function GameInput({
  lastWord,
  handleValidWord,
  finished,
  words,
}: GameInputProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  const startsWithLastLetter = (word: string) => {
    if (!lastWord) return true;
    return word[0] === lastWord[lastWord.length - 1];
  };

  const alreadyUsed = (word: string) => {
    return words.includes(word);
  };

  const normalizeWord = (word: string) => word.normalize().trim().toLowerCase();

  const checkRules = (word: string): string | null => {
    if (!startsWithLastLetter(word)) {
      const expected = lastWord[lastWord.length - 1].toUpperCase();
      return `La palabra no respeta la regla de encadenamiento. Tiene que empezar con "${expected}"`;
    }

    if (alreadyUsed(word)) {
      return "La palabra ya fue utilizada";
    }

    return null;
  };

  const handleCheck = async (word: string) => {
    if (finished) return;

    const newWord = normalizeWord(word);
    if (!newWord) return;

    const localError = checkRules(newWord);
    if (localError) {
      setError(localError);
      return;
    }

    setChecking(true);

    try {
      const response = await checkWord(newWord);

      if (!response.exists) {
        setError("La palabra no existe");
        return;
      }

      setError("");
      handleValidWord(newWord);
      setValue("");
    } catch {
      setError("No fue posible chequear la palabra");
    } finally {
      setChecking(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleCheck(value);
  };

  return (
    <div className="gameInput">
      {error && <p className="inputError">{error}</p>}
      <input
        className="inputField"
        type="text"
        value={value}
        placeholder={"Escribi una palabra y toca enter para arrancar"}
        disabled={checking}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyPress}
        autoComplete="off"
      />
    </div>
  );
}
