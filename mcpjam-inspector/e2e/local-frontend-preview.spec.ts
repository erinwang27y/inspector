import { test, expect } from "@playwright/test";

test.setTimeout(120_000);

// Opt in against a running development instance; production keeps its auth gates.
test.skip(
  process.env.MCPJAM_TEST_LOCAL_FRONTEND_PREVIEW !== "true",
  "Requires local frontend preview",
);

test("renders the original Playground and navigation when cloud requests fail", async ({
  page,
}, testInfo) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.route("**/api/**", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "Cloud backend unavailable" }),
    }),
  );
  await page.route("**/api/session-token", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "Local API unavailable" }),
    }),
  );
  await page.route(/^https:\/\//, (route) => route.abort());
  await page.addInitScript(() => {
    if (!localStorage.getItem("themeMode"))
      localStorage.setItem("themeMode", "light");
  });
  await page.goto("/playground");
  await expect(
    page.getByText("Local frontend preview.", { exact: false }),
  ).toBeVisible({ timeout: 90_000 });
  await expect(
    page.getByRole("button", { name: "Client: Select client", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("This is your playground for MCP.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Guest session limit reached", { exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("textbox", {
      name: "Try a prompt that could call your tools...",
      exact: true,
    }),
  ).toBeEnabled();
  await page.screenshot({
    path: testInfo.outputPath("playground-light.png"),
    fullPage: true,
  });
  await page.evaluate(() => localStorage.setItem("themeMode", "dark"));
  await page.reload();
  await expect(
    page.getByText("This is your playground for MCP.", { exact: true }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.screenshot({
    path: testInfo.outputPath("playground-dark.png"),
    fullPage: true,
  });
  expect(pageErrors).toEqual([]);
});

test("keeps navigation available on backend-dependent pages", async ({
  page,
}) => {
  await page.route("**/api/web/**", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "Cloud backend unavailable" }),
    }),
  );
  await page.route(/^https:\/\//, (route) => route.abort());
  for (const path of [
    "/registry",
    "/evaluate",
    "/swarms",
    "/user-testing",
    "/playground",
  ]) {
    await page.goto(path);
    await expect(
      page.getByText("Local frontend preview.", { exact: false }),
    ).toBeVisible({ timeout: 90_000 });
    await expect(
      page.getByRole("button", { name: "Playground", exact: true }),
    ).toBeVisible();
  }
});
