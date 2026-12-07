# Mockup verification — 10 October 2026

Scope: the isolated reference-system preview and the previously requested removal of the Tasks navigation badge. This is local verification, not production release approval.

## Checks run

| Check | Result |
| --- | --- |
| `node --check` on all five mockup modules | Passed |
| ESLint with `--max-warnings 0` on the mockup modules | Passed |
| `node --test docs/ui-optimization/mockups/reference-system-2026-10-10/dashboard-calendar.test.mjs` | Four tests passed: draft without mutation, invalid input, canonical task/block projection, default/reset/migration |
| `pnpm exec vitest run src/components/layout/Sidebar.test.tsx` | 20 tests passed |
| ESLint with `--max-warnings 0` on Sidebar and its tests | Passed |
| `git diff --check` | Passed |
| GitNexus `detect-changes --scope all --repo .` | Two tracked files, three changed symbols, one affected AppShell flow, medium risk |

The new mockup modules are unindexed. Scoped upstream impact returned **UNKNOWN**, not a low-risk verdict. Source inspection confirmed their imports and handlers are confined to this package. The graph change report covers the tracked Sidebar change; it does not establish graph coverage of the new mockup files. No commit was made.

## Browser verification

Used the **Codex In-app Browser** with real clicks, field entry, confirmation, cancellation and reload. The versioned sample was restored after mutation checks.

| Workflow | Observed result |
| --- | --- |
| Today completion | Completion changed from 1/4 to 2/4; the completed priority remained visible, its schedule status updated, and reload retained the result |
| Task projections | The same completed sample task appeared in the completed-task filter |
| Task capture | Review cancellation created no task; project/goal capture retained both links and added one task to the project |
| Task search | Typing a matching query showed one row; a missing query showed zero rows and the named empty state |
| Overdue task filter | Showed the one task whose deadline was Oct 9 |
| Inbox scheduling | Review displayed the change from unplanned to Oct 10; confirmation removed the item from Inbox while its Oct 11 deadline remained visible in Tasks |
| Calendar | Month/week/day rendered with one main heading; selecting Oct 12 showed the phone bill and its amount |
| Calendar Day default | Reload migrated the prior preview to active Day without losing records; reset also opened Day |
| Calendar slot capture | Clicking 10:30 prefilled Oct 10 and 10:30, with deadline empty; confirmation added one grid entry and changed the day count from six to seven; reload retained it |
| Calendar cancellation and keyboard | Cancelled review left seven items; Enter on the 12:30 slot opened the same capture flow with 12:30 prefilled |
| Calendar existing entries and other dates | Clicking an existing grid entry opened no creation dialog; clicking an empty Oct 12 slot prefilled Oct 12; the all-day section retained the phone bill and ฿599 amount |
| Independent view preferences | Switching Planner to Year and returning to Calendar retained active Day |
| Planner | Week/month/year rendered with their respective period headings |
| Projects | List and board toggled without duplicate visible tasks; adding a linked task changed the project count from three to four |
| Goals | Detail showed the recorded metric and linked tasks; the life filter retained health and savings goals and hid the work goal |
| Routine | A daily check changed both daily and weekly totals; create → review → confirm added exactly one named habit |
| Finance | October showed income 12,500, expenses 2,575 and difference 9,925; a confirmed 150 expense updated expenses to 2,725 and the difference to 9,775 |
| Finance month | September showed zero recorded transactions and an unset budget; returning to October restored its 18,000 budget |
| Amount validation | A negative amount stayed in the entry form; 0.01 reached a confirmation showing ฿0.01 and was then cancelled |
| Bill confirmation | Cancellation left two unpaid bills; confirmation left one unpaid bill and did not create a financial transaction |
| Weekly review | A confirmed note appeared only in its selected week; the previous week's field was empty |
| Insights | All seven topic tabs rendered their corresponding report content |
| Mobile navigation | The closed drawer was absent from the accessibility tree; opening showed it; Escape closed it; add/profile icon buttons had Thai accessible names |

During these checks we corrected the missing calendar date import, duplicated calendar headers, CSS overriding hidden task rows/project panels, missing live search input handling, unscoped monthly budgets, nested main landmarks, and mobile accessible names. The final viewport sweep reported no new console warnings/errors. The browser log retained the earlier missing-import error; it was fixed and did not recur during the sweep.

## Responsive evidence

Page-level sweep: 16 routes at 1440×1000, 768×1024, 390×844 and 360×800. Each rendered one `h1`, one main landmark, and document width equal to viewport width. Planner month/year and Calendar week/month variants were also captured, for **80 measured screenshots**. Calendar evidence was recaptured after the Day grid change. Some calendar strips, time grids and history tables intentionally scroll within their component; the page itself does not scroll horizontally.

