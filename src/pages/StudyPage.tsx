import { useMemo } from "react";
import type { CategoryId } from "../data/flashcards";
import { flashcards } from "../data/flashcards";
import { Flashcard } from "../components/Flashcard";

type StudyPageProps = {
  category: CategoryId;
  onBack: () => void;
};

export function StudyPage({ category, onBack }: StudyPageProps) {
  const cards = useMemo(
    () => flashcards.filter((card) => card.category === category),
    [category]
  );

  const firstCard = cards[0];

  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <button type="button" className="back-button" onClick={onBack}>
            ← Back
          </button>
          <h2>Study: {category}</h2>
        </header>

        {firstCard ? (
          <div className="study-area">
            <Flashcard spanish={firstCard.spanish} english={firstCard.english} />
            <p className="note" style={{ marginTop: "1rem" }}>
              Phase 2 focuses on the flashcard flip interaction; session controls come next.
            </p>
          </div>
        ) : (
          <p className="subtitle">No cards found for this category.</p>
        )}
      </section>
    </main>
  );
}

