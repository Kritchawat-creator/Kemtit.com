import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import crypto from "node:crypto";
import assert from "node:assert/strict";
const require = createRequire(path.join(process.cwd(), "package.json")),
  { chromium, expect } = require("@playwright/test"),
  { createClient } = require("@supabase/supabase-js");
const env = {};
for (const l of fs.readFileSync(".env.local", "utf8").split("\n")) {
  const m = l.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
}
assert(["localhost", "127.0.0.1"].includes(new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname));
const admin = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  }),
  origin = "http://localhost:3100",
  out = "docs/qa/password-login";
const ids = [],
  checks = [],
  errors = [];
let browser;
const check = (name) => checks.push({ name, passed: true });
async function mailFor(email) {
  for (let i = 0; i < 30; i++) {
    const s = await (
      await fetch(`http://127.0.0.1:54324/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`)
    ).json();
    if (s.messages?.[0]) {
      const m = await (
        await fetch(`http://127.0.0.1:54324/api/v1/message/${s.messages[0].ID}`)
      ).json();
      const code = `${m.Text ?? ""}\n${m.HTML ?? ""}`.match(/\b(\d{6})\b/)?.[1];
      if (code) return code;
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw Error("Synthetic mail not delivered");
}
async function mailCount(email) {
  const s = await (
    await fetch(`http://127.0.0.1:54324/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`)
  ).json();
  return s.messages?.length ?? 0;
}
async function createAccount(prefix, password) {
  const email = `${prefix}-${crypto.randomUUID()}@kemtit.test`,
    r = await admin.auth.admin.createUser({
      email,
      email_confirm: true,
      ...(password ? { password } : {}),
    });
  assert(!r.error && r.data.user);
  ids.push(r.data.user.id);
  const p = await admin
    .from("user_profiles")
    .update({ display_name: "Login QA", onboarding_completed_at: new Date().toISOString() })
    .eq("id", r.data.user.id);
  assert(!p.error);
  return { email, id: r.data.user.id };
}
try {
  const password = "QA!" + crypto.randomBytes(20).toString("hex"),
    account = await createAccount("browser-password", password),
    legacy = await createAccount("browser-legacy");
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "th-TH" }),
    page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await ctx.addCookies([{ name: "KEMTIT_LOCALE", value: "th", url: origin }]);
  await page.goto(origin + "/login?next=%2Ftoday%3Fsource%3Dauth-qa");
  await page.getByLabel("อีเมล", { exact: true }).fill(account.email);
  await page.getByLabel("รหัสผ่าน", { exact: true }).fill("incorrect-" + password);
  await page.getByRole("button", { name: "แสดงรหัสผ่าน", exact: true }).click();
  await expect(page.getByLabel("รหัสผ่าน", { exact: true })).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "ซ่อนรหัสผ่าน", exact: true }).click();
  check("Password show/hide works");
  await page.getByRole("button", { name: "เข้าสู่ระบบ", exact: true }).click();
  await expect(page.locator("[data-login-card]").getByRole("alert")).toContainText(
    "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
  );
  assert((await mailCount(account.email)) === 0);
  check("Wrong password rejects without email OTP");
  await page.getByLabel("รหัสผ่าน", { exact: true }).fill(password);
  await page.getByRole("button", { name: "เข้าสู่ระบบ", exact: true }).click();
  await expect(page.getByLabel("รหัสยืนยัน 6 หลัก")).toBeVisible();
  check("Untrusted browser gets OTP after valid password");
  const protectedPage = await ctx.newPage();
  await protectedPage.goto(origin + "/today");
  await expect(protectedPage).toHaveURL(/\/login/);
  await protectedPage.close();
  check("Pending browser cannot enter protected route");
  for (const [w, h] of [
    [360, 800],
    [768, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width: w, height: h });
    await page.locator("[data-sonner-toast]").last().waitFor({ state: "hidden", timeout: 7000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: `${out}/otp-th-${w}x${h}.png`, fullPage: true });
  }
  check("OTP stays within mobile/tablet/desktop width");
  const code = await mailFor(account.email),
    wrong = String((Number(code) + 1) % 1000000).padStart(6, "0");
  await page.getByLabel("รหัสยืนยัน 6 หลัก").fill(wrong);
  await expect(page.locator("#login-otp-error")).toContainText("รหัสไม่ถูกต้อง");
  await page.getByLabel("รหัสยืนยัน 6 หลัก").fill(code);
  await expect(page).toHaveURL(/\/today\?source=auth-qa/, { timeout: 20000 });
  check("Wrong OTP recovers and valid OTP preserves safe destination");
  assert((await ctx.cookies()).some((c) => c.name === "kemtit_trusted_device" && c.httpOnly));
  check("Verified browser receives HttpOnly trust cookie");
  const mails = await mailCount(account.email);
  await ctx.clearCookies({ name: /^sb-/ });
  await page.goto(origin + "/login");
  await page.getByLabel("อีเมล", { exact: true }).fill(account.email);
  await page.getByLabel("รหัสผ่าน", { exact: true }).fill(password);
  await page.getByRole("button", { name: "เข้าสู่ระบบ", exact: true }).click();
  await expect(page).toHaveURL(/\/today/, { timeout: 20000 });
  assert((await mailCount(account.email)) === mails);
  check("Trusted browser password login skips OTP");
  await ctx.clearCookies({ name: /^sb-/ });
  await ctx.addCookies([{ name: "KEMTIT_LOCALE", value: "en", url: origin }]);
  await page.goto(origin + "/login");
  await page.getByRole("button", { name: "Forgot password or need to set one?" }).click();
  await page.getByLabel("Email", { exact: true }).fill(legacy.email);
  await page.getByRole("button", { name: "Email me a code", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Choose a new password" })).toBeVisible();
  for (const [w, h] of [
    [360, 800],
    [768, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width: w, height: h });
    await page.locator("[data-sonner-toast]").last().waitFor({ state: "hidden", timeout: 7000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    });
    await page.screenshot({ path: `${out}/recovery-en-${w}x${h}.png`, fullPage: true });
    const metrics = await page.evaluate(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      offenders: [...document.querySelectorAll("body *")]
        .filter((e) => {
          const b = e.getBoundingClientRect();
          return b.width && b.right > innerWidth + 1;
        })
        .map((e) => ({
          tag: e.tagName,
          cls: e.className,
          x: e.getBoundingClientRect().x,
          width: e.getBoundingClientRect().width,
        })),
    }));
    fs.writeFileSync(`${out}/recovery-overflow-audit.json`, JSON.stringify(metrics, null, 2));
    assert(metrics.scrollWidth <= metrics.width, "Recovery horizontal overflow");
  }
  check("Recovery form stays within mobile/tablet/desktop width");
  const newPassword = "เปลี่ยนแล้ว!" + crypto.randomBytes(6).toString("hex");
  await page.getByLabel("6-digit verification code").fill(await mailFor(legacy.email));
  await page.getByLabel("New password", { exact: true }).fill(newPassword);
  await page.getByLabel("Confirm password", { exact: true }).fill(newPassword);
  await page.getByRole("button", { name: "Save password", exact: true }).click();
  await expect(page).toHaveURL(/\/today/, { timeout: 20000 });
  const profile = await admin
    .from("user_profiles")
    .select("display_name")
    .eq("id", legacy.id)
    .single();
  assert(!profile.error && profile.data.display_name === "Login QA");
  check("Legacy email recovery sets Unicode password and preserves account/profile");
  const fresh = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    }),
    login = await fresh.auth.signInWithPassword({ email: legacy.email, password: newPassword });
  assert(!login.error && login.data.user.id === legacy.id);
  check("New legacy password works on native Auth with same account");
  await ctx.clearCookies({ name: /^sb-/ });
  await page.goto(origin + "/auth/callback?error=access_denied&next=%2Ftoday");
  await expect(page).toHaveURL(/\/login.*googleAuthCancelled/);
  check("Google cancellation returns safely to Login");
  assert(errors.length === 0);
  check("No browser runtime errors");
  fs.writeFileSync(
    `${out}/browser-auth-proof.json`,
    JSON.stringify(
      {
        browser: browser.version(),
        checks,
        passed: checks.length,
        failed: 0,
        browserErrors: errors,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(JSON.stringify({ passed: checks.length, failed: 0, browser: browser.version() }));
} finally {
  if (browser) await browser.close();
  for (const id of ids) {
    const d = await admin.auth.admin.deleteUser(id);
    assert(!d.error, "Synthetic account cleanup");
  }
}
