# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Project edit, archive and restore persist only the fixture project
- Location: e2e/full-system-exploratory.spec.ts:1815:7

# Error details

```
TimeoutError: locator.fill: Timeout 15000ms exceeded.
Call log:
  - waiting for getByLabel('Project name', { exact: true })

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
            - paragraph [ref=e119]: full-system-e2e-b66541a1-c14f-4d07-bbeb-68b191a86945@kemtit.test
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
        - generic [ref=e146]:
          - heading "Full QA project 32956d98" [level=1] [ref=e150]
          - generic [ref=e151]:
            - link "Back to projects" [ref=e153] [cursor=pointer]:
              - /url: /work/projects
            - button "Archive" [ref=e155]
        - generic [ref=e156]:
          - complementary [ref=e157]:
            - region [ref=e158]:
              - heading "Project overview" [level=2] [ref=e159]
              - generic [ref=e160]:
                - generic [ref=e161]:
                  - paragraph [ref=e162]: Progress
                  - paragraph [ref=e163]: 0/1 · 0%
                - generic [ref=e165]:
                  - paragraph [ref=e166]: Planned workload
                  - paragraph [ref=e167]: 30 min
                - paragraph [ref=e168]: Work
            - generic [ref=e169]:
              - generic [ref=e170]:
                - generic [ref=e171]: Project name
                - textbox "e.g. Launch the new collection" [ref=e172]: Full QA project 32956d98
              - generic [ref=e173]:
                - generic [ref=e174]: Link work goal
                - combobox "Link work goal" [ref=e175]:
                  - option "No linked goal"
                  - option "Full QA goal 32956d98" [selected]
              - generic [ref=e176]:
                - generic [ref=e177]: Description
                - textbox "Description" [ref=e178]
              - generic [ref=e179]:
                - generic [ref=e180]: Target completion date
                - button "Open calendar" [ref=e181]: Pick a date
              - button "Save project" [ref=e182]
          - region [ref=e183]:
            - generic [ref=e184]:
              - heading "Project tasks" [level=2] [ref=e185]
              - link "Add task" [ref=e186] [cursor=pointer]:
                - /url: "?new=task&project=345e6efb-da65-4380-98d6-700aecb19bee"
            - region "To do" [ref=e188]:
              - heading "To do · 1" [level=3] [ref=e189]
              - list [ref=e190]:
                - listitem [ref=e191]:
                  - 'checkbox "Task completion: Full QA planning 32956d98" [ref=e193]'
                  - button "Open details for Full QA planning 32956d98" [ref=e194]:
                    - generic [ref=e195]: Full QA planning 32956d98
                    - generic [ref=e196]:
                      - generic [ref=e197]: Fri 9 Oct
                      - generic [ref=e198]: "Goal: Full QA goal 32956d98"
                  - generic [ref=e199]: Work
  - region "Notifications alt+T"
  - alert [ref=e201]
```

# Test source

