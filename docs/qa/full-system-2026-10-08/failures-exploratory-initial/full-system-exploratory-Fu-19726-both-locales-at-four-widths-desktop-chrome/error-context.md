# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> inventory production routes and controls in both locales at four widths
- Location: e2e/full-system-exploratory.spec.ts:576:7

# Error details

```
Error: page.evaluate: Execution context was destroyed, most likely because of a navigation
```

# Page snapshot

```yaml
- generic [active] [ref=f107e1]:
  - generic [ref=f107e2]:
    - complementary [ref=f107e3]:
      - generic [ref=f107e4]:
        - link "Go to Today" [ref=f107e5] [cursor=pointer]:
          - /url: /today
          - generic [ref=f107e7]:
            - generic [ref=f107e8]: Kemtit
            - generic [ref=f107e9]: Personal OS
        - button "Collapse menu" [expanded] [ref=f107e10]
      - region "Scope" [ref=f107e13]:
        - generic [ref=f107e14]:
          - generic [ref=f107e15]: Scope
          - generic [ref=f107e18]: All
        - generic [ref=f107e19]:
          - link "All" [ref=f107e20] [cursor=pointer]:
            - /url: /today
          - link "Work" [ref=f107e22] [cursor=pointer]:
            - /url: /today?scope=work
          - link "Life" [ref=f107e24] [cursor=pointer]:
            - /url: /today?scope=life
      - generic [ref=f107e26]: Navigate
      - navigation "Main navigation" [ref=f107e29]:
        - generic [ref=f107e30]:
          - link "Today" [ref=f107e33] [cursor=pointer]:
            - /url: /today
          - generic [ref=f107e39]:
            - link "Workspace" [ref=f107e40] [cursor=pointer]:
              - /url: /inbox
            - button "Expand Workspace" [ref=f107e45]
          - generic [ref=f107e49]:
            - link "Plan" [ref=f107e50] [cursor=pointer]:
              - /url: /plan
            - button "Expand Plan" [ref=f107e55]
          - generic [ref=f107e59]:
            - link "Calendar" [ref=f107e60] [cursor=pointer]:
              - /url: /calendar
            - button "Expand Calendar" [ref=f107e65]
          - link "Goals" [ref=f107e70] [cursor=pointer]:
            - /url: /goals
          - link "Finance" [ref=f107e77] [cursor=pointer]:
            - /url: /finance
          - generic [ref=f107e83]:
            - link "Routine" [ref=f107e84] [cursor=pointer]:
              - /url: /life
            - button "Expand Routine" [ref=f107e89]
          - generic [ref=f107e93]:
            - link "Insights" [ref=f107e94] [cursor=pointer]:
              - /url: /insights
            - button "Expand Insights" [ref=f107e99]
      - generic [ref=f107e102]:
        - button "Open add menu" [ref=f107e103]:
          - generic [ref=f107e107]:
            - strong [ref=f107e108]: Quick Capture
            - generic [ref=f107e109]: Type once, then review what Kemtit prepared before saving
          - generic [ref=f107e110]: ⌘K
        - link "Settings" [ref=f107e111] [cursor=pointer]:
          - /url: /settings
        - generic [ref=f107e115]:
          - generic [ref=f107e116]: F
          - generic [ref=f107e117]:
            - paragraph [ref=f107e118]: Full system QA
            - paragraph [ref=f107e119]: full-system-e2e-e7ffda08-7bc8-4a7a-81f2-d995cbd13dc7@kemtit.test
          - generic "Active" [ref=f107e120]
    - generic [ref=f107e121]:
      - banner [ref=f107e122]:
        - generic [ref=f107e123]:
          - button "Open add menu" [ref=f107e125]:
            - generic [ref=f107e128]: e.g. Send the report tomorrow or exercise every week
            - generic [ref=f107e129]: K
          - generic [ref=f107e132]:
            - button "Notifications" [ref=f107e134]
            - button "User menu" [ref=f107e139]:
              - generic [ref=f107e140]: F
              - generic [ref=f107e141]: Full system QA
      - main [ref=f107e145]:
        - generic [ref=f107e147]:
          - heading "Sales" [level=1] [ref=f107e150]
          - paragraph [ref=f107e151]: Recent entries
        - generic [ref=f107e152]:
          - heading "No monthly goal yet" [level=2] [ref=f107e159]
          - paragraph [ref=f107e160]: Set one goal for this month and check progress here each morning
          - link "Set monthly goal" [ref=f107e162] [cursor=pointer]:
            - /url: "?new=goal&domain=work"
  - region "Notifications alt+T"
  - alert [ref=f107e163]
```

# Test source

