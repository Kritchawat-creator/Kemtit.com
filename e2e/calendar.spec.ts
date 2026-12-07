import { expect, test } from "@playwright/test";

import { onboardNewUser, reviewAndSaveTask } from "./helpers";

test("ปฏิทิน: งานที่เพิ่มวันนี้ปรากฏในมุมมองสัปดาห์ เดือน และวัน", async ({ page }) => {
  await onboardNewUser(page, "calendar");

  await page.goto("/calendar?view=week&new=task");
  await page.getByLabel("ชื่องาน").fill("นัดส่งของหน้าปฏิทิน");
  await reviewAndSaveTask(page, "นัดส่งของหน้าปฏิทิน");
  await expect(page.getByText("เพิ่มงานแล้ว")).toBeVisible();

  // สัปดาห์ (default) — เห็นชื่องานในคอลัมน์วันนี้
  await page.goto("/calendar");
  await expect(page.getByRole("heading", { name: "ปฏิทิน" })).toBeVisible();
  await expect(page.getByText("นัดส่งของหน้าปฏิทิน")).toBeVisible();

  const viewTabs = page.getByRole("navigation", { name: "มุมมอง", exact: true });

  // เดือน — ช่องวันที่แสดงชื่อรายการใน accessible name ของ cell link.
  await viewTabs.getByRole("link", { name: "เดือน", exact: true }).click();
  await expect(page).toHaveURL(/view=month/);
  await expect(page.getByRole("link", { name: /นัดส่งของหน้าปฏิทิน/ })).toBeVisible();

  // วัน — date-planned tasks without a time slot stay in the unscheduled task tray.
  await viewTabs.getByRole("link", { name: "วัน", exact: true }).click();
  await expect(page).toHaveURL(/view=day/);
  await expect(
    page.getByRole("region", { name: "งาน", exact: true }).getByRole("button", {
      name: "จัดเวลา: นัดส่งของหน้าปฏิทิน",
      exact: true,
    }),
  ).toBeVisible();

  // The task remains in the unscheduled tray, while a different week has no task day card.
  await viewTabs.getByRole("link", { name: "สัปดาห์", exact: true }).click();
  await expect(page).toHaveURL(/view=week/);
  await page.getByRole("link", { name: "ถัดไป" }).click();
  await expect(
    page.getByRole("main").getByRole("list").first().getByText("นัดส่งของหน้าปฏิทิน", {
      exact: true,
    }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("region", { name: "งาน", exact: true }).getByRole("button", {
      name: "จัดเวลา: นัดส่งของหน้าปฏิทิน",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "วันนี้", exact: true }).click();
  await expect(page.getByText("นัดส่งของหน้าปฏิทิน")).toBeVisible();
});
