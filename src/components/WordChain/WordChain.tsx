import { Fragment } from "react";
import "./WordChain.css";

interface WordChainProps {
  words: string[];
}

const WORDS_PER_ROW = 3;

export function WordChain({ words }: WordChainProps) {
  if (words.length === 0) return null;

  const lastIndex = words.length - 1;

  return (
    <div className="wordContainer">
      {words.map((word, i) => {
        const startsRow = i % WORDS_PER_ROW === 0;
        const endsRow = (i + 1) % WORDS_PER_ROW === 0;

        return (
          <Fragment key={word}>
            <span className="wordChainItem">
              {!startsRow && <span className="wordChainArrow">→</span>}
              {i === lastIndex ? (
                <>
                  {word.slice(0, -1)}
                  <span className="wordChainLastLetter">{word.slice(-1)}</span>
                </>
              ) : (
                word
              )}
            </span>
            {endsRow && <span className="wordChainBreak" />}
          </Fragment>
        );
      })}
    </div>
  );
}
