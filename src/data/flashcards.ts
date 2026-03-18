export type CategoryId = "animals" | "food" | "verbs";

export type QuizConfig =
  | {
      type: "multiple-choice";
      options: string[];
    }
  | {
      type: "fill-in-the-blank";
    };

export type Flashcard = {
  category: CategoryId;
  spanish: string;
  english: string;
  quiz: QuizConfig;
};

export const flashcards: Flashcard[] = [
  // Animals
  {
    category: "animals",
    spanish: "el gato",
    english: "the cat",
    quiz: {
      type: "multiple-choice",
      options: ["the dog", "the house", "the cat", "the bird"]
    }
  },
  {
    category: "animals",
    spanish: "el perro",
    english: "the dog",
    quiz: {
      type: "multiple-choice",
      options: ["the horse", "the dog", "the cow", "the fish"]
    }
  },
  {
    category: "animals",
    spanish: "el pájaro",
    english: "the bird",
    quiz: {
      type: "fill-in-the-blank"
    }
  },
  // Food
  {
    category: "food",
    spanish: "la manzana",
    english: "the apple",
    quiz: {
      type: "multiple-choice",
      options: ["the apple", "the bread", "the cheese", "the soup"]
    }
  },
  {
    category: "food",
    spanish: "el pan",
    english: "the bread",
    quiz: {
      type: "multiple-choice",
      options: ["the water", "the bread", "the rice", "the egg"]
    }
  },
  {
    category: "food",
    spanish: "el queso",
    english: "the cheese",
    quiz: {
      type: "fill-in-the-blank"
    }
  },
  // Verbs
  {
    category: "verbs",
    spanish: "comer",
    english: "to eat",
    quiz: {
      type: "multiple-choice",
      options: ["to run", "to sleep", "to eat", "to drink"]
    }
  },
  {
    category: "verbs",
    spanish: "beber",
    english: "to drink",
    quiz: {
      type: "multiple-choice",
      options: ["to read", "to drink", "to write", "to open"]
    }
  },
  {
    category: "verbs",
    spanish: "leer",
    english: "to read",
    quiz: {
      type: "fill-in-the-blank"
    }
  }
];

export const categories = [
  {
    id: "animals" as const,
    label: "Animals",
    cardCount: flashcards.filter((card) => card.category === "animals").length
  },
  {
    id: "food" as const,
    label: "Food",
    cardCount: flashcards.filter((card) => card.category === "food").length
  },
  {
    id: "verbs" as const,
    label: "Verbs",
    cardCount: flashcards.filter((card) => card.category === "verbs").length
  }
];

