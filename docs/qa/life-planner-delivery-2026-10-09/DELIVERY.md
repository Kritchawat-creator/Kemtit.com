# Life planner: main application delivery

Started 2026-10-09. User instruction: “งั้นดำเนินการให้เสร็จตามแผนทุกเฟส ทั้งหมด”. This authorizes implementation in the existing main application after review of the prototype and full plan. The earlier prototype-only gate is no longer a reason to stop implementation.

## Scope and baseline

- Main checkout: `/Users/kritchawatpattharawiwatkul/Documents/Kritchawat-Projects/Kemtit.com`.
- Starting HEAD: `c8887b0c4e87f7854c886e01de495dbb4beade8f`.
- Existing dirty authentication, sidebar, feedback/releases, database types, translations, tests and documentation are preserved. No reset, clean or stash.
- Main runtime: `http://localhost:3000`; prototype at port 8767 is design evidence only.
- Source plans: `docs/plans/2026-10-09-life-planning-ux-delivery-plan.md` and `docs/plans/2026-10-09-task-cards-calendar-groups.md`.
- Independently authored Kemtit UI; no copying reference screenshots, assets or text.

## Delivery ledger

| Phase | Required outcome | Implementation | Verification |
| --- | --- | --- | --- |
| 0 | Research, canonical contracts, original five-screen prototype | Delivered | Research and prototype are recorded; physical-device checks and the user pilot remain pending |
| 1 | Today: priorities, quick capture, clear date, next schedule, honest summary | Implemented | Final automated suite/build passed; Chrome date, locale, priority and readback checks recorded below |
| 2A | Persistent task cards, uploads and deterministic first-image cover | Implemented | Local tests/integration passed; first selected photo survived reload; scheduled time read back on the card |
| 2B | Calendar drag/drop and tap/keyboard alternatives; atomic dates/time; concurrency, retries and Undo | Implemented; native drag unverified | Local schedule integration passed; save, persistent Undo, restored time and reload readback passed in Chrome; native drag still needs verification |
| 2C | Persistent one-level groups with safe create/move/rename/dissolve and Undo | Implemented | Local group integration and browser create/rename/reload, member-removal, Undo and explicit-dissolve checks passed; card-to-card drag remains unverified |
| 2D | Responsive, access, localization, save/readback and usability | Implemented; acceptance partial | Automated suite, lint/build, responsive viewport checks and dialog focus checks passed; physical device and user-pilot checks remain pending |
| 3 | Optional three-step goal wizard, review/carry-over; truthful habit history and starter-pack evaluation | Implemented | Goal creation, habit history, review carry-over and edited starter-pack creation/readback were exercised; local integration passed. The user pilot remains pending |
| 4 | Dedicated daily/weekly print and Save as PDF | Implemented | Final Thai and English weekly PDFs were regenerated, read back and visually inspected; English daily PDF was also inspected |

## Current final-check snapshot — 10 October

Latest reported automated checks from the root task:

- `pnpm test`: **118 test files, 659 passed; 11 integration files and 23 tests skipped**.
- `pnpm lint`: **0 errors, 10 warnings**.
- `pnpm build`: **exit 0** on the second run after Undo and print fixes.
- Local Supabase integration: **7 files / 16 broad cases passed**.
- Final GitNexus change scan: **254 changed symbols, 69 files, 133 affected processes, CRITICAL checkout-wide risk**; the report had no `partial` or `truncated` flag. This includes unrelated dirty work and is not a risk classification of this feature alone.

The earlier 114-file run with one catalog-language failure is a historical checkpoint and is superseded by the final 118-file run above. The warnings are reported without being characterized as either new or pre-existing here.

Latest connected-Chrome checks after the user unlocked the Mac:

