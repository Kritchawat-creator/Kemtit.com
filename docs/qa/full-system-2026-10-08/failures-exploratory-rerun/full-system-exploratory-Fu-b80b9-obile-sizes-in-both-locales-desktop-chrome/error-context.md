# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Goal edit persists through reload at desktop and mobile sizes in both locales
- Location: e2e/full-system-exploratory.spec.ts:1656:7

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Edit', exact: true }) resolved to 2 elements:
    1) <button data-slot="button" data-size="default" data-variant="outline" class="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-base font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] outline-none focus-visible:ring-[3px] focus-visible:ring-brand-500/15 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/15 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size…>…</button> aka getByRole('button', { name: 'Edit' }).first()
    2) <button data-slot="button" data-size="default" data-variant="outline" class="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-base font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] outline-none focus-visible:ring-[3px] focus-visible:ring-brand-500/15 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/15 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size…>…</button> aka getByRole('button', { name: 'Edit' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: 'Edit', exact: true })

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - button "Menu" [ref=f2e6]
        - button "Open add menu" [ref=f2e10]:
          - generic [ref=f2e13]: e.g. Send the report tomorrow or exercise every week
        - button "User menu" [ref=f2e16]:
          - generic [ref=f2e17]: F
    - main [ref=f2e18]:
      - generic [ref=f2e19]:
        - link "All goals" [ref=f2e20] [cursor=pointer]:
          - /url: /goals
        - generic [ref=f2e21]: Goals
      - generic [ref=f2e23]:
        - generic [ref=f2e26]:
          - heading "Full QA goal edited en 1440 623ef397" [level=1] [ref=f2e27]
          - generic [ref=f2e28]: Work
        - generic "Goal actions" [ref=f2e32]:
          - button "Edit" [ref=f2e33]
          - button "Archive" [ref=f2e34]
      - generic [ref=f2e35]:
        - generic [ref=f2e36]:
          - region "Full QA goal edited en 1440 623ef397" [ref=f2e37]:
            - generic [ref=f2e38]:
              - generic [ref=f2e39]: 4 Oct – 10 Oct
              - generic [ref=f2e40]: 3 days left
            - progressbar "Progress" [ref=f2e42]:
              - img [ref=f2e43]:
                - generic [ref=f2e50]: "N"
              - generic: 0%
            - generic [ref=f2e53]:
              - generic [ref=f2e54]:
                - paragraph [ref=f2e55]: 0/1tasks
                - paragraph [ref=f2e56]: Ends 10 Oct 2026
              - generic [ref=f2e57]: Behind
          - generic "Goal actions" [ref=f2e59]:
            - button "Edit" [ref=f2e60]
            - button "Archive" [ref=f2e61]
        - generic [ref=f2e62]:
          - region [ref=f2e63]:
            - heading "Path" [level=2] [ref=f2e65]
            - paragraph [ref=f2e67]: No sub-goals or tasks yet
          - region [ref=f2e68]:
            - generic [ref=f2e69]:
              - heading "Linked tasks" [level=2] [ref=f2e70]
              - generic [ref=f2e71]:
                - generic [ref=f2e72]: 0/1 done
                - link "Add task" [ref=f2e73] [cursor=pointer]:
                  - /url: "?new=task&goal=abcb8948-2097-4a30-9715-f260f59a8303"
            - list [ref=f2e76]:
              - listitem [ref=f2e77]:
                - 'checkbox "Task completion: Full QA planning 623ef397" [ref=f2e79]'
                - button "Open details for Full QA planning 623ef397" [ref=f2e80]:
                  - generic [ref=f2e81]: Full QA planning 623ef397
                  - generic [ref=f2e82]: Fri 9 Oct
                - generic [ref=f2e84]: Work
    - navigation "Main navigation" [ref=f2e86]:
      - list [ref=f2e87]:
        - listitem [ref=f2e88]:
          - link "Today" [ref=f2e89] [cursor=pointer]:
            - /url: /today
        - listitem [ref=f2e94]:
          - link "Plan" [ref=f2e95] [cursor=pointer]:
            - /url: /plan
        - listitem [ref=f2e100]:
          - button "Open add menu" [ref=f2e101]
        - listitem [ref=f2e102]:
          - link "Insights" [ref=f2e103] [cursor=pointer]:
            - /url: /insights
        - listitem [ref=f2e108]:
          - button "Menu" [ref=f2e109]:
            - generic [ref=f2e113]: More
  - region "Notifications alt+T"
  - alert [ref=f2e114]
