import { test, expect } from "@playwright/test";

test.describe("Login flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("renders the login form", { tag: "@smoke" }, async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Sign in" }),
    ).toBeVisible();
    await expect(page.getByTestId("tagline")).toHaveText(
      "Welcome back — please log in to continue.",
    );
    await expect(page.getByLabel("Username")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /sign in/i }),
    ).toBeVisible();
  });

  test("shows an error when fields are empty", async ({ page }) => {
    await page.getByRole("button", { name: /sign in/i }).click();
    await expect(page.getByTestId("login-error")).toHaveText(
      "Please enter both username and password.",
    );
  });

  test("shows an error for invalid credentials", async ({ page }) => {
    await page.getByLabel("Username").fill("demo");
    await page.getByLabel("Password").fill("wrong-password");
    await page.getByRole("button", { name: /sign in/i }).click();

    await expect(page.getByTestId("login-error")).toHaveText(
      "Invalid username or password.",
    );
    // Still on the login page.
    await expect(page).toHaveURL(/\/login$/);
  });

  test("logs in with valid credentials and reaches the dashboard", {
    tag: "@smoke",
  }, async ({ page }) => {
    await page.getByLabel("Username").fill("demo");
    await page.getByLabel("Password").fill("Password123!");
    await page.getByRole("button", { name: /sign in/i }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByTestId("welcome")).toContainText("Welcome back");
    await expect(page.getByTestId("welcome")).toContainText("demo");
  });

  test("can log out and is sent back to login", async ({ page }) => {
    // Log in first.
    await page.getByLabel("Username").fill("demo");
    await page.getByLabel("Password").fill("Password123!");
    await page.getByRole("button", { name: /sign in/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);

    // Then log out.
    await page.getByTestId("logout").click();
    await expect(page).toHaveURL(/\/login$/);

    // The dashboard is protected again after logout.
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login$/);
  });
});
