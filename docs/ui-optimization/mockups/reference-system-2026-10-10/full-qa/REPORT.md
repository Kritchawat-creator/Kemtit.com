# Full prototype QA — 10 October 2026

Result: **10 bug groups repaired and rechecked; no unresolved failure in the exercised cases.**

Scope: the interactive reference-system mockup served on port 4173. This is not a production release or a backend/integration certification. Browser testing used the connected Codex in-app browser through native UI actions and read-only DOM inspection. Mutations ran on the isolated `127.0.0.1:4173` origin; the user's `localhost:4173` sample data was preserved. The QA origin was reset through the UI after testing. The original tab was reloaded with the repaired code and kept open in Day view; temporary viewport overrides were reset.

## Results

- **128 recorded browser assertions:** 115 passed directly; 13 initial failures were repaired and linked to passing browser rechecks. These 13 failures form the 10 groups below. Counts include before/after checks and are not 128 unique user journeys.
- **16 routes × 4 viewport widths = 64 route measurements**, plus **16 Calendar/Planner view measurements**. All 80 checks have one main landmark, one page heading, and no document-level horizontal overflow. Widths: 1440, 768, 390, 360px. Scrollable tables and vertically scrollable dialogs are permitted.
- **22 Node regression tests passed**, covering the capture/dialog workflow, storage refresh, calendar projection, finance validation, complete review summaries and stable task/block/goal IDs.
- Scoped ESLint passed with `--max-warnings 0`; `git diff --check` passed.
- Browser warning/error logs were empty at the end of QA. Native screenshots include 80 route/view captures and 10 issue/fix/dialog captures. Selected calendar and mobile-dialog images were visually inspected; the route matrix is measured coverage, not a claim that every pixel in every screenshot was manually reviewed.

## Bugs found and repaired

| ID | Priority | Reproduction / impact | Repair and browser recheck |
| --- | --- | --- | --- |
| B01 | P1 | Add a task in one tab; a second tab stays stale because its storage listener accepts v1 while saves use v2. A later full-state save could overwrite newer records. | Accept valid v2 state, reject malformed payloads; creation and reverse completion now refresh the other tab. `MULTITAB-SYNC-RETEST`, `MULTITAB-REVERSE-SAVE`. |
| B02 | P1 | Select Health in task capture, review, then return to edit: the domain resets to Work. Transaction income selection also lacked draft restoration in the source. | Preserve per-type drafts, domain, income/expense, amount and category through review/back/type switching. `CAPTURE-BACK-DOMAIN-RETEST`, `CAPTURE-INCOME-BACK`, `CAPTURE-TYPE-SWITCH`. |
| B03 | P2 | In an unset month's budget, leave the required amount blank and click Save: a ฿0 confirmation opens. | Run native validity and explicit blank/negative/non-finite checks; explicit zero remains valid. `BUDGET-REQUIRED-RETEST`, `BUDGET-EXPLICIT-ZERO`. |
| B04 | P2 | September Finance → Add transaction defaults to October 10, so a new record can fall outside the selected month. | Default to the selected finance month and clamp the day to its length. `FINANCE-MONTH-DEFAULT-RETEST`; short-month edge covered by Node tests. |
| B05 | P2 | An unplanned task due October 11 appears in Inbox/Planner but is absent from October 11 Calendar. | Show an all-day task deadline when its planned date differs; do not duplicate a task and linked block on the same date. `CALENDAR-DEADLINE-ONLY-RETEST`, `DEADLINE-DIFFERENT-PLAN`, `TIMEBLOCK-SAVE-DEDUP`. |
| B06 | P2 | Edit task start time, duration and priority: confirmation shows none of those changes. | Show escaped before/after values for all three. Confirmed task/block movement remains linked to the original IDs. `TASK-REVIEW-FIELDS-RETEST`, `TASK-BLOCK-SYNC`. An absent deadline in time-block review is also correctly named. |
| B07 | P2 | Finance transaction review omits date/category; goal review omits its date; profile review omits the selected mode; weekly review omits the note. | Complete escaped summaries before writes. Four corresponding `*-RETEST` cases passed; existing IDs, fields and other weeks remain preserved. |
| B08 | P2 | Global task capture review omits the domain; global finance capture omits income/expense and category. | Review shows the concrete record fields. `CAPTURE-REVIEW-DOMAIN-RETEST`, `CAPTURE-INCOME-REVIEW`, `CAPTURE-INCOME-SAVE`. |
| B09 | P2 | Settings offers only professional/personal modes, while Sales navigation requires `seller`; Sales has no reachable menu entry in selectable modes. | Add the existing seller mode with a Thai label and summary. `SALES-REACHABILITY-RETEST`, `SALES-VISIBLE-NAV`. |
| B10 | P2 | Bill capture accepts/reviews 17:30 but the bill saves only a date and appears all-day. Note/transaction capture also exposes unsupported time fields. | Show time only for tasks/appointments; clear stale unsupported time before review/save. Three `CAPTURE-UNSUPPORTED-TIME-RETEST-*` checks passed. Timed tasks require a planned date. |

