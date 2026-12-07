import { expect, test, type Locator, type TestInfo } from "@playwright/test";

import englishMessages from "@/messages/en.json";
import thaiMessages from "@/messages/th.json";
import { formatDate, formatTHB } from "@/lib/format";
import {
  cleanupLocalE2EAccount,
  completeOnboarding,
  registerWithPassword,
  uniqueEmail,
} from "./helpers";

const localHosts = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

function localQaBaseUrl(testInfo: TestInfo) {
  const configured = testInfo.project.use.baseURL;
  if (typeof configured !== "string") throw new Error("Finance E2E requires a local base URL");
  const url = new URL(configured);
  if (!localHosts.has(url.hostname) || url.port !== "3200") {
    throw new Error("Finance E2E can only use the isolated local QA server on port 3200");
  }
  return configured;
}

function currentGregorianMonth() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}`;
}

function nextGregorianMonth(month: string) {
  const [year, monthNumber] = month.split("-").map(Number);
  const nextYear = monthNumber === 12 ? year + 1 : year;
  const nextMonth = monthNumber === 12 ? 1 : monthNumber + 1;
  return `${String(nextYear).padStart(4, "0")}-${String(nextMonth).padStart(2, "0")}`;
}

test("Finance month controls and populated transactions stay usable at narrow widths", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop-chrome",
    "This test manages its own locale and viewport.",
  );
  test.setTimeout(180_000);

  const baseURL = localQaBaseUrl(testInfo);
  const email = uniqueEmail("global-presentation-finance");

  try {
    await page.setViewportSize({ width: 320, height: 844 });
    await registerWithPassword(page, email);
    await completeOnboarding(page);
    await page
      .context()
      .addCookies([{ name: "KEMTIT_LOCALE", value: "th", url: baseURL, sameSite: "Lax" }]);

    const month = currentGregorianMonth();
    const title = "Long finance transaction title used to check wrapping on a narrow screen";
    await page.goto(`/finance?month=${month}&source=global-presentation-e2e`);
    const transactionRegion = page.getByRole("region", {
      name: thaiMessages.finance.operations.addTransaction,
    });
    await transactionRegion
      .getByLabel(thaiMessages.finance.operations.title, { exact: true })
      .fill(title);
    await transactionRegion
      .getByLabel(thaiMessages.finance.operations.amount, { exact: true })
      .fill("98765432.10");
    await transactionRegion
      .getByLabel(thaiMessages.finance.operations.category, { exact: true })
      .fill("Responsive QA");
    await transactionRegion
      .getByRole("button", { name: thaiMessages.finance.operations.reviewTransaction })
      .click();
    await transactionRegion
      .getByRole("button", { name: thaiMessages.finance.operations.confirmTransaction })
      .click();

    const thaiTransactions = page.getByRole("region", {
      name: thaiMessages.finance.operations.recentTransactions,
    });
    await expect(thaiTransactions.getByText(title, { exact: true })).toBeVisible();

    async function expectFinanceContentContained(section: Locator) {
      const geometry = await section.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        const row = element.querySelector("li");
        return {
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: window.innerWidth,
          sectionWidth: rect.width,
          sectionClientWidth: element.clientWidth,
          sectionScrollWidth: element.scrollWidth,
          rowScrollWidth: row?.scrollWidth ?? 0,
          rowClientWidth: row?.clientWidth ?? 0,
        };
      });

      expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth + 1);
      expect(geometry.sectionWidth).toBeGreaterThan(0);
      expect(geometry.sectionScrollWidth).toBeLessThanOrEqual(geometry.sectionClientWidth + 1);
      expect(geometry.rowScrollWidth).toBeLessThanOrEqual(geometry.rowClientWidth + 1);
    }

    for (const width of [320, 360, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await expectFinanceContentContained(thaiTransactions);
    }

    await page
      .context()
      .addCookies([{ name: "KEMTIT_LOCALE", value: "en", url: baseURL, sameSite: "Lax" }]);
    await page.goto(`/finance?month=${month}&source=global-presentation-e2e`);
    const englishTransactions = page.getByRole("region", {
      name: englishMessages.finance.operations.recentTransactions,
    });
    await expect(englishTransactions.getByText(title, { exact: true })).toBeVisible();
    for (const width of [320, 360, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await expectFinanceContentContained(englishTransactions);
    }
  } finally {
    await page.context().clearCookies();
    await cleanupLocalE2EAccount(email, "global-presentation-finance");
  }
});

test("Finance renders the selected month and GET fallback without JavaScript", async ({
  page,
  browser,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop-chrome",
    "This test manages its own locale and JavaScript setting.",
  );
  test.setTimeout(120_000);

  const baseURL = localQaBaseUrl(testInfo);
  const email = uniqueEmail("global-presentation-nojs-finance");
  const noJsContexts: Awaited<ReturnType<typeof browser.newContext>>[] = [];

  try {
    await registerWithPassword(page, email);
    await completeOnboarding(page);
    const month = currentGregorianMonth();
    await page
      .context()
      .addCookies([{ name: "KEMTIT_LOCALE", value: "en", url: baseURL, sameSite: "Lax" }]);
    await page.goto(`/finance?month=${month}`);
    await expect(
      page.getByRole("main").getByRole("heading", {
        name: englishMessages.finance.title,
        exact: true,
      }),
    ).toBeVisible();

    const fixtureTitle = `No-JS month data ${Date.now()}`;
    const expenseAmount = 42.5;
    const transactionRegion = page.getByRole("region", {
      name: englishMessages.finance.operations.addTransaction,
    });
    await transactionRegion
      .getByLabel(englishMessages.finance.operations.title, { exact: true })
      .fill(fixtureTitle);
    await transactionRegion
      .getByLabel(englishMessages.finance.operations.amount, { exact: true })
      .fill(String(expenseAmount));
    await transactionRegion
      .getByRole("button", {
        name: englishMessages.finance.operations.reviewTransaction,
        exact: true,
      })
      .click();
    await transactionRegion
      .getByRole("button", {
        name: englishMessages.finance.operations.confirmTransaction,
        exact: true,
      })
      .click();
    const recentTransactions = page.getByRole("region", {
      name: englishMessages.finance.operations.recentTransactions,
    });
    await expect(recentTransactions.getByText(fixtureTitle, { exact: true })).toBeVisible();
    const currentSummary = page.getByRole("region", {
      name: englishMessages.finance.operations.summary,
    });
    await expect(
      currentSummary.getByText(formatTHB(expenseAmount, "en"), { exact: true }),
    ).toBeVisible();

    const authCookies = (await page.context().cookies(baseURL)).filter(
      (cookie) => cookie.name !== "KEMTIT_LOCALE",
    );
    const query = new URLSearchParams([
      ["month", month],
      ["source", "no-js-finance-regression"],
      ["tag", "alpha"],
      ["tag", "beta"],
    ]).toString();
    const noJsPages: { locale: "th" | "en"; page: Awaited<ReturnType<typeof browser.newPage>> }[] =
      [];
    const observations: Array<{
      locale: "th" | "en";
      width: number;
      status: number | null;
      elapsedMs: number;
      url: string;
      screenshot: string;
      dom: unknown;
    }> = [];

    for (const locale of ["th", "en"] as const) {
      const noJsContext = await browser.newContext({
        baseURL,
        javaScriptEnabled: false,
        locale: locale === "th" ? "th-TH" : "en-GB",
        timezoneId: "Asia/Bangkok",
        viewport: { width: 320, height: 844 },
      });
      noJsContexts.push(noJsContext);
      await noJsContext.addCookies([
        ...authCookies,
        { name: "KEMTIT_LOCALE", value: locale, url: baseURL, sameSite: "Lax" },
      ]);
      const noJsPage = await noJsContext.newPage();
      noJsPages.push({ locale, page: noJsPage });

      for (const width of [320, 360, 390, 1440]) {
        await noJsPage.setViewportSize({ width, height: 844 });
        const startedAt = Date.now();
        const response = await noJsPage.goto(`/finance?${query}`, {
          waitUntil: "load",
        });
        const elapsedMs = Date.now() - startedAt;
        const screenshot = testInfo.outputPath(`nojs-finance-${locale}-${width}.png`);
        await noJsPage.screenshot({ path: screenshot, fullPage: true });
        const financeMessages = locale === "th" ? thaiMessages.finance : englishMessages.finance;
        const dom = await noJsPage.evaluate(
          ({ summaryLabel, transactionTitle, transactionAmount }) => {
            const main = document.querySelector("main");
            const form = document.querySelector<HTMLFormElement>(
              'noscript form[action="/finance"][method="get"]',
            );
            const monthInput = form?.querySelector<HTMLInputElement>(
              'input[type="month"][name="month"]',
            );
            const summary = Array.from(document.querySelectorAll("[aria-label]")).find(
              (element) => element.getAttribute("aria-label") === summaryLabel,
            );
            return {
              title: document.querySelector("main h1")?.textContent?.trim() ?? null,
              formPresent: Boolean(form),
              monthValue: monthInput?.value ?? null,
              summaryPresent: Boolean(summary),
              transactionPresent: main?.innerText.includes(transactionTitle) ?? false,
              transactionAmountPresent: summary?.textContent?.includes(transactionAmount) ?? false,
              documentWidth: document.documentElement.scrollWidth,
              viewportWidth: window.innerWidth,
              navigationTiming: performance.getEntriesByType("navigation").map((entry) => {
                const navigation = entry as PerformanceNavigationTiming;
                return {
                  responseStartMs: navigation.responseStart,
                  domContentLoadedMs: navigation.domContentLoadedEventEnd,
                  loadEventEndMs: navigation.loadEventEnd,
                };
              }),
              mainText: main?.innerText.slice(0, 1200) ?? null,
            };
          },
          {
            summaryLabel: financeMessages.operations.summary,
            transactionTitle: fixtureTitle,
            transactionAmount: formatTHB(expenseAmount, locale),
          },
        );
        const observation = {
          locale,
          width,
          status: response?.status() ?? null,
          elapsedMs,
          url: response?.url() ?? noJsPage.url(),
          screenshot,
          dom,
        };
        observations.push(observation);
        await testInfo.attach(`nojs-finance-${locale}-${width}.json`, {
          body: JSON.stringify(observation, null, 2),
          contentType: "application/json",
        });
        await testInfo.attach(`nojs-finance-${locale}-${width}.png`, {
          path: screenshot,
          contentType: "image/png",
        });
      }
    }

    // Save response timing, screenshots and DOM observations for every locale/width
    // before the first no-JavaScript assertion, including on a failing baseline.
    await testInfo.attach("nojs-finance-matrix.json", {
      body: JSON.stringify(observations, null, 2),
      contentType: "application/json",
    });

    for (const observation of observations) {
      const finance = observation.locale === "th" ? thaiMessages.finance : englishMessages.finance;
      const dom = observation.dom as {
        title: string | null;
        documentWidth: number;
        viewportWidth: number;
        formPresent: boolean;
        monthValue: string | null;
        summaryPresent: boolean;
        transactionPresent: boolean;
        transactionAmountPresent: boolean;
      };
      expect(observation.status).toBe(200);
      expect(dom.title).toBe(finance.title);
      expect(dom.formPresent).toBe(true);
      expect(dom.monthValue).toBe(month);
      expect(dom.summaryPresent).toBe(true);
      expect(dom.transactionPresent).toBe(true);
      expect(dom.transactionAmountPresent).toBe(true);
      expect(dom.documentWidth).toBeLessThanOrEqual(dom.viewportWidth + 1);
    }

    for (const { locale, page: noJsPage } of noJsPages) {
      const finance = (locale === "th" ? thaiMessages : englishMessages).finance;
      // Keep the active locale page in the foreground so Chromium does not
      // throttle animation frames used by Playwright's click-stability check.
      await noJsPage.bringToFront();
      const main = noJsPage.getByRole("main");
      await expect(main).toBeVisible();
      await expect(main.getByRole("heading", { name: finance.title, exact: true })).toBeVisible();
      const form = noJsPage.locator('noscript form[action="/finance"][method="get"]');
      await expect(form).toBeVisible();
      const monthInput = form.getByLabel(finance.operations.selectedMonth, { exact: true });
      await expect(monthInput).toHaveValue(month);
      await expect(
        main.getByRole("region", { name: finance.operations.summary, exact: true }),
      ).toBeVisible();
      await expect(
        main.getByRole("navigation", { name: finance.operations.selectedMonth, exact: true }),
      ).toContainText(formatDate(`${month}-01`, "monthYear", locale));
      await expect(
        main
          .getByRole("region", { name: finance.operations.recentTransactions, exact: true })
          .getByText(fixtureTitle, { exact: true }),
      ).toBeVisible();
      await expect(
        main
          .getByRole("region", { name: finance.operations.summary, exact: true })
          .getByText(formatTHB(expenseAmount, locale), { exact: true }),
      ).toBeVisible();

      // The observation matrix ends at 1440px. Reload at the interaction width
      // so the no-JavaScript document and its font metrics settle before the
      // browser performs a real pointer hit test on the submit button.
      await noJsPage.setViewportSize({ width: 320, height: 844 });
      await noJsPage.reload({ waitUntil: "load" });
      await noJsPage.evaluate(async () => {
        await document.fonts.ready;
      });

      const interactionForm = noJsPage.locator('noscript form[action="/finance"][method="get"]');
      const interactionMonthInput = interactionForm.getByLabel(finance.operations.selectedMonth, {
        exact: true,
      });
      await expect(interactionMonthInput).toHaveValue(month);
      await interactionMonthInput.fill(nextGregorianMonth(month));
      await interactionForm
        .getByRole("button", { name: finance.operations.showMonth, exact: true })
        .click();
      const submittedUrl = new URL(noJsPage.url());
      expect(submittedUrl.pathname).toBe("/finance");
      expect(submittedUrl.searchParams.get("month")).toBe(nextGregorianMonth(month));
      expect(submittedUrl.searchParams.get("source")).toBe("no-js-finance-regression");
      expect(submittedUrl.searchParams.getAll("tag")).toEqual(["alpha", "beta"]);
      await expect(
        noJsPage
          .getByRole("region", { name: finance.operations.recentTransactions, exact: true })
          .getByText(fixtureTitle, { exact: true }),
      ).toHaveCount(0);
      await expect(
        noJsPage
          .getByRole("region", { name: finance.operations.summary, exact: true })
          .getByText(formatTHB(expenseAmount, locale), { exact: true }),
      ).toHaveCount(0);

      await noJsPage.reload({ waitUntil: "domcontentloaded" });
      await expect(
        noJsPage
          .locator('noscript form[action="/finance"][method="get"]')
          .getByLabel(finance.operations.selectedMonth, { exact: true }),
      ).toHaveValue(nextGregorianMonth(month));
      await expect(
        noJsPage.getByRole("main").getByRole("navigation", {
          name: finance.operations.selectedMonth,
          exact: true,
        }),
      ).toContainText(formatDate(`${nextGregorianMonth(month)}-01`, "monthYear", locale));
      for (const width of [320, 360, 390, 1440]) {
        await noJsPage.setViewportSize({ width, height: 844 });
        const dimensions = await noJsPage.evaluate(() => ({
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: window.innerWidth,
        }));
        expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
      }
    }
  } finally {
    await Promise.all(noJsContexts.map((context) => context.close()));
    await page.context().clearCookies();
    await cleanupLocalE2EAccount(email, "global-presentation-nojs-finance");
  }
});

test("Finance keeps its auth gates and app navigation across route groups", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop-chrome",
    "This test manages its own locale and route transitions.",
  );
  test.setTimeout(120_000);

  const baseURL = localQaBaseUrl(testInfo);
  const email = uniqueEmail("finance-route-group");

  try {
    await page.context().clearCookies();
    await page.goto("/finance");
    await expect(page).toHaveURL(/\/login(?:\?|$)/);

    await registerWithPassword(page, email);
    await page.goto("/finance");
    await expect(page).toHaveURL(/\/onboarding\/persona(?:\?|$)/);

    await completeOnboarding(page);
    await page
      .context()
      .addCookies([{ name: "KEMTIT_LOCALE", value: "en", url: baseURL, sameSite: "Lax" }]);
    await page.goto("/today");
    await expect(
      page.getByRole("heading", { name: englishMessages.today.title, exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: englishMessages.nav.finance, exact: true }).click();
    await expect(page).toHaveURL(/\/finance(?:\?|$)/);
    await expect(
      page
        .getByRole("main")
        .getByRole("heading", { name: englishMessages.finance.title, exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: englishMessages.nav.today, exact: true }).click();
    await expect(page).toHaveURL(/\/today(?:\?|$)/);
    await expect(
      page.getByRole("heading", { name: englishMessages.today.title, exact: true }),
    ).toBeVisible();
  } finally {
    await page.context().clearCookies();
    await cleanupLocalE2EAccount(email, "finance-route-group");
  }
});
