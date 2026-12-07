# แผนแก้บั๊กที่ค้างจาก Full QA — 12 ตุลาคม 2026

> **สถานะ 2026-10-12:** แก้ทั้ง Auth deletion และ Finance no-JS ในโค้ดจริงแล้ว และผ่านการทดสอบ local ดู [รายงานผล](../qa/bugfix-2026-10-12/QA.md) รายละเอียดด้านล่างเป็นแผนและหลักฐานก่อนแก้; ยังไม่มี hosted migration/deploy

สถานะ: วิเคราะห์และวางแผนแล้ว ยังไม่ได้แก้ application code หรือใช้ migration ในรอบนี้

## ขอบเขตและผลที่ยืนยันแล้ว

อ้างอิง `docs/qa/full-system-2026-10-11/QA.md` และหลักฐานรายเคส ผล QA ก่อนหน้านี้คือ browser ผ่าน 180 เคส ข้ามตามเงื่อนไข 59 และข้อจำกัด no-JavaScript 1 เคส ผลเหล่านี้ไม่ใช่ผลทดสอบของแพตช์ในแผนนี้

| ลำดับ | ปัญหา | ความสำคัญ | สถานะหลักฐาน |
| --- | --- | --- | --- |
| 1 | Auth Admin API ลบบัญชีที่มีบันทึกยอดเป้าหมายไม่สำเร็จ | P1 สำหรับความถูกต้องของงานดูแลบัญชี | ยืนยัน HTTP 500 / SQLSTATE 42501; ระบุ trigger ที่น่าจะเป็นต้นเหตุได้ ต้องทำ controlled reproduction เพื่อยืนยันความสัมพันธ์โดยตรง |
| 2 | Finance เมื่อปิด JavaScript แสดงเพียง shell/loading และใช้ฟอร์มเลือกเดือนไม่ได้ | P2 สำหรับ fallback ที่มีอยู่แล้ว | ยืนยันจาก optimized-build baseline, E2E และโครงสร้าง loading/Suspense |
| ปิดแล้ว | ร่างหายเมื่อเปลี่ยนขนาดหน้าจอ; ปุ่ม Today ถูกเมนูมือถือบัง | ไม่เปิดแก้ซ้ำ | โค้ดและ regression ผ่านแล้ว เก็บไว้ในชุดทวนท้ายงาน |

ความสำคัญข้างต้นเป็นการจัดลำดับจากผลกระทบที่พบใน local; ยังไม่ยืนยันว่าปัญหา API เกิดบน hosted environment

## 1. Auth Admin API deletion

### สิ่งที่พบเพิ่มเติม

- Auth log ของทั้ง 4 fixture มีข้อความตรงกัน: `ERROR: permission denied for schema public (SQLSTATE 42501)` และสถานะ 500 หลักฐานที่คัดเฉพาะรหัส fixture อยู่ที่ `docs/qa/full-system-2026-10-11/bug-analysis-auth-errors.json`
- ทั้ง 4 บัญชีมาจากเคส V2 Finance ที่สร้าง metric goal และ contribution ใน `goal_entries`
- `supabase_auth_admin` ใน local ไม่มี `USAGE` บน schema `public`
- `public.goal_entries_sync_goal()` เป็น SECURITY INVOKER และรันหลัง INSERT/UPDATE/DELETE โดยอ่าน `public.goal_entries` และอัปเดต `public.goals`
- Foreign keys ของ goal entries ลบตาม `auth.users` และ `goals` แบบ cascade จึงมีเส้นทางที่การลบบัญชีเรียก trigger ดังกล่าวด้วยสิทธิ์ของ Auth role
- trigger ลบ item registry ของ goals เป็น SECURITY DEFINER อยู่แล้ว จึงไม่ควรเหมารวมว่า trigger ทุกตัวเสีย

กลไกที่เป็นไปได้สูง: Auth API → ลบ auth user → cascade goal entries → aggregate trigger ใช้สิทธิ์ Auth role → ไม่มีสิทธิ์ schema public → transaction rollback และ API 500

ยังไม่ได้สร้าง fixture ใหม่เพื่อแยกตัวแปรในรอบวิเคราะห์นี้ จึงยังไม่เรียก exact-trigger causality ว่าพิสูจน์ครบแล้ว ปัญหาอาจกระทบ metric goal ในหมวดอื่นด้วย เพราะ trigger ใช้ร่วมกัน ไม่จำกัดเฉพาะ Finance

