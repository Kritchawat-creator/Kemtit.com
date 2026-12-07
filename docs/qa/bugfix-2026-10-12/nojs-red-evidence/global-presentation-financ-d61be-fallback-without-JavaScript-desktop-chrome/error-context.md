# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: global-presentation-finance.spec.ts >> Finance renders the selected month and GET fallback without JavaScript
- Location: e2e/global-presentation-finance.spec.ts:133:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "การเงิน"
Received: null
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - generic [ref=f1e2]:
    - complementary [ref=f1e3]:
      - generic [ref=f1e4]:
        - link "Go to Today" [ref=f1e5] [cursor=pointer]:
          - /url: /today
          - generic [ref=f1e7]:
            - generic [ref=f1e8]: Kemtit
            - generic [ref=f1e9]: Personal OS
        - button "Collapse menu" [expanded] [ref=f1e10]
      - region "Scope" [ref=f1e13]:
        - generic [ref=f1e18]:
          - link "All" [ref=f1e19] [cursor=pointer]:
            - /url: /today
          - link "Work" [ref=f1e21] [cursor=pointer]:
            - /url: /today?scope=work
          - link "Life" [ref=f1e23] [cursor=pointer]:
            - /url: /today?scope=life
      - generic [ref=f1e25]: Navigate
      - navigation "Main navigation" [ref=f1e28]:
        - generic [ref=f1e29]:
          - link "Today" [ref=f1e30] [cursor=pointer]:
            - /url: /today
          - link "Inbox" [ref=f1e35] [cursor=pointer]:
            - /url: /inbox
          - link "Tasks" [ref=f1e40] [cursor=pointer]:
            - /url: /tasks
          - link "Sales" [ref=f1e45] [cursor=pointer]:
            - /url: /work/sales
          - link "Plan" [ref=f1e50] [cursor=pointer]:
            - /url: /plan
          - link "Calendar" [ref=f1e55] [cursor=pointer]:
            - /url: /calendar
          - link "Goals" [ref=f1e60] [cursor=pointer]:
            - /url: /goals
          - link "Finance" [ref=f1e65] [cursor=pointer]:
            - /url: /finance
          - link "Life" [ref=f1e70] [cursor=pointer]:
            - /url: /life
          - link "Reviews" [ref=f1e75] [cursor=pointer]:
            - /url: /reviews
          - link "Insights" [ref=f1e80] [cursor=pointer]:
            - /url: /insights
      - generic [ref=f1e85]:
        - button "Open Quick Capture" [ref=f1e86]:
          - generic [ref=f1e90]:
            - strong [ref=f1e91]: Quick Capture
            - generic [ref=f1e92]: Write what you want to do or remember.
          - generic [ref=f1e93]: ⌘K
        - link "Settings" [ref=f1e94] [cursor=pointer]:
          - /url: /settings
        - generic [ref=f1e98]:
          - generic [ref=f1e99]: K
          - generic [ref=f1e100]:
            - paragraph [ref=f1e101]: Kemtit E2E Member
            - paragraph [ref=f1e102]: Seller / Shop
          - generic "Active" [ref=f1e103]
    - generic [ref=f1e104]:
      - banner [ref=f1e105]:
        - generic [ref=f1e106]:
          - button "Open Quick Capture" [ref=f1e108]:
            - generic [ref=f1e111]: e.g. Send the report tomorrow or exercise every week
            - generic [ref=f1e112]: K
          - generic [ref=f1e115]:
            - button "Notifications" [ref=f1e117]
            - button "User menu" [ref=f1e122]:
              - generic [ref=f1e123]: K
              - generic [ref=f1e124]:
                - generic [ref=f1e125]: Kemtit E2E Member
                - generic [ref=f1e126]: Seller / Shop
      - main [ref=f1e129]:
        - generic [ref=f1e130]:
          - generic [ref=f1e132]:
            - heading "Finance" [level=1] [ref=f1e134]
            - paragraph [ref=f1e135]: See money coming in and going out, set a monthly budget, and track financial goals
          - navigation "Selected month" [ref=f1e138]:
            - generic [ref=f1e139]:
              - link "Previous month" [ref=f1e140] [cursor=pointer]:
                - /url: /finance?month=2026-09
              - button "Selected month" [ref=f1e143]:
                - generic [ref=f1e144]: October 2026
              - link "Next month" [ref=f1e147] [cursor=pointer]:
                - /url: /finance?month=2026-11
        - region "Finance summary for selected month" [ref=f1e150]:
          - generic [ref=f1e151]:
            - paragraph [ref=f1e152]: Income
            - paragraph [ref=f1e153]: THB 0
          - generic [ref=f1e154]:
            - paragraph [ref=f1e155]: Expenses
            - paragraph [ref=f1e156]: THB 42.50
          - generic [ref=f1e157]:
            - paragraph [ref=f1e158]: Net balance
            - paragraph [ref=f1e159]: "-THB 42.50"
          - generic [ref=f1e160]:
            - paragraph [ref=f1e161]: Budget remaining
            - paragraph [ref=f1e162]: —
        - generic [ref=f1e163]:
          - region [ref=f1e164]:
            - heading "Budget for the selected month" [level=2] [ref=f1e165]
            - paragraph [ref=f1e166]: Set a spending limit for the selected month. · October 2026
            - generic [ref=f1e167]:
              - spinbutton "Budget for the selected month" [ref=f1e168]
              - button "Review budget" [ref=f1e169]
          - region [ref=f1e170]:
            - heading "Bills and due dates" [level=2] [ref=f1e171]
            - paragraph [ref=f1e172]: Add a bill, track its due date, and record when it is paid.
            - generic [ref=f1e173]:
              - paragraph [ref=f1e174]: Bills include all due dates, regardless of the selected month. New bills start from 12 Oct 2026.
              - generic [ref=f1e175]:
                - generic [ref=f1e176]:
                  - textbox "Bill name" [ref=f1e177]:
                    - /placeholder: e.g. Electricity
                  - generic [ref=f1e178]:
                    - generic [ref=f1e179]: Due date
                    - button "Due date" [ref=f1e180]: 12 Oct 2026
                - generic [ref=f1e181]:
                  - spinbutton "Bill amount" [ref=f1e182]
                  - combobox "Recurrence" [ref=f1e183]:
                    - option "One time" [selected]
                    - option "Monthly"
                - button "Review bill" [ref=f1e185]
              - paragraph [ref=f1e186]: No bills added yet
        - generic [ref=f1e187]:
          - region [ref=f1e188]:
            - heading "Add income / expense" [level=2] [ref=f1e189]
            - paragraph [ref=f1e190]: Add income or spending with its date and amount.
            - generic [ref=f1e192]:
              - generic [ref=f1e193]:
                - combobox "Transaction type" [ref=f1e194]:
                  - option "Expenses" [selected]
                  - option "Income"
                - generic [ref=f1e195]:
                  - generic [ref=f1e196]: Transaction date
                  - button "Transaction date" [ref=f1e197]: 12 Oct 2026
              - textbox "Transaction name" [ref=f1e198]:
                - /placeholder: e.g. Lunch or client payment
              - spinbutton "Amount" [ref=f1e199]
              - textbox "Category" [ref=f1e200]:
                - /placeholder: Category (optional)
              - button "Review transaction" [ref=f1e201]
          - region [ref=f1e202]:
            - generic [ref=f1e203]:
              - heading "Transactions in selected month" [level=2] [ref=f1e204]
              - generic [ref=f1e205]: October 2026
            - list [ref=f1e206]:
              - listitem [ref=f1e207]:
                - generic [ref=f1e208]:
                  - paragraph [ref=f1e209]: No-JS month data 1791768598942
                  - paragraph [ref=f1e210]: 12 Oct 2026
                - generic [ref=f1e211]: −THB 42.50
        - region [ref=f1e212]:
          - generic [ref=f1e213]:
            - heading "Financial goals" [level=2] [ref=f1e214]
            - link "Create financial goal" [ref=f1e215] [cursor=pointer]:
              - /url: /goals?new=goal&domain=finance&goalKind=metric&unit=THB
          - paragraph [ref=f1e217]: No financial goals yet
  - region "Notifications alt+T":
    - list:
      - listitem [ref=f1e218]:
        - button "Close" [ref=f1e219] [cursor=pointer]
        - generic [ref=f1e226]: Transaction saved
  - alert [ref=f1e228]
