# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Task search and status filters return only matching fixture tasks
- Location: e2e/full-system-exploratory.spec.ts:1500:7

# Error details

```
TimeoutError: locator.selectOption: Timeout 15000ms exceeded.
Call log:
  - waiting for getByLabel('Show tasks', { exact: true })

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
          - generic [ref=e38]:
            - generic [ref=e39]:
              - link "Workspace" [ref=e40] [cursor=pointer]:
                - /url: /inbox
              - button "Collapse Workspace" [expanded] [ref=e45]
            - generic [ref=e48]:
              - link "Inbox" [ref=e49] [cursor=pointer]:
                - /url: /inbox
              - link "Tasks 1" [ref=e51] [cursor=pointer]:
                - /url: /tasks
                - generic [ref=e52]: Tasks
                - generic [ref=e53]: "1"
          - generic [ref=e55]:
            - link "Plan" [ref=e56] [cursor=pointer]:
              - /url: /plan
            - button "Expand Plan" [ref=e61]
          - generic [ref=e65]:
            - link "Calendar" [ref=e66] [cursor=pointer]:
              - /url: /calendar
            - button "Expand Calendar" [ref=e71]
          - link "Goals" [ref=e76] [cursor=pointer]:
            - /url: /goals
          - link "Finance" [ref=e83] [cursor=pointer]:
            - /url: /finance
          - generic [ref=e89]:
            - link "Routine" [ref=e90] [cursor=pointer]:
              - /url: /life
            - button "Expand Routine" [ref=e95]
          - generic [ref=e99]:
            - link "Insights" [ref=e100] [cursor=pointer]:
              - /url: /insights
            - button "Expand Insights" [ref=e105]
      - generic [ref=e108]:
        - button "Open add menu" [ref=e109]:
          - generic [ref=e113]:
            - strong [ref=e114]: Quick Capture
            - generic [ref=e115]: Type once, then review what Kemtit prepared before saving
          - generic [ref=e116]: ⌘K
        - link "Settings" [ref=e117] [cursor=pointer]:
          - /url: /settings
        - generic [ref=e121]:
          - generic [ref=e122]: F
          - generic [ref=e123]:
            - paragraph [ref=e124]: Full system QA
            - paragraph [ref=e125]: full-system-e2e-35d29479-4c26-40c0-945a-bff29153aaf5@kemtit.test
          - generic "Active" [ref=e126]
    - generic [ref=e127]:
      - banner [ref=e128]:
        - generic [ref=e129]:
          - button "Open add menu" [ref=e131]:
            - generic [ref=e134]: e.g. Send the report tomorrow or exercise every week
            - generic [ref=e135]: K
          - generic [ref=e138]:
            - button "Notifications" [ref=e140]
            - button "User menu" [ref=e145]:
              - generic [ref=e146]: F
              - generic [ref=e147]: Full system QA
      - main [ref=e151]:
        - generic [ref=e154]:
          - heading "Tasks" [level=1] [ref=e156]
          - paragraph [ref=e157]: Search and review planned work while keeping planned dates and deadlines separate
        - link "Add task" [ref=e159] [cursor=pointer]:
          - /url: /tasks?new=task
        - generic [ref=e160]:
          - generic [ref=e161]:
            - generic [ref=e162]: Search by task title
            - searchbox "Search by task title" [ref=e163]
          - generic [ref=e164]:
            - generic [ref=e165]: Show tasks
            - combobox "Show tasks" [ref=e166]:
              - option "Active" [selected]
              - option "All"
              - option "Done"
              - option "Overdue"
          - button "Search" [ref=e167]
        - region [ref=e169]:
          - heading "Planned · 1" [level=2] [ref=e170]:
            - text: Planned
            - generic [ref=e171]: · 1
          - list [ref=e172]:
            - listitem [ref=e173]:
              - generic [ref=e174]:
                - button "Open details for Full QA rescue 962ffe29" [ref=e176]:
                  - generic [ref=e177]: Full QA rescue 962ffe29
                  - generic [ref=e178]:
                    - generic [ref=e179]: Work
                    - generic [ref=e181]: "Priority: Normal"
                - generic [ref=e182]:
                  - generic [ref=e183]: "Planned date: 8 Oct 2026"
                  - generic [ref=e184]: "Deadline: No deadline"
  - region "Notifications alt+T"
  - alert [ref=e185]
```

