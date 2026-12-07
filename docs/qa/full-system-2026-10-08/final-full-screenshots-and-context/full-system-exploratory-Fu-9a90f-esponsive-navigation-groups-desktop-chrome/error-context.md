# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Shell controls open and close menus and responsive navigation groups
- Location: e2e/full-system-exploratory.spec.ts:2376:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog').getByRole('link', { name: 'งาน', exact: true })
Expected: visible
Error: strict mode violation: getByRole('dialog').getByRole('link', { name: 'งาน', exact: true }) resolved to 2 elements:
    1) <a href="/today?scope=work" class="flex min-h-9 items-center justify-center rounded-md text-[11px] font-medium text-text-secondary transition-colors hover:bg-bg-surface hover:text-text-primary">งาน</a> aka getByRole('link', { name: 'งาน' }).first()
    2) <a href="/tasks" class="flex min-h-11 items-center gap-3 rounded-lg px-2.5 font-medium transition-colors text-text-secondary hover:bg-bg-subtle hover:text-text-primary">…</a> aka getByRole('navigation').getByRole('link', { name: 'งาน' })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('dialog').getByRole('link', { name: 'งาน', exact: true })

```

# Page snapshot

```yaml
- generic:
  - generic:
    - generic:
      - banner:
        - generic:
          - button [expanded]
          - generic:
            - button:
              - generic: เช่น ส่งรายงานพรุ่งนี้ หรือ ออกกำลังกายทุกสัปดาห์
              - generic: K
          - generic:
            - generic:
              - button
            - generic:
              - button:
                - generic: F
      - main:
        - generic:
          - generic:
            - generic:
              - paragraph: สวัสดีวันนี้ Full system QA
              - generic:
                - heading [level=1]: วันนี้
              - paragraph: วันนี้พร้อมเริ่ม · เลือกสิ่งสำคัญหนึ่งอย่างก่อน
            - generic: พฤหัส 8 ต.ค.
        - generic:
          - generic:
            - generic:
              - generic:
                - strong: 0/1
                - generic: งานวันนี้
          - generic:
            - generic:
              - generic:
                - strong: —
                - generic: ตารางเวลาของวันนี้
          - generic:
            - generic:
              - generic:
                - strong: —
                - generic: เป้าหลักเดือนนี้
          - generic:
            - generic:
              - generic:
                - strong: 450 นาที
                - generic: เวลาที่เหลือวันนี้
        - generic:
          - generic:
            - region:
              - generic:
                - generic:
                  - generic:
                    - heading [level=2]: แผนวันนี้
                    - paragraph: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
                - link:
                  - /url: /inbox
                  - text: เปิดกล่องเข้า
              - generic:
                - generic:
                  - list:
                    - listitem:
                      - generic:
                        - checkbox
                      - button:
                        - generic: Full QA rescue 6e4ddce9
                      - generic: งาน
              - generic:
                - generic:
                  - generic:
                    - textbox:
                      - /placeholder: ชื่องานวันนี้
                  - combobox
                  - button [disabled]: เพิ่มงาน
          - generic:
            - region "ตารางเวลาของวันนี้":
              - generic:
                - generic:
                  - generic:
                    - heading [level=2]: ตารางเวลาของวันนี้
                    - paragraph: จองเวลาให้สิ่งที่สำคัญจริง
                - link:
                  - /url: /calendar?view=day
                  - text: เปิดปฏิทิน
              - paragraph: ยังไม่ได้จัดช่วงเวลา
              - generic:
                - generic:
                  - generic: ชื่อช่วงเวลา
                  - textbox: Full QA rescue 6e4ddce9
                - generic:
                  - generic: ผูกกับงาน
                  - combobox
                  - generic:
                    - paragraph: ยังไม่มีช่วงว่างที่พอสำหรับงานนี้ เลือกเวลาอื่นหรือปรับระยะเวลาได้
                - generic:
                  - generic:
                    - generic: เริ่ม
                    - textbox
                  - generic:
                    - generic: จบ
                    - textbox
                - generic:
                  - button [disabled]: จัดช่วงเวลา
            - generic:
              - region:
                - generic:
                  - heading [level=2]: เวลาที่เหลือวันนี้
                - paragraph: ยังเหลือเวลา 450 นาที
                - progressbar
                - paragraph: มีตัวเลขประมาณเวลาแล้ว 1 งาน
                - paragraph: นัดหมายใช้ 0 นาที · บล็อกงาน 0 นาที
                - link:
                  - /url: /rescue?date=2026-10-08
                  - text: เปิดตัวช่วยจัดแผนใหม่
          - generic:
            - generic:
              - region:
                - generic:
                  - generic:
                    - generic:
                      - heading [level=2]: ขั้นตอนการใช้งาน
                      - generic: วัน
                    - paragraph: แนวทางสำหรับพนักงาน · วัน
                  - group:
                    - paragraph: เริ่มจากข้อนี้
                    - paragraph: ตรวจงานครบกำหนดและการประชุมของวันนี้
                    - link:
                      - /url: "#today-plan-heading"
                      - text: ไปยังรายการงานวันนี้
                - navigation:
                  - link:
                    - /url: /plan?view=year&date=2026-10-08
                    - text: ปี
                  - link:
                    - /url: /plan?view=month&date=2026-10-08
                    - text: เดือน
                  - link:
                    - /url: /plan?view=week&date=2026-10-08
                    - text: สัปดาห์
                  - link:
                    - /url: /today
                    - text: วัน
                - group:
                  - generic: ดูทั้ง 3 ขั้นตอน
            - region:
              - generic:
                - generic:
                  - heading [level=2]: ตั้งค่าแผนวันนี้
                  - paragraph: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
              - generic:
                - generic:
                  - paragraph: 3 สิ่งสำคัญของวันนี้
                  - paragraph: แนะนำจากงานค้างและงานถึงกำหนด ตรวจหรือเปลี่ยนรายการที่เลือกก่อนบันทึกแผน
                  - list:
                    - listitem:
                      - generic:
                        - checkbox [checked]
                        - generic: Full QA rescue 6e4ddce9
                        - generic: 30 นาที
                  - paragraph: เลือกแล้ว 1/3 งาน
                - group:
                  - generic:
                    - generic: ปรับเวลาและบันทึกเพิ่มเติม
                    - generic: "เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม"
                - button: บันทึกแผน
            - generic:
              - region:
                - generic:
                  - heading [level=2]: แนะนำให้ทำต่อ
                - paragraph: คำแนะนำเหล่านี้ยังไม่ใช่ข้อมูลจริงจนกว่าคุณจะเลือกทำ
                - generic:
                  - link:
                    - /url: /calendar?view=day
                    - generic: จัดช่วงเวลาให้สิ่งที่ต้องทำ
            - region:
              - generic:
                - heading [level=2]: โน้ต
              - generic:
                - generic:
                  - paragraph: ยังไม่มีโน้ตสำหรับวันนี้
                  - button: เพิ่มโน้ต
                - generic:
                  - paragraph: จดสิ่งที่อยากจำ โดยไม่ต้องสร้างเป็นงาน
  - region "การแจ้งเตือน alt+T"
  - alert
  - dialog [ref=f7e2]:
    - generic [ref=f7e3]:
      - heading "เข็มทิศ ระบบจัดการชีวิตส่วนตัว" [level=2] [ref=f7e4]:
        - generic [ref=f7e6]:
          - generic [ref=f7e7]: เข็มทิศ
          - generic [ref=f7e8]: ระบบจัดการชีวิตส่วนตัว
      - paragraph [ref=f7e9]: เมนูหลัก
    - generic [ref=f7e11]:
      - generic [ref=f7e12]: ขอบเขต
      - generic [ref=f7e15]:
        - link "ทั้งหมด" [ref=f7e16] [cursor=pointer]:
          - /url: /today
        - link "งาน" [ref=f7e17] [cursor=pointer]:
          - /url: /today?scope=work
        - link "ชีวิต" [ref=f7e18] [cursor=pointer]:
          - /url: /today?scope=life
    - navigation "เมนูหลัก" [ref=f7e19]:
      - generic [ref=f7e21]:
        - link "วันนี้" [ref=f7e22] [cursor=pointer]:
          - /url: /today
        - link "กล่องเข้า" [ref=f7e27] [cursor=pointer]:
          - /url: /inbox
        - link "งาน" [ref=f7e32] [cursor=pointer]:
          - /url: /tasks
        - link "แผน" [ref=f7e37] [cursor=pointer]:
          - /url: /plan
        - link "ปฏิทิน" [ref=f7e42] [cursor=pointer]:
          - /url: /calendar
        - link "เป้าหมาย" [ref=f7e47] [cursor=pointer]:
          - /url: /goals
        - link "การเงิน" [ref=f7e52] [cursor=pointer]:
          - /url: /finance
        - link "ชีวิต" [ref=f7e57] [cursor=pointer]:
          - /url: /life
        - link "ทบทวน" [ref=f7e62] [cursor=pointer]:
          - /url: /reviews
        - link "วิเคราะห์" [ref=f7e67] [cursor=pointer]:
          - /url: /insights
    - link "ตั้งค่า" [ref=f7e73] [cursor=pointer]:
      - /url: /settings
    - button "ปิด" [active] [ref=f7e76]
