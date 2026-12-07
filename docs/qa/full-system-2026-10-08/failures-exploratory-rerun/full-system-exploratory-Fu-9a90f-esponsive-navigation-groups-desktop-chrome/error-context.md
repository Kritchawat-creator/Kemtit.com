# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Shell controls open and close menus and responsive navigation groups
- Location: e2e/full-system-exploratory.spec.ts:2278:7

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
                        - generic: Full QA rescue f205e5bc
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
                  - textbox: Full QA rescue f205e5bc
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
                        - generic: Full QA rescue f205e5bc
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
  2291 |     page.on("pageerror", onPageError);
  2292 | 
  2293 |     try {
  2294 |       const groupLabels: Record<Locale, string[]> = {
  2295 |         en: ["Workspace", "Plan", "Calendar", "Routine", "Insights"],
  2296 |         th: ["พื้นที่ทำงาน", "แผน", "ปฏิทิน", "กิจวัตร", "วิเคราะห์"],
  2297 |       };
  2298 |       for (const locale of ["en", "th"] as const) {
  2299 |         const copy = interactionCopy[locale];
  2300 |         await setLocale(page.context(), locale);
  2301 |         for (const viewport of viewports) {
  2302 |           await page.setViewportSize(viewport);
  2303 |           await page.goto("/today");
  2304 | 
  2305 |           const header = page.locator("header");
  2306 |           const userMenu = header.getByRole("button", { name: copy.a11y.userMenu, exact: true });
  2307 |           await userMenu.click();
  2308 |           await expect(
  2309 |             page.getByRole("menuitem", { name: copy.settings.signOut, exact: true }),
  2310 |           ).toBeVisible();
  2311 |           await page.keyboard.press("Escape");
  2312 |           await expect(page.getByRole("menu")).toHaveCount(0);
  2313 | 
  2314 |           if (viewport.width >= 640) {
  2315 |             const notifications = header.getByRole("button", {
  2316 |               name: copy.nav.notifications,
  2317 |               exact: true,
  2318 |             });
  2319 |             await notifications.click();
  2320 |             await expect(
  2321 |               page.getByRole("menuitem", { name: copy.notifications.lineNotLinked, exact: true }),
  2322 |             ).toBeVisible();
  2323 |             await page.keyboard.press("Escape");
  2324 |             await expect(page.getByRole("menu")).toHaveCount(0);
  2325 |           } else {
  2326 |             await expect(
  2327 |               header.getByRole("button", { name: copy.nav.notifications, exact: true }),
  2328 |             ).toHaveCount(0);
  2329 |           }
  2330 | 
  2331 |           if (viewport.width > 1150) {
  2332 |             const sidebar = page.locator("aside");
  2333 |             const collapseButton = sidebar.getByRole("button", {
  2334 |               name: copy.nav.collapse,
  2335 |               exact: true,
  2336 |             });
  2337 |             await collapseButton.click();
  2338 |             await expect(
  2339 |               sidebar.getByRole("button", { name: copy.nav.expand, exact: true }),
  2340 |             ).toHaveAttribute("aria-expanded", "false");
  2341 |             await page.reload();
  2342 |             await expect(
  2343 |               sidebar.getByRole("button", { name: copy.nav.expand, exact: true }),
  2344 |             ).toHaveAttribute("aria-expanded", "false");
  2345 |             await sidebar.getByRole("button", { name: copy.nav.expand, exact: true }).click();
  2346 |             await expect(
  2347 |               sidebar.getByRole("button", { name: copy.nav.collapse, exact: true }),
  2348 |             ).toHaveAttribute("aria-expanded", "true");
  2349 | 
  2350 |             const mainNavigation = sidebar.getByRole("navigation", {
  2351 |               name: copy.a11y.mainNav,
  2352 |               exact: true,
  2353 |             });
  2354 |             for (const label of groupLabels[locale]) {
  2355 |               const expandItem = mainNavigation.getByRole("button", {
  2356 |                 name: copy.nav.expandItem(label),
  2357 |                 exact: true,
  2358 |               });
  2359 |               await expandItem.click();
  2360 |               await expect(
  2361 |                 mainNavigation.getByRole("button", {
  2362 |                   name: copy.nav.collapseItem(label),
  2363 |                   exact: true,
  2364 |                 }),
  2365 |               ).toHaveAttribute("aria-expanded", "true");
  2366 |               await mainNavigation
  2367 |                 .getByRole("button", { name: copy.nav.collapseItem(label), exact: true })
  2368 |                 .click();
  2369 |               await expect(
  2370 |                 mainNavigation.getByRole("button", {
  2371 |                   name: copy.nav.expandItem(label),
  2372 |                   exact: true,
  2373 |                 }),
  2374 |               ).toHaveAttribute("aria-expanded", "false");
  2375 |             }
  2376 |             exercised.push({
  2377 |               locale,
  2378 |               viewport: viewport.width,
  2379 |               route: "/today",
  2380 |               control: "collapse/expand sidebar and each of five expandable groups",
  2381 |               result: "collapsed state survived reload and every group opened and closed",
  2382 |             });
  2383 |           } else {
  2384 |             await header.getByRole("button", { name: copy.common.menu, exact: true }).click();
  2385 |             const drawer = page.getByRole("dialog");
  2386 |             await expect(
  2387 |               drawer.getByRole("navigation", { name: copy.a11y.mainNav, exact: true }),
  2388 |             ).toBeVisible();
  2389 |             await expect(
  2390 |               drawer.getByRole("link", { name: copy.nav.tasks, exact: true }),
> 2391 |             ).toBeVisible();
       |               ^ Error: expect(locator).toBeVisible() failed
  2392 |             await page.keyboard.press("Escape");
  2393 |             await expect(page.getByRole("dialog")).toHaveCount(0);
  2394 |             exercised.push({
  2395 |               locale,
  2396 |               viewport: viewport.width,
  2397 |               route: "/today",
  2398 |               control: "open and dismiss the mobile navigation drawer",
  2399 |               result: "drawer navigation and a task destination were visible, then dismissed",
  2400 |             });
  2401 |           }
  2402 |           expect(await viewportMetrics(page)).toMatchObject({
  2403 |             scrollWidth: viewport.width,
  2404 |             viewportWidth: viewport.width,
  2405 |           });
  2406 |         }
  2407 |       }
  2408 |       expect(pageErrors).toEqual([]);
  2409 |     } finally {
  2410 |       page.off("pageerror", onPageError);
  2411 |       try {
  2412 |         await writeExerciseLedger(
  2413 |           "control-exercise-ledger-shell-controls.json",
  2414 |           testInfo.project.name,
  2415 |           exercised,
  2416 |           pageErrors,
  2417 |         );
  2418 |       } finally {
  2419 |         await cleanupFixture(fixture);
  2420 |       }
  2421 |     }
  2422 |   });
  2423 | 
  2424 |   test("Habit completion toggles persist for the synthetic habit", async ({ page }, testInfo) => {
  2425 |     test.skip(
  2426 |       testInfo.project.name !== "desktop-chrome",
  2427 |       "Responsive habit actions run once in desktop Chrome.",
  2428 |     );
  2429 |     test.setTimeout(5 * 60_000);
  2430 | 
  2431 |     const fixture = await createFixture(page);
  2432 |     const exercised: ExercisedControl[] = [];
  2433 |     const pageErrors: string[] = [];
  2434 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  2435 |     page.on("pageerror", onPageError);
  2436 | 
  2437 |     try {
  2438 |       const today = todayInBangkok();
  2439 |       for (const locale of ["en", "th"] as const) {
  2440 |         const copy = interactionCopy[locale];
  2441 |         await setLocale(page.context(), locale);
  2442 |         for (const width of [1440, 390]) {
  2443 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  2444 |           await page.goto("/life");
  2445 |           const habitRow = page.getByRole("listitem").filter({ hasText: fixture.habitTitle });
  2446 |           await expect(habitRow).toBeVisible();
  2447 |           await habitRow
  2448 |             .getByRole("button", { name: copy.habits.toggle(fixture.habitTitle), exact: true })
  2449 |             .click();
  2450 |           await expect(page.getByText(copy.habits.completed, { exact: true })).toBeVisible();
  2451 | 
  2452 |           const completed = await fixture.admin
  2453 |             .from("habit_completions")
  2454 |             .select("id")
  2455 |             .eq("user_id", fixture.id)
  2456 |             .eq("habit_id", fixture.habitId)
  2457 |             .eq("completed_on", today);
  2458 |           expect(completed.error).toBeNull();
  2459 |           expect(completed.data).toHaveLength(1);
  2460 |           await page.reload();
  2461 |           const afterReload = await fixture.admin
  2462 |             .from("habit_completions")
  2463 |             .select("id")
  2464 |             .eq("user_id", fixture.id)
  2465 |             .eq("habit_id", fixture.habitId)
  2466 |             .eq("completed_on", today);
  2467 |           expect(afterReload.data).toHaveLength(1);
  2468 | 
  2469 |           await page
  2470 |             .getByRole("listitem")
  2471 |             .filter({ hasText: fixture.habitTitle })
  2472 |             .getByRole("button", { name: copy.habits.toggle(fixture.habitTitle), exact: true })
  2473 |             .click();
  2474 |           await expect(page.getByText(copy.habits.uncompleted, { exact: true })).toBeVisible();
  2475 |           const incomplete = await fixture.admin
  2476 |             .from("habit_completions")
  2477 |             .select("id")
  2478 |             .eq("user_id", fixture.id)
  2479 |             .eq("habit_id", fixture.habitId)
  2480 |             .eq("completed_on", today);
  2481 |           expect(incomplete.error).toBeNull();
  2482 |           expect(incomplete.data).toHaveLength(0);
  2483 |           exercised.push({
  2484 |             locale,
  2485 |             viewport: width,
  2486 |             route: "/life",
  2487 |             control: "mark habit complete, reload, then mark incomplete",
  2488 |             result:
  2489 |               "completion row appeared, survived reload, and was removed by the second toggle",
  2490 |           });
  2491 |         }
```