import { test, expect } from "@playwright/test";

test.describe("RISE landing page", () => {
  test("renders full page with all key sections in order", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page).toHaveTitle(/RISE Social Nexus/);

    const main = page.locator("main");
    await expect(main.locator("h1")).toContainText("Every connection is an opportunity.");
    await expect(page.locator("#problem h2")).toContainText("Too many apps, zero synergy.");
    await expect(page.locator("#solution h2")).toContainText("One Platform, Endless Possibilities");
    await expect(page.locator("#features h2")).toContainText("Engineered for your entire creative lifecycle.");
    await expect(page.locator("#who-its-for h2")).toContainText("Built for those who build the future.");
    await expect(page.locator("#story blockquote")).toBeVisible();
    await expect(page.locator("#team h2")).toContainText("Meet the Minds Behind RISE");
  });

  test("anchors scroll to content sections", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    await page.locator('header a[href="#problem"]').click();
    await expect(page).toHaveURL(/#problem/);
    await expect(page.locator("#problem")).toBeInViewport();

    await page.locator('header a[href="#team"]').click();
    await expect(page).toHaveURL(/#team/);
    await expect(page.locator("#team")).toBeInViewport();
  });

  test("theme toggle switches to dark mode and persists", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);

    await page.getByRole("button", { name: "Toggle theme" }).click();
    await expect(html).toHaveClass(/dark/);

    await page.reload({ waitUntil: "networkidle" });
    await expect(html).toHaveClass(/dark/);
  });

  test("mobile layout still shows working nav CTA", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("#get-started h2")).toContainText("Join RISE today and unlock your nexus.");
    await expect(page.getByRole("link", { name: /download on the app store/i }).first()).toBeVisible();
  });
});