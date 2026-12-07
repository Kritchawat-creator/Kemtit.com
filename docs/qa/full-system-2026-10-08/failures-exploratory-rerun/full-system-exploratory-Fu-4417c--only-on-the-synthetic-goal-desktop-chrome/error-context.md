# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Goal archive and restore operate only on the synthetic goal
- Location: e2e/full-system-exploratory.spec.ts:1726:7

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Archive', exact: true }) resolved to 2 elements:
    1) <button data-slot="button" data-size="default" data-variant="ghost" class="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-base font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] outline-none focus-visible:ring-[3px] focus-visible:ring-brand-500/15 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/15 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'…>…</button> aka getByRole('button', { name: 'Archive' }).first()
    2) <button data-slot="button" data-size="default" data-variant="ghost" class="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-base font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] outline-none focus-visible:ring-[3px] focus-visible:ring-brand-500/15 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/15 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'…>…</button> aka getByRole('button', { name: 'Archive' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: 'Archive', exact: true })

```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - generic [ref=f3e3]:
    - banner [ref=f3e4]:
      - generic [ref=f3e5]:
        - button "Menu" [ref=f3e6]
        - button "Open add menu" [ref=f3e10]:
          - generic [ref=f3e13]: e.g. Send the report tomorrow or exercise every week
        - button "User menu" [ref=f3e16]:
          - generic [ref=f3e17]: F
    - main [ref=f3e18]:
      - generic [ref=f3e19]:
        - link "All goals" [ref=f3e20] [cursor=pointer]:
          - /url: /goals
        - generic [ref=f3e21]: Goals
      - generic [ref=f3e23]:
        - generic [ref=f3e26]:
          - heading "Full QA goal fc0c794d" [level=1] [ref=f3e27]
          - generic [ref=f3e28]: Work
        - generic "Goal actions" [ref=f3e32]:
          - button "Edit" [ref=f3e33]
          - button "Archive" [ref=f3e34]
      - generic [ref=f3e35]:
        - generic [ref=f3e36]:
          - region "Full QA goal fc0c794d" [ref=f3e37]:
            - generic [ref=f3e38]:
              - generic [ref=f3e39]: 4 Oct – 10 Oct
              - generic [ref=f3e40]: 3 days left
            - progressbar "Progress" [ref=f3e42]:
              - img [ref=f3e43]:
                - generic [ref=f3e50]: "N"
              - generic: 0%
            - generic [ref=f3e53]:
              - generic [ref=f3e54]:
                - paragraph [ref=f3e55]: 0/1tasks
                - paragraph [ref=f3e56]: Ends 10 Oct 2026
              - generic [ref=f3e57]: Behind
          - generic "Goal actions" [ref=f3e59]:
            - button "Edit" [ref=f3e60]
            - button "Archive" [ref=f3e61]
        - generic [ref=f3e62]:
          - region [ref=f3e63]:
            - heading "Path" [level=2] [ref=f3e65]
            - paragraph [ref=f3e67]: No sub-goals or tasks yet
          - region [ref=f3e68]:
            - generic [ref=f3e69]:
              - heading "Linked tasks" [level=2] [ref=f3e70]
              - generic [ref=f3e71]:
                - generic [ref=f3e72]: 0/1 done
                - link "Add task" [ref=f3e73] [cursor=pointer]:
                  - /url: "?new=task&goal=69c5f387-410b-4e2d-8267-2d52d0391fd6"
            - list [ref=f3e76]:
              - listitem [ref=f3e77]:
                - 'checkbox "Task completion: Full QA planning fc0c794d" [ref=f3e79]'
                - button "Open details for Full QA planning fc0c794d" [ref=f3e80]:
                  - generic [ref=f3e81]: Full QA planning fc0c794d
                  - generic [ref=f3e82]: Fri 9 Oct
                - generic [ref=f3e84]: Work
    - navigation "Main navigation" [ref=f3e86]:
      - list [ref=f3e87]:
        - listitem [ref=f3e88]:
          - link "Today" [ref=f3e89] [cursor=pointer]:
            - /url: /today
        - listitem [ref=f3e94]:
          - link "Plan" [ref=f3e95] [cursor=pointer]:
            - /url: /plan
        - listitem [ref=f3e100]:
          - button "Open add menu" [ref=f3e101]
        - listitem [ref=f3e102]:
          - link "Insights" [ref=f3e103] [cursor=pointer]:
            - /url: /insights
        - listitem [ref=f3e108]:
          - button "Menu" [ref=f3e109]:
            - generic [ref=f3e113]: More
  - region "Notifications alt+T"
  - alert [ref=f3e114]
```

