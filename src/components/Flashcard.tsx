import { useMemo, useState } from "react";

type FlashcardProps = {
  spanish: string;
  english: string;
};

export function Flashcard({ spanish, english }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const ariaLabel = useMemo(() => {
    const face = isFlipped ? "English translation" : "Spanish word";
    return `Flashcard. Showing ${face}. Click to flip.`;
  }, [isFlipped]);

  return (
    <button
      type="button"
      className="flashcard"
      data-testid="flashcard"
      aria-label={ariaLabel}
      onClick={() => setIsFlipped((prev) => !prev)}
    >
      <span
        data-testid="flashcard-inner"
        className={`flashcard-inner ${isFlipped ? "is-flipped" : ""}`}
      >
        <span className="flashcard-face flashcard-front">
          <span className="flashcard-label">Spanish</span>
          <span data-testid="flashcard-spanish" className="flashcard-text flashcard-text-spanish">
            {spanish}
          </span>
          <span className="flashcard-hint">Click to reveal English</span>
        </span>
        <span className="flashcard-face flashcard-back">
          <span className="flashcard-label">English</span>
          <span data-testid="flashcard-english" className="flashcard-text flashcard-text-english">
            {english}
          </span>
          <span className="flashcard-hint">Click to go back</span>
        </span>
      </span>
    </button>
  );
}

