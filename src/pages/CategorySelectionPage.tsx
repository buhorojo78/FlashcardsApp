import { categories } from "../data/flashcards";
import type { CategoryId } from "../data/flashcards";

type CategorySelectionPageProps = {
  mode: "study" | "quiz";
  onBack: () => void;
  onSelectCategory: (category: CategoryId) => void;
};

export function CategorySelectionPage({
  mode,
  onBack,
  onSelectCategory
}: CategorySelectionPageProps) {
  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <button type="button" className="back-button" onClick={onBack}>
            ← Back
          </button>
          <h2>{mode === "study" ? "Study Categories" : "Quiz Categories"}</h2>
        </header>
        <p className="subtitle">Choose a category to begin.</p>
        <ul className="category-list">
          {categories.map((category) => (
            <li key={category.id} className="category-item">
              <button
                type="button"
                className="category-button"
                onClick={() => onSelectCategory(category.id)}
              >
                <span className="category-name">{category.label}</span>
                <span className="category-count">{category.cardCount} cards</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="note">
          You’re starting {mode === "study" ? "a study session" : "a quiz session"} for the selected
          category.
        </p>
      </section>
    </main>
  );
}