### ขั้นตอนแก้

1. เพิ่ม integration regression ตามรูปแบบใน `src/integration/` โดยใช้บัญชี local ที่สร้างเพื่อเคสนี้เท่านั้น เปรียบเทียบ (ก) ไม่มี goal (ข) metric goal ไม่มี entry (ค) metric goal มี entry รวมถึงมากกว่าหนึ่ง entry เรียก `auth.admin.deleteUser()` จริงและตรวจสถานะ/SQLSTATE
2. ก่อนแก้ ให้ยืนยันว่ากรณีมี entry ทำให้เกิด error เดิม และกรณีควบคุมไม่เกิด ห้ามใช้ direct SQL deletion เป็น pass condition ของ regression
3. ถ้ายืนยัน trigger นี้ ให้เพิ่ม migration ใหม่ที่ปรับเฉพาะ aggregate trigger ให้ทำงานด้วยสิทธิ์เจ้าของฟังก์ชันอย่างจำกัด: SECURITY DEFINER, fixed safe search_path, อ้าง schema ชัดเจน และผูกทั้ง goal_id กับ user_id จากแถว OLD/NEW ตรวจ owner และ EXECUTE grants ตามรูปแบบความปลอดภัยของโครงการ
4. คงสูตรยอดเดิม `greatest(0, sum(amount))` และพฤติกรรม INSERT/UPDATE/DELETE ของเจ้าของข้อมูล เมื่อ parent goal หายระหว่าง cascade ให้จบได้โดยไม่สร้างหรือกู้ข้อมูลกลับมา
5. ไม่ให้สิทธิ์กว้างบน public tables แก่ Auth role, ไม่ปิด RLS, ไม่ข้าม ownership checks, ไม่แก้ migration เก่า และไม่ใช้ SQL fallback เป็นวิธีทำงานปกติของ Auth API
6. หาก regression ชี้ไปที่ trigger อื่น ให้ปรับ diagnosis และขอบเขต migration ก่อนลงมือ ไม่แก้ permission แบบครอบจักรวาล

ไฟล์ที่จะเกี่ยวข้อง: migration ใหม่ใน `supabase/migrations/` และ integration spec ใหม่ใน `src/integration/` ชื่อจริงให้กำหนดเมื่อเริ่ม implementation; `e2e/helpers.ts` เปลี่ยนเฉพาะหากต้องทำให้การ cleanup รายงาน error ได้ชัดขึ้น โดยไม่กลบ API failure

### เกณฑ์ผ่าน

- Auth API ลบ fixture ที่มี goal/contribution ได้โดยไม่พึ่ง SQL fallback; auth row และข้อมูลลูกที่ต้อง cascade หายครบ
- insert/update/delete contribution ปกติยังให้ยอดถูกต้อง รวมกรณีผลรวมติดลบที่ต้องได้ศูนย์
- ลบ parent goal และลบบัญชีที่มีหลาย goals/entries ได้ ไม่มีข้อมูลกำพร้า
- บัญชี A อ่าน/แก้/ลบข้อมูลของ B ไม่ได้ และข้อมูลของ B ไม่เปลี่ยนหลังลบ A; anonymous request ถูกปฏิเสธ
- ไม่มีการเพิ่มสิทธิ์ตารางแบบกว้าง; อ่าน effective function privileges หลัง migration ตรวจยืนยัน
- ใช้ migration กับ local แบบไม่ reset database และตรวจข้อมูลเดิมยังอยู่ครบ

ความเสี่ยง: การยกระดับสิทธิ์ใน database function ต้องตรวจ security boundary และ nested triggers เป็นพิเศษ การย้อนกลับต้องเป็น forward corrective migration ที่คืน definition/grants เดิม และต้องยอมรับว่าจะทำให้บั๊กเดิมกลับมา ห้ามคืนข้อมูลด้วยการสร้างบัญชีทดแทนรหัสใหม่

## 2. Finance no-JavaScript fallback

### สาเหตุ

