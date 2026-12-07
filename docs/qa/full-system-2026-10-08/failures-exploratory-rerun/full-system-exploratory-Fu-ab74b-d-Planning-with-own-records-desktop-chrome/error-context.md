# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> exercise Settings, notes, events, bills, Rescue and Planning with own records
- Location: e2e/full-system-exploratory.spec.ts:1130:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "paid"
Received: "due"
```

# Page snapshot

```yaml
- generic [active]:
  - region "การแจ้งเตือน alt+T":
    - list:
      - listitem [ref=f13e1]:
        - button "ปิด" [ref=f13e2] [cursor=pointer]
        - generic [ref=f13e9]: บันทึกการจ่ายบิลแล้ว
      - listitem [ref=f13e11]:
        - button "ปิด" [ref=f13e12] [cursor=pointer]
        - generic [ref=f13e19]: เพิ่มบิลแล้ว
  - alert [ref=f13e21]: วันนี้ · เข็มทิศ
```

# Test source

```ts
  1202 | 
  1203 |         const noteTitle = `Full QA note ${locale} ${fixture.token}`;
  1204 |         const editedNoteTitle = `${noteTitle} edited`;
  1205 |         await page.goto("/inbox");
  1206 |         await page.getByRole("button", { name: copy.inbox.addNote, exact: true }).click();
  1207 |         await page.locator("#daily-note-composer").fill(`${noteTitle}\nSynthetic note body`);
  1208 |         await page.getByRole("button", { name: copy.common.save, exact: true }).click();
  1209 |         await expect(page.getByText(noteTitle, { exact: true })).toBeVisible();
  1210 |         await page.getByLabel(copy.inbox.noteActions(noteTitle), { exact: true }).click();
  1211 |         await page.getByRole("button", { name: copy.common.edit, exact: true }).click();
  1212 |         await page
  1213 |           .getByRole("textbox", { name: `${copy.common.edit} ${noteTitle}`, exact: true })
  1214 |           .fill(`${editedNoteTitle}\nEdited body`);
  1215 |         await page.getByRole("button", { name: copy.common.save, exact: true }).click();
  1216 |         await expect(page.getByText(editedNoteTitle, { exact: true })).toBeVisible();
  1217 |         await page.getByLabel(copy.inbox.noteActions(editedNoteTitle), { exact: true }).click();
  1218 |         await page.getByRole("button", { name: copy.inbox.archiveNote, exact: true }).click();
  1219 |         await expect(page.getByText(editedNoteTitle, { exact: true })).toHaveCount(0);
  1220 |         await page.goto("/archive");
  1221 |         await page
  1222 |           .getByRole("button", { name: `${copy.archive.restore} ${editedNoteTitle}`, exact: true })
  1223 |           .click();
  1224 |         await expect(
  1225 |           page.getByRole("button", {
  1226 |             name: `${copy.archive.restore} ${editedNoteTitle}`,
  1227 |             exact: true,
  1228 |           }),
  1229 |         ).toHaveCount(0);
  1230 |         const restoredNote = await fixture.admin
  1231 |           .from("notes")
  1232 |           .select("id, title, archived_at")
  1233 |           .eq("user_id", fixture.id)
  1234 |           .eq("title", editedNoteTitle)
  1235 |           .single();
  1236 |         expect(restoredNote.error).toBeNull();
  1237 |         expect(restoredNote.data?.archived_at).toBeNull();
  1238 |         await page.goto("/inbox");
  1239 |         await expect(page.getByText(editedNoteTitle, { exact: true })).toBeVisible();
  1240 |         exercised.push({
  1241 |           locale,
  1242 |           route: "/inbox → /archive",
  1243 |           control: "create, edit, archive and restore a synthetic note",
  1244 |           result: "restored note remained visible in Inbox",
  1245 |         });
  1246 | 
  1247 |         const eventTitle = `Full QA event ${locale} ${fixture.token}`;
  1248 |         const editedEventTitle = `${eventTitle} edited`;
  1249 |         await page.goto("/calendar/events");
  1250 |         await page.getByRole("button", { name: copy.events.new, exact: true }).click();
  1251 |         await page
  1252 |           .getByRole("combobox", { name: copy.events.destination, exact: true })
  1253 |           .selectOption("local");
  1254 |         await page.getByLabel(copy.events.title, { exact: true }).fill(eventTitle);
  1255 |         await page.getByRole("button", { name: copy.events.save, exact: true }).click();
  1256 |         await expect(page.getByText(eventTitle, { exact: true })).toBeVisible();
  1257 |         await page
  1258 |           .getByRole("button", { name: `${copy.events.edit}: ${eventTitle}`, exact: true })
  1259 |           .click();
  1260 |         await page.getByLabel(copy.events.title, { exact: true }).fill(editedEventTitle);
  1261 |         await page.getByRole("button", { name: copy.events.save, exact: true }).click();
  1262 |         await expect(page.getByText(editedEventTitle, { exact: true })).toBeVisible();
  1263 |         await page
  1264 |           .getByRole("button", { name: `${copy.events.delete}: ${editedEventTitle}`, exact: true })
  1265 |           .click();
  1266 |         await page
  1267 |           .getByRole("dialog", { name: copy.events.deleteConfirmTitle, exact: true })
  1268 |           .getByRole("button", { name: copy.events.deleteConfirm, exact: true })
  1269 |           .click();
  1270 |         await expect(page.getByText(editedEventTitle, { exact: true })).toHaveCount(0);
  1271 |         const deletedEvent = await fixture.admin
  1272 |           .from("calendar_events")
  1273 |           .select("id")
  1274 |           .eq("user_id", fixture.id)
  1275 |           .eq("title", editedEventTitle);
  1276 |         expect(deletedEvent.error).toBeNull();
  1277 |         expect(deletedEvent.data).toHaveLength(0);
  1278 |         exercised.push({
  1279 |           locale,
  1280 |           route: "/calendar/events",
  1281 |           control: "create, edit and confirm-delete a local synthetic event",
  1282 |           result: "event edits persisted and the owned event was deleted",
  1283 |         });
  1284 | 
  1285 |         const billTitle = `Full QA bill ${locale} ${fixture.token}`;
  1286 |         await page.goto("/finance");
  1287 |         await page.getByLabel(copy.finance.billTitle, { exact: true }).fill(billTitle);
  1288 |         await page.getByLabel(copy.finance.billAmount, { exact: true }).fill("125.50");
  1289 |         await page.getByRole("button", { name: copy.finance.addBill, exact: true }).click();
  1290 |         const billRow = page.getByText(billTitle, { exact: true }).locator("xpath=ancestor::li");
  1291 |         await expect(billRow).toBeVisible();
  1292 |         await billRow.getByRole("button", { name: copy.finance.markPaid, exact: true }).click();
  1293 |         await expect(billRow.getByText(copy.finance.paid, { exact: true })).toBeVisible();
  1294 |         const bill = await fixture.admin
  1295 |           .from("finance_bills")
  1296 |           .select("amount, status, paid_at")
  1297 |           .eq("user_id", fixture.id)
  1298 |           .eq("title", billTitle)
  1299 |           .single();
  1300 |         expect(bill.error).toBeNull();
  1301 |         expect(Number(bill.data?.amount)).toBe(125.5);