```

# Test source

```ts
  222 |         timezoneId: "Asia/Bangkok",
  223 |         viewport: { width: 320, height: 844 },
  224 |       });
  225 |       noJsContexts.push(noJsContext);
  226 |       await noJsContext.addCookies([
  227 |         ...authCookies,
  228 |         { name: "KEMTIT_LOCALE", value: locale, url: baseURL, sameSite: "Lax" },
  229 |       ]);
  230 |       const noJsPage = await noJsContext.newPage();
  231 |       noJsPages.push({ locale, page: noJsPage });
  232 | 
  233 |       for (const width of [320, 360, 390, 1440]) {
  234 |         await noJsPage.setViewportSize({ width, height: 844 });
  235 |         const startedAt = Date.now();
  236 |         const response = await noJsPage.goto(`/finance?${query}`, {
  237 |           waitUntil: "load",
  238 |         });
  239 |         const elapsedMs = Date.now() - startedAt;
  240 |         const screenshot = testInfo.outputPath(`nojs-finance-${locale}-${width}.png`);
  241 |         await noJsPage.screenshot({ path: screenshot, fullPage: true });
  242 |         const financeMessages = locale === "th" ? thaiMessages.finance : englishMessages.finance;
  243 |         const dom = await noJsPage.evaluate(
  244 |           ({ summaryLabel, transactionTitle, transactionAmount }) => {
  245 |             const main = document.querySelector("main");
  246 |             const form = document.querySelector<HTMLFormElement>(
  247 |               'noscript form[action="/finance"][method="get"]',
  248 |             );
  249 |             const monthInput = form?.querySelector<HTMLInputElement>(
  250 |               'input[type="month"][name="month"]',
  251 |             );
  252 |             const summary = Array.from(document.querySelectorAll("[aria-label]")).find(
  253 |               (element) => element.getAttribute("aria-label") === summaryLabel,
  254 |             );
  255 |             return {
  256 |               title: document.querySelector("main h1")?.textContent?.trim() ?? null,
  257 |               formPresent: Boolean(form),
  258 |               monthValue: monthInput?.value ?? null,
  259 |               summaryPresent: Boolean(summary),
  260 |               transactionPresent: main?.innerText.includes(transactionTitle) ?? false,
  261 |               transactionAmountPresent: summary?.textContent?.includes(transactionAmount) ?? false,
  262 |               documentWidth: document.documentElement.scrollWidth,
  263 |               viewportWidth: window.innerWidth,
  264 |               navigationTiming: performance.getEntriesByType("navigation").map((entry) => {
  265 |                 const navigation = entry as PerformanceNavigationTiming;
  266 |                 return {
  267 |                   responseStartMs: navigation.responseStart,
  268 |                   domContentLoadedMs: navigation.domContentLoadedEventEnd,
  269 |                   loadEventEndMs: navigation.loadEventEnd,
  270 |                 };
  271 |               }),
  272 |               mainText: main?.innerText.slice(0, 1200) ?? null,
  273 |             };
  274 |           },
  275 |           {
  276 |             summaryLabel: financeMessages.operations.summary,
  277 |             transactionTitle: fixtureTitle,
  278 |             transactionAmount: formatTHB(expenseAmount, locale),
  279 |           },
  280 |         );
  281 |         const observation = {
  282 |           locale,
  283 |           width,
  284 |           status: response?.status() ?? null,
  285 |           elapsedMs,
  286 |           url: response?.url() ?? noJsPage.url(),
  287 |           screenshot,
  288 |           dom,
  289 |         };
  290 |         observations.push(observation);
  291 |         await testInfo.attach(`nojs-finance-${locale}-${width}.json`, {
  292 |           body: JSON.stringify(observation, null, 2),
  293 |           contentType: "application/json",
  294 |         });
  295 |         await testInfo.attach(`nojs-finance-${locale}-${width}.png`, {
  296 |           path: screenshot,
  297 |           contentType: "image/png",
  298 |         });
  299 |       }
  300 |     }
  301 | 
  302 |     // Save response timing, screenshots and DOM observations for every locale/width
  303 |     // before the first no-JavaScript assertion, including on a failing baseline.
  304 |     await testInfo.attach("nojs-finance-matrix.json", {
  305 |       body: JSON.stringify(observations, null, 2),
  306 |       contentType: "application/json",
  307 |     });
  308 | 
  309 |     for (const observation of observations) {
  310 |       const finance = observation.locale === "th" ? thaiMessages.finance : englishMessages.finance;
  311 |       const dom = observation.dom as {
  312 |         title: string | null;
  313 |         documentWidth: number;
  314 |         viewportWidth: number;
  315 |         formPresent: boolean;
  316 |         monthValue: string | null;
  317 |         summaryPresent: boolean;
  318 |         transactionPresent: boolean;
  319 |         transactionAmountPresent: boolean;
  320 |       };
  321 |       expect(observation.status).toBe(200);
> 322 |       expect(dom.title).toBe(finance.title);
      |                         ^ Error: expect(received).toBe(expected) // Object.is equality
  323 |       expect(dom.formPresent).toBe(true);
  324 |       expect(dom.monthValue).toBe(month);
  325 |       expect(dom.summaryPresent).toBe(true);
  326 |       expect(dom.transactionPresent).toBe(true);
  327 |       expect(dom.transactionAmountPresent).toBe(true);
  328 |       expect(dom.documentWidth).toBeLessThanOrEqual(dom.viewportWidth + 1);
  329 |     }
  330 | 
  331 |     for (const { locale, page: noJsPage } of noJsPages) {
  332 |       const finance = (locale === "th" ? thaiMessages : englishMessages).finance;
  333 |       const main = noJsPage.getByRole("main");
  334 |       await expect(main).toBeVisible();
  335 |       await expect(main.getByRole("heading", { name: finance.title, exact: true })).toBeVisible();
  336 |       const form = noJsPage.locator('noscript form[action="/finance"][method="get"]');
  337 |       await expect(form).toBeVisible();
  338 |       const monthInput = form.getByLabel(finance.operations.selectedMonth, { exact: true });
  339 |       await expect(monthInput).toHaveValue(month);
  340 |       await expect(
  341 |         main.getByRole("region", { name: finance.operations.summary, exact: true }),
  342 |       ).toBeVisible();
  343 |       await expect(
  344 |         main.getByRole("navigation", { name: finance.operations.selectedMonth, exact: true }),
  345 |       ).toContainText(formatDate(`${month}-01`, "monthYear", locale));
  346 |       await expect(
  347 |         main
  348 |           .getByRole("region", { name: finance.operations.recentTransactions, exact: true })
  349 |           .getByText(fixtureTitle, { exact: true }),
  350 |       ).toBeVisible();
  351 |       await expect(
  352 |         main
  353 |           .getByRole("region", { name: finance.operations.summary, exact: true })
  354 |           .getByText(formatTHB(expenseAmount, locale), { exact: true }),
  355 |       ).toBeVisible();
  356 | 
  357 |       await noJsPage.setViewportSize({ width: 320, height: 844 });
  358 |       await monthInput.fill(nextGregorianMonth(month));
  359 |       await form.getByRole("button", { name: finance.operations.showMonth, exact: true }).click();
  360 |       const submittedUrl = new URL(noJsPage.url());
  361 |       expect(submittedUrl.pathname).toBe("/finance");
  362 |       expect(submittedUrl.searchParams.get("month")).toBe(nextGregorianMonth(month));
  363 |       expect(submittedUrl.searchParams.get("source")).toBe("no-js-finance-regression");
  364 |       expect(submittedUrl.searchParams.getAll("tag")).toEqual(["alpha", "beta"]);
  365 |       await expect(
  366 |         noJsPage
  367 |           .getByRole("region", { name: finance.operations.recentTransactions, exact: true })
  368 |           .getByText(fixtureTitle, { exact: true }),
  369 |       ).toHaveCount(0);
  370 |       await expect(
  371 |         noJsPage
  372 |           .getByRole("region", { name: finance.operations.summary, exact: true })
  373 |           .getByText(formatTHB(expenseAmount, locale), { exact: true }),
  374 |       ).toHaveCount(0);
  375 | 
  376 |       await noJsPage.reload({ waitUntil: "domcontentloaded" });
  377 |       await expect(
  378 |         noJsPage
  379 |           .locator('noscript form[action="/finance"][method="get"]')
  380 |           .getByLabel(finance.operations.selectedMonth, { exact: true }),
  381 |       ).toHaveValue(nextGregorianMonth(month));
  382 |       await expect(
  383 |         noJsPage.getByRole("main").getByRole("navigation", {
  384 |           name: finance.operations.selectedMonth,
  385 |           exact: true,
  386 |         }),
  387 |       ).toContainText(formatDate(`${nextGregorianMonth(month)}-01`, "monthYear", locale));
  388 |       for (const width of [320, 360, 390, 1440]) {
  389 |         await noJsPage.setViewportSize({ width, height: 844 });
  390 |         const dimensions = await noJsPage.evaluate(() => ({
  391 |           documentWidth: document.documentElement.scrollWidth,
  392 |           viewportWidth: window.innerWidth,
  393 |         }));
  394 |         expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
  395 |       }
  396 |     }
  397 |   } finally {
  398 |     await Promise.all(noJsContexts.map((context) => context.close()));
  399 |     await page.context().clearCookies();
  400 |     await cleanupLocalE2EAccount(email, "global-presentation-nojs-finance");
  401 |   }
  402 | });
  403 | 
  404 | test("Finance keeps its auth gates and app navigation across route groups", async ({
  405 |   page,
  406 | }, testInfo) => {
  407 |   test.skip(
  408 |     testInfo.project.name !== "desktop-chrome",
  409 |     "This test manages its own locale and route transitions.",
  410 |   );
  411 |   test.setTimeout(120_000);
  412 | 
  413 |   const baseURL = localQaBaseUrl(testInfo);
  414 |   const email = uniqueEmail("finance-route-group");
  415 | 
  416 |   try {
  417 |     await page.context().clearCookies();
  418 |     await page.goto("/finance");
  419 |     await expect(page).toHaveURL(/\/login(?:\?|$)/);
  420 | 
  421 |     await registerWithPassword(page, email);
  422 |     await page.goto("/finance");
```