import { createRequire } from "node:module";
import path from "node:path";
const { chromium } = createRequire(path.join(process.cwd(), "package.json"))("@playwright/test");
import { mkdir, writeFile } from "node:fs/promises";
const root = path.join(process.cwd(), "docs/qa/password-login");
const origin = "http://localhost:3100";
await mkdir(root, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({ locale: "th-TH", timezoneId: "Asia/Bangkok" });
const errors = [],
  measurements = [];
try {
  for (const locale of ["th", "en"]) {
    await context.addCookies([{ name: "KEMTIT_LOCALE", value: locale, url: origin }]);
    for (const [width, height] of [
      [1440, 900],
      [768, 1024],
      [1024, 768],
      [390, 844],
      [360, 800],
      [390, 667],
    ]) {
      const page = await context.newPage();
      page.on("pageerror", (e) => errors.push(e.message));
      await page.setViewportSize({ width, height });
      await page.goto(`${origin}/login?next=%2Ftoday`);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(Array.from(document.images).map((i) => i.decode().catch(() => {})));
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      });
      const metric = await page.evaluate(() => {
        const root = document.querySelector("[data-login-page]"),
          card = root.querySelector("[data-login-card]"),
          intro = root.querySelector("aside"),
          logo = root.querySelector("[data-login-brand-mark] img"),
          art = root.querySelector("[data-login-artwork]");
        const styles = (el) => {
          const s = getComputedStyle(el);
          return {
            background: s.backgroundColor,
            border: s.borderTopWidth,
            radius: s.borderTopLeftRadius,
            shadow: s.boxShadow,
          };
        };
        const rect = (el) => {
          const b = el.getBoundingClientRect();
          return { x: b.x, y: b.y, width: b.width, height: b.height };
        };
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          surface: styles(root),
          card: styles(card),
          intro: styles(intro),
          logo: logo.getAttribute("src"),
          mask: getComputedStyle(art).maskImage,
          language: rect(root.querySelector("[data-login-language-control]")),
          brand: rect(root.querySelector("[data-login-brand-mark]")),
        };
      });
      if (metric.overflow) throw Error("Horizontal overflow");
      if (!metric.logo.includes("kemtit-logo-v2-transparent"))
        throw Error("Transparent logo not used");
      if (
        width < 1152 &&
        (metric.surface.background !== "rgb(255, 255, 255)" ||
          metric.card.border !== "0px" ||
          metric.card.shadow !== "none" ||
          metric.intro.background !== "rgba(0, 0, 0, 0)" ||
          metric.mask === "none")
      )
        throw Error("Shared surface missing");
      await page.screenshot({
        path: `${root}/login-${locale}-${width}x${height}.png`,
        fullPage: true,
      });
      measurements.push({ locale, width, height, ...metric });
      await page.close();
    }
  }
  if (errors.length) throw Error("Runtime page errors");
  await writeFile(
    `${root}/visual-metrics.json`,
    JSON.stringify({ browser: browser.version(), browserErrors: errors, measurements }, null, 2),
  );
  console.log(
    JSON.stringify({
      browser: browser.version(),
      screenshots: measurements.length,
      browserErrors: errors.length,
    }),
  );
} finally {
  await browser.close();
}
