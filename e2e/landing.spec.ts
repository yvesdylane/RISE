import { test, expect } from "@playwright/test";

test.describe("RISE landing page", () => {
  test("picks French for a French browser", async ({ browser }) => {
    const context = await browser.newContext({ locale: "fr-FR" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/fr$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator("h1")).toHaveText("Chaque connexion est une opportunité.");
    await context.close();
  });

  test("switches language and remembers the choice", async ({ browser }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    await page.getByRole("button", { name: "FR", exact: true }).click();
    await expect(page).toHaveURL(/\/fr/);
    await expect(page.locator("h1")).toHaveText("Chaque connexion est une opportunité.");
    await page.goto("/");
    await expect(page).toHaveURL(/\/fr$/);
    await context.close();
  });

  test("renders every section", async ({ page }) => {
    await page.goto("/en");
    await expect(page).toHaveTitle(/RISE Social Nexus/);
    for (const id of ["problem", "features", "journey", "community", "who", "guide", "mission", "download"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    await expect(page.locator(".node")).toHaveCount(9);
  });

  test("scrolling turns the feature wheel", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator(".panel h3")).toHaveText("Social feed");
    const scrollWheelTo = (fraction: number) =>
      page.evaluate((f) => {
        const s = document.getElementById("features")!;
        window.scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * f + 1, behavior: "instant" });
      }, fraction);

    await scrollWheelTo(0.5);
    await expect(page.locator(".panel h3")).toHaveText("Reels");
    await scrollWheelTo(1);
    await expect(page.locator(".panel h3")).toHaveText("Shop and certification");
    await expect(page.getByText("9 / 9")).toBeVisible();

    // The arrow button turns the wheel back one step.
    await page.getByRole("button", { name: "Previous feature" }).click();
    await expect(page.locator(".panel h3")).toHaveText("RISE Professionnel");
  });

  test("night mode persists across reloads", async ({ page }) => {
    await page.goto("/en");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "light");
    await page.getByRole("button", { name: "Switch to night mode" }).click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");
  });

  test("Get RISE links to the web app, or to the download section when it is not configured", async ({ page }) => {
    await page.goto("/en");
    const href = await page.locator("#top").getByRole("link", { name: "Get RISE" }).getAttribute("href");
    expect(href === "#download" || /^https?:\/\//.test(href ?? "")).toBe(true);
  });
});