## Exercised workflows

- Tasks: all five status filters, all domain filters, live search/no matches, edit review/cancel/confirm, and schedule/deadline separation.
- Shared capture: task, appointment, bill, note and finance transaction; required/zero-amount validation, review/back, type switching, cancellation, literal markup, persistence, and a double click producing one note.
- Calendar: Day default, mouse/Enter activation of an empty slot, correct date/time prefill, Escape/focus restoration, last slot, week navigation, month selection, deadline-only rows, different planned/deadline dates, and linked-block de-duplication.
- Planner/Inbox: week/month/year, independent Calendar preference, planning an Inbox item, time-block creation, and carryover cancel/confirm retaining original deadlines and statuses.
- Projects/Sales: project creation/goal link, project task inheritance, list/board, completion progress, sales goal increment, and financial-ledger separation.
- Goals/Routine: required fields, zero target rejection, over-target values, detail reload, goal rename, habit create/cancel/check/rename/undo retaining history.
- Finance/Review/Profile: totals, decimal amounts and budgets, monthly budget isolation, bill cancel/confirm, notes saved separately per week, name validation, profile persistence and seller navigation.
- More/Insights: all seven Insight topics, all four state-gallery presentations and their return actions. Loading/error/offline here are simulated design states, not real network fault tests.
- Mobile: drawer open/Escape/navigation close, Enter/Escape and focus return, all five capture forms, and a scrollable task editor at 360px.
- Reset: cancel retains trial records; confirm and reload restore only the isolated QA sample.

## Files repaired

- `app.mjs`: draft preservation, concrete capture review, supported time fields and v2 storage refresh.
- `dashboard-calendar.mjs`: all-day deadline projection.
- `operations.mjs`: complete task review and missing-deadline copy.
- `life-finance.mjs`: budget validation, selected-month transaction default, complete reviews and seller mode.
- `app-capture.test.mjs`, `dashboard-calendar.test.mjs`, `operations.test.mjs`, `life-finance.test.mjs`: behavioral regressions.

No production code, schema, dependencies, environment settings or deployment files changed during this QA turn. The existing unrelated dirty files were retained. No commit was created.

## Evidence and reproduction

- [Browser case register](cases.json): individual assertions and initial failures linked to their successful rechecks.
- [Route measurements](viewport-checks.json), [view measurements](variant-checks.json), [console log result](console.json).
- [Before: task review](evidence/bug-task-review.jpg), [before: blank budget](evidence/bug-empty-budget.jpg), [before: missing deadline](evidence/bug-calendar-deadline.jpg), [after: deadline visible](evidence/calendar-deadline-fixed.jpg), [before: stale second tab](evidence/bug-multitab.jpg).
- [Mobile task editor](evidence/mobile-task-editor-360.jpg), [final user preview](evidence/final-preview.jpg).

Regression command, from the repository root:

```sh
node --test docs/ui-optimization/mockups/reference-system-2026-10-10/*.test.mjs
npx eslint docs/ui-optimization/mockups/reference-system-2026-10-10/*.mjs --max-warnings 0
git diff --check
```

GitNexus impacts were run before the module edits. The mockup symbols are outside the current graph index and returned `UNKNOWN`; this was not treated as a low-risk verdict. Source/caller inspection confirmed the handlers are private to these mockup modules and dispatched by `app.mjs`. No production caller was changed.

One browser-tool timeout interrupted screenshot collection. Completed screenshots were retained, the remaining captures were completed, and all 80 measurements were persisted after recovery. Ten assertions observed before the tool restart were restored from this session's tool evidence and marked as such in the register. Selector/measurement mistakes (hidden closed-dialog text and trimmed currency zeros) were corrected and were not counted as product bugs.

## Limits

This package uses isolated sample data and browser storage. Authentication, authorization, database behavior, hosted services, real payment, external calendar synchronization, real offline failures, and simultaneous distributed writes were not tested here. The result certifies the exercised prototype cases only. Production implementation continues to follow the approved-mockup gate in the governing UI plan.
