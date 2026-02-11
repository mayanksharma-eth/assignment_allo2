import { expect, test } from "@playwright/test";

test("home loads and shows header + summary", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "BNC Analytics",
    }),
  ).toBeVisible();

  await expect(page.getByTestId("summary-line")).toContainText(
    "shareholders",
  );
  await expect(page.getByTestId("sign-in-button")).toBeVisible();
});

test("sorting by shares changes first visible table row", async ({ page }) => {
  await page.goto("/");

  const firstBefore = await page.getByTestId("table-row-0-name").textContent();

  await page.getByTestId("sort-shares").click();
  await page.getByTestId("sort-shares").click();

  const firstAfter = await page.getByTestId("table-row-0-name").textContent();

  expect(firstBefore).not.toEqual(firstAfter);
});

test("search filters shareholder results", async ({ page }) => {
  await page.goto("/");

  await page.getByTestId("shareholder-search").fill("Public Investors");

  await expect(page.getByTestId("summary-line")).toContainText("1 of 150");
  await expect(page.getByTestId("table-row-0-name")).toHaveText("Public Investors");
});

test("shareholder row expands to show details and address", async ({ page }) => {
  await page.goto("/");

  await page.getByTestId("table-row-0-toggle").click();

  await expect(page.getByTestId("table-row-0-expanded")).toContainText("Details");
  await expect(page.getByTestId("table-row-0-expanded")).toContainText("Address");
});

test("transfer route renders broker selector and selected instructions", async ({
  page,
}) => {
  await page.goto("/transfer");

  await expect(
    page.getByRole("heading", { name: "DTC Transfer Instructions" }),
  ).toBeVisible();

  await expect(page.getByTestId("broker-select")).toBeVisible();
  await expect(page.getByTestId("selected-broker-card")).toContainText(
    "ABN AMRO CLEARING USA LLC",
  );

  const fidelityValue = await page
    .getByTestId("broker-select")
    .locator("option", { hasText: "FIDELITY BROKERAGE SERVICES LLC" })
    .first()
    .getAttribute("value");

  expect(fidelityValue).not.toBeNull();
  await page.getByTestId("broker-select").selectOption(fidelityValue!);

  await expect(page.getByTestId("selected-broker-card")).toContainText(
    "FIDELITY BROKERAGE SERVICES LLC",
  );
  await expect(page.getByTestId("transfer-markdown")).toContainText(
    "fidelity.com",
  );
});
