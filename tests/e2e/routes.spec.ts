import { expect, test, type Page } from "@playwright/test";

const seededUser = {
  email: "builder@example.com",
  password: "123456",
};

async function waitForStableUi(page: Page) {
  await page.waitForLoadState("networkidle");
  await page.waitForFunction(() =>
    "fonts" in document ? document.fonts.status === "loaded" : true,
  );
}

async function signIn(page: Page) {
  await page.getByLabel("Email").fill(seededUser.email);
  await page.getByLabel("Password").fill(seededUser.password);
  await page.getByRole("button", { name: "Sign in" }).click();
}

async function currentPath(page: Page) {
  const url = new URL(page.url());
  return `${url.pathname}${url.search}`;
}

test("landing route renders the marketing shell without hash routing", async ({
  page,
}) => {
  await page.goto("/landing");
  await waitForStableUi(page);

  await expect(page).toHaveURL(/\/landing$/);
  await expect(
    page.getByRole("heading", { name: "Build Your Own Algorithm" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Create account" })).toBeVisible();
  await expect(page.getByText("Save anything")).toBeVisible();
  await expect(page).toHaveScreenshot("landing-shell.png", {
    animations: "disabled",
  });
});

test("direct login route resolves to the auth screen", async ({ page }) => {
  await page.goto("/login");
  await waitForStableUi(page);

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
});

test("protected storybook route redirects through login and lands on storybook after auth", async ({
  page,
}) => {
  await page.goto("/storybook");
  await waitForStableUi(page);

  await expect.poll(() => currentPath(page)).toBe("/login?redirectTo=/storybook");

  await signIn(page);
  await expect.poll(() => currentPath(page)).toBe("/storybook");

  await waitForStableUi(page);
  await expect(page.getByText("Design storybook").first()).toBeVisible();
  await expect(page.getByText("System state")).toBeVisible();
  await expect(page.getByText("CSS variables mapped to Figma")).toBeVisible();
  await expect(page).toHaveScreenshot("storybook-shell.png", {
    animations: "disabled",
  });
});

test("protected graph route keeps the graph as the default interactive surface after auth", async ({
  page,
}) => {
  await page.goto("/graph");
  await waitForStableUi(page);

  await expect.poll(() => currentPath(page)).toBe("/login?redirectTo=/graph");

  await signIn(page);
  await expect.poll(() => currentPath(page)).toBe("/graph");

  await waitForStableUi(page);

  const graphSettings = page.locator(".graph-panel .setting-card").first();
  const graphStage = page.locator(".graph-stage");
  const selectedCard = page.locator(".graph-panel .setting-card").nth(1);
  const motionNode = page
    .locator(".graph-overlay")
    .getByRole("button", { name: "Motion without ornament", exact: true });

  await expect(
    page.getByRole("heading", { name: "Knowledge graph" }),
  ).toBeVisible();
  await expect(graphStage).toHaveClass(/renderer-constellation/);
  await expect(
    graphSettings.getByRole("button", { name: "Constellation", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    graphSettings.getByRole("button", { name: "1", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("No card selected.")).toBeVisible();
  await expect(page.locator(".graph-overlay .graph-node")).toHaveCount(10);

  await motionNode.click();
  await expect(
    page.getByRole("heading", { name: "Motion without ornament" }),
  ).toBeVisible();
  await expect(selectedCard.getByText("The room tilt interaction")).toBeVisible();

  const outlineToggle = graphSettings.getByRole("button", {
    name: "Outline",
    exact: true,
  });
  await outlineToggle.click();
  await expect(outlineToggle).toHaveAttribute("aria-pressed", "true");
  await expect(graphStage).toHaveClass(/renderer-outline/);
});