# Test source

```ts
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
  1461 |           await budgetInput.fill(String(amount));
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
> 1534 |           await view.selectOption("all");
       |                      ^ TimeoutError: locator.selectOption: Timeout 15000ms exceeded.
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
  1562 |         await writeExerciseLedger(
  1563 |           "control-exercise-ledger-task-search-filter.json",
  1564 |           testInfo.project.name,
  1565 |           exercised,
  1566 |           pageErrors,
  1567 |         );
  1568 |       } finally {
  1569 |         await cleanupFixture(fixture);
  1570 |       }
  1571 |     }
  1572 |   });
  1573 | 
  1574 |   test("Task details archive and restore the owned task", async ({ page }, testInfo) => {
  1575 |     test.skip(
  1576 |       testInfo.project.name !== "desktop-chrome",
  1577 |       "Responsive task archive actions run once in desktop Chrome.",
  1578 |     );
  1579 |     test.setTimeout(5 * 60_000);
  1580 | 
  1581 |     const fixture = await createFixture(page);
  1582 |     const exercised: ExercisedControl[] = [];
  1583 |     const pageErrors: string[] = [];
  1584 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  1585 |     page.on("pageerror", onPageError);
  1586 | 
  1587 |     try {
  1588 |       for (const locale of ["en", "th"] as const) {
  1589 |         const copy = interactionCopy[locale];
  1590 |         await setLocale(page.context(), locale);
  1591 |         for (const width of [1440, 390]) {
  1592 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  1593 |           await page.goto("/today?scope=work");
  1594 |           const taskRow = page.locator(`[data-task-id="${fixture.rescueTaskId}"]`);
  1595 |           await expect(taskRow).toBeVisible();
  1596 |           await taskRow
  1597 |             .getByRole("button", { name: copy.a11y.openTask(fixture.rescueTaskTitle), exact: true })
  1598 |             .click();
  1599 |           await page
  1600 |             .getByRole("dialog")
  1601 |             .getByRole("button", { name: copy.tasks.archive, exact: true })
  1602 |             .click();
  1603 |           await expect(
  1604 |             page.getByText(copy.tasks.archived(fixture.rescueTaskTitle), { exact: true }),
  1605 |           ).toBeVisible();
  1606 | 
  1607 |           const archivedTask = await fixture.admin
  1608 |             .from("tasks")
  1609 |             .select("archived_at, status")
  1610 |             .eq("id", fixture.rescueTaskId)
  1611 |             .eq("user_id", fixture.id)
  1612 |             .single();
  1613 |           expect(archivedTask.error).toBeNull();
  1614 |           expect(archivedTask.data?.archived_at).toBeTruthy();
  1615 | 
  1616 |           await page.getByRole("button", { name: copy.common.undo, exact: true }).click();
  1617 |           await expect(
  1618 |             page.getByText(copy.tasks.restored(fixture.rescueTaskTitle), { exact: true }),
  1619 |           ).toBeVisible();
  1620 |           const restoredTask = await fixture.admin
  1621 |             .from("tasks")
  1622 |             .select("archived_at, status")
  1623 |             .eq("id", fixture.rescueTaskId)
  1624 |             .eq("user_id", fixture.id)
  1625 |             .single();
  1626 |           expect(restoredTask.error).toBeNull();
  1627 |           expect(restoredTask.data?.archived_at).toBeNull();
  1628 |           expect(restoredTask.data?.status).toBe("planned");
  1629 |           await page.reload();
  1630 |           await expect(taskRow).toBeVisible();
  1631 |           exercised.push({
  1632 |             locale,
  1633 |             viewport: width,
  1634 |             route: "/today → /archive",
```