# Test source

```ts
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
> 1748 |           await page.getByRole("button", { name: copy.goals.archive, exact: true }).click();
       |                                                                                     ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Archive', exact: true }) resolved to 2 elements:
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
  1780 |           expect(restoredGoal.error).toBeNull();
  1781 |           expect(restoredGoal.data?.status).toBe("active");
  1782 |           expect(restoredGoal.data?.archived_at).toBeNull();
  1783 |           await page.reload();
  1784 |           await expect(
  1785 |             page.getByRole("button", {
  1786 |               name: `${copy.archive.restore} ${fixture.goalTitle}`,
  1787 |               exact: true,
  1788 |             }),
  1789 |           ).toHaveCount(0);
  1790 |           exercised.push({
  1791 |             locale,
  1792 |             viewport: width,
  1793 |             route: `/goals/${fixture.goalId} → /archive`,
  1794 |             control: "archive goal and restore it from Archive",
  1795 |             result: "goal status and archive timestamp changed back after restore and reload",
  1796 |           });
  1797 |         }
  1798 |       }
  1799 |       expect(pageErrors).toEqual([]);
  1800 |     } finally {
  1801 |       page.off("pageerror", onPageError);
  1802 |       try {
  1803 |         await writeExerciseLedger(
  1804 |           "control-exercise-ledger-goal-archive-restore.json",
  1805 |           testInfo.project.name,
  1806 |           exercised,
  1807 |           pageErrors,
  1808 |         );
  1809 |       } finally {
  1810 |         await cleanupFixture(fixture);
  1811 |       }
  1812 |     }
  1813 |   });
  1814 | 
  1815 |   test("Project edit, archive and restore persist only the fixture project", async ({
  1816 |     page,
  1817 |   }, testInfo) => {
  1818 |     test.skip(
  1819 |       testInfo.project.name !== "desktop-chrome",
  1820 |       "Responsive project actions run once in desktop Chrome.",
  1821 |     );
  1822 |     test.setTimeout(5 * 60_000);
  1823 | 
  1824 |     const fixture = await createFixture(page);
  1825 |     const exercised: ExercisedControl[] = [];
  1826 |     const pageErrors: string[] = [];
  1827 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  1828 |     page.on("pageerror", onPageError);
  1829 | 
  1830 |     try {
  1831 |       for (const locale of ["en", "th"] as const) {
  1832 |         const copy = interactionCopy[locale];
  1833 |         await setLocale(page.context(), locale);
  1834 |         for (const width of [1440, 390]) {
  1835 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  1836 |           await page.goto(`/work/projects/${fixture.projectId}`);
  1837 |           const title = `Full QA project edited ${locale} ${width} ${fixture.token}`;
  1838 |           const description = `Synthetic project description ${locale} ${width}`;
  1839 |           await page.getByLabel(copy.projects.titleLabel, { exact: true }).fill(title);
  1840 |           await page.getByLabel(copy.projects.descriptionLabel, { exact: true }).fill(description);
  1841 |           await page.getByRole("button", { name: copy.projects.save, exact: true }).click();
  1842 |           await expect(page.getByText(copy.projects.updated, { exact: true })).toBeVisible();
  1843 | 
  1844 |           const savedProject = await fixture.admin
  1845 |             .from("projects")
  1846 |             .select("title, description")
  1847 |             .eq("id", fixture.projectId)
  1848 |             .eq("user_id", fixture.id)
```