# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Task details archive and restore the owned task
- Location: e2e/full-system-exploratory.spec.ts:1574:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[data-task-id="238d0f9f-5f0a-4556-b280-848d0e4af9d6"]')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('[data-task-id="238d0f9f-5f0a-4556-b280-848d0e4af9d6"]')

```

```yaml
- complementary:
  - link "Go to Today":
    - /url: /today
    - text: Kemtit Personal OS
  - button "Collapse menu" [expanded]
  - region "Scope":
    - text: Scope Work
    - link "All":
      - /url: /today
    - link "Work":
      - /url: /today?scope=work
    - link "Life":
      - /url: /today?scope=life
  - text: Navigate
  - navigation "Main navigation":
    - link "Today":
      - /url: /today
    - link "Workspace":
      - /url: /inbox
    - button "Expand Workspace"
    - link "Plan":
      - /url: /plan
    - button "Expand Plan"
    - link "Calendar":
      - /url: /calendar
    - button "Expand Calendar"
    - link "Goals":
      - /url: /goals
    - link "Finance":
      - /url: /finance
    - link "Routine":
      - /url: /life
    - button "Expand Routine"
    - link "Insights":
      - /url: /insights
    - button "Expand Insights"
  - button "Open add menu":
    - strong: Quick Capture
    - text: Type once, then review what Kemtit prepared before saving ⌘K
  - link "Settings":
    - /url: /settings
  - paragraph: Full system QA
  - paragraph: full-system-e2e-00247afb-4fab-4423-89a7-83c102c5cc08@kemtit.test
- banner:
  - button "Open add menu": e.g. Send the report tomorrow or exercise every week K
  - button "Notifications"
  - button "User menu": Full system QA
- main:
  - paragraph: Hello, Full system QA
  - heading "Today" [level=1]
  - paragraph: Ready for today · choose one important thing first
  - paragraph: Thursday, 8 October 2026
  - strong: 0/1
  - text: Today's tasks
  - strong: —
  - text: Today's schedule
  - strong: —
  - text: Main goal this month
  - strong: 450 min
  - text: Time left today
  - region "Today's plan":
    - heading "Today's plan" [level=2]
    - paragraph: Choose what moves you forward, then do one thing at a time
    - link "Open Inbox":
      - /url: /inbox
    - list:
      - listitem:
        - 'checkbox "Task completion: Full QA rescue bd58e856"'
        - button "Open details for Full QA rescue bd58e856": Full QA rescue bd58e856
        - text: Work
    - textbox "Add task":
      - /placeholder: Task for today
    - combobox "Life area":
      - option "Choose a life area" [disabled]
      - option "Work" [selected]
      - option "Health"
      - option "Family"
      - option "Finance"
      - option "Growth"
      - option "Relationships"
    - button "Add task" [disabled]
  - region "Today's schedule":
    - heading "Today's schedule" [level=2]
    - paragraph: Reserve time for what really matters
    - link "Open calendar":
      - /url: /calendar?view=day
    - paragraph: No time blocks yet
    - text: Time block title
    - textbox "Time block title": Full QA rescue bd58e856
    - text: Link task
    - combobox "Link task":
      - option "No linked task"
      - option "Full QA rescue bd58e856" [selected]
    - paragraph: No free slot fits this task. Choose another time or adjust the duration.
    - text: Starts
    - textbox "Starts"
    - text: Ends
    - textbox "Ends"
    - button "Schedule" [disabled]
  - region "Time left today":
    - heading "Time left today" [level=2]
    - paragraph: 450 min remaining
    - progressbar "Planned time ratio"
    - paragraph: 1 tasks have estimates
    - paragraph: Events use 0 min · work blocks 0 min
    - link "Open replanning assistant":
      - /url: /rescue?date=2026-10-08
  - region "Planning steps":
    - heading "Planning steps" [level=2]
    - text: Day
    - paragraph: Employee guidance · Day
    - group "Start here":
      - paragraph: Start here
      - paragraph: Check today's deadlines and meetings.
      - link "Go to today's tasks":
        - /url: "#today-plan-heading"
    - navigation "Planning period":
      - link "Year":
        - /url: /plan?view=year&date=2026-10-08
      - link "Month":
        - /url: /plan?view=month&date=2026-10-08
      - link "Week":
        - /url: /plan?view=week&date=2026-10-08
      - link "Day":
        - /url: /today
    - group: View all 3 steps
  - region "Plan today":
    - heading "Plan today" [level=2]
    - paragraph: Choose what moves you forward, then do one thing at a time
    - paragraph: Top 3 priorities today
    - paragraph: Suggested from your overdue and due tasks. Review or change the selection, then save your plan.
    - list:
      - listitem:
        - checkbox "Full QA rescue bd58e856" [checked]
        - text: Full QA rescue bd58e856 30 min
    - paragraph: Selected 1/3
    - group: "Adjust time and notes Daily time budget: 480 minutes · No notes"
    - button "Save plan"
  - region "Suggested next steps":
    - heading "Suggested next steps" [level=2]
    - paragraph: These suggestions are not real records until you choose to act
    - link "Schedule time for what you need to do":
      - /url: /calendar?view=day
  - region "Notes":
    - heading "Notes" [level=2]
    - paragraph: No notes for today
    - button "Add note"
    - paragraph: Capture something to remember without turning it into a task
