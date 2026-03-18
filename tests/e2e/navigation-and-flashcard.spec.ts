import { expect, test } from "@playwright/test";

test("Home page navigates to Study categories", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("heading", { name: "Spanish Flashcards" }).waitFor();
  await page.getByRole("button", { name: "Study Mode" }).click();

  await expect(page.getByRole("heading", { name: "Study Categories" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Animals" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Food" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Verbs" })).toBeVisible();
});

test("Home page navigates to Quiz categories", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Quiz Mode" }).click();
  await expect(page.getByRole("heading", { name: "Quiz Categories" })).toBeVisible();
});

test("Study flow: select category, flip flashcard, verify colors", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Study Mode" }).click();

  await expect(page.getByRole("heading", { name: "Study Categories" })).toBeVisible();
  await page.getByRole("button", { name: "Animals" }).click();

  await expect(page.getByRole("heading", { name: "Study: animals" })).toBeVisible();

  const flashcard = page.getByTestId("flashcard");
  const inner = page.getByTestId("flashcard-inner");
  const spanish = page.getByTestId("flashcard-spanish");
  const english = page.getByTestId("flashcard-english");

  await expect(flashcard).toBeVisible();
  await expect(inner).not.toHaveClass(/is-flipped/);

  await expect(spanish).toHaveText("el gato");

  // Spanish is yellow (#fde047) => rgb(253, 224, 71)
  await expect(spanish).toHaveCSS("color", "rgb(253, 224, 71)");

  await flashcard.click();
  await expect(inner).toHaveClass(/is-flipped/);

  await expect(english).toHaveText("the cat");
  // English is red (#f87171) => rgb(248, 113, 113)
  await expect(english).toHaveCSS("color", "rgb(248, 113, 113)");
});