```

# Test source

```ts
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
> 1679 |           await page.getByRole("button", { name: copy.goals.editButton, exact: true }).click();
       |                                                                                        ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Edit', exact: true }) resolved to 2 elements:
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
  1696 |           expect(savedGoal.data?.title).toBe(updatedTitle);
  1697 |           await page.reload();
  1698 |           await expect(
  1699 |             page.getByRole("heading", { name: updatedTitle, exact: true }),
  1700 |           ).toBeVisible();
  1701 |           exercised.push({
  1702 |             locale,
  1703 |             viewport: width,
  1704 |             route: `/goals/${fixture.goalId}`,
  1705 |             control: "edit goal title",
  1706 |             result: "updated title was visible, persisted in the fixture row, and survived reload",
  1707 |           });
  1708 |         }
  1709 |       }
  1710 |       expect(pageErrors).toEqual([]);
  1711 |     } finally {
  1712 |       page.off("pageerror", onPageError);
  1713 |       try {
  1714 |         await writeExerciseLedger(
  1715 |           "control-exercise-ledger-goal-edit.json",
  1716 |           testInfo.project.name,
  1717 |           exercised,
  1718 |           pageErrors,
  1719 |         );
  1720 |       } finally {
  1721 |         await cleanupFixture(fixture);
  1722 |       }
  1723 |     }
  1724 |   });
  1725 | 
  1726 |   test("Goal archive and restore operate only on the synthetic goal", async ({
  1727 |     page,
  1728 |   }, testInfo) => {
  1729 |     test.skip(
  1730 |       testInfo.project.name !== "desktop-chrome",
  1731 |       "Responsive goal archive actions run once in desktop Chrome.",
  1732 |     );
  1733 |     test.setTimeout(5 * 60_000);
  1734 | 
  1735 |     const fixture = await createFixture(page);
  1736 |     const exercised: ExercisedControl[] = [];
  1737 |     const pageErrors: string[] = [];
  1738 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  1739 |     page.on("pageerror", onPageError);
  1740 | 
  1741 |     try {
  1742 |       for (const locale of ["en", "th"] as const) {
  1743 |         const copy = interactionCopy[locale];
  1744 |         await setLocale(page.context(), locale);
  1745 |         for (const width of [1440, 390]) {
  1746 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  1747 |           await page.goto(`/goals/${fixture.goalId}`);
  1748 |           await page.getByRole("button", { name: copy.goals.archive, exact: true }).click();
  1749 |           await expect(
  1750 |             page.getByText(copy.goals.archived(fixture.goalTitle), { exact: true }),
  1751 |           ).toBeVisible();
  1752 | 
  1753 |           const archivedGoal = await fixture.admin
  1754 |             .from("goals")
  1755 |             .select("status, archived_at")
  1756 |             .eq("id", fixture.goalId)
  1757 |             .eq("user_id", fixture.id)
  1758 |             .single();
  1759 |           expect(archivedGoal.error).toBeNull();
  1760 |           expect(archivedGoal.data?.status).toBe("archived");
  1761 |           expect(archivedGoal.data?.archived_at).toBeTruthy();
  1762 | 
  1763 |           await page.goto("/archive");
  1764 |           const goalArchive = page.getByRole("region", { name: copy.archive.goals, exact: true });
  1765 |           await goalArchive
  1766 |             .getByRole("button", {
  1767 |               name: `${copy.archive.restore} ${fixture.goalTitle}`,
  1768 |               exact: true,
  1769 |             })
  1770 |             .click();
  1771 |           await expect(
  1772 |             page.getByText(copy.archive.restored(fixture.goalTitle), { exact: true }),
  1773 |           ).toBeVisible();
  1774 |           const restoredGoal = await fixture.admin
  1775 |             .from("goals")
  1776 |             .select("status, archived_at")
  1777 |             .eq("id", fixture.goalId)
  1778 |             .eq("user_id", fixture.id)
  1779 |             .single();
```