import { Fragment } from "react/jsx-runtime";
import "./WordChain.css";

interface WordChainProps {
  words: string[];
}

export function WordChain({ words }: WordChainProps) {
  if (words.length === 0) return;

  const lastWord = words.length - 1;

  return (
    <div className="wordContainer">
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="wordChainItem">
            {i % 3 !== 0 && <span className="wordChainArrow">→</span>}

            {i === lastWord ? (
              <>
                {word.slice(0, -1)}
                <span className="wordChainLastLetter">{word.slice(-1)}</span>
              </>
            ) : (
              word
            )}
          </span>
          {(i + 1) % 3 === 0 && <span className="wordChainBreak" />}
        </Fragment>
      ))}
    </div>
  );
}
