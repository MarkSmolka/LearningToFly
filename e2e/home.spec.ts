import { test, expect } from "@playwright/test";

test("strona główna się ładuje", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).toBeVisible();
});
