# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: workflow-personas.spec.ts >> freelancer links a client task to a project and keeps travel expense separate
- Location: e2e/workflow-personas.spec.ts:271:5

# Error details

```
Test timeout of 90000ms exceeded.
```

```
Error: locator.click: Test timeout of 90000ms exceeded.
Call log:
  - waiting for getByRole('region', { name: 'ตารางเวลาของวันนี้' }).first().getByRole('button', { name: 'จัดช่วงเวลา' })
    - locator resolved to <button disabled type="submit" data-slot="button" data-size="default" data-variant="default" class="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-base font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] outline-none focus-visible:ring-[3px] focus-visible:ring-brand-500/15 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/15 [&_svg]:pointer-events-none [&_svg]:shrink-0 […>จัดช่วงเวลา</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    155 × waiting for element to be visible, enabled and stable
        - element is not enabled
      - retrying click action
        - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=f9e1]:
  - generic [ref=f9e3]:
    - banner [ref=f9e4]:
      - generic [ref=f9e5]:
        - button "เมนู" [ref=f9e6]
        - button "เปิดเมนูเพิ่ม" [ref=f9e10]:
          - generic [ref=f9e13]: เช่น ส่งรายงานพรุ่งนี้ หรือ ออกกำลังกายทุกสัปดาห์
        - button "เมนูผู้ใช้" [ref=f9e16]:
          - generic [ref=f9e17]: K
    - main [ref=f9e18]:
      - generic [ref=f9e20]:
        - generic [ref=f9e21]:
          - paragraph [ref=f9e22]: สวัสดีวันนี้ Kemtit E2E Member
          - heading "วันนี้" [level=1] [ref=f9e24]
          - paragraph [ref=f9e25]: วันนี้พร้อมเริ่ม · เลือกสิ่งสำคัญหนึ่งอย่างก่อน
        - generic [ref=f9e26]: พฤหัส 8 ต.ค.
      - generic [ref=f9e28]:
        - generic [ref=f9e34]:
          - strong [ref=f9e35]: 0/1
          - generic [ref=f9e36]: งานวันนี้
        - generic [ref=f9e42]:
          - strong [ref=f9e43]: —
          - generic [ref=f9e44]: ตารางเวลาของวันนี้
        - generic [ref=f9e50]:
          - strong [ref=f9e51]: 0%
          - generic [ref=f9e52]: เป้าหลักเดือนนี้
        - generic [ref=f9e58]:
          - strong [ref=f9e59]: 450 นาที
          - generic [ref=f9e60]: เวลาที่เหลือวันนี้
      - generic [ref=f9e61]:
        - region [ref=f9e63]:
          - generic [ref=f9e64]:
            - generic [ref=f9e68]:
              - heading "แผนวันนี้" [level=2] [ref=f9e69]
              - paragraph [ref=f9e70]: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
            - link "เปิดกล่องเข้า" [ref=f9e71] [cursor=pointer]:
              - /url: /inbox
          - list [ref=f9e76]:
            - listitem [ref=f9e77]:
              - 'checkbox "สถานะเสร็จของงาน: ส่งแบบร่างให้ลูกค้าวันนี้" [ref=f9e79]'
              - button "เปิดรายละเอียด ส่งแบบร่างให้ลูกค้าวันนี้" [ref=f9e80]:
                - generic [ref=f9e81]: ส่งแบบร่างให้ลูกค้าวันนี้
              - generic [ref=f9e82]: งาน
          - generic [ref=f9e85]:
            - textbox "เพิ่มงาน" [ref=f9e90]:
              - /placeholder: ชื่องานวันนี้
            - combobox "ด้านของชีวิต" [ref=f9e91]:
              - option "เลือกด้านชีวิต" [disabled]
              - option "งาน" [selected]
              - option "สุขภาพ"
              - option "ครอบครัว"
              - option "การเงิน"
              - option "พัฒนาตัวเอง"
              - option "ความสัมพันธ์"
            - button "เพิ่มงาน" [disabled]
        - generic [ref=f9e92]:
          - region [ref=f9e93]:
            - generic [ref=f9e94]:
              - generic [ref=f9e98]:
                - heading "ตารางเวลาของวันนี้" [level=2] [ref=f9e99]
                - paragraph [ref=f9e100]: จองเวลาให้สิ่งที่สำคัญจริง
              - link "เปิดปฏิทิน" [ref=f9e101] [cursor=pointer]:
                - /url: /calendar?view=day
            - paragraph [ref=f9e102]: ยังไม่ได้จัดช่วงเวลา
            - generic [ref=f9e103]:
              - generic [ref=f9e104]:
                - generic [ref=f9e105]: ชื่อช่วงเวลา
                - textbox "ชื่อช่วงเวลา" [ref=f9e106]: ส่งแบบร่างให้ลูกค้าวันนี้
              - generic [ref=f9e107]:
                - generic [ref=f9e108]: ผูกกับงาน
                - combobox "ผูกกับงาน" [ref=f9e109]:
                  - option "ไม่ผูกกับงาน"
                  - option "ส่งแบบร่างให้ลูกค้าวันนี้" [selected]
                - generic [ref=f9e110]:
                  - paragraph [ref=f9e111]: ยังไม่มีช่วงว่างที่พอสำหรับงานนี้ เลือกเวลาอื่นหรือปรับระยะเวลาได้
                  - paragraph [ref=f9e112]: ยังไม่ได้กำหนดระยะเวลา จึงเสนอไว้ 30 นาที คุณปรับได้
              - generic [ref=f9e113]:
                - generic [ref=f9e114]:
                  - generic [ref=f9e115]: เริ่ม
                  - textbox "เริ่ม" [ref=f9e116]
                - generic [ref=f9e117]:
                  - generic [ref=f9e118]: จบ
                  - textbox "จบ" [ref=f9e119]
              - generic [ref=f9e120]:
                - button "จัดช่วงเวลา" [disabled]
          - generic [ref=f9e121]:
            - region [ref=f9e122]:
              - generic [ref=f9e123]:
                - heading "กิจวัตร" [level=2] [ref=f9e127]
                - link "ดูทั้งหมด" [ref=f9e128] [cursor=pointer]:
                  - /url: /life
              - paragraph [ref=f9e129]: ยังไม่มีกิจวัตรที่คุณเพิ่มไว้
            - region [ref=f9e130]:
              - heading "เวลาที่เหลือวันนี้" [level=2] [ref=f9e134]
              - paragraph [ref=f9e135]: ระบุเวลาที่คาดว่าจะใช้กับงาน หรือจัดเวลาในปฏิทิน เพื่อประเมินเวลาที่เหลือ
          - region "Deliver the client portfolio this month" [ref=f9e136]:
            - generic [ref=f9e137]:
              - generic [ref=f9e138]:
                - link "Deliver the client portfolio this month" [ref=f9e142] [cursor=pointer]:
                  - /url: /goals/8229305a-43d7-46f5-9123-3a2b904e92ad
                - generic [ref=f9e143]: เหลือ 24 วัน
              - generic [ref=f9e144]:
                - generic [ref=f9e145]:
                  - paragraph [ref=f9e146]: 0/0งาน
                  - paragraph [ref=f9e147]: 0 เป้าย่อย
                - generic [ref=f9e148]:
                  - progressbar "Deliver the client portfolio this month" [ref=f9e150]
                  - generic [ref=f9e151]: 0%
                - generic [ref=f9e152]: ตุลาคม 2569
                - generic [ref=f9e154]: ออกนอกเส้นทาง
              - generic [ref=f9e156]:
                - link "ดูเป้าหมาย" [ref=f9e157] [cursor=pointer]:
                  - /url: /goals/8229305a-43d7-46f5-9123-3a2b904e92ad
                - generic [ref=f9e158]: งาน
        - generic [ref=f9e160]:
          - region [ref=f9e162]:
            - generic [ref=f9e163]:
              - generic [ref=f9e164]:
                - generic [ref=f9e165]:
                  - heading "ขั้นตอนการใช้งาน" [level=2] [ref=f9e166]
                  - generic [ref=f9e167]: วัน
                - paragraph [ref=f9e168]: แนวทางสำหรับฟรีแลนซ์ · วัน
              - group "เริ่มจากข้อนี้" [ref=f9e169]:
                - paragraph [ref=f9e170]: เริ่มจากข้อนี้
                - paragraph [ref=f9e171]: ตรวจงานลูกค้าที่ต้องส่งวันนี้และใบแจ้งหนี้ค้าง
                - link "ไปยังรายการงานวันนี้" [ref=f9e172] [cursor=pointer]:
                  - /url: "#today-plan-heading"
            - navigation "ช่วงเวลาในแผน" [ref=f9e173]:
              - link "ปี" [ref=f9e174] [cursor=pointer]:
                - /url: /plan?view=year&date=2026-10-08
              - link "เดือน" [ref=f9e175] [cursor=pointer]:
                - /url: /plan?view=month&date=2026-10-08
              - link "สัปดาห์" [ref=f9e176] [cursor=pointer]:
                - /url: /plan?view=week&date=2026-10-08
              - link "วัน" [ref=f9e177] [cursor=pointer]:
                - /url: /today
            - group [ref=f9e178]:
              - generic "ดูทั้ง 3 ขั้นตอน" [ref=f9e179] [cursor=pointer]
          - region [ref=f9e180]:
            - generic [ref=f9e184]:
              - heading "ตั้งค่าแผนวันนี้" [level=2] [ref=f9e185]
              - paragraph [ref=f9e186]: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
            - generic [ref=f9e187]:
              - generic [ref=f9e188]:
                - paragraph [ref=f9e189]: 3 สิ่งสำคัญของวันนี้
                - list [ref=f9e190]:
                  - listitem [ref=f9e191]:
                    - generic [ref=f9e192]:
                      - checkbox "ส่งแบบร่างให้ลูกค้าวันนี้" [checked] [ref=f9e193]
                      - generic [ref=f9e194] [cursor=pointer]: ส่งแบบร่างให้ลูกค้าวันนี้
                - paragraph [ref=f9e195]: เลือกแล้ว 1/3 งาน
              - group [ref=f9e196]:
                - 'generic "ปรับเวลาและบันทึกเพิ่มเติม เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม" [ref=f9e197] [cursor=pointer]':
                  - generic [ref=f9e198]: ปรับเวลาและบันทึกเพิ่มเติม
                  - generic [ref=f9e199]: "เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม"
              - button "บันทึกแผน" [ref=f9e200]
          - generic [ref=f9e201]:
            - region [ref=f9e202]:
              - generic [ref=f9e203]:
                - heading "การเงิน" [level=2] [ref=f9e207]
                - link "เปิดการเงิน" [ref=f9e208] [cursor=pointer]:
                  - /url: /finance
              - paragraph [ref=f9e209]: ยังไม่มีเป้าหมายหรือการตั้งค่าการเงินจริงของคุณ
            - region [ref=f9e210]:
              - heading "แนะนำให้ทำต่อ" [level=2] [ref=f9e214]
              - paragraph [ref=f9e215]: คำแนะนำเหล่านี้ยังไม่ใช่ข้อมูลจริงจนกว่าคุณจะเลือกทำ
              - generic [ref=f9e216]:
                - link "จัดช่วงเวลาให้สิ่งที่ต้องทำ" [ref=f9e217] [cursor=pointer]:
                  - /url: /calendar?view=day
                - link "เพิ่มกิจวัตรที่อยากทำจริง" [ref=f9e221] [cursor=pointer]:
                  - /url: /life
                - link "เริ่มตั้งค่าการเงินของคุณ" [ref=f9e225] [cursor=pointer]:
                  - /url: /finance
          - region [ref=f9e229]:
            - heading "โน้ต" [level=2] [ref=f9e233]
            - generic [ref=f9e234]:
              - generic [ref=f9e235]:
                - paragraph [ref=f9e236]: ยังไม่มีโน้ตสำหรับวันนี้
                - button "เพิ่มโน้ต" [ref=f9e237]
              - paragraph [ref=f9e239]: จดสิ่งที่อยากจำ โดยไม่ต้องสร้างเป็นงาน
    - navigation "เมนูหลัก" [ref=f9e240]:
      - list [ref=f9e241]:
        - listitem [ref=f9e242]:
          - link "วันนี้" [ref=f9e243] [cursor=pointer]:
            - /url: /today
        - listitem [ref=f9e248]:
          - link "แผน" [ref=f9e249] [cursor=pointer]:
            - /url: /plan
        - listitem [ref=f9e254]:
          - button "เปิดเมนูเพิ่ม" [ref=f9e255]
        - listitem [ref=f9e256]:
          - link "วิเคราะห์" [ref=f9e257] [cursor=pointer]:
            - /url: /insights
        - listitem [ref=f9e262]:
          - button "เมนู" [ref=f9e263]:
            - generic [ref=f9e267]: เพิ่มเติม
  - region "การแจ้งเตือน alt+T"
  - alert [ref=f9e268]
```

