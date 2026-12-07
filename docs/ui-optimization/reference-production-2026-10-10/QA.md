# QA โค้ดจริง — Reference system, 10 October 2026

นำ UI ที่อนุมัติมาใช้ในแอปจริงที่ `http://localhost:3000` แล้ว ครอบคลุม shell, วันนี้, ปฏิทิน, งาน, กล่องเข้า, แผน, โครงการ, กิจวัตร, การเงิน, วิเคราะห์ และทบทวน เป้าหมายและตั้งค่าใช้ความสามารถเดิมพร้อม visual system ร่วมกัน ไม่คัดลอกข้อมูลจำลองจาก mockup เข้าแอป

## ผลตรวจสุดท้าย

| การตรวจ | ผล |
| --- | --- |
| Unit/regression suite | 137 files / 747 tests ผ่าน; 12 files / 28 tests skipped ตามเงื่อนไขชุดทดสอบเดิม |
| Local Supabase regression | 6 suites / 17 tests ผ่าน โดยใช้ fixture users แยกและ cleanup ของชุดทดสอบ |
| TypeScript | ผ่าน หลังรันแบบลำดับต่อจาก build |
| Production build | ผ่าน Next.js 16.3.4 webpack + Serwist; 35 static pages generated |
| ESLint | 0 errors, 8 warnings เดิมนอกส่วนที่ปรับ; scoped lint ของส่วนที่ปรับไม่มี warnings |
| Diff whitespace | ผ่าน `git diff --check` |
| Responsive/rendering | 128/128 ผ่าน: 16 surfaces × 2 languages × 4 viewports |
| Browser functional cases | 18/18 ผ่าน พร้อม case details |
| Insights | ภาพรวมและอีก 6 แท็บตรวจทั้งไทย/อังกฤษ; ใช้ยอดจริงและระบุช่วงเวลา/หน่วย |

Responsive viewports: 360×800, 390×844, 768×1024, 1440×1000. Browser: connected Codex In-app Browser. Surfaces: Today, Tasks, Inbox, Planner, Goals, Life, Finance, Insights, Review, More, Settings, Projects, Calendar Day/Week/Month และ Calendar Events. แต่ละกรณีตรวจ single main heading, document overflow และ build/application error พร้อม screenshot การตรวจนี้แยกจาก functional cases และไม่ได้หมายถึงคลิกทุกปุ่มในทุก viewport

## Bugs ที่แก้และตรวจซ้ำ

- ปฏิทินเปิด Day โดยค่าเริ่มต้นและใช้แถบควบคุมมุมมอง/วันที่ร่วมกัน ช่องเดือนมีชื่อรายการ ประเภท และจำนวนที่อ่านได้
- Month grid กับรายละเอียดวันเคยนับต่างกันเพราะรวมงานค้างใน sidebar; แก้เป็น selected-date agenda และไม่นับ linked time block ซ้ำกับงาน
- Click-to-capture เปิดร่างที่มีวันที่/เวลาและรายละเอียดทบทวนก่อนบันทึก ใช้ canonical task ID เดิมในการจัดเวลา และใช้ operation ID/snapshot เดิมเมื่อ retry
- Intent banner เคยแสดงระยะเวลาเดิมแม้แก้ในฟอร์ม; แก้ให้ตาม draft ปัจจุบัน เพิ่มหน่วยนาที และซ่อนคำแนะนำระยะเวลาจากประวัติใน fixed-slot capture
- ฟอร์ม capture เคยปิดได้ระหว่างบันทึก; ป้องกัน Close/Escape/outside เฉพาะ calendar capture ที่ pending แล้วคืนการปิดตามปกติเมื่อสิ้นสุด shared dialog callers ใช้ค่า default เดิม
- React key warning จาก capture-slot layer: เพิ่ม keyed Fragment; reload และตรวจต่อไม่พบ error ใหม่
- ข้อความยาวไม่มีช่องว่างใน task review: ปรับ grid ให้หดและตัดบรรทัด ตรวจบน 360px แล้วไม่ล้นและ Back เก็บข้อความครบ
- Habit rename เปลี่ยนเฉพาะ title โดยมี auth/user ownership/schema validation; ประวัติการทำและ target เดิมยังอยู่
- Finance รองรับ selected month อย่างถูกต้อง ทั้งยอด งบ ประวัติ และ draft date; แสดงยอดติดลบตามจริง แทนการ clamp เป็นศูนย์
- ฟอร์มงาน การเงิน กิจวัตร และทบทวนมี review/back พร้อม draft retention และ pending guard ตาม flow ของแต่ละฟอร์ม
- แก้ Sidebar test ที่ใช้ option `exact` ซึ่งไม่อยู่ใน Testing Library API และตรวจเมนูพับ/ขยายตรงกับ content offset 72/230px

