# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: workflow-personas.spec.ts >> employee creates a monthly goal, meeting, note, and prioritized task
- Location: e2e/workflow-personas.spec.ts:187:5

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
    162 × waiting for element to be visible, enabled and stable
        - element is not enabled
      - retrying click action
        - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=f6e1]:
  - generic [ref=f6e3]:
    - banner [ref=f6e4]:
      - generic [ref=f6e5]:
        - button "เมนู" [ref=f6e6]
        - button "เปิดเมนูเพิ่ม" [ref=f6e10]:
          - generic [ref=f6e13]: เช่น ส่งรายงานพรุ่งนี้ หรือ ออกกำลังกายทุกสัปดาห์
        - button "เมนูผู้ใช้" [ref=f6e16]:
          - generic [ref=f6e17]: K
    - main [ref=f6e18]:
      - generic [ref=f6e20]:
        - generic [ref=f6e21]:
          - paragraph [ref=f6e22]: สวัสดีวันนี้ Kemtit E2E Member
          - heading "วันนี้" [level=1] [ref=f6e24]
          - paragraph [ref=f6e25]: วันนี้พร้อมเริ่ม · เลือกสิ่งสำคัญหนึ่งอย่างก่อน
        - generic [ref=f6e26]: พฤหัส 8 ต.ค.
      - generic [ref=f6e28]:
        - generic [ref=f6e34]:
          - strong [ref=f6e35]: 0/1
          - generic [ref=f6e36]: งานวันนี้
        - generic [ref=f6e42]:
          - strong [ref=f6e43]: —
          - generic [ref=f6e44]: ตารางเวลาของวันนี้
        - generic [ref=f6e50]:
          - strong [ref=f6e51]: 0%
          - generic [ref=f6e52]: เป้าหลักเดือนนี้
        - generic [ref=f6e58]:
          - strong [ref=f6e59]: 450 นาที
          - generic [ref=f6e60]: เวลาที่เหลือวันนี้
      - generic [ref=f6e61]:
        - region [ref=f6e63]:
          - generic [ref=f6e64]:
            - generic [ref=f6e68]:
              - heading "แผนวันนี้" [level=2] [ref=f6e69]
              - paragraph [ref=f6e70]: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
            - link "เปิดกล่องเข้า" [ref=f6e71] [cursor=pointer]:
              - /url: /inbox
          - list [ref=f6e76]:
            - listitem [ref=f6e77]:
              - 'checkbox "สถานะเสร็จของงาน: ส่งรายงานทีมวันนี้" [ref=f6e79]'
              - button "เปิดรายละเอียด ส่งรายงานทีมวันนี้" [ref=f6e80]:
                - generic [ref=f6e81]: ส่งรายงานทีมวันนี้
              - generic [ref=f6e82]: งาน
          - generic [ref=f6e85]:
            - textbox "เพิ่มงาน" [ref=f6e90]:
              - /placeholder: ชื่องานวันนี้
            - combobox "ด้านของชีวิต" [ref=f6e91]:
              - option "เลือกด้านชีวิต" [disabled]
              - option "งาน" [selected]
              - option "สุขภาพ"
              - option "ครอบครัว"
              - option "การเงิน"
              - option "พัฒนาตัวเอง"
              - option "ความสัมพันธ์"
            - button "เพิ่มงาน" [disabled]
        - generic [ref=f6e92]:
          - region [ref=f6e93]:
            - generic [ref=f6e94]:
              - generic [ref=f6e98]:
                - heading "ตารางเวลาของวันนี้" [level=2] [ref=f6e99]
                - paragraph [ref=f6e100]: จองเวลาให้สิ่งที่สำคัญจริง
              - link "เปิดปฏิทิน" [ref=f6e101] [cursor=pointer]:
                - /url: /calendar?view=day
            - paragraph [ref=f6e102]: ยังไม่ได้จัดช่วงเวลา
            - generic [ref=f6e103]:
              - generic [ref=f6e104]:
                - generic [ref=f6e105]: ชื่อช่วงเวลา
                - textbox "ชื่อช่วงเวลา" [ref=f6e106]: ส่งรายงานทีมวันนี้
              - generic [ref=f6e107]:
                - generic [ref=f6e108]: ผูกกับงาน
                - combobox "ผูกกับงาน" [ref=f6e109]:
                  - option "ไม่ผูกกับงาน"
                  - option "ส่งรายงานทีมวันนี้" [selected]
                - generic [ref=f6e110]:
                  - paragraph [ref=f6e111]: ยังไม่มีช่วงว่างที่พอสำหรับงานนี้ เลือกเวลาอื่นหรือปรับระยะเวลาได้
                  - paragraph [ref=f6e112]: ยังไม่ได้กำหนดระยะเวลา จึงเสนอไว้ 30 นาที คุณปรับได้
              - generic [ref=f6e113]:
                - generic [ref=f6e114]:
                  - generic [ref=f6e115]: เริ่ม
                  - textbox "เริ่ม" [ref=f6e116]
                - generic [ref=f6e117]:
                  - generic [ref=f6e118]: จบ
                  - textbox "จบ" [ref=f6e119]
              - generic [ref=f6e120]:
                - button "จัดช่วงเวลา" [disabled]
          - generic [ref=f6e121]:
            - region [ref=f6e122]:
              - generic [ref=f6e123]:
                - heading "กิจวัตร" [level=2] [ref=f6e127]
                - link "ดูทั้งหมด" [ref=f6e128] [cursor=pointer]:
                  - /url: /life
              - paragraph [ref=f6e129]: ยังไม่มีกิจวัตรที่คุณเพิ่มไว้
            - region [ref=f6e130]:
              - heading "เวลาที่เหลือวันนี้" [level=2] [ref=f6e134]
              - paragraph [ref=f6e135]: ระบุเวลาที่คาดว่าจะใช้กับงาน หรือจัดเวลาในปฏิทิน เพื่อประเมินเวลาที่เหลือ
          - region "Close the monthly team report" [ref=f6e136]:
            - generic [ref=f6e137]:
              - generic [ref=f6e138]:
                - link "Close the monthly team report" [ref=f6e142] [cursor=pointer]:
                  - /url: /goals/4fb2befe-ec31-4064-8cd4-8d5d2b76ef60
                - generic [ref=f6e143]: เหลือ 24 วัน
              - generic [ref=f6e144]:
                - generic [ref=f6e145]:
                  - paragraph [ref=f6e146]: 0/0งาน
                  - paragraph [ref=f6e147]: 0 เป้าย่อย
                - generic [ref=f6e148]:
                  - progressbar "Close the monthly team report" [ref=f6e150]
                  - generic [ref=f6e151]: 0%
                - generic [ref=f6e152]: ตุลาคม 2569
                - generic [ref=f6e154]: ออกนอกเส้นทาง
              - generic [ref=f6e156]:
                - link "ดูเป้าหมาย" [ref=f6e157] [cursor=pointer]:
                  - /url: /goals/4fb2befe-ec31-4064-8cd4-8d5d2b76ef60
                - generic [ref=f6e158]: งาน
        - generic [ref=f6e160]:
          - region [ref=f6e162]:
            - generic [ref=f6e163]:
              - generic [ref=f6e164]:
                - generic [ref=f6e165]:
                  - heading "ขั้นตอนการใช้งาน" [level=2] [ref=f6e166]
                  - generic [ref=f6e167]: วัน
                - paragraph [ref=f6e168]: แนวทางสำหรับพนักงาน · วัน
              - group "เริ่มจากข้อนี้" [ref=f6e169]:
                - paragraph [ref=f6e170]: เริ่มจากข้อนี้
                - paragraph [ref=f6e171]: ตรวจงานครบกำหนดและการประชุมของวันนี้
                - link "ไปยังรายการงานวันนี้" [ref=f6e172] [cursor=pointer]:
                  - /url: "#today-plan-heading"
            - navigation "ช่วงเวลาในแผน" [ref=f6e173]:
              - link "ปี" [ref=f6e174] [cursor=pointer]:
                - /url: /plan?view=year&date=2026-10-08
              - link "เดือน" [ref=f6e175] [cursor=pointer]:
                - /url: /plan?view=month&date=2026-10-08
              - link "สัปดาห์" [ref=f6e176] [cursor=pointer]:
                - /url: /plan?view=week&date=2026-10-08
              - link "วัน" [ref=f6e177] [cursor=pointer]:
                - /url: /today
            - group [ref=f6e178]:
              - generic "ดูทั้ง 3 ขั้นตอน" [ref=f6e179] [cursor=pointer]
          - region [ref=f6e180]:
            - generic [ref=f6e184]:
              - heading "ตั้งค่าแผนวันนี้" [level=2] [ref=f6e185]
              - paragraph [ref=f6e186]: เลือกสิ่งที่พาไปข้างหน้า แล้วลงมือทีละอย่าง
            - generic [ref=f6e187]:
              - generic [ref=f6e188]:
                - paragraph [ref=f6e189]: 3 สิ่งสำคัญของวันนี้
                - list [ref=f6e190]:
                  - listitem [ref=f6e191]:
                    - generic [ref=f6e192]:
                      - checkbox "ส่งรายงานทีมวันนี้" [checked] [ref=f6e193]
                      - generic [ref=f6e194] [cursor=pointer]: ส่งรายงานทีมวันนี้
                - paragraph [ref=f6e195]: เลือกแล้ว 1/3 งาน
              - group [ref=f6e196]:
                - 'generic "ปรับเวลาและบันทึกเพิ่มเติม เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม" [ref=f6e197] [cursor=pointer]':
                  - generic [ref=f6e198]: ปรับเวลาและบันทึกเพิ่มเติม
                  - generic [ref=f6e199]: "เวลาที่จัดสรรต่อวัน: 480 นาที · ยังไม่มีบันทึกเพิ่มเติม"
              - button "บันทึกแผน" [ref=f6e200]
          - generic [ref=f6e201]:
            - region [ref=f6e202]:
              - generic [ref=f6e203]:
                - heading "การเงิน" [level=2] [ref=f6e207]
                - link "เปิดการเงิน" [ref=f6e208] [cursor=pointer]:
                  - /url: /finance
              - paragraph [ref=f6e209]: ยังไม่มีเป้าหมายหรือการตั้งค่าการเงินจริงของคุณ
            - region [ref=f6e210]:
              - heading "แนะนำให้ทำต่อ" [level=2] [ref=f6e214]
              - paragraph [ref=f6e215]: คำแนะนำเหล่านี้ยังไม่ใช่ข้อมูลจริงจนกว่าคุณจะเลือกทำ
              - generic [ref=f6e216]:
                - link "จัดช่วงเวลาให้สิ่งที่ต้องทำ" [ref=f6e217] [cursor=pointer]:
                  - /url: /calendar?view=day
                - link "เพิ่มกิจวัตรที่อยากทำจริง" [ref=f6e221] [cursor=pointer]:
                  - /url: /life
                - link "เริ่มตั้งค่าการเงินของคุณ" [ref=f6e225] [cursor=pointer]:
                  - /url: /finance
          - region [ref=f6e229]:
            - generic [ref=f6e230]:
              - heading "โน้ต" [level=2] [ref=f6e233]
              - generic [ref=f6e234]: 1 รายการ
            - generic [ref=f6e235]:
              - generic [ref=f6e236]:
                - paragraph [ref=f6e237]: โน้ตสำหรับวันนี้ 1 รายการ
                - button "เพิ่มโน้ต" [ref=f6e238]
              - list [ref=f6e239]:
                - listitem [ref=f6e240]:
                  - generic [ref=f6e241]:
                    - generic [ref=f6e242]:
                      - paragraph [ref=f6e243]: จดไว้โทรกลับฝ่ายบัญชี
                      - generic [ref=f6e244]: 21:30
                    - group [ref=f6e246]:
                      - generic "เมนูโน้ต จดไว้โทรกลับฝ่ายบัญชี" [ref=f6e247] [cursor=pointer]
    - navigation "เมนูหลัก" [ref=f6e250]:
      - list [ref=f6e251]:
        - listitem [ref=f6e252]:
          - link "วันนี้" [ref=f6e253] [cursor=pointer]:
            - /url: /today
        - listitem [ref=f6e258]:
          - link "แผน" [ref=f6e259] [cursor=pointer]:
            - /url: /plan
        - listitem [ref=f6e264]:
          - button "เปิดเมนูเพิ่ม" [ref=f6e265]
        - listitem [ref=f6e266]:
          - link "วิเคราะห์" [ref=f6e267] [cursor=pointer]:
            - /url: /insights
        - listitem [ref=f6e272]:
          - button "เมนู" [ref=f6e273]:
            - generic [ref=f6e277]: เพิ่มเติม
  - region "การแจ้งเตือน alt+T"
  - alert [ref=f6e278]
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
> 168 |   await schedule.getByRole("button", { name: "จัดช่วงเวลา" }).click();
      |                                                               ^ Error: locator.click: Test timeout of 90000ms exceeded.
  169 |   await expect(page.getByText("จัดช่วงเวลาแล้ว")).toBeVisible();
  170 |   await expect(schedule.locator("ul").getByText(title, { exact: true })).toBeVisible();
  171 | 
  172 |   await page.goto("/calendar?view=day");
  173 |   await expect(page.getByText(title, { exact: true })).toBeVisible();
  174 | }
  175 | 
  176 | async function saveEvidence(page: Page, personaKey: string) {
  177 |   const projectName = test.info().project.name;
  178 |   const directory = join(process.cwd(), "test-results/workflow-personas", projectName);
  179 |   mkdirSync(directory, { recursive: true });
  180 |   await page.screenshot({
  181 |     path: join(directory, `${personaKey}.png`),
  182 |     fullPage: true,
  183 |     scale: "css",
  184 |   });
  185 | }
  186 | 
  187 | test("employee creates a monthly goal, meeting, note, and prioritized task", async ({
  188 |   page,
  189 |   isMobile,
  190 | }) => {
  191 |   await onboardPersona(page, personas.employee);
  192 |   const goal = "Close the monthly team report";
  193 |   await createMonthlyGoal(page, goal, personas.employee.goalDomain);
  194 | 
  195 |   const task = "ส่งรายงานทีมวันนี้";
  196 |   await capture(page, isMobile, task, "งาน");
  197 |   const meetingDate = await createTimedMeeting(page, "ประชุมทีมพรุ่งนี้");
  198 |   await capture(page, isMobile, "จดไว้โทรกลับฝ่ายบัญชี", "โน้ต");
  199 | 
  200 |   await page.goto("/inbox");
  201 |   await expect(
  202 |     page.getByRole("region", { name: "โน้ต" }).getByText("จดไว้โทรกลับฝ่ายบัญชี"),
  203 |   ).toBeVisible();
  204 |   await expect(
  205 |     page.locator("[data-task-id]").filter({ hasText: "จดไว้โทรกลับฝ่ายบัญชี" }),
  206 |   ).toHaveCount(0);
  207 | 
  208 |   await saveTodayPriorityAndSchedule(page, task);
  209 |   await saveEvidence(page, personas.employee.key);
  210 |   await page.reload();
  211 |   await expect(page.getByText(task, { exact: true })).toBeVisible();
  212 |   await page.goto(`/calendar?view=day&date=${meetingDate}`);
  213 |   await expect(page.getByText("ประชุมทีมพรุ่งนี้", { exact: true })).toBeVisible();
  214 | });
  215 | 
  216 | test("seller keeps task, bill, and decimal expense in their canonical views", async ({
  217 |   page,
  218 |   isMobile,
  219 | }) => {
  220 |   await onboardPersona(page, personas.seller);
  221 |   const goal = "Keep shop expenses organized this month";
  222 |   await createMonthlyGoal(page, goal, personas.seller.goalDomain);
  223 | 
  224 |   const task = "เตรียมสินค้าใหม่วันนี้";
  225 |   const bill = "ค่าอินเทอร์เน็ตวันนี้ 699.50 บาท";
  226 |   const expense = "ค่าอาหารวันนี้ 245.75 บาท";
  227 |   await capture(page, isMobile, task, "งาน");
  228 |   await capture(page, isMobile, bill, "บิล");
  229 |   await capture(page, isMobile, expense, "รายจ่าย");
  230 | 
  231 |   await page.goto("/finance");
  232 |   await expect(page.getByText(bill, { exact: true })).toBeVisible();
  233 |   await expect(page.getByText(expense, { exact: true })).toBeVisible();
  234 |   await expect(
  235 |     page.getByRole("region", { name: "สรุปการเงินเดือนนี้" }).getByText("฿245.75", { exact: true }),
  236 |   ).toBeVisible();
  237 |   await page.reload();
  238 |   await expect(page.getByText(bill, { exact: true })).toBeVisible();
  239 |   await expect(page.getByText(expense, { exact: true })).toBeVisible();
  240 | 
  241 |   await saveTodayPriorityAndSchedule(page, task);
  242 |   await saveEvidence(page, personas.seller.key);
  243 |   await page.goto("/inbox");
  244 |   await expect(page.getByText(bill, { exact: true })).toHaveCount(0);
  245 |   await expect(page.locator("[data-task-id]").filter({ hasText: expense })).toHaveCount(0);
  246 | });
  247 | 
  248 | test("student keeps a daily study habit separate from the due task", async ({ page, isMobile }) => {
  249 |   await onboardPersona(page, personas.student);
  250 |   const goal = "Build a steady study routine this month";
  251 |   await createMonthlyGoal(page, goal, personas.student.goalDomain);
  252 | 
  253 |   const habit = "อ่านหนังสือทุกวัน";
  254 |   const task = "ส่งรายงานวิชาชีวะวันนี้";
  255 |   await capture(page, isMobile, habit, "กิจวัตร");
  256 |   await capture(page, isMobile, task, "งาน");
  257 | 
  258 |   await page.goto("/life");
  259 |   await expect(page.getByText(habit, { exact: true })).toBeVisible();
  260 |   await page.reload();
  261 |   await expect(page.getByText(habit, { exact: true })).toBeVisible();
  262 |   await expect(page.locator("[data-task-id]").filter({ hasText: habit })).toHaveCount(0);
  263 | 
  264 |   await saveTodayPriorityAndSchedule(page, task);
  265 |   await saveEvidence(page, personas.student.key);
  266 |   await page.goto("/calendar?view=day");
  267 |   await expect(page.getByText(task, { exact: true })).toBeVisible();
  268 |   await expect(page.getByText(habit, { exact: true })).toHaveCount(0);
```