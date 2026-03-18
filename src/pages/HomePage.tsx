type HomePageProps = {
  onGoToStudy: () => void;
  onGoToQuiz: () => void;
  onGoToStats: () => void;
};

export function HomePage({ onGoToStudy, onGoToQuiz, onGoToStats }: HomePageProps) {
  return (
    <main className="page page-home">
      <section className="card">
        <h1 className="title">Spanish Flashcards</h1>
        <p className="subtitle">Practice Spanish vocabulary with simple flashcards and quizzes.</p>
        <div className="button-grid">
          <button type="button" onClick={onGoToStudy} className="primary">
            Study Mode
          </button>
          <button type="button" onClick={onGoToQuiz} className="secondary">
            Quiz Mode
          </button>
          <button type="button" onClick={onGoToStats} className="ghost">
            Stats Page
          </button>
        </div>
      </section>
    </main>
  );
}