## หลักฐานใช้งานจริง

เพิ่ม `QA เพิ่มงานจากช่องเวลา` จากช่อง 09:00 โดยเลือกระยะเวลา 45 นาทีและความสำคัญสูง ได้ช่วง 09:00–09:45 หลัง reload ยังคงอยู่ งานเดียวกันปรากฏใน Tasks, Today, Planner, Calendar และรายงานเวลา 45 นาที ในมุมมองเดือน cell และ agenda นับ 1 รายการ ช่อง 09:00/09:30 ไม่เปิดการสร้างซ้ำ และคลิกงานเดิมเปิดฟอร์มแก้เวลา

ช่อง 23:30 เปิดร่าง 15 นาที มีหน่วยชัดเจน ยกเลิกแล้วไม่มีงานใหม่ ทดสอบ task review/back/cancel, transaction/bill/budget review/back, Finance month switch, habit create/check/uncheck/rename/history persistence, weekly draft isolation, task search list/card parity, goal-kind validation, mobile navigation และ Planner ปี/สัปดาห์/เดือน

ไฟล์หลักฐาน: `responsive-cases.json`, `functional-cases.json`, `insights-cases.json`, `verification-final.json`, `integration-results.json`, `graph-review-final.json`, `SOURCE_FILES.txt` และ `evidence/`

![ปฏิทินเดือนและรายละเอียดวัน](evidence/1440-calendar-month-final.jpg)

## การตรวจที่ต้องรันใหม่ระหว่างทำงาน

Full unit รอบแรกพบสอง test ใหม่อ่าน retry button ก่อน async transition เสร็จ แก้ให้รอ enabled state แล้วรันชุดเต็มผ่าน การทดสอบ DB รอบขนานเจอ timeout 5000ms ภายใต้โหลดในเครื่อง จึงรัน serial และผ่านโดยไม่แก้ assertion/timeout TypeScript รอบพร้อม build เจอ generated `.next/types` ระหว่างถูกสร้างใหม่ จึงรันหลัง build และผ่านโดยไม่เปลี่ยน config

บาง navigation ของ browser harness timeout แต่ตรวจ state ใหม่หรือเปิด tab ใหม่ใน browser เดิมและทดสอบต่อ กรณีที่ยังไม่เสร็จไม่ได้ถูกนับเป็นผ่าน Assertion ของข้อความยาวเริ่มจากนับความยาวด้วยมือผิด แก้ expected value ให้คำนวณจากข้อความที่พิมพ์จริง 138 ตัวอักษร

## ขอบเขตและข้อมูลทดสอบ

- GitNexus final tracked changes: 124 symbols, 138 affected processes, 48 files; risk CRITICAL ได้แจ้งก่อน shared high-impact edits และตรวจ regression ทั้งชุด Helpers ใหม่ที่ยังไม่อยู่ใน graph ตรวจ callers จาก source และ tests เพิ่มเติม
- ไม่มี DB migration, ไม่มี deployment, ไม่มี commit และเก็บ dirty files/QA artifacts ที่มีอยู่เดิมไว้
- Local QA account เหลืองานหนึ่งรายการและกิจวัตรหนึ่งรายการที่ขึ้นต้น QA; ย้อนการ check habit แล้ว ไม่บันทึกข้อมูลการเงินใหม่ในการทดสอบ browser
- Google/Outlook calendar และ LINE ยังไม่ได้ตั้งค่า provider ในเครื่อง ไม่อ้างว่าซิงก์/ส่งข้อความผ่านจริง
- Sales creation ต้องใช้ Seller role ไม่เปลี่ยน role เพื่อทำ browser write; Goals detail ไม่มี fixture ในบัญชีนี้ จึงตรวจ route/form ที่เข้าถึงได้และคง existing test coverage แทนการอ้างว่าตรวจทุก detail state
- Skipped suites, physical devices, hosted auth/providers และ production deployment ยังไม่ถือว่าผ่านจากผล local ชุดนี้
