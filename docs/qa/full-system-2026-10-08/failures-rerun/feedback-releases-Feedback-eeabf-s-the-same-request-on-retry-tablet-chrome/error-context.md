# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: feedback-releases.spec.ts >> Feedback and release notes in a real browser >> feedback persists once after a lost response and keeps the same request on retry
- Location: e2e/feedback-releases.spec.ts:369:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('dialog', { name: 'Send feedback', exact: true }).getByRole('alert')
Expected substring: "We couldn't confirm whether this feedback was saved"
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for getByRole('dialog', { name: 'Send feedback', exact: true }).getByRole('alert')

```

```yaml
- region "Notifications alt+T"
- dialog "Thanks for your feedback":
  - heading "Thanks for your feedback" [level=2]
  - paragraph: Your feedback has been recorded.
  - paragraph: Your feedback has been recorded.
  - button "Close"
  - button "Close"
```

# Test source

```ts
  296 | 
  297 |           const dialog = await expectFreshFeedbackDialog(page, locale);
  298 |           await expectNoHorizontalOverflow(page);
  299 |           await saveQaScreenshot(page, "feedback-" + locale + "-" + width + ".png");
  300 | 
  301 |           if (width === 768 && locale === "th") {
  302 |             for (let index = 0; index < 8; index += 1) {
  303 |               await page.keyboard.press("Tab");
  304 |               await expect
  305 |                 .poll(() =>
  306 |                   page.evaluate(() => {
  307 |                     const active = document.activeElement;
  308 |                     return (
  309 |                       active instanceof HTMLElement && active.closest('[role="dialog"]') !== null
  310 |                     );
  311 |                   }),
  312 |                 )
  313 |                 .toBe(true);
  314 |             }
  315 |             await page.keyboard.press("Escape");
  316 |             await expect(dialog).toHaveCount(0);
  317 |             await expect(
  318 |               page.getByRole("button", { name: feedbackOpenName[locale], exact: true }),
  319 |             ).toBeFocused();
  320 |             await page.getByRole("button", { name: feedbackOpenName[locale], exact: true }).click();
  321 |             await expectFreshFeedbackDialog(page, locale);
  322 |           }
  323 | 
  324 |           if (width === 390 && locale === "en") {
  325 |             await dialog.getByRole("radio", { name: "Hard to use", exact: true }).check();
  326 |             await expect(
  327 |               dialog.getByRole("radio", { name: "Hard to use", exact: true }),
  328 |             ).toBeChecked();
  329 |             await page.setViewportSize({ width: 768, height: 960 });
  330 |             const desktopDialog = page.getByRole("dialog", {
  331 |               name: feedbackTitle[locale],
  332 |               exact: true,
  333 |             });
  334 |             await expect(desktopDialog).toHaveCount(1);
  335 |             await expect(
  336 |               desktopDialog.getByRole("radio", { name: "Hard to use", exact: true }),
  337 |             ).toBeChecked();
  338 |             await page.setViewportSize({ width: 390, height: 844 });
  339 |             await expect(
  340 |               page.getByRole("dialog", { name: feedbackTitle[locale], exact: true }),
  341 |             ).toHaveCount(1);
  342 |             await expect(
  343 |               page
  344 |                 .getByRole("dialog", { name: feedbackTitle[locale], exact: true })
  345 |                 .getByRole("radio", {
  346 |                   name: "Hard to use",
  347 |                   exact: true,
  348 |                 }),
  349 |             ).toBeChecked();
  350 |           }
  351 | 
  352 |           const radioLabels = topicLabels[locale];
  353 |           await expect(
  354 |             page
  355 |               .getByRole("dialog", { name: feedbackTitle[locale], exact: true })
  356 |               .getByRole("radio"),
  357 |           ).toHaveCount(radioLabels.length);
  358 |           const { data: rows, error } = await fixture!.admin
  359 |             .from("user_feedback")
  360 |             .select("id")
  361 |             .eq("user_id", fixture!.id);
  362 |           expect(error).toBeNull();
  363 |           expect(rows).toHaveLength(0);
  364 |         },
  365 |       );
  366 |     }
  367 |   }
  368 | 
  369 |   test("feedback persists once after a lost response and keeps the same request on retry", async ({
  370 |     page,
  371 |   }) => {
  372 |     const identity = fixture!;
  373 |     await page.setViewportSize({ width: 390, height: 844 });
  374 |     await setLocale(page, "en");
  375 |     await page.goto("/settings");
  376 |     await openFeedbackFromSettings(page, "en");
  377 |     let dialog = await expectFreshFeedbackDialog(page, "en");
  378 |     const selectedTopic = dialog.getByRole("radio", { name: "Easy to use", exact: true });
  379 |     await selectedTopic.check();
  380 | 
  381 |     let actionResponseStatus: number | null = null;
  382 |     let lostActionResponse = false;
  383 |     await page.route("**/*", async (route) => {
  384 |       const request = route.request();
  385 |       if (!lostActionResponse && request.method() === "POST" && request.headers()["next-action"]) {
  386 |         lostActionResponse = true;
  387 |         const response = await route.fetch({ maxRetries: 0 });
  388 |         actionResponseStatus = response.status();
  389 |         await route.abort("connectionreset");
  390 |         return;
  391 |       }
  392 |       await route.continue();
  393 |     });
  394 | 
  395 |     await dialog.getByTestId("feedback-submit").click();
> 396 |     await expect(dialog.getByRole("alert")).toContainText(
      |                                             ^ Error: expect(locator).toContainText(expected) failed
  397 |       "We couldn't confirm whether this feedback was saved",
  398 |     );
  399 |     expect(lostActionResponse).toBe(true);
  400 |     expect(actionResponseStatus).toBe(200);
  401 |     await expect(selectedTopic).toBeChecked();
  402 | 
  403 |     const pendingBeforeRetry = await page.evaluate((userId) => {
  404 |       const value = sessionStorage.getItem("kemtit:pending-feedback:v1:" + userId);
  405 |       return value ? (JSON.parse(value) as { requestId?: string; topicCode?: string }) : null;
  406 |     }, identity.id);
  407 |     expect(pendingBeforeRetry).toMatchObject({ topicCode: "easy_to_use" });
  408 | 
  409 |     const committedBeforeRetry = await identity.admin
  410 |       .from("user_feedback")
  411 |       .select("id, request_id, topic_code")
  412 |       .eq("user_id", identity.id);
  413 |     expect(committedBeforeRetry.error).toBeNull();
  414 |     expect(committedBeforeRetry.data).toHaveLength(1);
  415 |     expect(committedBeforeRetry.data?.[0].request_id).toBe(pendingBeforeRetry?.requestId);
  416 |     expect(committedBeforeRetry.data?.[0].topic_code).toBe("easy_to_use");
  417 | 
  418 |     await page.getByRole("button", { name: "Close", exact: true }).click();
  419 |     await expect(dialog).toHaveCount(0);
  420 |     await page.reload();
  421 |     await expect(page.getByRole("dialog")).toHaveCount(0);
  422 |     await page.getByRole("button", { name: feedbackOpenName.en, exact: true }).click();
  423 |     dialog = page.getByRole("dialog", { name: feedbackTitle.en, exact: true });
  424 |     await expect(dialog).toHaveCount(1);
  425 |     await expect(dialog.getByRole("radio", { name: "Easy to use", exact: true })).toBeChecked();
  426 |     const pendingAfterReopen = await page.evaluate((userId) => {
  427 |       const value = sessionStorage.getItem("kemtit:pending-feedback:v1:" + userId);
  428 |       return value ? (JSON.parse(value) as { requestId?: string; topicCode?: string }) : null;
  429 |     }, identity.id);
  430 |     expect(pendingAfterReopen).toEqual(pendingBeforeRetry);
  431 | 
  432 |     await page.unroute("**/*");
  433 |     await dialog.getByTestId("feedback-submit").click();
  434 |     await expect(
  435 |       page.getByRole("heading", { name: feedbackSuccess.en, exact: true }),
  436 |     ).toBeVisible();
  437 |     const rowsAfterRetry = await identity.admin
  438 |       .from("user_feedback")
  439 |       .select("id, request_id, topic_code")
  440 |       .eq("user_id", identity.id);
  441 |     expect(rowsAfterRetry.error).toBeNull();
  442 |     expect(rowsAfterRetry.data).toHaveLength(1);
  443 |     expect(rowsAfterRetry.data?.[0].request_id).toBe(pendingBeforeRetry?.requestId);
  444 | 
  445 |     await page
  446 |       .getByRole("dialog", { name: feedbackSuccess.en, exact: true })
  447 |       .getByTestId("feedback-success")
  448 |       .getByRole("button", { name: "Close", exact: true })
  449 |       .click();
  450 |     await expect(dialog).toHaveCount(0);
  451 |     await openFeedbackFromProfile(page, "en");
  452 |     dialog = await expectFreshFeedbackDialog(page, "en");
  453 |     await dialog.getByRole("radio", { name: "Slow performance", exact: true }).check();
  454 |     await dialog.getByTestId("feedback-submit").click();
  455 |     await expect(dialog.getByRole("alert")).toHaveText(rateLimitCopy.en);
  456 |     await expect(
  457 |       dialog.getByRole("radio", { name: "Slow performance", exact: true }),
  458 |     ).toBeChecked();
  459 |     const rowsAfterQuota = await identity.admin
  460 |       .from("user_feedback")
  461 |       .select("id")
  462 |       .eq("user_id", identity.id);
  463 |     expect(rowsAfterQuota.error).toBeNull();
  464 |     expect(rowsAfterQuota.data).toHaveLength(1);
  465 |   });
  466 | 
  467 |   test("release notes hide drafts and future items and persist acknowledgement by account", async ({
  468 |     page,
  469 |     browser,
  470 |   }) => {
  471 |     const identity = fixture!;
  472 |     const token = randomUUID().slice(0, 8);
  473 |     const now = Date.now();
  474 |     const rows = [
  475 |       {
  476 |         version: token + "-2.0",
  477 |         build_id: "feedback-e2e-" + token,
  478 |         title_th: "ข่าวทดสอบล่าสุด " + token,
  479 |         title_en: "Latest synthetic release " + token,
  480 |         new_items_th: ["รายการเพิ่มใหม่ " + token],
  481 |         new_items_en: ["New item " + token],
  482 |         improved_items_th: ["รายการปรับปรุง " + token],
  483 |         improved_items_en: ["Improvement " + token],
  484 |         fixed_items_th: ["รายการแก้ไข " + token],
  485 |         fixed_items_en: ["Fix " + token],
  486 |         published_at: new Date(now - 60_000).toISOString(),
  487 |       },
  488 |       {
  489 |         version: token + "-1.9",
  490 |         build_id: "feedback-e2e-" + token,
  491 |         title_th: "ข่าวทดสอบเก่า " + token,
  492 |         title_en: "Older synthetic release " + token,
  493 |         new_items_th: ["รายการเก่า"],
  494 |         new_items_en: ["Older item"],
  495 |         improved_items_th: [],
  496 |         improved_items_en: [],
```