- `src/app/(app)/finance/page.tsx` เป็น async Server Component ที่รอข้อมูลก่อนสร้างเนื้อหา และมี `<noscript><form method="get" action="/finance">` อยู่ใน page เดียวกัน
- `src/app/(app)/loading.tsx` ครอบ page และ descendants ในกลุ่ม app ด้วย Suspense อัตโนมัติ จึงครอบฟอร์มสำรองด้วย
- คู่มือ Next.js ที่ติดตั้งใน repo (`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/loading.md` และ `01-app/02-guides/streaming.md`) ระบุว่าเนื้อหา streamed boundary ถูกสลับเข้า DOM ด้วย inline script การย้ายฟอร์มภายใน boundary เดิมหรือเพิ่ม noscript อีกชั้นจึงไม่แก้ต้นเหตุ
- หลักฐาน `docs/qa/global-consistency-2026-10-11/nojs-baseline-result.json` พบ finance heading/month input เมื่อเปิด JS และไม่พบเมื่อปิด JS; E2E ปัจจุบันบันทึกไว้เป็น expected failure

### แนวทางที่แนะนำ

1. ใช้ optimized build ทำ failing regression สำหรับ authenticated session เมื่อ `javaScriptEnabled: false` ตรวจ heading, ฟอร์มเดือน และข้อมูลเดือน ไม่ตรวจเพียง HTML string ว่ามี noscript
2. ทดลองแยก Finance ออกจาก ancestor loading boundary โดยยังใช้ AppLayout และ auth/onboarding gates เดิม แนวทางแรกคือย้าย loading UI เป็น shared component และวาง loading boundaries ระดับ route/segment ให้หน้าที่เคยใช้ ส่วน Finance ส่งเนื้อหาอ่านข้อมูลและ GET form แบบรอให้พร้อม โดยไม่ครอบด้วย ancestor Suspense ที่ต้องใช้ script
3. ยืนยัน prototype การจัด boundary ใน snapshot ก่อนย้ายไฟล์จริง เพราะ AppLayout ยังมี Suspense สำหรับ QuickAddHost เป็น sibling ซึ่งต้องแยกผลทดสอบจาก boundary ของ page และ Next อาจมีการ suspend เพิ่มเติม
4. คง URL `/finance?month=YYYY-MM`, ฟอร์ม GET, locale และ query fields เดิมไว้ หน้าอื่นยังมี loading UI; ไม่ตัด shared loading ทิ้งทั้งแอปโดยไม่มีตัวแทน
5. วัดผลต่อเวลาตอบกลับและ loading behavior เนื่องจาก Finance จะรอ server data ก่อนแสดงเนื้อหาหลัก ใช้ข้อมูลชุดเดียวกันเปรียบเทียบก่อน/หลัง เก็บค่าที่วัดจริง ไม่อ้างว่าประสิทธิภาพเท่าเดิมโดยยังไม่วัด
6. คง interactive month picker เมื่อเปิด JS และไม่สัญญาว่าฟอร์มเขียนข้อมูลทุกชนิดจะใช้ได้เมื่อปิด JS ขอบเขตนี้คืออ่าน Finance และเลือกเดือนด้วย GET สำหรับ session ที่ login แล้ว
7. เปลี่ยนเคสใน `e2e/global-presentation-finance.spec.ts` เป็น regression ปกติและนำ expected-failure annotation ออกเมื่อพฤติกรรมจริงผ่านครบ

ไฟล์ที่จะเกี่ยวข้อง: `src/app/(app)/loading.tsx`, boundaries ระดับ route ที่ต้องคง loading เดิม, `src/app/(app)/finance/page.tsx`, shared loading component ที่สกัดจาก implementation เดิม และ `e2e/global-presentation-finance.spec.ts` หากทางเลือกนี้ทำให้ต้องเปลี่ยน route tree มากเกินไป ต้องประเมิน route grouping เทียบกันก่อนเลือก ไม่เพิ่ม endpoint หรือ HTML renderer ชุดที่สองโดยอัตโนมัติ

### เกณฑ์ผ่าน

- ปิด JS: heading/summary/month form แสดงจริง เลือกเดือนแล้ว submit GET ได้ URL และข้อมูลเดือนถูกต้อง และ reload แล้วยังคงเดือนที่เลือก
- ทดสอบ TH/EN, มือถือ 320/360/390 และ desktop; ไม่มี horizontal overflow และชื่อควบคุมอ่านได้
- เดือนผิดรูปแบบ/ไม่มีค่า/ขอบเขตปีได้ผลตาม `financeMonthWindow` เดิม; query fields ที่ต้องเก็บยังอยู่
- เปิด JS: month picker, เดือนก่อนหน้า/ถัดไป, พ.ศ./ค.ศ., review/confirmation และ persistence ของ Finance ยังผ่าน
- ไม่มี session ให้ไป login; onboarding ไม่ครบให้ไปหน้าที่กำหนด ไม่เปิดเผย Finance ของผู้ใช้อื่นหรือ cache ข้อมูลข้ามบัญชี
- ตรวจ loading และการนำทางของ Today, Planner, Calendar, Tasks, Goals, Settings และเส้นทางที่ปรับ boundary ทุกแห่ง

