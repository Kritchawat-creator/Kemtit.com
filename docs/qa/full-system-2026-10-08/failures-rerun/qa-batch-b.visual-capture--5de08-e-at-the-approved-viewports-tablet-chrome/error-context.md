# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qa/batch-b.visual.spec.ts >> capture Batch B Today and Quick Capture at the approved viewports
- Location: e2e/qa/batch-b.visual.spec.ts:30:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('dialog', { name: 'บันทึกด่วน' }).getByRole('region', { name: 'ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์' }).getByRole('term', { name: 'ด้านของชีวิต / บริบท', exact: true }).locator('..').getByRole('definition')
Expected: "งาน"
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" with timeout 10000ms
  - waiting for getByRole('dialog', { name: 'บันทึกด่วน' }).getByRole('region', { name: 'ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์' }).getByRole('term', { name: 'ด้านของชีวิต / บริบท', exact: true }).locator('..').getByRole('definition')

```

```yaml
- main:
  - region "ตารางเวลาของวันนี้":
    - paragraph: ยังไม่มีช่วงว่างที่พอสำหรับงานนี้ เลือกเวลาอื่นหรือปรับระยะเวลาได้
    - paragraph: ยังไม่ได้กำหนดระยะเวลา จึงเสนอไว้ 30 นาที คุณปรับได้
- region "การแจ้งเตือน alt+T"
- dialog "บันทึกด่วน":
  - heading "บันทึกด่วน" [level=2]
  - paragraph: พิมพ์สิ่งที่ต้องการเพิ่มครั้งเดียว แล้วตรวจสิ่งที่เข็มทิศเตรียมให้ก่อนบันทึก
  - text: คุณอยากเพิ่มอะไร
  - textbox "คุณอยากเพิ่มอะไร":
    - /placeholder: เช่น ส่งรายงานพรุ่งนี้ หรือ ออกกำลังกายทุกสัปดาห์
    - text: ส่งรายงานพรุ่งนี้
  - paragraph: ตรวจประเภท วันที่ และหมวดที่แนะนำก่อนบันทึก คุณแก้ไขได้
  - region "ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์":
    - heading "ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์" [level=2]
    - text: งาน
    - paragraph: ส่งรายงานพรุ่งนี้
    - term: ด้านของชีวิต / บริบท
    - definition: งาน
    - term: วันที่
    - definition: 9 ต.ค. 2569
    - term: เวลาประมาณการ (นาที)
    - definition: ไม่บังคับ
  - group: แก้รายละเอียด (ไม่บังคับ)
  - button "ยืนยันและบันทึก"
  - button "ปิด"
