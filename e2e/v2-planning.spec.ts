import { expect, test } from "@playwright/test";

import { onboardNewUser, setTodayPriority } from "./helpers";

test("V2 planner: Inbox → Today Top 3 → Time Block → Life Habit", async ({ page }) => {
  await onboardNewUser(page, "v2-planner");

  const firstTaskTitle = "เตรียมแผน V2 วันนี้";
  const secondTaskTitle = "ตรวจลำดับงานสำคัญ V2";
  await page.goto("/inbox");
  await expect(page.getByRole("heading", { name: "กล่องเข้า", exact: true })).toBeVisible();

  await page.getByRole("textbox", { name: "งานใหม่ในกล่องเข้า" }).fill(firstTaskTitle);
  await page.getByRole("button", { name: "เก็บเข้ากล่องเข้า" }).click();
  await expect(page.getByText("เก็บงานเข้ากล่องเข้าแล้ว")).toBeVisible();
  await expect(page.getByText(firstTaskTitle)).toBeVisible();

  const inboxRow = page.getByRole("listitem").filter({ hasText: firstTaskTitle });
  await inboxRow.getByRole("button", { name: "วางวันนี้" }).click();
  const firstPlanReview = page.getByRole("dialog", { name: "ตรวจสอบวันที่วางแผน", exact: true });
  await expect(firstPlanReview).toBeVisible();
  await firstPlanReview.getByRole("button", { name: "ยืนยันการวางแผน", exact: true }).click();
  await expect(page.getByText("ย้ายงานไปแผนแล้ว")).toBeVisible();

  await page.getByRole("textbox", { name: "งานใหม่ในกล่องเข้า" }).fill(secondTaskTitle);
  await page.getByRole("button", { name: "เก็บเข้ากล่องเข้า" }).click();
  await expect(page.getByText("เก็บงานเข้ากล่องเข้าแล้ว")).toBeVisible();
  const secondInboxRow = page.getByRole("listitem").filter({ hasText: secondTaskTitle });
  await secondInboxRow.getByRole("button", { name: "วางวันนี้" }).click();
  const secondPlanReview = page.getByRole("dialog", { name: "ตรวจสอบวันที่วางแผน", exact: true });
  await expect(secondPlanReview).toBeVisible();
  await secondPlanReview.getByRole("button", { name: "ยืนยันการวางแผน", exact: true }).click();
  await expect(page.getByText("ย้ายงานไปแผนแล้ว")).toBeVisible();

  await page.goto("/today");
  await expect(page.getByRole("heading", { name: "วันนี้", exact: true })).toBeVisible();
  await expect(page.getByText(firstTaskTitle).first()).toBeVisible();
  await expect(page.getByText(secondTaskTitle).first()).toBeVisible();

  const todayPlan = page.getByRole("region", { name: "แผนวันนี้" });
  await todayPlan.getByText("เลือกสิ่งสำคัญได้ไม่เกินสามข้อ", { exact: true }).click();
  const firstPriority = todayPlan.getByRole("checkbox", { name: firstTaskTitle, exact: true });
  const secondPriority = todayPlan.getByRole("checkbox", { name: secondTaskTitle, exact: true });
  for (const priority of [firstPriority, secondPriority]) {
    if (await priority.isChecked()) {
      await setTodayPriority(page, priority, false);
    }
  }
  await setTodayPriority(page, secondPriority, true);
  await setTodayPriority(page, firstPriority, true);
  const savedPriorityRegion = todayPlan.getByRole("region", { name: "สิ่งสำคัญสูงสุด" });
  await expect(
    savedPriorityRegion.getByRole("heading", { name: "สิ่งสำคัญสูงสุด", exact: true }),
  ).toBeVisible();
  await expect(
    savedPriorityRegion.getByText(secondTaskTitle, { exact: true }),
  ).toBeVisible();

  await page.reload();
  const reloadedPlan = page.getByRole("region", { name: "แผนวันนี้" });
  const persistedPriorityRegion = reloadedPlan.getByRole("region", { name: "สิ่งสำคัญสูงสุด" });
  await expect(
    persistedPriorityRegion.getByRole("heading", { name: "สิ่งสำคัญสูงสุด", exact: true }),
  ).toBeVisible();
  const taskButtons = reloadedPlan.locator('button[aria-label^="เปิดรายละเอียด "]');
  await expect(taskButtons.nth(0)).toHaveAttribute("aria-label", `เปิดรายละเอียด ${secondTaskTitle}`);
  await expect(taskButtons.nth(1)).toHaveAttribute("aria-label", `เปิดรายละเอียด ${firstTaskTitle}`);

  const schedule = page.getByRole("region", { name: "ตารางเวลาของวันนี้" });
  const todayParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const todayFields = Object.fromEntries(todayParts.map((part) => [part.type, part.value]));
  const today = `${todayFields.year}-${todayFields.month}-${todayFields.day}`;
  await schedule.getByText("จัดเวลา", { exact: true }).click();
  await schedule.getByLabel("เริ่ม").fill(`${today}T09:00`);
  await schedule.getByLabel("จบ").fill(`${today}T09:30`);
  await schedule.getByRole("button", { name: "จัดช่วงเวลา" }).click();
  await expect(page.getByText("จัดช่วงเวลาแล้ว")).toBeVisible();

  const scheduledBlocks = schedule.getByRole("list", { name: "ตารางเวลาของวันนี้" });
  await expect(scheduledBlocks.getByRole("listitem")).toHaveCount(1);
  await expect(scheduledBlocks.getByRole("listitem").first()).toContainText("09:00–09:30");

  // Re-submit the same interval to verify the server rejects an actual overlap.
  await schedule.getByLabel("เริ่ม").fill(`${today}T09:00`);
  await schedule.getByLabel("จบ").fill(`${today}T09:30`);
  await schedule.getByRole("button", { name: "จัดช่วงเวลา" }).click();
  await expect(page.getByText("ช่วงเวลานี้ชนกับช่วงเวลาที่มีอยู่แล้ว")).toBeVisible();
  await expect(scheduledBlocks.getByRole("listitem")).toHaveCount(1);

  await page.reload();
  const persistedBlocks = page
    .getByRole("region", { name: "ตารางเวลาของวันนี้" })
    .getByRole("list", { name: "ตารางเวลาของวันนี้" });
  await expect(persistedBlocks.getByRole("listitem")).toHaveCount(1);

  await page.goto("/life");
  await page.getByText("เพิ่มกิจวัตร", { exact: true }).click();
  await page.getByRole("textbox", { name: "ชื่อกิจวัตร" }).fill("เดิน 20 นาที");
  await page.getByRole("button", { name: "ตรวจสอบกิจวัตร", exact: true }).click();
  const habitReview = page.getByRole("region", { name: "ตรวจข้อมูลกิจวัตรนี้", exact: true });
  await expect(habitReview).toContainText("เดิน 20 นาที");
  await habitReview.getByRole("button", { name: "ยืนยันและเพิ่มกิจวัตร", exact: true }).click();
  await expect(page.getByText("เพิ่มกิจวัตรแล้ว")).toBeVisible();
  const todaysHabits = page.getByRole("region", { name: "กิจวัตรวันนี้" });
  await expect(todaysHabits.getByText("เดิน 20 นาที", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "ทำเครื่องหมาย เดิน 20 นาที" }).click();
  await expect(page.getByText("ทำกิจวัตรแล้ว")).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("region", { name: "กิจวัตรวันนี้" }).getByText("เดิน 20 นาที", {
      exact: true,
    }),
  ).toBeVisible();
});