```ts
  464 |       .from("planning_preferences")
  465 |       .select("user_id", { count: "exact", head: true })
  466 |       .eq("user_id", fixture.id),
  467 |     fixture.admin
  468 |       .from("rescue_operations")
  469 |       .select("id", { count: "exact", head: true })
  470 |       .eq("user_id", fixture.id),
  471 |   ]);
  472 |   if (ownRowChecks.some((result) => result.error || (result.count ?? 0) > 0)) {
  473 |     cleanupErrors.push("fixture-owned database rows");
  474 |   }
  475 | 
  476 |   const releaseBuildId = `full-system-qa-${fixture.token}`;
  477 |   const { error: releaseDeleteError } = await fixture.admin
  478 |     .from("release_notes")
  479 |     .delete()
  480 |     .eq("build_id", releaseBuildId);
  481 |   const { data: remainingReleases, error: releaseCheckError } = await fixture.admin
  482 |     .from("release_notes")
  483 |     .select("id")
  484 |     .eq("build_id", releaseBuildId);
  485 |   if (releaseDeleteError || releaseCheckError || remainingReleases?.length !== 0) {
  486 |     cleanupErrors.push("synthetic release note");
  487 |   }
  488 |   if (cleanupErrors.length > 0) {
  489 |     throw new Error("Full-system E2E cleanup failed: " + cleanupErrors.join(", "));
  490 |   }
  491 | }
  492 | 
  493 | async function setLocale(context: BrowserContext, locale: Locale) {
  494 |   await context.addCookies([
  495 |     { name: "KEMTIT_LOCALE", value: locale, url: getBaseURL(), sameSite: "Lax" },
  496 |   ]);
  497 | }
  498 | 
  499 | async function visibleControls(page: Page): Promise<InventoryControl[]> {
  500 |   return page.evaluate(() => {
  501 |     const selector =
  502 |       "button, a, input, select, textarea, summary, [role='button'], [role='checkbox'], [role='switch'], [role='radio']";
  503 |     return Array.from(document.querySelectorAll<HTMLElement>(selector)).map((element) => {
  504 |       const style = window.getComputedStyle(element);
  505 |       const rect = element.getBoundingClientRect();
  506 |       const visible =
  507 |         style.visibility !== "hidden" &&
  508 |         style.display !== "none" &&
  509 |         rect.width > 0 &&
  510 |         rect.height > 0;
  511 |       const labelledBy = element.getAttribute("aria-labelledby");
  512 |       const labelledByText = labelledBy
  513 |         ? labelledBy
  514 |             .split(/\s+/)
  515 |             .map((id) => document.getElementById(id)?.textContent?.trim() ?? "")
  516 |             .filter(Boolean)
  517 |             .join(" ")
  518 |         : "";
  519 |       const associatedLabels =
  520 |         element instanceof HTMLInputElement ||
  521 |         element instanceof HTMLSelectElement ||
  522 |         element instanceof HTMLTextAreaElement
  523 |           ? Array.from(element.labels ?? [])
  524 |               .map((label) => label.textContent?.trim() ?? "")
  525 |               .join(" ")
  526 |           : "";
  527 |       const label =
  528 |         element.getAttribute("aria-label") ||
  529 |         labelledByText ||
  530 |         associatedLabels ||
  531 |         element.getAttribute("placeholder") ||
  532 |         element.getAttribute("title") ||
  533 |         element.innerText?.trim() ||
  534 |         element.textContent?.trim() ||
  535 |         "";
  536 |       const disabled =
  537 |         ("disabled" in element && Boolean((element as HTMLButtonElement).disabled)) ||
  538 |         element.getAttribute("aria-disabled") === "true";
  539 |       const hrefValue = element instanceof HTMLAnchorElement ? element.getAttribute("href") : null;
  540 |       let href: string | null = null;
  541 |       if (hrefValue) {
  542 |         try {
  543 |           const url = new URL(hrefValue, window.location.href);
  544 |           href =
  545 |             url.origin === window.location.origin ? `${url.pathname}${url.search}` : "external";
  546 |         } catch {
  547 |           href = hrefValue;
  548 |         }
  549 |       }
  550 |       return {
  551 |         tag: element.tagName.toLowerCase(),
  552 |         role: element.getAttribute("role"),
  553 |         label: label.replace(/\s+/g, " ").slice(0, 240),
  554 |         type: element instanceof HTMLInputElement ? element.type : null,
  555 |         href,
  556 |         disabled,
  557 |         visible,
  558 |       };
  559 |     });
  560 |   });
  561 | }
  562 | 
  563 | async function viewportMetrics(page: Page) {
> 564 |   return page.evaluate(() => ({
      |               ^ Error: page.evaluate: Execution context was destroyed, most likely because of a navigation
  565 |     scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
  566 |     viewportWidth: window.innerWidth,
  567 |   }));
  568 | }
  569 | 
  570 | async function writeJson(filename: string, contents: unknown) {
  571 |   mkdirSync(reportDirectory, { recursive: true });
  572 |   writeFileSync(resolve(reportDirectory, filename), JSON.stringify(contents, null, 2) + "\n");
  573 | }
  574 | 
  575 | test.describe("Full system real-browser exploratory QA", () => {
  576 |   test("inventory production routes and controls in both locales at four widths", async ({
  577 |     browser,
  578 |     page,
  579 |   }, testInfo) => {
  580 |     test.skip(
  581 |       testInfo.project.name !== "desktop-chrome",
  582 |       "The complete locale and viewport inventory runs once in the desktop Chrome project.",
  583 |     );
  584 |     test.setTimeout(20 * 60_000);
  585 | 
  586 |     const fixture = await createFixture(page);
  587 |     const rows: InventoryRow[] = [];
  588 |     const allPageErrors: Array<{ route: string; message: string }> = [];
  589 |     let activeRoute = "";
  590 |     const onPageError = (error: Error) => {
  591 |       allPageErrors.push({ route: activeRoute, message: error.message });
  592 |     };
  593 |     page.on("pageerror", onPageError);
  594 | 
  595 |     try {
  596 |       const authenticatedRoutes = [
  597 |         ...appRoutes,
  598 |         `/goals/${fixture.goalId}`,
  599 |         `/work/projects/${fixture.projectId}`,
  600 |         `/updates/${fixture.releaseId}`,
  601 |       ];
  602 |       for (const locale of ["th", "en"] as const) {
  603 |         await setLocale(page.context(), locale);
  604 |         for (const viewport of viewports) {
  605 |           await page.setViewportSize(viewport);
  606 |           for (const route of authenticatedRoutes) {
  607 |             activeRoute = `${locale} ${viewport.width}px ${route}`;
  608 |             const errorStart = allPageErrors.length;
  609 |             const response = await page.goto(route, { waitUntil: "domcontentloaded" });
  610 |             await page.locator("main").waitFor({ state: "visible" });
  611 |             await page.waitForTimeout(75);
  612 |             const metrics = await viewportMetrics(page);
  613 |             const controls = await visibleControls(page);
  614 |             const row: InventoryRow = {
  615 |               route,
  616 |               locale,
  617 |               viewport: viewport.width,
  618 |               finalPath: new URL(page.url()).pathname,
  619 |               status: response?.status() ?? null,
  620 |               scrollWidth: metrics.scrollWidth,
  621 |               viewportWidth: metrics.viewportWidth,
  622 |               controls,
  623 |               pageErrors: allPageErrors.slice(errorStart).map((entry) => entry.message),
  624 |             };
  625 |             rows.push(row);
  626 |             expect(row.status, activeRoute + " response status").not.toBeNull();
  627 |             expect(row.status, activeRoute + " response status").toBeLessThan(400);
  628 |             expect(row.scrollWidth, activeRoute + " horizontal overflow").toBeLessThanOrEqual(
  629 |               row.viewportWidth + 1,
  630 |             );
  631 |             expect(row.pageErrors, activeRoute + " page errors").toEqual([]);
  632 |           }
  633 |         }
  634 |       }
  635 | 
  636 |       const onboardingRoutes = [
  637 |         { path: "/onboarding/persona", roleCode: null, focusAreas: [] as string[] },
  638 |         { path: "/onboarding/focus", roleCode: "employee", focusAreas: [] as string[] },
  639 |         { path: "/onboarding/starter", roleCode: "employee", focusAreas: ["work"] },
  640 |         { path: "/onboarding/first-goal", roleCode: "employee", focusAreas: ["work"] },
  641 |       ] as const;
  642 |       for (const locale of ["th", "en"] as const) {
  643 |         await setLocale(page.context(), locale);
  644 |         for (const viewport of viewports) {
  645 |           await page.setViewportSize(viewport);
  646 |           for (const route of onboardingRoutes) {
  647 |             const { error } = await fixture.admin
  648 |               .from("user_profiles")
  649 |               .update({
  650 |                 role_code: route.roleCode,
  651 |                 focus_areas: [...route.focusAreas],
  652 |                 onboarding_completed_at: null,
  653 |               })
  654 |               .eq("id", fixture.id);
  655 |             if (error) throw new Error("The local onboarding fixture state could not be prepared");
  656 | 
  657 |             activeRoute = `${locale} ${viewport.width}px ${route.path}`;
  658 |             const errorStart = allPageErrors.length;
  659 |             const response = await page.goto(route.path, { waitUntil: "domcontentloaded" });
  660 |             await page.locator("main").waitFor({ state: "visible" });
  661 |             const metrics = await viewportMetrics(page);
  662 |             const row: InventoryRow = {
  663 |               route: route.path,
  664 |               locale,
```