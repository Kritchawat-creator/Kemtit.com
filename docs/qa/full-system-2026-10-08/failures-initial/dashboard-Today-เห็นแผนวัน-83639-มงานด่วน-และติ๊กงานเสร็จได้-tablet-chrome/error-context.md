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
          - generic [ref=e14]: K
        - generic [ref=e17]:
          - button "การแจ้งเตือน" [ref=e19]
          - button "เมนูผู้ใช้" [ref=e24]:
            - generic [ref=e25]: K
    - main [ref=e26]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - paragraph [ref=e30]: สวัสดีวันนี้ Kemtit E2E Member
          - heading "วันนี้" [level=1] [ref=e32]
          - paragraph [ref=e33]: วันนี้พร้อมเริ่ม · เลือกสิ่งสำคัญหนึ่งอย่างก่อน
        - generic [ref=e34]: พฤหัส 8 ต.ค.
      - generic [ref=e36]:
        - generic [ref=e42]:
          - strong [ref=e43]: 0/0
          - generic [ref=e44]: งานวันนี้
        - generic [ref=e50]:
          - strong [ref=e51]: —
          - generic [ref=e52]: ตารางเวลาของวันนี้
        - generic [ref=e58]:
          - strong [ref=e59]: —
          - generic [ref=e60]: เป้าหลักเดือนนี้
        - generic [ref=e66]:
          - strong [ref=e67]: 480 นาที
          - generic [ref=e68]: เวลาที่เหลือวันนี้
      - generic [ref=e69]:
        - region [ref=e71]:
          - generic [ref=e72]:
            - generic [ref=e76]:
              - heading "แผนวันนี้" [level=2] [ref=e77]
              - paragraph [ref=e78]: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
            - link "เปิดกล่องเข้า" [ref=e79] [cursor=pointer]:
              - /url: /inbox
          - generic [ref=e85]:
            - heading "วันนี้ยังไม่มีงาน" [level=3] [ref=e86]
            - paragraph [ref=e87]: เพิ่มงานเล็ก ๆ ที่พาไปใกล้เป้าหมาย
          - generic [ref=e89]:
            - textbox "เพิ่มงาน" [active] [ref=e94]:
              - /placeholder: ชื่องานวันนี้
              - text: จัดแผนวันนี้
            - combobox "ด้านของชีวิต" [ref=e95]:
              - option "เลือกด้านชีวิต" [disabled]
              - option "งาน" [selected]
              - option "สุขภาพ"
              - option "ครอบครัว"
              - option "การเงิน"
              - option "พัฒนาตัวเอง"
              - option "ความสัมพันธ์"
            - button "เพิ่มงาน" [ref=e96]
        - generic [ref=e97]:
          - region [ref=e98]:
            - generic [ref=e99]:
              - generic [ref=e103]:
                - heading "ตารางเวลาของวันนี้" [level=2] [ref=e104]
                - paragraph [ref=e105]: จองเวลาให้สิ่งที่สำคัญจริง
              - link "เปิดปฏิทิน" [ref=e106] [cursor=pointer]:
                - /url: /calendar?view=day
            - paragraph [ref=e107]: ยังไม่ได้จัดช่วงเวลา
            - generic [ref=e108]:
              - generic [ref=e109]:
                - generic [ref=e110]: ชื่อช่วงเวลา
                - textbox "ชื่อช่วงเวลา" [ref=e111]
              - generic [ref=e112]:
                - generic [ref=e113]: ผูกกับงาน
                - combobox "ผูกกับงาน" [ref=e114]:
                  - option "ไม่ผูกกับงาน" [selected]
                - generic [ref=e115]:
                  - paragraph [ref=e116]: ยังไม่มีช่วงว่างที่พอสำหรับงานนี้ เลือกเวลาอื่นหรือปรับระยะเวลาได้
                  - paragraph [ref=e117]: ยังไม่ได้กำหนดระยะเวลา จึงเสนอไว้ 30 นาที คุณปรับได้
              - generic [ref=e118]:
                - generic [ref=e119]:
                  - generic [ref=e120]: เริ่ม
                  - textbox "เริ่ม" [ref=e121]
                - generic [ref=e122]:
                  - generic [ref=e123]: จบ
                  - textbox "จบ" [ref=e124]
              - generic [ref=e125]:
                - button "จัดช่วงเวลา" [disabled]
          - generic [ref=e126]:
            - region [ref=e127]:
              - generic [ref=e128]:
                - heading "กิจวัตร" [level=2] [ref=e132]
                - link "ดูทั้งหมด" [ref=e133] [cursor=pointer]:
                  - /url: /life
              - paragraph [ref=e134]: ยังไม่มีกิจวัตรที่คุณเพิ่มไว้
            - region [ref=e135]:
              - heading "เวลาที่เหลือวันนี้" [level=2] [ref=e139]
              - paragraph [ref=e140]: ระบุเวลาที่คาดว่าจะใช้กับงาน หรือจัดเวลาในปฏิทิน เพื่อประเมินเวลาที่เหลือ
        - generic [ref=e141]:
          - region [ref=e143]:
            - generic [ref=e144]:
              - generic [ref=e145]:
                - generic [ref=e146]:
                  - heading "ขั้นตอนการใช้งาน" [level=2] [ref=e147]
                  - generic [ref=e148]: วัน
                - paragraph [ref=e149]: แนวทางสำหรับผู้ขายหรือร้านค้า · วัน
              - group "เริ่มจากข้อนี้" [ref=e150]:
                - paragraph [ref=e151]: เริ่มจากข้อนี้
                - paragraph [ref=e152]: ตรวจคำสั่งซื้อเร่งด่วน บิลครบกำหนด และรอบส่งของ
                - link "ไปยังรายการงานวันนี้" [ref=e153] [cursor=pointer]:
                  - /url: "#today-plan-heading"
            - navigation "ช่วงเวลาในแผน" [ref=e154]:
              - link "ปี" [ref=e155] [cursor=pointer]:
                - /url: /plan?view=year&date=2026-10-08
              - link "เดือน" [ref=e156] [cursor=pointer]:
                - /url: /plan?view=month&date=2026-10-08
              - link "สัปดาห์" [ref=e157] [cursor=pointer]:
                - /url: /plan?view=week&date=2026-10-08
              - link "วัน" [ref=e158] [cursor=pointer]:
                - /url: /today
            - group [ref=e159]:
              - generic "ดูทั้ง 3 ขั้นตอน" [ref=e160] [cursor=pointer]
          - region [ref=e161]:
            - generic [ref=e165]:
              - heading "ตั้งค่าแผนวันนี้" [level=2] [ref=e166]
              - paragraph [ref=e167]: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
            - generic [ref=e168]:
              - generic [ref=e169]:
                - paragraph [ref=e170]: 3 สิ่งสำคัญของวันนี้
                - paragraph [ref=e171]: ยังไม่มีงานที่วางแผนไว้สำหรับวันนี้
                - paragraph [ref=e172]: เลือกแล้ว 0/3 งาน
              - group [ref=e173]:
                - 'generic "ปรับเวลาและบันทึกเพิ่มเติม เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม" [ref=e174] [cursor=pointer]':
                  - generic [ref=e175]: ปรับเวลาและบันทึกเพิ่มเติม
                  - generic [ref=e176]: "เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม"
              - button "บันทึกแผน" [ref=e177]
          - generic [ref=e178]:
            - region [ref=e179]:
              - generic [ref=e180]:
                - heading "การเงิน" [level=2] [ref=e184]
                - link "เปิดการเงิน" [ref=e185] [cursor=pointer]:
                  - /url: /finance
              - paragraph [ref=e186]: ยังไม่มีเป้าหมายหรือการตั้งค่าการเงินจริงของคุณ
            - region [ref=e187]:
              - heading "แนะนำให้ทำต่อ" [level=2] [ref=e191]
              - paragraph [ref=e192]: คำแนะนำเหล่านี้ยังไม่ใช่ข้อมูลจริงจนกว่าคุณจะเลือกทำ
              - generic [ref=e193]:
                - link "เพิ่มงานหรือสิ่งสำคัญของวันนี้" [ref=e194] [cursor=pointer]:
                  - /url: "?new=task"
                - link "จัดช่วงเวลาให้สิ่งที่ต้องทำ" [ref=e198] [cursor=pointer]:
                  - /url: /calendar?view=day
                - link "เพิ่มกิจวัตรที่อยากทำจริง" [ref=e202] [cursor=pointer]:
                  - /url: /life
                - link "เริ่มตั้งค่าการเงินของคุณ" [ref=e206] [cursor=pointer]:
                  - /url: /finance
                - link "ตั้งเป้าหมายเดือนนี้" [ref=e210] [cursor=pointer]:
                  - /url: /goals?new=goal
          - region [ref=e214]:
            - heading "โน้ต" [level=2] [ref=e218]
            - generic [ref=e219]:
              - generic [ref=e220]:
                - paragraph [ref=e221]: ยังไม่มีโน้ตสำหรับวันนี้
                - button "เพิ่มโน้ต" [ref=e222]
              - paragraph [ref=e224]: จดสิ่งที่อยากจำ โดยไม่ต้องสร้างเป็นงาน
  - region "การแจ้งเตือน alt+T"
  - alert [ref=e225]: วันนี้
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
> 13 |   await plan.getByRole("button", { name: "เพิ่มงาน", exact: true }).click();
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