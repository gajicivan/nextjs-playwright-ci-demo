import { test, expect } from "@playwright/test";

test.describe("Route protection", () => {
  test("unauthenticated /dashboard redirects to /login", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login$/);
  });

  test("root path redirects unauthenticated users to /login", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/login$/);
  });

  test("authenticated users landing on root go to the dashboard", async ({
    page,
  }) => {
    // Authenticate first.
    await page.goto("/login");
    await page.getByLabel("Username").fill("demo");
    await page.getByLabel("Password").fill("Password123!");
    await page.getByRole("button", { name: /sign in/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);

    // Visiting root now forwards to the dashboard.
    await page.goto("/");
    await expect(page).toHaveURL(/\/dashboard$/);
  });
});