- The Schedule dialog focused its date control on open and restored focus after Escape.
- Exercise scheduled for 9 October, 09:00–09:30 saved successfully; its TaskCardBoard readback showed the same date and exact time range. Reading showed 9 October, 10:00–10:30, with two photos.
- The post-save Undo button remained available after more than eight seconds. Clicking it restored Exercise to 08:00–08:30; reloading preserved the restored time. This verifies persistent inline recovery.
- Created the two-member `QA Daily routine` group, renamed it `QA Morning routine` in the accessible dialog, and confirmed the group, times and photos after reload. Removing one member dissolved the group at the two-member minimum; Undo restored `QA Morning routine` with both members, times and photos. Explicit dissolve then succeeded with all cards preserved. Evidence: `evidence/task-cards-final-desktop.png`.
- The Today checkbox update completed the weekly plan; `1/4` persisted after reload.
- Review carry-over with a long task title showed the selected task and 11 October destination; confirmation and TaskCardBoard readback on 11 October succeeded.
- Final English weekly Save as PDF: [`evidence/weekly-en-final-2026-10-09.pdf`](evidence/weekly-en-final-2026-10-09.pdf), two pages. Both rendered pages were inspected cleanly; all seven date headings were present, Thursday stayed together on page two, and the task's planned date was shown correctly rather than as overdue.
- Final Thai weekly Save as PDF: [`evidence/weekly-th-final-2026-10-09.pdf`](evidence/weekly-th-final-2026-10-09.pdf), two pages. Text was extracted and both rendered pages were visually inspected: readable Thai labels, all seven days, Buddhist-calendar dates and clean page breaks. The English daily PDF was inspected earlier; a separate final Thai daily export was not executed.
- Settled Chrome widths 390px and 768px had no horizontal overflow. At 360px, the calendar sheet stayed within the viewport (left/right 0–360, top 210, bottom 800). Evidence: `evidence/calendar-sheet-final-360.png`.
- Initial native mouse drag attempts returned `noWindowsAvailable` despite successful screenshot, accessibility-tree, refresh and raise operations. Later attempts with the cards scrolled into view executed but did not produce a group; a coordinate-scale attempt selected page text. Native pointer targeting/dwell could not be established reliably. This does not verify product drag behavior; mouse/touch drag remains unverified. Alternative group controls and calendar scheduling were verified separately.
- Final Thai card screenshot: `evidence/task-cards-final-th-desktop.png`. The main app remains open in the connected Chrome session; the duplicate QA calendar tab was closed.
- Starter-pack browser acceptance: opened the optional Life preview, chose the personal-life example, edited both Thai titles, inspected the step-three summary, confirmed creation, then reloaded. Goal `377ebf2b-11fb-4a0a-a171-9b68523e517d` retained one linked task planned for 17 October. Evidence: `evidence/starter-pack-final-th.png`. This was in the local QA account.
- Actual Chrome 200% zoom (native View menu, device pixel ratio 4) was checked on goal detail and TaskCardBoard. Viewport and document scroll width both measured 760px; card content and controls remained readable when scrolled with the keyboard. Evidence: `evidence/task-cards-200-percent.png` and `evidence/task-cards-200-percent-scrolled.png`. Restored Actual Size afterward (device pixel ratio 2, width 1521px). This is a scoped zoom check, not a whole-application accessibility audit.
- Physical phone/iPad checks, native drag-and-drop and the five-person usability pilot remain pending. The implementation is delivered, but these acceptance gates are not claimed complete. No production deployment was performed.

### Core plan acceptance mapping (F1–F7)

| Criterion | Current result | Evidence and remaining work |
| --- | --- | --- |
| F1 — Short task creation with one canonical Task ID | Implemented; automated and browser evidence recorded | Main-app creation/readback and final automated suite passed. |
| F2 — Drag a task into the calendar with preview | Implemented; drag unverified | Schedule dialog and exact save/readback were exercised; two drag attempts were blocked by `noWindowsAvailable`. Do not count drag as passed. |
| F3 — Card date/time follows the actual schedule; deadline stays separate | Implemented; save/Undo/readback passed | Card time and exact date matched the saved block; Undo restored 08:00–08:30 and persisted after reload. Component tests cover timed, date-only and recurring multi-block displays. |
| F4 — First successful image is cover; title remains visible | Implemented and browser-verified | First selected successful photo remained the cover after reload; two-photo Reading card was exercised. |
| F5 — Phone, tablet/iPad and desktop; touch, mouse, keyboard and tap alternatives | Implemented; partly verified | Responsive widths, calendar sheet bounds and dialog focus behavior were checked. Physical device input and native drag remain unverified. |
| F6 — Create, rename, add/remove, dissolve and Undo card groups | Implemented; partly verified | Local integration and browser create/rename/reload/removal/Undo/dissolve passed with task records preserved; live card-to-card drag remains unverified. |
| F7 — Research and usability improvement | Research/prototype delivered; pilot pending | No user pilot has run. Do not claim the experience is easier until the pilot is completed and recorded. |

The separate scenario checklist in [ACCEPTANCE.md](ACCEPTANCE.md) remains the execution record for individual routes, retries, conflicts, carry-over confirmation, PDF artifacts and device/input combinations. In particular, do not infer F2 drag, F5 physical-device support, or F7 usability from automated tests or viewport emulation.

## Historical checkpoints

The following incremental logs are preserved for audit trail. Their “pending”, “in progress” and failure notes describe the state at the time of each check; use the current snapshot and acceptance mapping above for present status. The earlier catalog failure is explicitly superseded by the final test run.

### Verification contract

Only executed checks are recorded as passed. A layout at an emulated iPad width does not establish physical iPad touch/Pencil behavior. An automated walkthrough does not establish a five-person usability pilot. Local migrations and local Google Chrome do not establish hosted OAuth, production deployment or provider readiness.

