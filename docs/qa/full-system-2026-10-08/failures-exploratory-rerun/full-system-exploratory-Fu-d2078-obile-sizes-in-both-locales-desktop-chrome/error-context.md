# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Finance budget save persists at desktop and mobile sizes in both locales
- Location: e2e/full-system-exploratory.spec.ts:1435:7

# Error details

```
Error: locator.fill: Error: strict mode violation: getByLabel('Monthly budget', { exact: true }) resolved to 2 elements:
    1) <section aria-labelledby="finance-budget-heading" class="rounded-xl border border-border bg-bg-surface p-5 shadow-xs lg:col-span-5">…</section> aka getByRole('region', { name: 'Monthly budget' })
    2) <input value="" min="0.01" step="0.01" type="number" data-slot="input" inputmode="decimal" aria-label="Monthly budget" placeholder="Monthly spending budget" class="h-11 w-full min-w-0 rounded-md border border-border bg-bg-surface px-3.5 py-1 text-base text-text-primary shadow-xs transition-[color,border-color,box-shadow] outline-none selection:bg-brand-500 selection:text-neutral-0 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholde…/> aka getByRole('spinbutton', { name: 'Monthly budget' })

Call log:
  - waiting for getByLabel('Monthly budget', { exact: true })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - complementary [ref=e3]:
      - generic [ref=e4]:
        - link "Go to Today" [ref=e5] [cursor=pointer]:
          - /url: /today
          - generic [ref=e7]:
            - generic [ref=e8]: Kemtit
            - generic [ref=e9]: Personal OS
        - button "Collapse menu" [expanded] [ref=e10]
      - region "Scope" [ref=e13]:
        - generic [ref=e14]:
          - generic [ref=e15]: Scope
          - generic [ref=e18]: All
        - generic [ref=e19]:
          - link "All" [ref=e20] [cursor=pointer]:
            - /url: /today
          - link "Work" [ref=e22] [cursor=pointer]:
            - /url: /today?scope=work
          - link "Life" [ref=e24] [cursor=pointer]:
            - /url: /today?scope=life
      - generic [ref=e26]: Navigate
      - navigation "Main navigation" [ref=e29]:
        - generic [ref=e30]:
          - link "Today" [ref=e33] [cursor=pointer]:
            - /url: /today
          - generic [ref=e39]:
            - link "Workspace" [ref=e40] [cursor=pointer]:
              - /url: /inbox
            - button "Expand Workspace" [ref=e45]
          - generic [ref=e49]:
            - link "Plan" [ref=e50] [cursor=pointer]:
              - /url: /plan
            - button "Expand Plan" [ref=e55]
          - generic [ref=e59]:
            - link "Calendar" [ref=e60] [cursor=pointer]:
              - /url: /calendar
            - button "Expand Calendar" [ref=e65]
          - link "Goals" [ref=e70] [cursor=pointer]:
            - /url: /goals
          - link "Finance" [ref=e77] [cursor=pointer]:
            - /url: /finance
          - generic [ref=e83]:
            - link "Routine" [ref=e84] [cursor=pointer]:
              - /url: /life
            - button "Expand Routine" [ref=e89]
          - generic [ref=e93]:
            - link "Insights" [ref=e94] [cursor=pointer]:
              - /url: /insights
            - button "Expand Insights" [ref=e99]
      - generic [ref=e102]:
        - button "Open add menu" [ref=e103]:
          - generic [ref=e107]:
            - strong [ref=e108]: Quick Capture
            - generic [ref=e109]: Type once, then review what Kemtit prepared before saving
          - generic [ref=e110]: ⌘K
        - link "Settings" [ref=e111] [cursor=pointer]:
          - /url: /settings
        - generic [ref=e115]:
          - generic [ref=e116]: F
          - generic [ref=e117]:
            - paragraph [ref=e118]: Full system QA
            - paragraph [ref=e119]: full-system-e2e-1b6bbfdd-5f76-4dbe-b2ee-4af95167b745@kemtit.test
          - generic "Active" [ref=e120]
    - generic [ref=e121]:
      - banner [ref=e122]:
        - generic [ref=e123]:
          - button "Open add menu" [ref=e125]:
            - generic [ref=e128]: e.g. Send the report tomorrow or exercise every week
            - generic [ref=e129]: K
          - generic [ref=e132]:
            - button "Notifications" [ref=e134]
            - button "User menu" [ref=e139]:
              - generic [ref=e140]: F
              - generic [ref=e141]: Full system QA
      - main [ref=e145]:
        - generic [ref=e148]:
          - heading "Finance" [level=1] [ref=e150]
          - paragraph [ref=e151]: Track savings, investments and debt repayment alongside the rest of your life goals
        - region [ref=e152]:
          - generic [ref=e153]:
            - generic [ref=e154]: EXAMPLE · not your data
            - heading "Set up real finance one step at a time" [level=2] [ref=e155]
            - paragraph [ref=e156]: Choose only what you need now. The examples below are previews and are not counted in Today, Finance or Insights.
          - generic [ref=e157]:
            - article [ref=e158]:
              - paragraph [ref=e161]: Monthly budget
              - paragraph [ref=e162]: Set a monthly spending limit using your real numbers
              - paragraph [ref=e163]: This example is not saved automatically
              - link "Set my budget" [ref=e164] [cursor=pointer]:
                - /url: "#finance-budget-heading"
            - article [ref=e165]:
              - paragraph [ref=e168]: Recurring bill
              - paragraph [ref=e169]: For example electricity, rent or a service with a due date
              - paragraph [ref=e170]: This example is not saved automatically
              - link "Add my bill" [ref=e171] [cursor=pointer]:
                - /url: "#finance-bills-heading"
            - article [ref=e172]:
              - paragraph [ref=e175]: Savings goal
              - paragraph [ref=e176]: Create a financial goal and track real contributions later
              - paragraph [ref=e177]: This example is not saved automatically
              - link "Set my savings goal" [ref=e178] [cursor=pointer]:
                - /url: /goals?new=goal&domain=finance&goalKind=metric&unit=THB
        - region "This month's finance summary" [ref=e179]:
          - generic [ref=e180]:
            - paragraph [ref=e181]: Income
            - paragraph [ref=e182]: THB 0
          - generic [ref=e183]:
            - paragraph [ref=e184]: Expenses
            - paragraph [ref=e185]: THB 0
          - generic [ref=e186]:
            - paragraph [ref=e187]: Net balance
            - paragraph [ref=e188]: THB 0
          - generic [ref=e189]:
            - paragraph [ref=e190]: Budget remaining
            - paragraph [ref=e191]: —
        - generic [ref=e192]:
          - region [ref=e193]:
            - heading "Add income / expense" [level=2] [ref=e194]
            - paragraph [ref=e195]: Record real transactions only. Kemtit will include them in Finance and Insights.
            - generic [ref=e196]:
              - generic [ref=e197]:
                - combobox "Transaction type" [ref=e198]:
                  - option "Expenses" [selected]
                  - option "Income"
                - generic [ref=e199]:
                  - generic [ref=e200]: Transaction date
                  - button "Transaction date" [ref=e201]: 8 Oct 2026
              - textbox "Transaction name" [ref=e202]:
                - /placeholder: e.g. Lunch or client payment
              - spinbutton "Amount" [ref=e203]
              - button "Save transaction" [disabled]
          - region [ref=e204]:
            - heading "Monthly budget" [level=2] [ref=e205]
            - paragraph [ref=e206]: Set a real monthly spending limit without creating fictional expenses
            - generic [ref=e207]:
              - spinbutton "Monthly budget" [ref=e208]
              - button "Save budget" [disabled]
        - region [ref=e209]:
          - heading "Bills and due dates" [level=2] [ref=e210]
          - paragraph [ref=e211]: A bill is one record shared by Finance and Calendar without creating a duplicate Task
          - generic [ref=e212]:
            - generic [ref=e213]:
              - generic [ref=e214]:
                - textbox "Bill name" [ref=e215]:
                  - /placeholder: e.g. Electricity
                - generic [ref=e216]:
                  - generic [ref=e217]: Due date
                  - button "Due date" [ref=e218]: 8 Oct 2026
              - generic [ref=e219]:
                - spinbutton "Bill amount" [ref=e220]
                - combobox "Recurrence" [ref=e221]:
                  - option "One time" [selected]
                  - option "Monthly"
              - button "Add bill" [disabled]
            - paragraph [ref=e222]: No bills added yet
        - region [ref=e223]:
          - generic [ref=e224]:
            - heading "Recent transactions this month" [level=2] [ref=e225]
            - generic [ref=e226]: October 2026
          - generic [ref=e227]: No real income or expenses recorded this month
        - region [ref=e228]:
          - generic [ref=e229]:
            - heading "Financial goals" [level=2] [ref=e230]
            - link "Create financial goal" [ref=e231] [cursor=pointer]:
              - /url: /goals?new=goal&domain=finance&goalKind=metric&unit=THB
          - paragraph [ref=e233]: No financial goals yet
  - region "Notifications alt+T"
  - alert [ref=e234]
```

