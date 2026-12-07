# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> Today: เห็นแผนวันนี้ เพิ่มงานด่วน และติ๊กงานเสร็จได้
- Location: e2e/dashboard.spec.ts:5:5

# Error details

```
Test timeout of 90000ms exceeded.
```

```
Error: locator.click: Test timeout of 90000ms exceeded.
Call log:
  - waiting for getByRole('region', { name: 'แผนวันนี้', exact: true }).getByRole('button', { name: 'เพิ่ม', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - button "เมนู" [ref=e6]
        - button "เปิดเมนูเพิ่ม" [ref=e10]:
          - generic [ref=e13]: เช่น ส่งรายงานพรุ่งนี้ หรือ ออกกำลังกายทุกสัปดาห์
        - button "เมนูผู้ใช้" [ref=e16]:
          - generic [ref=e17]: K
    - main [ref=e18]:
      - generic [ref=e20]:
        - generic [ref=e21]:
          - paragraph [ref=e22]: สวัสดีวันนี้ Kemtit E2E Member
          - heading "วันนี้" [level=1] [ref=e24]
          - paragraph [ref=e25]: วันนี้พร้อมเริ่ม · เลือกสิ่งสำคัญหนึ่งอย่างก่อน
        - generic [ref=e26]: พฤหัส 8 ต.ค.
      - generic [ref=e28]:
        - generic [ref=e34]:
          - strong [ref=e35]: 0/0
          - generic [ref=e36]: งานวันนี้
        - generic [ref=e42]:
          - strong [ref=e43]: —
          - generic [ref=e44]: ตารางเวลาของวันนี้
        - generic [ref=e50]:
          - strong [ref=e51]: —
          - generic [ref=e52]: เป้าหลักเดือนนี้
        - generic [ref=e58]:
          - strong [ref=e59]: 480 นาที
          - generic [ref=e60]: เวลาที่เหลือวันนี้
      - generic [ref=e61]:
        - region [ref=e63]:
          - generic [ref=e64]:
            - generic [ref=e68]:
              - heading "แผนวันนี้" [level=2] [ref=e69]
              - paragraph [ref=e70]: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
            - link "เปิดกล่องเข้า" [ref=e71] [cursor=pointer]:
              - /url: /inbox
          - generic [ref=e77]:
            - heading "วันนี้ยังไม่มีงาน" [level=3] [ref=e78]
            - paragraph [ref=e79]: เพิ่มงานเล็ก ๆ ที่พาไปใกล้เป้าหมาย
          - generic [ref=e81]:
            - textbox "เพิ่มงาน" [active] [ref=e86]:
              - /placeholder: ชื่องานวันนี้
              - text: จัดแผนวันนี้
            - combobox "ด้านของชีวิต" [ref=e87]:
              - option "เลือกด้านชีวิต" [disabled]
              - option "งาน" [selected]
              - option "สุขภาพ"
              - option "ครอบครัว"
              - option "การเงิน"
              - option "พัฒนาตัวเอง"
              - option "ความสัมพันธ์"
            - button "เพิ่มงาน" [ref=e88]
        - generic [ref=e89]:
          - region [ref=e90]:
            - generic [ref=e91]:
              - generic [ref=e95]:
                - heading "ตารางเวลาของวันนี้" [level=2] [ref=e96]
                - paragraph [ref=e97]: จองเวลาให้สิ่งที่สำคัญจริง
              - link "เปิดปฏิทิน" [ref=e98] [cursor=pointer]:
                - /url: /calendar?view=day
            - paragraph [ref=e99]: ยังไม่ได้จัดช่วงเวลา
            - generic [ref=e100]:
              - generic [ref=e101]:
                - generic [ref=e102]: ชื่อช่วงเวลา
                - textbox "ชื่อช่วงเวลา" [ref=e103]
              - generic [ref=e104]:
                - generic [ref=e105]: ผูกกับงาน
                - combobox "ผูกกับงาน" [ref=e106]:
                  - option "ไม่ผูกกับงาน" [selected]
                - generic [ref=e107]:
                  - paragraph [ref=e108]: ยังไม่มีช่วงว่างที่พอสำหรับงานนี้ เลือกเวลาอื่นหรือปรับระยะเวลาได้
                  - paragraph [ref=e109]: ยังไม่ได้กำหนดระยะเวลา จึงเสนอไว้ 30 นาที คุณปรับได้
              - generic [ref=e110]:
                - generic [ref=e111]:
                  - generic [ref=e112]: เริ่ม
                  - textbox "เริ่ม" [ref=e113]
                - generic [ref=e114]:
                  - generic [ref=e115]: จบ
                  - textbox "จบ" [ref=e116]
              - generic [ref=e117]:
                - button "จัดช่วงเวลา" [disabled]
          - generic [ref=e118]:
            - region [ref=e119]:
              - generic [ref=e120]:
                - heading "กิจวัตร" [level=2] [ref=e124]
                - link "ดูทั้งหมด" [ref=e125] [cursor=pointer]:
                  - /url: /life
              - paragraph [ref=e126]: ยังไม่มีกิจวัตรที่คุณเพิ่มไว้
            - region [ref=e127]:
              - heading "เวลาที่เหลือวันนี้" [level=2] [ref=e131]
              - paragraph [ref=e132]: ระบุเวลาที่คาดว่าจะใช้กับงาน หรือจัดเวลาในปฏิทิน เพื่อประเมินเวลาที่เหลือ
        - generic [ref=e133]:
          - region [ref=e135]:
            - generic [ref=e136]:
              - generic [ref=e137]:
                - generic [ref=e138]:
                  - heading "ขั้นตอนการใช้งาน" [level=2] [ref=e139]
                  - generic [ref=e140]: วัน
                - paragraph [ref=e141]: แนวทางสำหรับผู้ขายหรือร้านค้า · วัน
              - group "เริ่มจากข้อนี้" [ref=e142]:
                - paragraph [ref=e143]: เริ่มจากข้อนี้
                - paragraph [ref=e144]: ตรวจคำสั่งซื้อเร่งด่วน บิลครบกำหนด และรอบส่งของ
                - link "ไปยังรายการงานวันนี้" [ref=e145] [cursor=pointer]:
                  - /url: "#today-plan-heading"
            - navigation "ช่วงเวลาในแผน" [ref=e146]:
              - link "ปี" [ref=e147] [cursor=pointer]:
                - /url: /plan?view=year&date=2026-10-08
              - link "เดือน" [ref=e148] [cursor=pointer]:
                - /url: /plan?view=month&date=2026-10-08
              - link "สัปดาห์" [ref=e149] [cursor=pointer]:
                - /url: /plan?view=week&date=2026-10-08
              - link "วัน" [ref=e150] [cursor=pointer]:
                - /url: /today
            - group [ref=e151]:
              - generic "ดูทั้ง 3 ขั้นตอน" [ref=e152] [cursor=pointer]
          - region [ref=e153]:
            - generic [ref=e157]:
              - heading "ตั้งค่าแผนวันนี้" [level=2] [ref=e158]
              - paragraph [ref=e159]: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
            - generic [ref=e160]:
              - generic [ref=e161]:
                - paragraph [ref=e162]: 3 สิ่งสำคัญของวันนี้
                - paragraph [ref=e163]: ยังไม่มีงานที่วางแผนไว้สำหรับวันนี้
                - paragraph [ref=e164]: เลือกแล้ว 0/3 งาน
              - group [ref=e165]:
                - 'generic "ปรับเวลาและบันทึกเพิ่มเติม เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม" [ref=e166] [cursor=pointer]':
                  - generic [ref=e167]: ปรับเวลาและบันทึกเพิ่มเติม
                  - generic [ref=e168]: "เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม"
              - button "บันทึกแผน" [ref=e169]
          - generic [ref=e170]:
            - region [ref=e171]:
              - generic [ref=e172]:
                - heading "การเงิน" [level=2] [ref=e176]
                - link "เปิดการเงิน" [ref=e177] [cursor=pointer]:
                  - /url: /finance
              - paragraph [ref=e178]: ยังไม่มีเป้าหมายหรือการตั้งค่าการเงินจริงของคุณ
            - region [ref=e179]:
              - heading "แนะนำให้ทำต่อ" [level=2] [ref=e183]
              - paragraph [ref=e184]: คำแนะนำเหล่านี้ยังไม่ใช่ข้อมูลจริงจนกว่าคุณจะเลือกทำ
              - generic [ref=e185]:
                - link "เพิ่มงานหรือสิ่งสำคัญของวันนี้" [ref=e186] [cursor=pointer]:
                  - /url: "?new=task"
                - link "จัดช่วงเวลาให้สิ่งที่ต้องทำ" [ref=e190] [cursor=pointer]:
                  - /url: /calendar?view=day
                - link "เพิ่มกิจวัตรที่อยากทำจริง" [ref=e194] [cursor=pointer]:
                  - /url: /life
                - link "เริ่มตั้งค่าการเงินของคุณ" [ref=e198] [cursor=pointer]:
                  - /url: /finance
                - link "ตั้งเป้าหมายเดือนนี้" [ref=e202] [cursor=pointer]:
                  - /url: /goals?new=goal
          - region [ref=e206]:
            - heading "โน้ต" [level=2] [ref=e210]
            - generic [ref=e211]:
              - generic [ref=e212]:
                - paragraph [ref=e213]: ยังไม่มีโน้ตสำหรับวันนี้
                - button "เพิ่มโน้ต" [ref=e214]
              - paragraph [ref=e216]: จดสิ่งที่อยากจำ โดยไม่ต้องสร้างเป็นงาน
    - navigation "เมนูหลัก" [ref=e217]:
      - list [ref=e218]:
        - listitem [ref=e219]:
          - link "วันนี้" [ref=e220] [cursor=pointer]:
            - /url: /today
        - listitem [ref=e225]:
          - link "แผน" [ref=e226] [cursor=pointer]:
            - /url: /plan
        - listitem [ref=e231]:
          - button "เปิดเมนูเพิ่ม" [ref=e232]
        - listitem [ref=e233]:
          - link "วิเคราะห์" [ref=e234] [cursor=pointer]:
            - /url: /insights
        - listitem [ref=e239]:
          - button "เมนู" [ref=e240]:
            - generic [ref=e244]: เพิ่มเติม
  - region "การแจ้งเตือน alt+T"
  - alert [ref=e245]: วันนี้ · เข็มทิศ
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | 
  3  | import { onboardNewUser } from "./helpers";
  4  | 
  5  | test("Today: เห็นแผนวันนี้ เพิ่มงานด่วน และติ๊กงานเสร็จได้", async ({ page }) => {
  6  |   await onboardNewUser(page, "dashboard");
  7  |   await expect(page).toHaveURL(/\/today/);
  8  |   await expect(page.getByRole("heading", { name: "วันนี้", exact: true })).toBeVisible();
  9  | 
  10 |   const plan = page.getByRole("region", { name: "แผนวันนี้", exact: true });
  11 |   await expect(plan).toBeVisible();
  12 |   await plan.getByRole("textbox", { name: "เพิ่มงาน" }).fill("จัดแผนวันนี้");
> 13 |   await plan.getByRole("button", { name: "เพิ่ม", exact: true }).click();
     |                                                                  ^ Error: locator.click: Test timeout of 90000ms exceeded.
  14 |   await expect(page.getByText("เพิ่มงานแล้ว")).toBeVisible();
  15 | 
  16 |   const box = plan.getByRole("checkbox", { name: /จัดแผนวันนี้/ });
  17 |   const toggled = page.waitForResponse((r) => r.request().method() === "POST");
  18 |   await box.check();
  19 |   await toggled;
  20 |   await expect(box).toBeChecked({ timeout: 15_000 });
  21 | });
  22 | 
```