import { useState, useRef, useEffect } from "react";
import { checkWord } from "../../services/wordService";
import "./GameInput.css";

interface GameInputProps {
  handleValidWord: (word: string) => void;
  finished: boolean;
  words: string[];
  checking: boolean;
  setChecking: Function;
}

export default function GameInput({
  handleValidWord,
  finished,
  words,
  checking,
  setChecking,
}: GameInputProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [lastLetter, setLastLetter] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const startsWithLastLetter = (word: string) => {
    if (!lastLetter) return true;
    return word[0] === lastLetter;
  };

  const alreadyUsed = (word: string) => {
    return words.includes(word);
  };

  const normalizeWord = (word: string) => word.normalize().trim().toLowerCase();

  const checkRules = (word: string): string | null => {
    if (!startsWithLastLetter(word)) {
      return `La palabra no respeta la regla de encadenamiento. Tiene que empezar con "${lastLetter.toUpperCase()}"`;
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

    const rulesError = checkRules(newWord);
    if (rulesError) {
      setError(rulesError);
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
      setLastLetter(newWord[newWord.length - 1]);
      handleValidWord(newWord);
      setValue("");
    } catch {
      setError("No fue posible chequear la palabra");
    } finally {
      setChecking(false);
    }
  };

  const handleChange = (word: string) => {
    setValue(word);
    setError("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleCheck(value);
  };

  useEffect(() => {
    if (!checking && !finished) {
      inputRef.current?.focus();
    }
  }, [checking, finished]);

  useEffect(() => {
    if (finished) {
      setValue("");
      setError("");
      setLastLetter("");
    }
  }, [finished]);

  return (
    <div className="gameInput">
      {error && <p className="inputError">{error}</p>}
      {checking && <p className="inputChecking">Chequeando palabra...</p>}
      <input
        ref={inputRef}
        className="inputField"
        type="text"
        value={value}
        placeholder={"Escribi una palabra y toca enter para arrancar"}
        disabled={checking}
        onChange={(event) => handleChange(event.target.value)}
        onKeyDown={handleKeyPress}
        autoComplete="off"
        autoFocus={true}
      />
    </div>
  );
}