```ts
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
> 1839 |           await page.getByLabel(copy.projects.titleLabel, { exact: true }).fill(title);
       |                                                                            ^ TimeoutError: locator.fill: Timeout 15000ms exceeded.
  1840 |           await page.getByLabel(copy.projects.descriptionLabel, { exact: true }).fill(description);
  1841 |           await page.getByRole("button", { name: copy.projects.save, exact: true }).click();
  1842 |           await expect(page.getByText(copy.projects.updated, { exact: true })).toBeVisible();
  1843 | 
  1844 |           const savedProject = await fixture.admin
  1845 |             .from("projects")
  1846 |             .select("title, description")
  1847 |             .eq("id", fixture.projectId)
  1848 |             .eq("user_id", fixture.id)
  1849 |             .single();
  1850 |           expect(savedProject.error).toBeNull();
  1851 |           expect(savedProject.data?.title).toBe(title);
  1852 |           expect(savedProject.data?.description).toBe(description);
  1853 |           await page.reload();
  1854 |           await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  1855 |           await expect(
  1856 |             page.getByLabel(copy.projects.descriptionLabel, { exact: true }),
  1857 |           ).toHaveValue(description);
  1858 | 
  1859 |           await page.getByRole("button", { name: copy.projects.archive, exact: true }).click();
  1860 |           await expect(page).toHaveURL(/\/work\/projects$/);
  1861 |           await expect(page.getByText(copy.projects.archived, { exact: true })).toBeVisible();
  1862 |           const archivedProject = await fixture.admin
  1863 |             .from("projects")
  1864 |             .select("status, archived_at")
  1865 |             .eq("id", fixture.projectId)
  1866 |             .eq("user_id", fixture.id)
  1867 |             .single();
  1868 |           expect(archivedProject.error).toBeNull();
  1869 |           expect(archivedProject.data?.status).toBe("archived");
  1870 |           expect(archivedProject.data?.archived_at).toBeTruthy();
  1871 | 
  1872 |           await page.goto("/archive");
  1873 |           const projectArchive = page.getByRole("region", {
  1874 |             name: copy.archive.projects,
  1875 |             exact: true,
  1876 |           });
  1877 |           await projectArchive
  1878 |             .getByRole("button", { name: `${copy.archive.restore} ${title}`, exact: true })
  1879 |             .click();
  1880 |           await expect(page.getByText(copy.archive.restored(title), { exact: true })).toBeVisible();
  1881 |           const restoredProject = await fixture.admin
  1882 |             .from("projects")
  1883 |             .select("status, archived_at")
  1884 |             .eq("id", fixture.projectId)
  1885 |             .eq("user_id", fixture.id)
  1886 |             .single();
  1887 |           expect(restoredProject.error).toBeNull();
  1888 |           expect(restoredProject.data?.status).toBe("active");
  1889 |           expect(restoredProject.data?.archived_at).toBeNull();
  1890 |           await page.goto(`/work/projects/${fixture.projectId}`);
  1891 |           await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  1892 |           exercised.push({
  1893 |             locale,
  1894 |             viewport: width,
  1895 |             route: `/work/projects/${fixture.projectId} → /archive`,
  1896 |             control: "edit project, archive, and restore from Archive",
  1897 |             result: "project fields persisted and active archive state returned after reload",
  1898 |           });
  1899 |         }
  1900 |       }
  1901 |       expect(pageErrors).toEqual([]);
  1902 |     } finally {
  1903 |       page.off("pageerror", onPageError);
  1904 |       try {
  1905 |         await writeExerciseLedger(
  1906 |           "control-exercise-ledger-project-edit-archive-restore.json",
  1907 |           testInfo.project.name,
  1908 |           exercised,
  1909 |           pageErrors,
  1910 |         );
  1911 |       } finally {
  1912 |         await cleanupFixture(fixture);
  1913 |       }
  1914 |     }
  1915 |   });
  1916 | 
  1917 |   test("Weekly review carries only selected fixture tasks into next week", async ({
  1918 |     page,
  1919 |   }, testInfo) => {
  1920 |     test.skip(
  1921 |       testInfo.project.name !== "desktop-chrome",
  1922 |       "Responsive review actions run once in desktop Chrome.",
  1923 |     );
  1924 |     test.setTimeout(5 * 60_000);
  1925 | 
  1926 |     const fixture = await createFixture(page);
  1927 |     const exercised: ExercisedControl[] = [];
  1928 |     const pageErrors: string[] = [];
  1929 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  1930 |     page.on("pageerror", onPageError);
  1931 | 
  1932 |     try {
  1933 |       const weekStart = startOfWeekISO(todayInBangkok());
  1934 |       const firstPlannedDate = addDaysISO(weekStart, 2);
  1935 |       const secondPlannedDate = addDaysISO(weekStart, 3);
  1936 |       const nextWeekStart = addDaysISO(weekStart, 7);
  1937 |       const deadline = addDaysISO(nextWeekStart, 10);
  1938 |       for (const locale of ["en", "th"] as const) {
  1939 |         const copy = interactionCopy[locale];
```