> 1302 |         expect(bill.data?.status).toBe("paid");
       |                                   ^ Error: expect(received).toBe(expected) // Object.is equality
  1303 |         expect(bill.data?.paid_at).toBeTruthy();
  1304 |         exercised.push({
  1305 |           locale,
  1306 |           route: "/finance",
  1307 |           control: "create and mark a synthetic bill paid",
  1308 |           result: "amount and paid status persisted for the fixture account",
  1309 |         });
  1310 | 
  1311 |         await page.goto(`/rescue?date=${today}`);
  1312 |         await expect(page.getByText(fixture.rescueTaskTitle, { exact: true })).toBeVisible();
  1313 |         await page.getByRole("button", { name: copy.rescue.confirm, exact: true }).click();
  1314 |         await expect(
  1315 |           page.getByRole("button", { name: copy.rescue.undo, exact: true }),
  1316 |         ).toBeVisible();
  1317 |         const rescuedBlocks = await fixture.admin
  1318 |           .from("time_blocks")
  1319 |           .select("id, title")
  1320 |           .eq("user_id", fixture.id)
  1321 |           .eq("task_id", fixture.rescueTaskId);
  1322 |         expect(rescuedBlocks.error).toBeNull();
  1323 |         expect(rescuedBlocks.data).toHaveLength(1);
  1324 |         await page.getByRole("button", { name: copy.rescue.undo, exact: true }).click();
  1325 |         await expect(
  1326 |           page.getByRole("button", { name: copy.rescue.confirm, exact: true }),
  1327 |         ).toBeVisible();
  1328 |         const undoneBlocks = await fixture.admin
  1329 |           .from("time_blocks")
  1330 |           .select("id")
  1331 |           .eq("user_id", fixture.id)
  1332 |           .eq("task_id", fixture.rescueTaskId);
  1333 |         expect(undoneBlocks.error).toBeNull();
  1334 |         expect(undoneBlocks.data).toHaveLength(0);
  1335 |         exercised.push({
  1336 |           locale,
  1337 |           route: "/rescue",
  1338 |           control: "confirm and undo a synthetic rescue plan",
  1339 |           result: "rescue created a block, then undo removed that block",
  1340 |         });
  1341 | 
  1342 |         await page.goto("/plan?view=year");
  1343 |         const periodNav = page.getByRole("navigation", {
  1344 |           name: copy.planner.viewLabel,
  1345 |           exact: true,
  1346 |         });
  1347 |         await periodNav.getByRole("link", { name: copy.planner.month, exact: true }).click();
  1348 |         await expect(page).toHaveURL(/\/plan\?view=month/);
  1349 |         await page
  1350 |           .getByRole("navigation", { name: copy.planner.viewLabel, exact: true })
  1351 |           .getByRole("link", { name: copy.planner.week, exact: true })
  1352 |           .click();
  1353 |         await expect(page).toHaveURL(/\/plan\?view=week/);
  1354 |         exercised.push({
  1355 |           locale,
  1356 |           route: "/plan",
  1357 |           control: "switch Year → Month → Week",
  1358 |           result: "each linked planning horizon opened",
  1359 |         });
  1360 |       }
  1361 | 
  1362 |       await setLocale(page.context(), "en");
  1363 |       await page.goto(`/today?date=${tomorrow}`);
  1364 |       await page
  1365 |         .getByLabel(localized.en.planning.timeBlockTitle, { exact: true })
  1366 |         .fill(`Full QA block ${fixture.token}`);
  1367 |       await page.locator("#time-block-task").selectOption("");
  1368 |       await page
  1369 |         .getByLabel(localized.en.planning.starts, { exact: true })
  1370 |         .fill(`${tomorrow}T09:00`);
  1371 |       await page.getByLabel(localized.en.planning.ends, { exact: true }).fill(`${tomorrow}T09:30`);
  1372 |       await page.getByRole("button", { name: localized.en.planning.schedule, exact: true }).click();
  1373 |       const blockTitle = `Full QA block ${fixture.token}`;
  1374 |       await expect(page.getByText(localized.en.planning.saved, { exact: true })).toBeVisible();
  1375 |       const scheduledBlock = await fixture.admin
  1376 |         .from("time_blocks")
  1377 |         .select("id, title, status")
  1378 |         .eq("user_id", fixture.id)
  1379 |         .eq("title", blockTitle)
  1380 |         .single();
  1381 |       expect(scheduledBlock.error).toBeNull();
  1382 |       expect(scheduledBlock.data?.status).toBe("active");
  1383 | 
  1384 |       await page.goto(`/calendar?view=day&date=${tomorrow}`);
  1385 |       await expect(page.getByText(blockTitle, { exact: true })).toBeVisible();
  1386 |       await page.getByRole("button", { name: localized.en.planning.edit, exact: true }).click();
  1387 |       const blockRow = page.getByText(blockTitle, { exact: true }).locator("xpath=ancestor::li");
  1388 |       await blockRow
  1389 |         .getByLabel(localized.en.planning.timeBlockTitle, { exact: true })
  1390 |         .fill(`${blockTitle} edited`);
  1391 |       await page.getByRole("button", { name: localized.en.common.save, exact: true }).click();
  1392 |       const editedBlock = await fixture.admin
  1393 |         .from("time_blocks")
  1394 |         .select("id, title, status")
  1395 |         .eq("user_id", fixture.id)
  1396 |         .eq("id", scheduledBlock.data!.id)
  1397 |         .single();
  1398 |       expect(editedBlock.error).toBeNull();
  1399 |       expect(editedBlock.data?.title).toBe(`${blockTitle} edited`);
  1400 |       await page.getByRole("button", { name: localized.en.planning.cancel, exact: true }).click();
  1401 |       const cancelledBlock = await fixture.admin
  1402 |         .from("time_blocks")
```