# Test source

```ts
  1361 | 
  1362 |       await setLocale(page.context(), "en");
  1363 |       await page.goto(`/today?date=${tomorrow}`);
  1364 |       await page
  1365 |         .getByLabel(localized.en.planning.timeBlockTitle, { exact: true })
  1366 |         .fill(`Full QA block ${fixture.token}`);
  1367 |       await page.locator("#time-block-task").selectOption("");
  1368 |       await page
  1369 |         .getByLabel(localized.en.planning.starts, { exact: true })
  1370 |         .fill(`${tomorrow}T09:00`);
  1371 |       await page.getByLabel(localized.en.planning.ends, { exact: true }).fill(`${tomorrow}T09:30`);
  1372 |       await page.getByRole("button", { name: localized.en.planning.schedule, exact: true }).click();
  1373 |       const blockTitle = `Full QA block ${fixture.token}`;
  1374 |       await expect(page.getByText(localized.en.planning.saved, { exact: true })).toBeVisible();
  1375 |       const scheduledBlock = await fixture.admin
  1376 |         .from("time_blocks")
  1377 |         .select("id, title, status")
  1378 |         .eq("user_id", fixture.id)
  1379 |         .eq("title", blockTitle)
  1380 |         .single();
  1381 |       expect(scheduledBlock.error).toBeNull();
  1382 |       expect(scheduledBlock.data?.status).toBe("active");
  1383 | 
  1384 |       await page.goto(`/calendar?view=day&date=${tomorrow}`);
  1385 |       await expect(page.getByText(blockTitle, { exact: true })).toBeVisible();
  1386 |       await page.getByRole("button", { name: localized.en.planning.edit, exact: true }).click();
  1387 |       const blockRow = page.getByText(blockTitle, { exact: true }).locator("xpath=ancestor::li");
  1388 |       await blockRow
  1389 |         .getByLabel(localized.en.planning.timeBlockTitle, { exact: true })
  1390 |         .fill(`${blockTitle} edited`);
  1391 |       await page.getByRole("button", { name: localized.en.common.save, exact: true }).click();
  1392 |       const editedBlock = await fixture.admin
  1393 |         .from("time_blocks")
  1394 |         .select("id, title, status")
  1395 |         .eq("user_id", fixture.id)
  1396 |         .eq("id", scheduledBlock.data!.id)
  1397 |         .single();
  1398 |       expect(editedBlock.error).toBeNull();
  1399 |       expect(editedBlock.data?.title).toBe(`${blockTitle} edited`);
  1400 |       await page.getByRole("button", { name: localized.en.planning.cancel, exact: true }).click();
  1401 |       const cancelledBlock = await fixture.admin
  1402 |         .from("time_blocks")
  1403 |         .select("status")
  1404 |         .eq("user_id", fixture.id)
  1405 |         .eq("id", scheduledBlock.data!.id)
  1406 |         .single();
  1407 |       expect(cancelledBlock.error).toBeNull();
  1408 |       expect(cancelledBlock.data?.status).toBe("cancelled");
  1409 |       exercised.push({
  1410 |         locale: "en",
  1411 |         route: "/today → /calendar",
  1412 |         control: "schedule, edit and cancel a synthetic time block",
  1413 |         result: "time block transitions persisted for the fixture account",
  1414 |       });
  1415 | 
  1416 |       expect(errors).toEqual([]);
  1417 |     } finally {
  1418 |       try {
  1419 |         await writeJson("control-exercise-ledger-core.json", {
  1420 |           generatedAt: new Date().toISOString(),
  1421 |           project: testInfo.project.name,
  1422 |           fixture: "synthetic local account; values excluded",
  1423 |           coverageKind: "explicit-account-scoped-action-ledger",
  1424 |           coverageNote:
  1425 |             "Only actions listed below were exercised against this synthetic account. Route inventory does not imply that every visible control was clicked or passed.",
  1426 |           pageErrors: errors,
  1427 |           controls: exercised,
  1428 |         });
  1429 |       } finally {
  1430 |         await cleanupFixture(fixture);
  1431 |       }
  1432 |     }
  1433 |   });
  1434 | 
  1435 |   test("Finance budget save persists at desktop and mobile sizes in both locales", async ({
  1436 |     page,
  1437 |   }, testInfo) => {
  1438 |     test.skip(
  1439 |       testInfo.project.name !== "desktop-chrome",
  1440 |       "Responsive finance actions run once in desktop Chrome.",
  1441 |     );
  1442 |     test.setTimeout(5 * 60_000);
  1443 | 
  1444 |     const fixture = await createFixture(page);
  1445 |     const exercised: ExercisedControl[] = [];
  1446 |     const pageErrors: string[] = [];
  1447 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  1448 |     page.on("pageerror", onPageError);
  1449 | 
  1450 |     try {
  1451 |       const today = todayInBangkok();
  1452 |       const monthStart = `${today.slice(0, 7)}-01`;
  1453 |       for (const locale of ["en", "th"] as const) {
  1454 |         const copy = interactionCopy[locale];
  1455 |         await setLocale(page.context(), locale);
  1456 |         for (const width of [1440, 390]) {
  1457 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  1458 |           await page.goto("/finance");
  1459 |           const amount = 4321.5 + (locale === "en" ? 10 : 20) + (width === 390 ? 1 : 0);
  1460 |           const budgetInput = page.getByLabel(copy.finance.budgetLabel, { exact: true });
> 1461 |           await budgetInput.fill(String(amount));
       |                             ^ Error: locator.fill: Error: strict mode violation: getByLabel('Monthly budget', { exact: true }) resolved to 2 elements:
  1462 |           await page.getByRole("button", { name: copy.finance.saveBudget, exact: true }).click();
  1463 |           await expect(page.getByText(copy.finance.budgetSaved, { exact: true })).toBeVisible();
  1464 | 
  1465 |           const savedBudget = await fixture.admin
  1466 |             .from("finance_budgets")
  1467 |             .select("amount, month_start")
  1468 |             .eq("user_id", fixture.id)
  1469 |             .eq("month_start", monthStart)
  1470 |             .single();
  1471 |           expect(savedBudget.error).toBeNull();
  1472 |           expect(Number(savedBudget.data?.amount)).toBe(amount);
  1473 |           await page.reload();
  1474 |           await expect(budgetInput).toHaveValue(String(amount));
  1475 |           exercised.push({
  1476 |             locale,
  1477 |             viewport: width,
  1478 |             route: "/finance",
  1479 |             control: "save monthly budget",
  1480 |             result: "success message, database amount, and reloaded input value matched",
  1481 |           });
  1482 |         }
  1483 |       }
  1484 |       expect(pageErrors).toEqual([]);
  1485 |     } finally {
  1486 |       page.off("pageerror", onPageError);
  1487 |       try {
  1488 |         await writeExerciseLedger(
  1489 |           "control-exercise-ledger-finance-budget.json",
  1490 |           testInfo.project.name,
  1491 |           exercised,
  1492 |           pageErrors,
  1493 |         );
  1494 |       } finally {
  1495 |         await cleanupFixture(fixture);
  1496 |       }
  1497 |     }
  1498 |   });
  1499 | 
  1500 |   test("Task search and status filters return only matching fixture tasks", async ({
  1501 |     page,
  1502 |   }, testInfo) => {
  1503 |     test.skip(
  1504 |       testInfo.project.name !== "desktop-chrome",
  1505 |       "Responsive task-library actions run once in desktop Chrome.",
  1506 |     );
  1507 |     test.setTimeout(5 * 60_000);
  1508 | 
  1509 |     const fixture = await createFixture(page);
  1510 |     const exercised: ExercisedControl[] = [];
  1511 |     const pageErrors: string[] = [];
  1512 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  1513 |     page.on("pageerror", onPageError);
  1514 | 
  1515 |     try {
  1516 |       const { error: completeSeedError } = await fixture.admin
  1517 |         .from("tasks")
  1518 |         .update({ status: "completed", completed_at: new Date().toISOString() })
  1519 |         .eq("id", fixture.planningTaskId)
  1520 |         .eq("user_id", fixture.id);
  1521 |       if (completeSeedError) throw new Error("The synthetic completed task could not be prepared");
  1522 | 
  1523 |       for (const locale of ["en", "th"] as const) {
  1524 |         const copy = interactionCopy[locale];
  1525 |         await setLocale(page.context(), locale);
  1526 |         for (const width of [1440, 390]) {
  1527 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  1528 |           await page.goto("/tasks");
  1529 |           const search = page.getByLabel(copy.tasks.searchLabel, { exact: true });
  1530 |           const view = page.getByLabel(copy.tasks.viewLabel, { exact: true });
  1531 |           const submit = page.getByRole("button", { name: copy.tasks.searchButton, exact: true });
  1532 |           await expect(page.getByRole("combobox")).toHaveCount(1);
  1533 | 
  1534 |           await view.selectOption("all");
  1535 |           await search.fill(fixture.rescueTaskTitle);
  1536 |           await submit.click();
  1537 |           await expect(page.locator(`[data-task-id="${fixture.rescueTaskId}"]`)).toBeVisible();
  1538 |           await expect(page.locator(`[data-task-id="${fixture.planningTaskId}"]`)).toHaveCount(0);
  1539 | 
  1540 |           await view.selectOption("done");
  1541 |           await search.fill(fixture.planningTaskTitle);
  1542 |           await submit.click();
  1543 |           await expect(page.locator(`[data-task-id="${fixture.planningTaskId}"]`)).toBeVisible();
  1544 |           await expect(page.locator(`[data-task-id="${fixture.rescueTaskId}"]`)).toHaveCount(0);
  1545 | 
  1546 |           await page.reload();
  1547 |           await expect(page.locator(`[data-task-id="${fixture.planningTaskId}"]`)).toBeVisible();
  1548 |           exercised.push({
  1549 |             locale,
  1550 |             viewport: width,
  1551 |             route: "/tasks",
  1552 |             control: "search tasks and filter by All and Done",
  1553 |             result:
  1554 |               "search results matched fixture task IDs; reload retained the selected view and query",
  1555 |           });
  1556 |         }
  1557 |       }
  1558 |       expect(pageErrors).toEqual([]);
  1559 |     } finally {
  1560 |       page.off("pageerror", onPageError);
  1561 |       try {
```