import { useEffect, useRef, useState } from "react";
import { checkWord } from "../../services/wordService";
import "./GameInput.css";

interface GameInputProps {
  words: string[];
  checking: boolean;
  onCheckingChange: (checking: boolean) => void;
  onValidWord: (word: string) => void;
}

const normalizeWord = (word: string) => word.normalize().trim().toLowerCase();

export default function GameInput({
  words,
  checking,
  onCheckingChange,
  onValidWord,
}: GameInputProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const lastLetter = words[words.length - 1]?.slice(-1).toLowerCase();

  const getRuleError = (word: string): string | null => {
    if (lastLetter && !word.startsWith(lastLetter)) {
      return `La palabra no respeta la regla de encadenamiento. Tiene que empezar con "${lastLetter.toUpperCase()}"`;
    }

    if (words.includes(word.toUpperCase())) {
      return "La palabra ya fue utilizada";
    }
    return null;
  };

  const handleSubmit = async () => {
    const word = normalizeWord(value);
    if (!word) return;

    const ruleError = getRuleError(word);
    if (ruleError) {
      setError(ruleError);
      return;
    }

    onCheckingChange(true);
    try {
      const { exists } = await checkWord(word);
      if (!exists) {
        setError("La palabra no existe");
        return;
      }
      setError("");
      setValue("");
      onValidWord(word);
    } catch {
      setError("No fue posible chequear la palabra");
    } finally {
      onCheckingChange(false);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setError("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") handleSubmit();
  };

  useEffect(() => {
    if (!checking) inputRef.current?.focus();
  }, [checking]);

  return (
    <div className="gameInput">
      {error && <p className="inputError">{error}</p>}
      {checking && <p className="inputChecking">Chequeando palabra...</p>}
      <input
        ref={inputRef}
        className="inputField"
        type="text"
        value={value}
        placeholder="Escribí una palabra y tocá enter para arrancar"
        disabled={checking}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        autoComplete="off"
      />
    </div>
  );
}