Priority cases: same task identity after moving; deadline unchanged; occurrence identity preserved; first selected successful image remains cover; no half-applied group/schedule mutation; stale Undo cannot overwrite a newer edit; failed or uncertain saves retain recoverable input and retry identity; TH/EN labels remain consistent; no sample data is inserted into real user records.

### Executed baseline checks

- `pnpm exec vitest run src/core/planning src/core/tasks src/components/planning src/components/domain/TaskForm.test.tsx src/core/goals src/core/reviews`: 17 files, 114 tests passed before feature integration.
- Local migration list matches all repository migrations through `20261004120000`; no reset performed.
- Google Chrome at localhost:3000: existing test account starts with no tasks; created three clearly named `QA ชีวิต — …` tasks through Today, confirmed resulting 0/3 summary after reload. These are test-account records, not production fixtures.
- Enabled `NEXT_PUBLIC_FLAG_UPLOADS=1` only in local `.env.local`, preserving other values; reloaded main app and confirmed upload controls appeared.
- The extension file chooser could not attach while its file-URL permission was disabled. Later native Chrome file-picker verification succeeded without changing browser permissions; see the card evidence below.
- Baseline screenshot: `evidence/today-before.png`.

### Incremental browser evidence — initial slice

These checks cover the first implemented slice, not final integrated acceptance.

- Today: main-app layout rendered in connected Google Chrome at 1440×900 and 360×800. Settled mobile DOM width and scroll width were both 360px. Evidence: `evidence/today-main-desktop.png`, `evidence/today-main-360.png`.
- Date navigation: moved from 9 to 10 October 2026; URL and date input persisted after reload. Daily/weekly print links retained the selected date and scope, and returning from print retained the date.
- Locale switch: English Today and daily print labels rendered in English; user-created Thai task titles remained unchanged.
- Chrome weekly Save as PDF: exported `evidence/weekly-th-2026-10-09.pdf` (2 pages). All seven date headings and three QA task titles were extracted from the saved PDF. Thai characters render legibly. The first rendering contains a tiny clipped fragment at the bottom of page 1; print CSS review is ongoing. Preview: `evidence/weekly-print-preview.png`; rendered pages: `evidence/weekly-th-page-1.png`, `evidence/weekly-th-page-2.png`.
- Chrome daily English print preview contains one page and all three task titles. Exported `evidence/daily-en-2026-10-09.pdf`; final artifact/layout checks remain pending.
- Calling `window.print()` blocks the extension input response while the native Print window is open. A tool timeout alone was not a product failure: the native accessibility tree confirmed a loaded PDF, and Save completed through the native dialog.
- Saved English daily PDF was read back with pypdf and rendered with pypdfium2: one page, all three task titles, readable English labels and Thai user text. Render: `evidence/daily-en-2026-10-09.png`.
- Goal wizard English: whitespace-only title produces an inline required error and moves focus to the field; step headings receive focus; Back preserves title and first-task text; review accurately lists one goal and one task. Settled 360px layout has no document overflow. `evidence/wizard-review-360.png`. Final creation not yet tested; migrations still under review.
- Life: created test-account habit `QA Life — Walk for 20 minutes`; history shows pre-creation dates separately from today's no-record state. After toggling completion, today's cell changes to “Completion recorded” and persists after reload. Found untranslated `life.habitHistory.range` and mobile discoverability issue; sent both for repair.
- Review: selecting one task reveals a carry-over preview with its title and destination 2026-10-11, explicitly keeping the deadline. Did not confirm carry-over in this check. Saved three labelled QA review notes; `Next focus` persists after reload. `evidence/weekly-review-en.png`, `evidence/weekly-review-768.png` (768px document width matches viewport).

Acceptance scenarios and the still-unexecuted human/device protocol are in [ACCEPTANCE.md](ACCEPTANCE.md).

### Local persistence integration — initial migration slice

- Applied additive local migrations `20261009170000`, `20261009171000`, and `20261009172000` successfully. No database reset. These files are now frozen; SQL corrections require a later migration.
- `V2_INTEGRATION=1 node --env-file=.env.local node_modules/vitest/vitest.mjs run src/integration/goal-wizard.integration.test.ts src/integration/daily-plan-priority.integration.test.ts`: 2 files / 2 tests passed against local Supabase. The first sandboxed attempt could not reach localhost; the approved local-network rerun passed.
- Wizard integration verifies concurrent same-request replay, changed-payload conflict, owner isolation, anonymous/direct-ledger write denial, one canonical USER goal with one USER task, and invalid period-anchor rejection.
- Priority integration verifies apply/Undo/replay while retaining the existing daily budget and notes. It is not yet complete coverage of every acceptance scenario.
- Main Chrome wizard created `QA Life — Read and reflect every week` with one linked task planned for 16 October 2026. Goal and linked task persist after reload. Evidence: `evidence/wizard-created-goal.png`.
- Life history locale range and weekly target are corrected. At 360px after hydration, history starts at its latest edge (1397px of 1397px horizontal scroll), and document width equals 360px. Evidence: `evidence/life-history-360.png`.

