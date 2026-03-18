type StatsPageProps = {
  onBack: () => void;
};

export function StatsPage({ onBack }: StatsPageProps) {
  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <button type="button" className="back-button" onClick={onBack}>
            ← Back
          </button>
          <h2>Statistics</h2>
        </header>
        <p className="subtitle">
          Statistics tracking will be implemented in a later phase. For now, this page serves as a
          navigation target.
        </p>
      </section>
    </main>
  );
}