```

# Test source

```ts
  3   | 
  4   | import { expect, test, type Locator, type Page } from "@playwright/test";
  5   | 
  6   | import { onboardNewUser } from "../helpers";
  7   | 
  8   | async function expectAvailableWidth(locator: Locator) {
  9   |   const { width, availableWidth } = await locator.evaluate((element) => {
  10  |     const parent = element.parentElement;
  11  |     if (!parent) throw new Error("Expected the command bar to have a layout parent");
  12  |     const parentStyle = getComputedStyle(parent);
  13  |     const availableWidth =
  14  |       parent.clientWidth -
  15  |       Number.parseFloat(parentStyle.paddingLeft) -
  16  |       Number.parseFloat(parentStyle.paddingRight);
  17  | 
  18  |     return { width: element.getBoundingClientRect().width, availableWidth };
  19  |   });
  20  | 
  21  |   expect(width).toBeGreaterThanOrEqual(availableWidth - 2);
  22  | }
  23  | 
  24  | async function expectNoHorizontalOverflow(page: Page) {
  25  |   expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
  26  |     true,
  27  |   );
  28  | }
  29  | 
  30  | test("capture Batch B Today and Quick Capture at the approved viewports", async ({ page }) => {
  31  |   const projectName = test.info().project.name;
  32  |   const viewport =
  33  |     projectName === "mobile-chrome"
  34  |       ? { width: 390, height: 844 }
  35  |       : projectName === "tablet-chrome"
  36  |         ? { width: 768, height: 1024 }
  37  |         : { width: 1440, height: 900 };
  38  |   await page.setViewportSize(viewport);
  39  |   const testEmail = await onboardNewUser(page, "batch-b-visual");
  40  | 
  41  |   const screenshotDirectory = join(process.cwd(), "docs/ui-optimization/qa/batch-b", projectName);
  42  |   mkdirSync(screenshotDirectory, { recursive: true });
  43  | 
  44  |   await page.goto("/today");
  45  |   await expect(page.getByRole("heading", { name: "วันนี้", exact: true })).toBeVisible();
  46  |   await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
  47  |   await page.evaluate((email) => {
  48  |     const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  49  |     let node = textNodes.nextNode();
  50  |     while (node) {
  51  |       if (node.nodeValue?.includes(email)) {
  52  |         node.nodeValue = node.nodeValue.replaceAll(email, "บัญชีทดสอบ");
  53  |       }
  54  |       node = textNodes.nextNode();
  55  |     }
  56  |   }, testEmail);
  57  |   const captureEntry = page.getByRole("banner").getByRole("button", { name: "เปิดเมนูเพิ่ม" });
  58  |   await expect(captureEntry).toBeVisible();
  59  |   if (projectName === "mobile-chrome") {
  60  |     const addTask = await page.getByLabel("เพิ่มงาน").boundingBox();
  61  |     expect(addTask).not.toBeNull();
  62  |     expect(addTask!.y + addTask!.height).toBeLessThanOrEqual(viewport.height - 72);
  63  |   }
  64  |   await page.screenshot({
  65  |     path: join(screenshotDirectory, "today.png"),
  66  |     fullPage: false,
  67  |     scale: "css",
  68  |   });
  69  | 
  70  |   if (projectName === "mobile-chrome") {
  71  |     await expectAvailableWidth(captureEntry);
  72  |     await page.setViewportSize({ width: 360, height: 800 });
  73  |     await expectNoHorizontalOverflow(page);
  74  |     await expectAvailableWidth(captureEntry);
  75  |     await expect(captureEntry).toBeVisible();
  76  |     await page.setViewportSize(viewport);
  77  |   }
  78  | 
  79  |   await captureEntry.click();
  80  |   await expect(page.getByRole("dialog", { name: "บันทึกด่วน" })).toBeVisible();
  81  |   await page.screenshot({
  82  |     path: join(screenshotDirectory, "capture-input.png"),
  83  |     fullPage: false,
  84  |     scale: "css",
  85  |   });
  86  | 
  87  |   await page.getByLabel("คุณอยากเพิ่มอะไร").fill("ส่งรายงานพรุ่งนี้");
  88  |   const captureDialog = page.getByRole("dialog", { name: "บันทึกด่วน" });
  89  |   const preview = captureDialog.getByRole("region", {
  90  |     name: "ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์",
  91  |   });
  92  |   await expect(preview).toBeVisible();
  93  |   await expect(preview.getByText("ส่งรายงานพรุ่งนี้", { exact: true })).toBeVisible();
  94  |   const previewHeading = preview.getByRole("heading", {
  95  |     name: "ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์",
  96  |     exact: true,
  97  |   });
  98  |   await expect(previewHeading.locator("..").getByText("งาน", { exact: true })).toBeVisible();
  99  |   const previewScope = preview
  100 |     .getByRole("term", { name: "ด้านของชีวิต / บริบท", exact: true })
  101 |     .locator("..")
  102 |     .getByRole("definition");
> 103 |   await expect(previewScope).toHaveText("งาน");
      |                              ^ Error: expect(locator).toHaveText(expected) failed
  104 | 
  105 |   if (projectName === "mobile-chrome") await expectAvailableWidth(preview);
  106 | 
  107 |   await page.screenshot({
  108 |     path: join(screenshotDirectory, "capture-proposal.png"),
  109 |     fullPage: false,
  110 |     scale: "css",
  111 |   });
  112 | 
  113 |   await captureDialog.getByText("แก้รายละเอียด (ไม่บังคับ)").click();
  114 |   await expect(captureDialog.getByLabel("ชื่อรายการ")).toBeVisible();
  115 |   await expect(captureDialog.locator("#quick-capture-date")).toBeVisible();
  116 | 
  117 |   if (projectName === "mobile-chrome") {
  118 |     const [titleWidth, dateWidth] = await Promise.all([
  119 |       captureDialog
  120 |         .getByLabel("ชื่อรายการ")
  121 |         .evaluate((element) => element.getBoundingClientRect().width),
  122 |       captureDialog
  123 |         .locator("#quick-capture-date")
  124 |         .evaluate((element) => element.getBoundingClientRect().width),
  125 |     ]);
  126 |     expect(Math.abs(titleWidth - dateWidth)).toBeLessThan(1);
  127 |   }
  128 | });
  129 | 
```