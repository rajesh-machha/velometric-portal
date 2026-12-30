import { expect, test } from "@playwright/test";

test.describe("VeloMetric Client Portal", () => {
  test("renders core delivery sections and matches visual baseline", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /Apex FinTech Solutions/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Live Delivery Milestones" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "SLA Compliance" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Sprint Outcomes" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Invoice & Retainer Tracker" })
    ).toBeVisible();

    await expect(page).toHaveScreenshot("portal-baseline.png", {
      fullPage: true,
      maxDiffPixelRatio: 0.02,
    });
  });

  test("filters invoice rows by status", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Paid" }).click();
    await expect(page.getByTestId("invoice-row-INV-2026-11")).toBeVisible();
    await expect(page.getByTestId("invoice-row-INV-2026-12")).toBeHidden();

    await page.getByRole("button", { name: "Overdue" }).click();
    await expect(page.getByTestId("invoice-row-INV-2026-09")).toBeVisible();
    await expect(page.getByTestId("invoice-row-INV-2026-11")).toBeHidden();

    await page.getByRole("button", { name: "All" }).click();
    await expect(page.getByTestId("invoice-row-INV-2026-12")).toBeVisible();
  });
});
