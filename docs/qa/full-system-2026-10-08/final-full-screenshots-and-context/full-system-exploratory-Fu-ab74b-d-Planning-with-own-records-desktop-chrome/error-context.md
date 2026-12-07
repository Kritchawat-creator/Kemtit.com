# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> exercise Settings, notes, events, bills, Rescue and Planning with own records
- Location: e2e/full-system-exploratory.spec.ts:1147:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Full QA block f6500779 edited"
Received: "Full QA block f6500779"
```

# Page snapshot

```yaml
- generic [active]:
  - region "Notifications alt+T":
    - list:
      - listitem [ref=f17e1]:
        - button "Close" [ref=f17e2] [cursor=pointer]
        - generic [ref=f17e9]: Time block updated
  - alert [ref=f17e11]: Today · Kemtit
```

# Test source

```ts
  1332 |           .single();
  1333 |         expect(bill.error).toBeNull();
  1334 |         expect(Number(bill.data?.amount)).toBe(125.5);
  1335 |         expect(bill.data?.status).toBe("paid");
  1336 |         expect(bill.data?.paid_at).toBeTruthy();
  1337 |         exercised.push({
  1338 |           locale,
  1339 |           route: "/finance",
  1340 |           control: "create and mark a synthetic bill paid",
  1341 |           result: "amount and paid status persisted for the fixture account",
  1342 |         });
  1343 | 
  1344 |         await page.goto(`/rescue?date=${today}`);
  1345 |         await expect(page.getByText(fixture.rescueTaskTitle, { exact: true })).toBeVisible();
  1346 |         await page.getByRole("button", { name: copy.rescue.confirm, exact: true }).click();
  1347 |         await expect(
  1348 |           page.getByRole("button", { name: copy.rescue.undo, exact: true }),
  1349 |         ).toBeVisible();
  1350 |         const rescuedBlocks = await fixture.admin
  1351 |           .from("time_blocks")
  1352 |           .select("id, title")
  1353 |           .eq("user_id", fixture.id)
  1354 |           .eq("task_id", fixture.rescueTaskId);
  1355 |         expect(rescuedBlocks.error).toBeNull();
  1356 |         expect(rescuedBlocks.data).toHaveLength(1);
  1357 |         await page.getByRole("button", { name: copy.rescue.undo, exact: true }).click();
  1358 |         await expect(
  1359 |           page.getByRole("button", { name: copy.rescue.confirm, exact: true }),
  1360 |         ).toBeVisible();
  1361 |         const undoneBlocks = await fixture.admin
  1362 |           .from("time_blocks")
  1363 |           .select("id")
  1364 |           .eq("user_id", fixture.id)
  1365 |           .eq("task_id", fixture.rescueTaskId);
  1366 |         expect(undoneBlocks.error).toBeNull();
  1367 |         expect(undoneBlocks.data).toHaveLength(0);
  1368 |         exercised.push({
  1369 |           locale,
  1370 |           route: "/rescue",
  1371 |           control: "confirm and undo a synthetic rescue plan",
  1372 |           result: "rescue created a block, then undo removed that block",
  1373 |         });
  1374 | 
  1375 |         await page.goto("/plan?view=year");
  1376 |         const periodNav = page.getByRole("navigation", {
  1377 |           name: copy.planner.viewLabel,
  1378 |           exact: true,
  1379 |         });
  1380 |         await periodNav.getByRole("link", { name: copy.planner.month, exact: true }).click();
  1381 |         await expect(page).toHaveURL(/\/plan\?view=month/);
  1382 |         await page
  1383 |           .getByRole("navigation", { name: copy.planner.viewLabel, exact: true })
  1384 |           .getByRole("link", { name: copy.planner.week, exact: true })
  1385 |           .click();
  1386 |         await expect(page).toHaveURL(/\/plan\?view=week/);
  1387 |         exercised.push({
  1388 |           locale,
  1389 |           route: "/plan",
  1390 |           control: "switch Year → Month → Week",
  1391 |           result: "each linked planning horizon opened",
  1392 |         });
  1393 |       }
  1394 | 
  1395 |       await setLocale(page.context(), "en");
  1396 |       await page.goto(`/today?date=${tomorrow}`);
  1397 |       await page
  1398 |         .getByLabel(localized.en.planning.timeBlockTitle, { exact: true })
  1399 |         .fill(`Full QA block ${fixture.token}`);
  1400 |       await page.locator("#time-block-task").selectOption("");
  1401 |       await page
  1402 |         .getByLabel(localized.en.planning.starts, { exact: true })
  1403 |         .fill(`${tomorrow}T09:00`);
  1404 |       await page.getByLabel(localized.en.planning.ends, { exact: true }).fill(`${tomorrow}T09:30`);
  1405 |       await page.getByRole("button", { name: localized.en.planning.schedule, exact: true }).click();
  1406 |       const blockTitle = `Full QA block ${fixture.token}`;
  1407 |       await expect(page.getByText(localized.en.planning.saved, { exact: true })).toBeVisible();
  1408 |       const scheduledBlock = await fixture.admin
  1409 |         .from("time_blocks")
  1410 |         .select("id, title, status")
  1411 |         .eq("user_id", fixture.id)
  1412 |         .eq("title", blockTitle)
  1413 |         .single();
  1414 |       expect(scheduledBlock.error).toBeNull();
  1415 |       expect(scheduledBlock.data?.status).toBe("active");
  1416 | 
  1417 |       await page.goto(`/calendar?view=day&date=${tomorrow}`);
  1418 |       await expect(page.getByText(blockTitle, { exact: true })).toBeVisible();
  1419 |       await page.getByRole("button", { name: localized.en.planning.edit, exact: true }).click();
  1420 |       const blockRow = page.getByText(blockTitle, { exact: true }).locator("xpath=ancestor::li");
  1421 |       await blockRow
  1422 |         .getByLabel(localized.en.planning.timeBlockTitle, { exact: true })
  1423 |         .fill(`${blockTitle} edited`);
  1424 |       await page.getByRole("button", { name: localized.en.common.save, exact: true }).click();
  1425 |       const editedBlock = await fixture.admin
  1426 |         .from("time_blocks")
  1427 |         .select("id, title, status")
  1428 |         .eq("user_id", fixture.id)
  1429 |         .eq("id", scheduledBlock.data!.id)
  1430 |         .single();
  1431 |       expect(editedBlock.error).toBeNull();
