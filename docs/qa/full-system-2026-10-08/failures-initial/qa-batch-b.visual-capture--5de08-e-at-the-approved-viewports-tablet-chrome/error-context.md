# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qa/batch-b.visual.spec.ts >> capture Batch B Today and Quick Capture at the approved viewports
- Location: e2e/qa/batch-b.visual.spec.ts:30:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog', { name: 'บันทึกด่วน' }).getByRole('region', { name: 'ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์' }).getByText('งาน', { exact: true })
Expected: visible
Error: strict mode violation: getByRole('dialog', { name: 'บันทึกด่วน' }).getByRole('region', { name: 'ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์' }).getByText('งาน', { exact: true }) resolved to 2 elements:
    1) <span class="rounded-full bg-brand-50 px-2.5 py-1 text-caption font-medium text-brand-800">งาน</span> aka locator('span').filter({ hasText: /^งาน$/ })
    2) <dd class="min-w-0 max-w-[60%] break-words text-right text-caption font-medium text-text-primary">งาน</dd> aka getByRole('definition').filter({ hasText: 'งาน' })

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('dialog', { name: 'บันทึกด่วน' }).getByRole('region', { name: 'ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์' }).getByText('งาน', { exact: true })

```

# Page snapshot

```yaml
- generic:
  - generic:
    - generic:
      - banner:
        - generic:
          - button
          - generic:
            - button:
              - generic: เช่น ส่งรายงานพรุ่งนี้ หรือ ออกกำลังกายทุกสัปดาห์
              - generic: K
          - generic:
            - generic:
              - button
            - generic:
              - button:
                - generic: K
      - main:
        - generic:
          - generic:
            - generic:
              - paragraph: สวัสดีวันนี้ Kemtit E2E Member
              - generic:
                - heading [level=1]: วันนี้
              - paragraph: วันนี้พร้อมเริ่ม · เลือกสิ่งสำคัญหนึ่งอย่างก่อน
            - generic: พฤหัส 8 ต.ค.
        - generic:
          - generic:
            - generic:
              - generic:
                - strong: 0/0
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
                - strong: 480 นาที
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
                  - heading [level=3]: วันนี้ยังไม่มีงาน
                  - paragraph: เพิ่มงานเล็ก ๆ ที่พาไปใกล้เป้าหมาย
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
                  - textbox
                - generic:
                  - generic: ผูกกับงาน
                  - combobox
                  - generic:
                    - paragraph: ยังไม่มีช่วงว่างที่พอสำหรับงานนี้ เลือกเวลาอื่นหรือปรับระยะเวลาได้
                    - paragraph: ยังไม่ได้กำหนดระยะเวลา จึงเสนอไว้ 30 นาที คุณปรับได้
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
                  - generic:
                    - heading [level=2]: กิจวัตร
                  - link:
                    - /url: /life
                    - text: ดูทั้งหมด
                - paragraph: ยังไม่มีกิจวัตรที่คุณเพิ่มไว้
              - region:
                - generic:
                  - heading [level=2]: เวลาที่เหลือวันนี้
                - paragraph: ระบุเวลาที่คาดว่าจะใช้กับงาน หรือจัดเวลาในปฏิทิน เพื่อประเมินเวลาที่เหลือ
          - generic:
            - generic:
              - region:
                - generic:
                  - generic:
                    - generic:
                      - heading [level=2]: ขั้นตอนการใช้งาน
                      - generic: วัน
                    - paragraph: แนวทางสำหรับผู้ขายหรือร้านค้า · วัน
                  - group:
                    - paragraph: เริ่มจากข้อนี้
                    - paragraph: ตรวจคำสั่งซื้อเร่งด่วน บิลครบกำหนด และรอบส่งของ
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
                  - paragraph: ยังไม่มีงานที่วางแผนไว้สำหรับวันนี้
                  - paragraph: เลือกแล้ว 0/3 งาน
                - group:
                  - generic:
                    - generic: ปรับเวลาและบันทึกเพิ่มเติม
                    - generic: "เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม"
                - button: บันทึกแผน
            - generic:
              - region:
                - generic:
                  - generic:
                    - heading [level=2]: การเงิน
                  - link:
                    - /url: /finance
                    - text: เปิดการเงิน
                - paragraph: ยังไม่มีเป้าหมายหรือการตั้งค่าการเงินจริงของคุณ
              - region:
                - generic:
                  - heading [level=2]: แนะนำให้ทำต่อ
                - paragraph: คำแนะนำเหล่านี้ยังไม่ใช่ข้อมูลจริงจนกว่าคุณจะเลือกทำ
                - generic:
                  - link:
                    - /url: "?new=task"
                    - generic: เพิ่มงานหรือสิ่งสำคัญของวันนี้
                  - link:
                    - /url: /calendar?view=day
                    - generic: จัดช่วงเวลาให้สิ่งที่ต้องทำ
                  - link:
                    - /url: /life
                    - generic: เพิ่มกิจวัตรที่อยากทำจริง
                  - link:
                    - /url: /finance
                    - generic: เริ่มตั้งค่าการเงินของคุณ
                  - link:
                    - /url: /goals?new=goal
                    - generic: ตั้งเป้าหมายเดือนนี้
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
  - dialog [ref=f1e2]:
    - generic [ref=f1e3]:
      - heading "บันทึกด่วน" [level=2] [ref=f1e4]
      - paragraph [ref=f1e5]: พิมพ์สิ่งที่ต้องการเพิ่มครั้งเดียว แล้วตรวจสิ่งที่เข็มทิศเตรียมให้ก่อนบันทึก
    - generic [ref=f1e6]:
      - generic [ref=f1e7]:
        - text: คุณอยากเพิ่มอะไร
        - textbox "คุณอยากเพิ่มอะไร" [active] [ref=f1e8]:
          - /placeholder: เช่น ส่งรายงานพรุ่งนี้ หรือ ออกกำลังกายทุกสัปดาห์
          - text: ส่งรายงานพรุ่งนี้
        - paragraph [ref=f1e9]: ตรวจประเภท วันที่ และหมวดที่แนะนำก่อนบันทึก คุณแก้ไขได้
      - region "ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์" [ref=f1e10]:
        - generic [ref=f1e11]:
          - heading "ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์" [level=2] [ref=f1e12]
          - generic [ref=f1e13]: งาน
        - paragraph [ref=f1e14]: ส่งรายงานพรุ่งนี้
        - generic [ref=f1e15]:
          - generic [ref=f1e16]:
            - term [ref=f1e17]: ด้านของชีวิต / บริบท
            - definition [ref=f1e18]: งาน
          - generic [ref=f1e19]:
            - term [ref=f1e20]: วันที่
            - definition [ref=f1e21]: 9 ต.ค. 2569
          - generic [ref=f1e22]:
            - term [ref=f1e23]: เวลาประมาณการ (นาที)
            - definition [ref=f1e24]: ไม่บังคับ
      - group [ref=f1e25]:
        - generic "แก้รายละเอียด (ไม่บังคับ)" [ref=f1e26] [cursor=pointer]
        - option "งาน" [selected]
        - option "เหตุการณ์"
        - option "กิจวัตร"
        - option "บิล"
        - option "รายจ่าย"
        - option "เป้าหมาย"
        - option "โน้ต"
      - button "ยืนยันและบันทึก" [ref=f1e27]
    - button "ปิด" [ref=f1e28]
```

# Test source

```ts
  1   | import { mkdirSync } from "node:fs";
  2   | import { join } from "node:path";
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
> 94  |   const previewHeading = preview.getByRole("heading", {
      |                                                           ^ Error: expect(locator).toBeVisible() failed
  95  |     name: "ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์",
  96  |     exact: true,
  97  |   });
  98  |   await expect(previewHeading.locator("..").getByText("งาน", { exact: true })).toBeVisible();
  99  |   const previewScope = preview
  100 |     .getByRole("term", { name: "ด้านของชีวิต / บริบท", exact: true })
  101 |     .locator("..")
  102 |     .getByRole("definition");
  103 |   await expect(previewScope).toHaveText("งาน");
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