ความเสี่ยง: shared loading มีผลต่อทุก route ใต้ `(app)` และการเปลี่ยน boundary อาจทำให้ TTFB สูงขึ้น ต้องจำกัด diff และวัดจริง Rollback ให้คืนเฉพาะ patch การจัด boundary/GET fallback พร้อมคืน expected-failure record ตามสถานะจริง ไม่ลบหลักฐานเดิม

## ลำดับส่งมอบและการทดสอบ

1. Batch A: สร้าง failing integration สำหรับ Auth deletion → migration จำกัดขอบเขต → positive/negative authorization tests → regression Finance/metric goals → ยืนยัน cleanup ผ่าน API
2. Batch B: ทำ no-JS reproduction → ทดลอง boundary → ปรับ rendering → TH/EN, JS on/off, month navigation และ loading regression
3. Batch C: TypeScript/lint/unit/local integration/build และ Chrome matrix ที่เกี่ยวข้อง; ทวน shared dialog draft, Today mobile CTA, review/confirmation และ persistence ที่เคยแก้แล้ว
4. หากแตะ shared loading ให้สำรวจครบ 30 route × 2 locale × 4 width อีกครั้ง เพราะขอบเขตกระทบกว้างกว่าหน้า Finance พร้อมบันทึกแยก inventory กับ clicked actions
5. อัปเดตรายงานเดิมด้วยผลใหม่และหลักฐาน โดยไม่ลบประวัติ failed/expected-failed runs; ค่อยปิดบั๊กเมื่อ criteria ผ่านจริง
6. หากมีการ commit ภายหลัง ให้แยก database bug กับ rendering bug และรัน GitNexus detect_changes ก่อน commit ตาม AGENTS.md; deployment/hosted validation เป็นอีกขั้น

## สิ่งที่ไม่จัดเป็นบั๊กแอปในรอบนี้

- ข้อความ validation/file picker จาก Chrome ใช้ภาษาของ browser: บันทึกเป็นข้อจำกัด native UI; ไม่เพิ่ม custom validation ทั้งแอปโดยไม่มี requirement
- Extension ไม่ให้เลือกไฟล์: เป็นสิทธิ์ของเครื่องมือทดสอบ; installed-Chrome upload E2E ผ่านแล้ว
- Hosted OAuth, LINE, physical devices, other engines และ 200% zoom: เป็นช่องว่าง coverage ที่ต้องตรวจเมื่อทำ release QA ไม่ใช่หลักฐานว่าฟังก์ชันเสีย

## Graph และขอบเขตการวิเคราะห์

Repository/worktree: `/Users/kritchawatpattharawiwatkul/Documents/Kritchawat-Projects/Kemtit.com`; HEAD `960d486a8ef55a849ff80b2a81bb96a447dd5bde`. Refresh GitNexus index สำเร็จในรอบนี้ (13,538 nodes / 35,385 edges) แต่ตัวสร้าง processes รายงานการตัดทอนตาม budget จึงไม่ถือว่าไม่พบ flow เท่ากับไม่มีผลกระทบ

`FinancePage`, shared `loading.tsx` และ SQL trigger ได้ impact UNKNOWN/ไม่พบ symbol; อ่าน route convention, migrations และ live pg_proc/pg_trigger เพื่อยืนยันเส้นทางเพิ่มเติมแล้ว หลักฐานอยู่ที่ `docs/qa/full-system-2026-10-11/bug-analysis-impact.json` และ `bug-analysis-db-trigger.json`. ยังต้องทำ impact ซ้ำก่อน implementation แต่ละ batch ไม่ใช้ UNKNOWN เป็นการอนุมัติความเสี่ยงต่ำ

รอบนี้ทำเฉพาะวิเคราะห์ อ่าน local logs/database metadata และบันทึกแผน ไม่มี application patch, schema/permission migration, การสร้าง/ลบบัญชีใหม่, commit หรือ deploy