- region "Notifications alt+T"
- alert
```

# Test source

```ts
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
> 1595 |           await expect(taskRow).toBeVisible();
       |                                 ^ Error: expect(locator).toBeVisible() failed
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
  1635 |             control: "open task details, archive task, undo archive",
  1636 |             result: "archive and restore persisted and task returned after reload",
  1637 |           });
  1638 |         }
  1639 |       }
  1640 |       expect(pageErrors).toEqual([]);
  1641 |     } finally {
  1642 |       page.off("pageerror", onPageError);
  1643 |       try {
  1644 |         await writeExerciseLedger(
  1645 |           "control-exercise-ledger-task-archive-restore.json",
  1646 |           testInfo.project.name,
  1647 |           exercised,
  1648 |           pageErrors,
  1649 |         );
  1650 |       } finally {
  1651 |         await cleanupFixture(fixture);
  1652 |       }
  1653 |     }
  1654 |   });
  1655 | 
  1656 |   test("Goal edit persists through reload at desktop and mobile sizes in both locales", async ({
  1657 |     page,
  1658 |   }, testInfo) => {
  1659 |     test.skip(
  1660 |       testInfo.project.name !== "desktop-chrome",
  1661 |       "Responsive goal editing runs once in desktop Chrome.",
  1662 |     );
  1663 |     test.setTimeout(5 * 60_000);
  1664 | 
  1665 |     const fixture = await createFixture(page);
  1666 |     const exercised: ExercisedControl[] = [];
  1667 |     const pageErrors: string[] = [];
  1668 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  1669 |     page.on("pageerror", onPageError);
  1670 | 
  1671 |     try {
  1672 |       for (const locale of ["en", "th"] as const) {
  1673 |         const copy = interactionCopy[locale];
  1674 |         await setLocale(page.context(), locale);
  1675 |         for (const width of [1440, 390]) {
  1676 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  1677 |           await page.goto(`/goals/${fixture.goalId}`);
  1678 |           const updatedTitle = `Full QA goal edited ${locale} ${width} ${fixture.token}`;
  1679 |           await page.getByRole("button", { name: copy.goals.editButton, exact: true }).click();
  1680 |           const goalDialog = page.getByRole("dialog", { name: copy.goals.editDialog, exact: true });
  1681 |           await goalDialog.getByLabel(copy.goals.titleLabel, { exact: true }).fill(updatedTitle);
  1682 |           await goalDialog
  1683 |             .getByRole("button", { name: copy.goals.saveChanges, exact: true })
  1684 |             .click();
  1685 |           await expect(
  1686 |             page.getByRole("heading", { name: updatedTitle, exact: true }),
  1687 |           ).toBeVisible();
  1688 | 
  1689 |           const savedGoal = await fixture.admin
  1690 |             .from("goals")
  1691 |             .select("title")
  1692 |             .eq("id", fixture.goalId)
  1693 |             .eq("user_id", fixture.id)
  1694 |             .single();
  1695 |           expect(savedGoal.error).toBeNull();
```