```

# Test source

```ts
  2389 |     page.on("pageerror", onPageError);
  2390 | 
  2391 |     try {
  2392 |       const groupLabels: Record<Locale, string[]> = {
  2393 |         en: ["Workspace", "Plan", "Calendar", "Routine", "Insights"],
  2394 |         th: ["พื้นที่ทำงาน", "แผน", "ปฏิทิน", "กิจวัตร", "วิเคราะห์"],
  2395 |       };
  2396 |       for (const locale of ["en", "th"] as const) {
  2397 |         const copy = interactionCopy[locale];
  2398 |         await setLocale(page.context(), locale);
  2399 |         for (const viewport of viewports) {
  2400 |           await page.setViewportSize(viewport);
  2401 |           await page.goto("/today");
  2402 | 
  2403 |           const header = page.locator("header");
  2404 |           const userMenu = header.getByRole("button", { name: copy.a11y.userMenu, exact: true });
  2405 |           await userMenu.click();
  2406 |           await expect(
  2407 |             page.getByRole("menuitem", { name: copy.settings.signOut, exact: true }),
  2408 |           ).toBeVisible();
  2409 |           await page.keyboard.press("Escape");
  2410 |           await expect(page.getByRole("menu")).toHaveCount(0);
  2411 | 
  2412 |           if (viewport.width >= 640) {
  2413 |             const notifications = header.getByRole("button", {
  2414 |               name: copy.nav.notifications,
  2415 |               exact: true,
  2416 |             });
  2417 |             await notifications.click();
  2418 |             await expect(
  2419 |               page.getByRole("menuitem", { name: copy.notifications.lineNotLinked, exact: true }),
  2420 |             ).toBeVisible();
  2421 |             await page.keyboard.press("Escape");
  2422 |             await expect(page.getByRole("menu")).toHaveCount(0);
  2423 |           } else {
  2424 |             await expect(
  2425 |               header.getByRole("button", { name: copy.nav.notifications, exact: true }),
  2426 |             ).toHaveCount(0);
  2427 |           }
  2428 | 
  2429 |           if (viewport.width > 1150) {
  2430 |             const sidebar = page.locator("aside");
  2431 |             const collapseButton = sidebar.getByRole("button", {
  2432 |               name: copy.nav.collapse,
  2433 |               exact: true,
  2434 |             });
  2435 |             await collapseButton.click();
  2436 |             await expect(
  2437 |               sidebar.getByRole("button", { name: copy.nav.expand, exact: true }),
  2438 |             ).toHaveAttribute("aria-expanded", "false");
  2439 |             await page.reload();
  2440 |             await expect(
  2441 |               sidebar.getByRole("button", { name: copy.nav.expand, exact: true }),
  2442 |             ).toHaveAttribute("aria-expanded", "false");
  2443 |             await sidebar.getByRole("button", { name: copy.nav.expand, exact: true }).click();
  2444 |             await expect(
  2445 |               sidebar.getByRole("button", { name: copy.nav.collapse, exact: true }),
  2446 |             ).toHaveAttribute("aria-expanded", "true");
  2447 | 
  2448 |             const mainNavigation = sidebar.getByRole("navigation", {
  2449 |               name: copy.a11y.mainNav,
  2450 |               exact: true,
  2451 |             });
  2452 |             for (const label of groupLabels[locale]) {
  2453 |               const expandItem = mainNavigation.getByRole("button", {
  2454 |                 name: copy.nav.expandItem(label),
  2455 |                 exact: true,
  2456 |               });
  2457 |               await expandItem.click();
  2458 |               await expect(
  2459 |                 mainNavigation.getByRole("button", {
  2460 |                   name: copy.nav.collapseItem(label),
  2461 |                   exact: true,
  2462 |                 }),
  2463 |               ).toHaveAttribute("aria-expanded", "true");
  2464 |               await mainNavigation
  2465 |                 .getByRole("button", { name: copy.nav.collapseItem(label), exact: true })
  2466 |                 .click();
  2467 |               await expect(
  2468 |                 mainNavigation.getByRole("button", {
  2469 |                   name: copy.nav.expandItem(label),
  2470 |                   exact: true,
  2471 |                 }),
  2472 |               ).toHaveAttribute("aria-expanded", "false");
  2473 |             }
  2474 |             exercised.push({
  2475 |               locale,
  2476 |               viewport: viewport.width,
  2477 |               route: "/today",
  2478 |               control: "collapse/expand sidebar and each of five expandable groups",
  2479 |               result: "collapsed state survived reload and every group opened and closed",
  2480 |             });
  2481 |           } else {
  2482 |             await header.getByRole("button", { name: copy.common.menu, exact: true }).click();
  2483 |             const drawer = page.getByRole("dialog");
  2484 |             await expect(
  2485 |               drawer.getByRole("navigation", { name: copy.a11y.mainNav, exact: true }),
  2486 |             ).toBeVisible();
  2487 |             await expect(
  2488 |               drawer.getByRole("link", { name: copy.nav.tasks, exact: true }),
> 2489 |             ).toBeVisible();
       |               ^ Error: expect(locator).toBeVisible() failed
  2490 |             await page.keyboard.press("Escape");
  2491 |             await expect(page.getByRole("dialog")).toHaveCount(0);
  2492 |             exercised.push({
  2493 |               locale,
  2494 |               viewport: viewport.width,
  2495 |               route: "/today",
  2496 |               control: "open and dismiss the mobile navigation drawer",
  2497 |               result: "drawer navigation and a task destination were visible, then dismissed",
  2498 |             });
  2499 |           }
  2500 |           expect(await viewportMetrics(page)).toMatchObject({
  2501 |             scrollWidth: viewport.width,
  2502 |             viewportWidth: viewport.width,
  2503 |           });
  2504 |         }
  2505 |       }
  2506 |       expect(pageErrors).toEqual([]);
  2507 |     } finally {
  2508 |       page.off("pageerror", onPageError);
  2509 |       try {
  2510 |         await writeExerciseLedger(
  2511 |           "control-exercise-ledger-shell-controls.json",
  2512 |           testInfo.project.name,
  2513 |           exercised,
  2514 |           pageErrors,
  2515 |         );
  2516 |       } finally {
  2517 |         await cleanupFixture(fixture);
  2518 |       }
  2519 |     }
  2520 |   });
  2521 | 
  2522 |   test("Habit completion toggles persist for the synthetic habit", async ({ page }, testInfo) => {
  2523 |     test.skip(
  2524 |       testInfo.project.name !== "desktop-chrome",
  2525 |       "Responsive habit actions run once in desktop Chrome.",
  2526 |     );
  2527 |     test.setTimeout(5 * 60_000);
  2528 | 
  2529 |     const fixture = await createFixture(page);
  2530 |     const exercised: ExercisedControl[] = [];
  2531 |     const pageErrors: string[] = [];
  2532 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  2533 |     page.on("pageerror", onPageError);
  2534 | 
  2535 |     try {
  2536 |       const today = todayInBangkok();
  2537 |       for (const locale of ["en", "th"] as const) {
  2538 |         const copy = interactionCopy[locale];
  2539 |         await setLocale(page.context(), locale);
  2540 |         for (const width of [1440, 390]) {
  2541 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  2542 |           await page.goto("/life");
  2543 |           const habitRow = page.getByRole("listitem").filter({ hasText: fixture.habitTitle });
  2544 |           await expect(habitRow).toBeVisible();
  2545 |           await habitRow
  2546 |             .getByRole("button", { name: copy.habits.toggle(fixture.habitTitle), exact: true })
  2547 |             .click();
  2548 |           await expect(page.getByText(copy.habits.completed, { exact: true })).toBeVisible();
  2549 | 
  2550 |           const completed = await fixture.admin
  2551 |             .from("habit_completions")
  2552 |             .select("id")
  2553 |             .eq("user_id", fixture.id)
  2554 |             .eq("habit_id", fixture.habitId)
  2555 |             .eq("completed_on", today);
  2556 |           expect(completed.error).toBeNull();
  2557 |           expect(completed.data).toHaveLength(1);
  2558 |           await page.reload();
  2559 |           const afterReload = await fixture.admin
  2560 |             .from("habit_completions")
  2561 |             .select("id")
  2562 |             .eq("user_id", fixture.id)
  2563 |             .eq("habit_id", fixture.habitId)
  2564 |             .eq("completed_on", today);
  2565 |           expect(afterReload.data).toHaveLength(1);
  2566 | 
  2567 |           await page
  2568 |             .getByRole("listitem")
  2569 |             .filter({ hasText: fixture.habitTitle })
  2570 |             .getByRole("button", { name: copy.habits.toggle(fixture.habitTitle), exact: true })
  2571 |             .click();
  2572 |           await expect(page.getByText(copy.habits.uncompleted, { exact: true })).toBeVisible();
  2573 |           const incomplete = await fixture.admin
  2574 |             .from("habit_completions")
  2575 |             .select("id")
  2576 |             .eq("user_id", fixture.id)
  2577 |             .eq("habit_id", fixture.habitId)
  2578 |             .eq("completed_on", today);
  2579 |           expect(incomplete.error).toBeNull();
  2580 |           expect(incomplete.data).toHaveLength(0);
  2581 |           exercised.push({
  2582 |             locale,
  2583 |             viewport: width,
  2584 |             route: "/life",
  2585 |             control: "mark habit complete, reload, then mark incomplete",
  2586 |             result:
  2587 |               "completion row appeared, survived reload, and was removed by the second toggle",
  2588 |           });
  2589 |         }
```