### Integrated checks, 9 October evening — historical checkpoint

- Expanded local integration run: `daily-plan-priority.integration.test.ts` and `task-cards.integration.test.ts`, **2 files / 5 tests passed**. Isolated fixture accounts are cleaned up by the suites. Priority authorization, CAS and stale Undo checks are included.
- Focused feature suite: **28 files / 144 tests passed** before the final calendar slice.
- Whole-project unit/component run: **114 files / 624 tests passed**, one catalog-language test failed on three new string/token paths. Eleven integration files were skipped in this non-integration run. The catalog failure is being corrected; this is not recorded as a clean final suite.
- Native Chrome uploaded two existing Kemtit-owned icon files to the QA reading card. Both loaded at 512px natural width. The first selected image is the card cover and remains the cover after reload. No reference-image asset was used. Evidence: `evidence/task-card-two-photos-360.png`.
- Created `QA Daily routine` from two selected existing tasks, verified both members, then used Undo. Five tasks were again ungrouped and the reading card retained both photos. Mouse/touch drag and remaining group operations still need final live checks.
- Today priority reorder persisted after reload; a second move followed by Undo restored the previous order. A checkbox inversion found during QA was fixed and awaits live recheck.
- English weekly PDF with a long bilingual task title was saved and rendered: two pages, readable wrapped title and grayscale content. An empty Thursday section split across pages; the print stylesheet is being corrected. Evidence: `evidence/weekly-en-long-2026-10-09.pdf` and matching page PNGs.
- Native browser QA paused when macOS locked. The user was asked to unlock; no browser security/permission setting was changed. Code, database and automated test work continued independently.
- `supabase db lint --local` completed with warnings: three pre-existing external-calendar/rescue warnings and one unused variable in `mutate_task_card_group_atomic`. No new SQL error was reported. Scheduling migration `20261009173000` was not applied at this point.

### Graph review — earlier index checkpoint

- Reindexed with `node .gitnexus/run.cjs analyze --index-only`: 10,916 nodes, 28,304 edges, 790 flows. Flow enumeration reported truncation and unresolved property sites; absence of a flow is not evidence of no impact.
- `detect_changes(scope: all)` returned 233 changed symbols, 63 changed files, 116 affected processes, **CRITICAL** checkout-wide risk. The response has no `partial`/`truncated` flag. This includes pre-existing authentication and other dirty work and is not a risk classification solely for the planner patch.
- Named-symbol impact checks and source confirmation remain the basis for scoped changes. No commit or deployment has been made.

### Follow-up checks — chronological log

- Catalog-only suite passed **8/8** after the three string/token corrections. Exact-path allowances retain technical `Escape` and `PDF`; Thai count copy avoids unnecessary English ICU words.
- Local regression integration: planning, legacy linked-task rescheduling, photo attachment and goal wizard passed **4 files / 4 broad cases** at 23:35. This is separate from the five priority/card cases above.
- Main Plan readback after fixing selected-date propagation: the October overview goal link returns to `view=month&date=2026-10-09&scope=all`, instead of changing the selected day to the month anchor. The next action reads “Planned for 16 Oct”, distinct from a deadline. Desktop document width and scroll width are both 1440px. Evidence: `evidence/plan-main-desktop.png`.
- Read-only Chrome navigation and DOM inspection continue while macOS is locked. Native input, drag, file picker and final Print checks remain unavailable until unlock.
- Applied `20261009173000_task_card_schedule_atomic.sql` locally with exit 0. It is frozen; subsequent SQL corrections must use a follow-up migration. Schema lint reports an unused `v_item` warning in this function, with no SQL error.
- Independent local schedule integration passed **7/7**. Cases cover inbox promotion and status-restoring Undo, rejection of completed tasks/inconsistent occurrence timestamps, timed and all-day blocking events, overnight no-write rejection, Undo conflicting with a new event, task/block CAS, retries, overlap and immutable recurring occurrence identity. The first run exposed a test assertion comparing equivalent timestamp string formats; it was changed to compare instants, and all seven then passed. No migration change was needed.
- The scheduling UI follows the existing same-Bangkok-day boundary. Overnight moves must be rejected explicitly without shortening the original duration.
- Main goal detail's two return links preserve the October 9 month context. Year overview at 360px includes the month goal and carries the selected October 9 date into its return URL; no document overflow. Evidence: `evidence/plan-year-360.png`.
