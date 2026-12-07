import { createClient } from "@supabase/supabase-js";
import { expect, type Locator, type Page } from "@playwright/test";
import { randomUUID } from "node:crypto";

/** Mailpit ของ Supabase local (pnpm exec supabase start) — อ่านรหัส OTP จากอีเมลล่าสุดของ address นั้น */
const MAILPIT_URL = process.env.MAILPIT_URL ?? "http://127.0.0.1:54324";

export function uniqueEmail(prefix = "e2e") {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1e6)}@kemtit.test`;
}

/** Change a Today priority and wait for its server action to finish. */
export async function setTodayPriority(page: Page, checkbox: Locator, checked: boolean) {
  const todayPath = new URL(page.url()).pathname;
  if (!todayPath.endsWith("/today")) {
    throw new Error("Today priority changes must run from the Today page");
  }

  const actionResponse = page.waitForResponse((response) => {
    const request = response.request();
    return (
      request.method() === "POST" &&
      Boolean(request.headers()["next-action"]) &&
      new URL(response.url()).pathname === todayPath
    );
  });

  if (checked) await checkbox.check();
  else await checkbox.uncheck();

  const response = await actionResponse;
  expect(response.ok()).toBeTruthy();
  await expect(checkbox).toBeEnabled();
  if (checked) await expect(checkbox).toBeChecked();
  else await expect(checkbox).not.toBeChecked();
}

export const E2E_TEST_PASSWORD = "E2E-test-password-1!";

export async function latestOtpFor(email: string, attempts = 30): Promise<string> {
  for (let i = 0; i < attempts; i++) {
    const search = await fetch(
      `${MAILPIT_URL}/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`,
    );
    if (search.ok) {
      const data = (await search.json()) as { messages?: { ID: string }[] };
      const first = data.messages?.[0];
      if (first) {
        const detail = (await (
          await fetch(`${MAILPIT_URL}/api/v1/message/${first.ID}`)
        ).json()) as {
          Text?: string;
          HTML?: string;
        };
        const match = `${detail.Text ?? ""}\n${detail.HTML ?? ""}`.match(/\b(\d{6})\b/);
        if (match) return match[1];
      }
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`ไม่พบรหัส OTP สำหรับ ${email} ใน Mailpit (${MAILPIT_URL})`);
}

/** Create a real password account through registration and email verification. */
export async function registerWithPassword(page: Page, email: string) {
  await page.goto("/register");
  await page.getByLabel("ชื่อที่แสดง").fill("Kemtit E2E Member");
  await page.getByLabel("อีเมล").fill(email);
  await page.getByLabel("รหัสผ่าน", { exact: true }).fill(E2E_TEST_PASSWORD);
  await page.getByLabel("ยืนยันรหัสผ่าน", { exact: true }).fill(E2E_TEST_PASSWORD);
  await page.getByRole("button", { name: "ไปยืนยันอีเมล" }).click();
  await expect(page.getByRole("heading", { name: "ยืนยันอีเมล" })).toBeVisible();

  const code = await latestOtpFor(email);
  await page.getByLabel("รหัสยืนยัน 6 หลัก").fill(code);
  await expect(page).toHaveURL(/\/onboarding\/persona/, { timeout: 15_000 });
  return { email, password: E2E_TEST_PASSWORD };
}

/** Redesigned onboarding: Role → Focus → Starter Workspace → Today. */
export async function completeOnboarding(page: Page) {
  await expect(page).toHaveURL(/\/onboarding\/persona/);
  await page.getByText("ผู้ขาย / ร้านค้า", { exact: true }).click();
  await page.getByRole("button", { name: "เลือกบทบาทนี้" }).click();

  await expect(page).toHaveURL(/\/onboarding\/focus/, { timeout: 15_000 });
  await page.getByText("งาน", { exact: true }).first().click();
  await page.getByRole("button", { name: "เตรียมพื้นที่เริ่มต้น" }).click();

  await expect(page).toHaveURL(/\/onboarding\/starter/, { timeout: 15_000 });
  await page.getByRole("button", { name: "ไปหน้าวันนี้" }).click();
  await expect(page).toHaveURL(/\/today/, { timeout: 20_000 });
}

/** user ใหม่ที่จบ onboarding แล้ว — ใช้เป็นจุดเริ่มของ flow อื่น */
export async function onboardNewUser(page: Page, prefix = "user") {
  const email = uniqueEmail(prefix);
  await registerWithPassword(page, email);
  await completeOnboarding(page);
  return email;
}

/** Delete a registered local E2E account by a task-scoped, unique fixture email. */
export async function cleanupLocalE2EAccount(email: string, fixturePrefix: string) {
  const escapedPrefix = fixturePrefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!new RegExp(`^${escapedPrefix}-\\d+-\\d+@kemtit\\.test$`).test(email)) {
    throw new Error("E2E account cleanup requires the expected disposable fixture email");
  }
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("E2E account cleanup requires local Supabase credentials");
  }

  const host = new URL(supabaseUrl).hostname;
  if (!new Set(["localhost", "127.0.0.1", "[::1]", "::1"]).has(host)) {
    throw new Error("E2E account cleanup can only target local Supabase");
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      storageKey: `kemtit-e2e-cleanup-${randomUUID()}`,
    },
  });
  const perPage = 1000;
  let userId: string | undefined;
  for (let page = 1; ; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage });
    if (error) throw new Error("E2E account cleanup could not locate local users");

    const user = data.users.find((candidate) => candidate.email === email);
    if (user) {
      userId = user.id;
      break;
    }
    if (data.users.length < perPage) break;
  }
  if (!userId) return;

  const { error: deleteError } = await admin.auth.admin.deleteUser(userId);
  if (deleteError) throw new Error("E2E fixture account could not be deleted");
}

/** Create a current-week goal through the GoalForm and open its detail page. */
export async function createWeeklyGoal(page: Page, title: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const dateParts = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const today = `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
  const start = new Date(`${today}T00:00:00Z`);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  const weekStart = start.toISOString().slice(0, 10);

  await page.goto(`/goals?new=goal&periodType=week&periodStart=${weekStart}`);
  await page.getByLabel("ชื่อเป้าหมาย").fill(title);
  await page.getByRole("button", { name: "บันทึกเป้าหมาย" }).click();
  await expect(page.getByText("บันทึกเป้าหมายแล้ว")).toBeVisible();

  await page.goto("/goals");
  const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  await page.getByRole("link", { name: new RegExp(escapedTitle) }).click();
  await expect(page).toHaveURL(/\/goals\/[0-9a-f-]+$/);
  const goalId = page.url().match(/\/goals\/([0-9a-f-]+)$/i)?.[1];
  if (!goalId) throw new Error(`Could not read the created goal ID from ${page.url()}`);
  return goalId;
}

/** Add and save a task on the currently open goal detail page. */
export async function addTaskToCurrentGoal(page: Page, title: string) {
  await page.getByRole("link", { name: "เพิ่มงาน" }).first().click();
  await page.getByLabel("ชื่องาน").fill(title);
  await reviewAndSaveTask(page, title);
  await expect(page.getByText("เพิ่มงานแล้ว")).toBeVisible();
  await expect(page.getByRole("checkbox", { name: new RegExp(title) })).toBeVisible();
}

/** Save a task through the current review step and confirm the reviewed title. */
export async function reviewAndSaveTask(page: Page, title: string, form: Page | Locator = page) {
  await form.getByRole("button", { name: "ตรวจงานก่อนบันทึก", exact: true }).click();
  const review = page.getByRole("dialog", { name: "ตรวจงานใหม่", exact: true });
  await expect(review).toBeVisible();
  await expect(review.getByText(title, { exact: true })).toBeVisible();
  await review.getByRole("button", { name: "บันทึกงาน", exact: true }).click();
}