> 1432 |       expect(editedBlock.data?.title).toBe(`${blockTitle} edited`);
       |                                       ^ Error: expect(received).toBe(expected) // Object.is equality
  1433 |       await page.getByRole("button", { name: localized.en.planning.cancel, exact: true }).click();
  1434 |       const cancelledBlock = await fixture.admin
  1435 |         .from("time_blocks")
  1436 |         .select("status")
  1437 |         .eq("user_id", fixture.id)
  1438 |         .eq("id", scheduledBlock.data!.id)
  1439 |         .single();
  1440 |       expect(cancelledBlock.error).toBeNull();
  1441 |       expect(cancelledBlock.data?.status).toBe("cancelled");
  1442 |       exercised.push({
  1443 |         locale: "en",
  1444 |         route: "/today → /calendar",
  1445 |         control: "schedule, edit and cancel a synthetic time block",
  1446 |         result: "time block transitions persisted for the fixture account",
  1447 |       });
  1448 | 
  1449 |       expect(errors).toEqual([]);
  1450 |     } finally {
  1451 |       try {
  1452 |         await writeJson("control-exercise-ledger-core.json", {
  1453 |           generatedAt: new Date().toISOString(),
  1454 |           project: testInfo.project.name,
  1455 |           fixture: "synthetic local account; values excluded",
  1456 |           coverageKind: "explicit-account-scoped-action-ledger",
  1457 |           coverageNote:
  1458 |             "Only actions listed below were exercised against this synthetic account. Route inventory does not imply that every visible control was clicked or passed.",
  1459 |           pageErrors: errors,
  1460 |           controls: exercised,
  1461 |         });
  1462 |       } finally {
  1463 |         await cleanupFixture(fixture);
  1464 |       }
  1465 |     }
  1466 |   });
  1467 | 
  1468 |   test("Finance budget save persists at desktop and mobile sizes in both locales", async ({
  1469 |     page,
  1470 |   }, testInfo) => {
  1471 |     test.skip(
  1472 |       testInfo.project.name !== "desktop-chrome",
  1473 |       "Responsive finance actions run once in desktop Chrome.",
  1474 |     );
  1475 |     test.setTimeout(5 * 60_000);
  1476 | 
  1477 |     const fixture = await createFixture(page);
  1478 |     const exercised: ExercisedControl[] = [];
  1479 |     const pageErrors: string[] = [];
  1480 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  1481 |     page.on("pageerror", onPageError);
  1482 | 
  1483 |     try {
  1484 |       const today = todayInBangkok();
  1485 |       const monthStart = `${today.slice(0, 7)}-01`;
  1486 |       for (const locale of ["en", "th"] as const) {
  1487 |         const copy = interactionCopy[locale];
  1488 |         await setLocale(page.context(), locale);
  1489 |         for (const width of [1440, 390]) {
  1490 |           await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
  1491 |           await page.goto("/finance");
  1492 |           const amount = 4321.5 + (locale === "en" ? 10 : 20) + (width === 390 ? 1 : 0);
  1493 |           const budgetInput = page.getByRole("spinbutton", {
  1494 |             name: copy.finance.budgetLabel,
  1495 |             exact: true,
  1496 |           });
  1497 |           await budgetInput.fill(String(amount));
  1498 |           await page.getByRole("button", { name: copy.finance.saveBudget, exact: true }).click();
  1499 |           await expect(page.getByText(copy.finance.budgetSaved, { exact: true })).toBeVisible();
  1500 | 
  1501 |           const savedBudget = await fixture.admin
  1502 |             .from("finance_budgets")
  1503 |             .select("amount, month_start")
  1504 |             .eq("user_id", fixture.id)
  1505 |             .eq("month_start", monthStart)
  1506 |             .single();
  1507 |           expect(savedBudget.error).toBeNull();
  1508 |           expect(Number(savedBudget.data?.amount)).toBe(amount);
  1509 |           await page.reload();
  1510 |           await expect(budgetInput).toHaveValue(String(amount));
  1511 |           exercised.push({
  1512 |             locale,
  1513 |             viewport: width,
  1514 |             route: "/finance",
  1515 |             control: "save monthly budget",
  1516 |             result: "success message, database amount, and reloaded input value matched",
  1517 |           });
  1518 |         }
  1519 |       }
  1520 |       expect(pageErrors).toEqual([]);
  1521 |     } finally {
  1522 |       page.off("pageerror", onPageError);
  1523 |       try {
  1524 |         await writeExerciseLedger(
  1525 |           "control-exercise-ledger-finance-budget.json",
  1526 |           testInfo.project.name,
  1527 |           exercised,
  1528 |           pageErrors,
  1529 |         );
  1530 |       } finally {
  1531 |         await cleanupFixture(fixture);
  1532 |       }
```