# Test source

```ts
  68  | 
  69  |   await expect(page).toHaveURL(/\/onboarding\/persona/);
  70  |   await page.getByText(persona.role, { exact: true }).click();
  71  |   await page.getByRole("button", { name: "เลือกบทบาทนี้" }).click();
  72  | 
  73  |   await expect(page).toHaveURL(/\/onboarding\/focus/, { timeout: 15_000 });
  74  |   await page.getByText(persona.focus, { exact: true }).first().click();
  75  |   await page.getByRole("button", { name: "เตรียมพื้นที่เริ่มต้น" }).click();
  76  | 
  77  |   await expect(page).toHaveURL(/\/onboarding\/starter/, { timeout: 15_000 });
  78  |   await page.getByRole("button", { name: "ไปหน้าวันนี้" }).click();
  79  |   await expect(page).toHaveURL(/\/today/, { timeout: 20_000 });
  80  | }
  81  | 
  82  | async function createMonthlyGoal(page: Page, title: string, domain: Persona["goalDomain"]) {
  83  |   await page.goto(
  84  |     `/goals?new=goal&domain=${domain}&periodType=month&periodStart=${currentMonthStart()}`,
  85  |   );
  86  |   const dialog = page.getByRole("dialog", { name: "เพิ่มเป้าหมาย" });
  87  |   await expect(dialog).toBeVisible();
  88  |   await dialog.getByLabel("ชื่อเป้าหมาย").fill(title);
  89  |   await dialog.getByRole("button", { name: "บันทึกเป้าหมาย" }).click();
  90  |   await expect(page.getByText("บันทึกเป้าหมายแล้ว")).toBeVisible();
  91  |   await expect(dialog).toHaveCount(0);
  92  | 
  93  |   await page.goto("/goals");
  94  |   const monthlyGoals = page.getByRole("region", { name: "เป้ารายเดือน" });
  95  |   const domainLabels = {
  96  |     work: "งาน",
  97  |     finance: "การเงิน",
  98  |     growth: "พัฒนาตัวเอง",
  99  |   } as const;
  100 |   const goalLink = monthlyGoals.getByRole("link", {
  101 |     name: new RegExp(escapeRegExp(title)),
  102 |   });
  103 |   await expect(goalLink).toBeVisible();
  104 |   await expect(goalLink.getByText(domainLabels[domain], { exact: true })).toBeVisible();
  105 | }
  106 | 
  107 | async function openQuickCapture(page: Page, isMobile: boolean) {
  108 |   if (isMobile) {
  109 |     await page.getByRole("navigation", { name: "เมนูหลัก" }).getByLabel("เปิดเมนูเพิ่ม").click();
  110 |   } else {
  111 |     await page.getByRole("banner").getByRole("button", { name: "เปิดเมนูเพิ่ม" }).click();
  112 |   }
  113 |   await expect(page.getByRole("dialog", { name: "บันทึกด่วน" })).toBeVisible();
  114 | }
  115 | 
  116 | async function capture(page: Page, isMobile: boolean, input: string, kind: string) {
  117 |   await openQuickCapture(page, isMobile);
  118 |   const dialog = page.getByRole("dialog", { name: "บันทึกด่วน" });
  119 |   await dialog.getByLabel("คุณอยากเพิ่มอะไร").fill(input);
  120 |   const preview = dialog.getByRole("region", {
  121 |     name: "ตัวอย่างจะอัปเดตตามข้อความที่พิมพ์",
  122 |   });
  123 |   await expect(
  124 |     preview
  125 |       .locator("span.rounded-full")
  126 |       .filter({ hasText: new RegExp(`^${escapeRegExp(kind)}$`) })
  127 |       .first(),
  128 |   ).toBeVisible();
  129 | 
  130 |   if (kind === "รายจ่าย") {
  131 |     await expect(dialog.getByLabel("จำนวนเงินที่จ่าย")).toHaveValue(/\d/);
  132 |   }
  133 | 
  134 |   await dialog.getByRole("button", { name: "ยืนยันและบันทึก" }).click();
  135 |   await expect(dialog).toHaveCount(0);
  136 | }
  137 | 
  138 | async function createTimedMeeting(page: Page, title: string) {
  139 |   const meetingDate = nextDate(currentDateBkk());
  140 |   await page.goto(`/calendar/events?date=${meetingDate}`);
  141 |   await page.getByRole("button", { name: "เพิ่มนัดหมาย" }).click();
  142 |   await page.getByLabel("บันทึกไว้ที่").selectOption("local");
  143 |   await page.getByLabel("ชื่อกิจกรรม").fill(title);
  144 |   await page.getByLabel("ทั้งวัน").uncheck();
  145 |   await page.getByLabel("เวลาเริ่ม").fill(`${meetingDate}T10:00`);
  146 |   await page.getByLabel("เวลาสิ้นสุด").fill(`${meetingDate}T10:30`);
  147 |   await page.getByRole("button", { name: "บันทึกนัดหมาย" }).click();
  148 |   await expect(page.getByText(title, { exact: true })).toBeVisible();
  149 |   return meetingDate;
  150 | }
  151 | 
  152 | async function saveTodayPriorityAndSchedule(page: Page, title: string) {
  153 |   await page.goto("/today");
  154 |   const plan = page.getByRole("region", { name: "ตั้งค่าแผนวันนี้" });
  155 |   const priority = plan.getByRole("checkbox", { name: new RegExp(escapeRegExp(title)) });
  156 |   await expect(priority).toBeVisible();
  157 |   if (!(await priority.isChecked())) await priority.check();
  158 |   await plan.getByRole("button", { name: "บันทึกแผน" }).click();
  159 |   await expect(page.getByText("บันทึกแผนวันนี้แล้ว")).toBeVisible();
  160 | 
  161 |   await page.reload();
  162 |   const reloadedPlan = page.getByRole("region", { name: "ตั้งค่าแผนวันนี้" });
  163 |   await expect(
  164 |     reloadedPlan.getByRole("checkbox", { name: new RegExp(escapeRegExp(title)) }),
  165 |   ).toBeChecked();
  166 | 
  167 |   const schedule = page.getByRole("region", { name: "ตารางเวลาของวันนี้" }).first();
> 168 |   const today = currentDateBkk();
      |                                                               ^ Error: locator.click: Test timeout of 90000ms exceeded.
  169 |   await schedule.getByLabel("เริ่ม").fill(`${today}T09:00`);
  170 |   await schedule.getByLabel("จบ").fill(`${today}T09:30`);
  171 |   await schedule.getByRole("button", { name: "จัดช่วงเวลา" }).click();
  172 |   await expect(page.getByText("จัดช่วงเวลาแล้ว")).toBeVisible();
  173 |   await expect(schedule.locator("ul").getByText(title, { exact: true })).toBeVisible();
  174 | 
  175 |   await page.goto("/calendar?view=day");
  176 |   await expect(page.getByText(title, { exact: true })).toBeVisible();
  177 | }
  178 | 
  179 | async function saveEvidence(page: Page, personaKey: string) {
  180 |   const projectName = test.info().project.name;
  181 |   const directory = join(process.cwd(), "test-results/workflow-personas", projectName);
  182 |   mkdirSync(directory, { recursive: true });
  183 |   await page.screenshot({
  184 |     path: join(directory, `${personaKey}.png`),
  185 |     fullPage: true,
  186 |     scale: "css",
  187 |   });
  188 | }
  189 | 
  190 | test("employee creates a monthly goal, meeting, note, and prioritized task", async ({
  191 |   page,
  192 |   isMobile,
  193 | }) => {
  194 |   await onboardPersona(page, personas.employee);
  195 |   const goal = "Close the monthly team report";
  196 |   await createMonthlyGoal(page, goal, personas.employee.goalDomain);
  197 | 
  198 |   const task = "ส่งรายงานทีมวันนี้";
  199 |   await capture(page, isMobile, task, "งาน");
  200 |   const meetingDate = await createTimedMeeting(page, "ประชุมทีมพรุ่งนี้");
  201 |   await capture(page, isMobile, "จดไว้โทรกลับฝ่ายบัญชี", "โน้ต");
  202 | 
  203 |   await page.goto("/inbox");
  204 |   await expect(
  205 |     page.getByRole("region", { name: "โน้ต" }).getByText("จดไว้โทรกลับฝ่ายบัญชี"),
  206 |   ).toBeVisible();
  207 |   await expect(
  208 |     page.locator("[data-task-id]").filter({ hasText: "จดไว้โทรกลับฝ่ายบัญชี" }),
  209 |   ).toHaveCount(0);
  210 | 
  211 |   await saveTodayPriorityAndSchedule(page, task);
  212 |   await saveEvidence(page, personas.employee.key);
  213 |   await page.reload();
  214 |   await expect(page.getByText(task, { exact: true })).toBeVisible();
  215 |   await page.goto(`/calendar?view=day&date=${meetingDate}`);
  216 |   await expect(page.getByText("ประชุมทีมพรุ่งนี้", { exact: true })).toBeVisible();
  217 | });
  218 | 
  219 | test("seller keeps task, bill, and decimal expense in their canonical views", async ({
  220 |   page,
  221 |   isMobile,
  222 | }) => {
  223 |   await onboardPersona(page, personas.seller);
  224 |   const goal = "Keep shop expenses organized this month";
  225 |   await createMonthlyGoal(page, goal, personas.seller.goalDomain);
  226 | 
  227 |   const task = "เตรียมสินค้าใหม่วันนี้";
  228 |   const bill = "ค่าอินเทอร์เน็ตวันนี้ 699.50 บาท";
  229 |   const expense = "ค่าอาหารวันนี้ 245.75 บาท";
  230 |   await capture(page, isMobile, task, "งาน");
  231 |   await capture(page, isMobile, bill, "บิล");
  232 |   await capture(page, isMobile, expense, "รายจ่าย");
  233 | 
  234 |   await page.goto("/finance");
  235 |   await expect(page.getByText(bill, { exact: true })).toBeVisible();
  236 |   await expect(page.getByText(expense, { exact: true })).toBeVisible();
  237 |   await expect(
  238 |     page.getByRole("region", { name: "สรุปการเงินเดือนนี้" }).getByText("฿245.75", { exact: true }),
  239 |   ).toBeVisible();
  240 |   await page.reload();
  241 |   await expect(page.getByText(bill, { exact: true })).toBeVisible();
  242 |   await expect(page.getByText(expense, { exact: true })).toBeVisible();
  243 | 
  244 |   await saveTodayPriorityAndSchedule(page, task);
  245 |   await saveEvidence(page, personas.seller.key);
  246 |   await page.goto("/inbox");
  247 |   await expect(page.getByText(bill, { exact: true })).toHaveCount(0);
  248 |   await expect(page.locator("[data-task-id]").filter({ hasText: expense })).toHaveCount(0);
  249 | });
  250 | 
  251 | test("student keeps a daily study habit separate from the due task", async ({ page, isMobile }) => {
  252 |   await onboardPersona(page, personas.student);
  253 |   const goal = "Build a steady study routine this month";
  254 |   await createMonthlyGoal(page, goal, personas.student.goalDomain);
  255 | 
  256 |   const habit = "อ่านหนังสือทุกวัน";
  257 |   const task = "ส่งรายงานวิชาชีวะวันนี้";
  258 |   await capture(page, isMobile, habit, "กิจวัตร");
  259 |   await capture(page, isMobile, task, "งาน");
  260 | 
  261 |   await page.goto("/life");
  262 |   await expect(page.getByText(habit, { exact: true })).toBeVisible();
  263 |   await page.reload();
  264 |   await expect(page.getByText(habit, { exact: true })).toBeVisible();
  265 |   await expect(page.locator("[data-task-id]").filter({ hasText: habit })).toHaveCount(0);
  266 | 
  267 |   await saveTodayPriorityAndSchedule(page, task);
  268 |   await saveEvidence(page, personas.student.key);
```