import { useState } from "react";
import { HomePage } from "./HomePage";
import { CategorySelectionPage } from "./CategorySelectionPage";
import { StatsPage } from "./StatsPage";
import type { CategoryId } from "../data/flashcards";
import { StudyPage } from "./StudyPage";
import { QuizPage } from "./QuizPage";

export type AppPage =
  | "home"
  | "study-categories"
  | "quiz-categories"
  | "study-session"
  | "quiz-session"
  | "stats";

export function App() {
  const [page, setPage] = useState<AppPage>("home");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);

  type SessionPage = "study-session" | "quiz-session";

  const goHome = () => setPage("home");
  const goToSession =
    (sessionPage: SessionPage) =>
    (category: CategoryId): void => {
      setSelectedCategory(category);
      setPage(sessionPage);
    };

  if (page === "stats") {
    return <StatsPage onBack={goHome} />;
  }

  if (page === "study-categories") {
    return (
      <CategorySelectionPage
        mode="study"
        onBack={goHome}
        onSelectCategory={goToSession("study-session")}
      />
    );
  }

  if (page === "quiz-categories") {
    return (
      <CategorySelectionPage
        mode="quiz"
        onBack={goHome}
        onSelectCategory={goToSession("quiz-session")}
      />
    );
  }

  if (page === "study-session" && selectedCategory) {
    return <StudyPage category={selectedCategory} onBack={() => setPage("study-categories")} />;
  }

  if (page === "quiz-session" && selectedCategory) {
    return <QuizPage category={selectedCategory} onBack={() => setPage("quiz-categories")} />;
  }

  return (
    <HomePage
      onGoToStudy={() => setPage("study-categories")}
      onGoToQuiz={() => setPage("quiz-categories")}
      onGoToStats={() => setPage("stats")}
    />
  );
}
