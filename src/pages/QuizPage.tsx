import type { CategoryId } from "../data/flashcards";

type QuizPageProps = {
  category: CategoryId;
  onBack: () => void;
};

export function QuizPage({ category, onBack }: QuizPageProps) {
  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <button type="button" className="back-button" onClick={onBack}>
            ← Back
          </button>
          <h2>Quiz: {category}</h2>
        </header>
        <p className="subtitle">Quiz mode will be implemented in Phase 4.</p>
      </section>
    </main>
  );
}

