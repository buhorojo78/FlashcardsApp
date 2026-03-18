import { useState } from "react";
import { HomePage } from "./HomePage";
import { CategorySelectionPage } from "./CategorySelectionPage";
import { StatsPage } from "./StatsPage";

export type AppPage = "home" | "study-categories" | "quiz-categories" | "stats";

export function App() {
  const [page, setPage] = useState<AppPage>("home");

  if (page === "stats") {
    return <StatsPage onBack={() => setPage("home")} />;
  }

  if (page === "study-categories") {
    return <CategorySelectionPage mode="study" onBack={() => setPage("home")} />;
  }

  if (page === "quiz-categories") {
    return <CategorySelectionPage mode="quiz" onBack={() => setPage("home")} />;
  }

  return (
    <HomePage
      onGoToStudy={() => setPage("study-categories")}
      onGoToQuiz={() => setPage("quiz-categories")}
      onGoToStats={() => setPage("stats")}
    />
  );
}