Read [viewport-checks.json](evidence/viewport-checks.json) for measured bounds and visible page text. The image matrix below supports design review; measured bounds do not establish full accessibility conformance or backend behavior.

| Page | Desktop | Tablet | Mobile | Narrow mobile |
| --- | --- | --- | --- | --- |
| Today | [1440](evidence/today-1440.jpg) | [768](evidence/today-768.jpg) | [390](evidence/today-390.jpg) | [360](evidence/today-360.jpg) |
| Calendar | [1440](evidence/calendar-1440.jpg) | [768](evidence/calendar-768.jpg) | [390](evidence/calendar-390.jpg) | [360](evidence/calendar-360.jpg) |
| Tasks | [1440](evidence/tasks-1440.jpg) | [768](evidence/tasks-768.jpg) | [390](evidence/tasks-390.jpg) | [360](evidence/tasks-360.jpg) |
| Inbox | [1440](evidence/inbox-1440.jpg) | [768](evidence/inbox-768.jpg) | [390](evidence/inbox-390.jpg) | [360](evidence/inbox-360.jpg) |
| Plan | [1440](evidence/plan-1440.jpg) | [768](evidence/plan-768.jpg) | [390](evidence/plan-390.jpg) | [360](evidence/plan-360.jpg) |
| Projects | [1440](evidence/projects-1440.jpg) | [768](evidence/projects-768.jpg) | [390](evidence/projects-390.jpg) | [360](evidence/projects-360.jpg) |
| Project detail | [1440](evidence/project-detail-1440.jpg) | [768](evidence/project-detail-768.jpg) | [390](evidence/project-detail-390.jpg) | [360](evidence/project-detail-360.jpg) |
| Sales | [1440](evidence/sales-1440.jpg) | [768](evidence/sales-768.jpg) | [390](evidence/sales-390.jpg) | [360](evidence/sales-360.jpg) |
| Goals | [1440](evidence/goals-1440.jpg) | [768](evidence/goals-768.jpg) | [390](evidence/goals-390.jpg) | [360](evidence/goals-360.jpg) |
| Goal detail | [1440](evidence/goal-detail-1440.jpg) | [768](evidence/goal-detail-768.jpg) | [390](evidence/goal-detail-390.jpg) | [360](evidence/goal-detail-360.jpg) |
| Routine | [1440](evidence/life-1440.jpg) | [768](evidence/life-768.jpg) | [390](evidence/life-390.jpg) | [360](evidence/life-360.jpg) |
| Finance | [1440](evidence/finance-1440.jpg) | [768](evidence/finance-768.jpg) | [390](evidence/finance-390.jpg) | [360](evidence/finance-360.jpg) |
| Weekly review | [1440](evidence/reviews-1440.jpg) | [768](evidence/reviews-768.jpg) | [390](evidence/reviews-390.jpg) | [360](evidence/reviews-360.jpg) |
| Insights | [1440](evidence/insights-1440.jpg) | [768](evidence/insights-768.jpg) | [390](evidence/insights-390.jpg) | [360](evidence/insights-360.jpg) |
| More | [1440](evidence/more-1440.jpg) | [768](evidence/more-768.jpg) | [390](evidence/more-390.jpg) | [360](evidence/more-360.jpg) |
| Settings | [1440](evidence/settings-1440.jpg) | [768](evidence/settings-768.jpg) | [390](evidence/settings-390.jpg) | [360](evidence/settings-360.jpg) |

[Capture review at 360px](evidence/capture-review-360.jpg) shows the concrete proposal before saving. [Calendar slot prefill at 360px](evidence/calendar-slot-prefill-360.jpg) shows the clicked date/time in the form. Calendar and Planner variant images use `-week`, `-month` and `-year` suffixes as applicable; Calendar's base image is Day.

## Full QA follow-up

The subsequent user-requested full QA run is recorded in [full-qa/REPORT.md](full-qa/REPORT.md). It exercised 128 browser assertions, found 13 initial failures across 10 bug groups, repaired them and verified their rechecks. All 22 mockup regression tests passed. A fresh 80-frame responsive sweep at 1440/768/390/360px had no document-level horizontal overflow; final browser warning/error logs were empty. The isolated QA-origin data was reset, while the original preview's data was preserved.

Use that report and its case register for the current repair/verification status; the earlier measurements above remain design-review evidence.

## Verification limits

- Browser checks cover the sample prototype, not production authentication, permissions, provider integrations, database writes, server idempotency, concurrency or release readiness.
- The mockup is Thai. Production Thai/English parity remains a requirement of the proposed integration batches.
- Source checks and selected workflow interactions do not establish complete create/edit/delete coverage for every module.
- No production build or full repository test suite was run for this static prototype. Existing untracked QA files and unrelated changes were preserved.
- Production redesign awaits the governing mockup approval gate. See [IMPLEMENTATION.md](IMPLEMENTATION.md) for the integration contract and verification required after approval.
