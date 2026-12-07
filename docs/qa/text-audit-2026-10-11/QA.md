# UI text audit — 2026-10-11

Implemented in the existing local checkout. This report covers the text follow-up only; the earlier global UI consolidation has separate evidence in `../global-consistency-2026-10-11/`.

## Scope and outcome

- Inventoried all 53 catalog namespaces: 1,846 original strings per language, now 1,852. Reviewed duplicate-value groups, terminology, long instructions, labels, helper text, actions, and accessible names. There are 60 distinct changed catalog paths across TH/EN, including six paired additions and no key removals. Exact before/after text and reasons are in `catalog-audit.json`.
- Source literal scan covers 217 app/component files. Repeated words were not removed indiscriminately: navigation/page titles, record-level actions, distinct metrics, and user-entered text keep their context.
- Removed same-context repetitions in Sidebar scope, WorkflowGuide, domain headings, Today metrics, Life summary, Habit history, Sales header, review/print date ranges, task deadlines, and the empty linked-task action.
- Simplified Quick Capture, Settings, Insights and goal-form wording. List/Board labels now describe layouts. English counts use singular/plural ICU messages; GoalCard passes a numeric count to the formatter.
- ResponsiveDialog no longer repeats its title as a hidden description. Dialogs with meaningful descriptions retain them. Mobile More and Quick Capture accessible names match their visible actions.
- Source changes are limited to presentation and its tests: 26 files, including one new dialog test file. No `src/core/` or database changes were made in this task. See `FILES_CHANGED.md`, `change-integrity.json`, and `text-audit-only.patch`.

## Browser verification

Connected Chrome on the existing local server at `localhost:3000`, with the existing seller QA account. Tested 17 routes in TH and EN at 1440px and 390px: 68 final page snapshots. No document-level horizontal overflow or targeted untranslated catalog-key leakage remains in this matrix.

Routes: Inbox, Today, Plan, Calendar, Finance, Reviews, Insights, Goals, Tasks, Life, Archive, Calendar events, More, Replan, Sales, Updates, Settings.

Additional checks include task dialogs at 320px, preserved Quick Capture descriptions, mobile More menu, TH/EN review ranges spanning 2026–2027 (2569–2570), review-before-save preview with no submission, weekly print, calendar task-filter switching, and one Add task action for empty linked tasks. Evidence is in `browser-critical-after.json`. The locale was restored to Thai and the temporary viewport override reset. No business records were submitted or deleted.

The first pass caught an unsupplied WorkflowGuide `{period}` variable. Both catalogs and component tests were corrected, then affected Planner snapshots were retaken. One transient width reading immediately after desktop-to-mobile resizing was rechecked at a settled mobile viewport and did not reproduce. A development hydration warning appeared on direct entry to an already-open task dialog; normal UI opening and closing passed with no application warnings/errors in the final console check (`browser-final-console.json`). This does not establish that every direct-entry hydration case is resolved.

## Verification

- Production build with webpack: passed in an isolated snapshot so the user's running dev server was unaffected.
- Next type generation and TypeScript `--noEmit`: passed.
- ESLint: zero errors; eight existing warnings in prototype files, React Hook Form consumers, and an integration test.
- All 1,852 messages per locale formatted at counts 0, 1 and 2: 11,112 cases, zero formatting errors. This synthetic check complements source-consumer and browser checks; it cannot alone prove that every caller supplies the correct arguments.
- Dialog accessibility regression tests: four passed, covering desktop/mobile with and without a description.
- Full unit result: 780 passed across 144 files; 28 integration tests skipped (not run in this unit configuration). Evidence: `unit-final.log`; the initial run caught two stale copy assertions, which were corrected without removing behavior checks.
- `git diff --check`: passed.
- GitNexus change analysis completed without a partial/truncated result. It reports CRITICAL risk for the entire dirty checkout (78 tracked files, 178 changed symbols, 197 affected flows), including prior work. This is not a text-task-only impact count. Shared high-risk presentation consumers received focused/browser checks plus the full unit suite.

## Boundaries

Source/catalog coverage and rendered-state coverage are distinct. Not every combination of empty, loading, error, permission, or provider state was rendered. Project routes redirect to Sales under the current seller profile; their source is included in inventory, but project-profile browser coverage is not claimed. Authentication screens were inspected during discovery. All six detailed Insights tabs were additionally checked in both locales after edits (12 snapshots in `insights-after.json`), beyond the final 68-case main-page matrix.

The native hidden file inputs still appear as “Choose File” in Chrome's accessibility snapshot in Thai; this baseline accessible-name issue remains outside the visible-copy changes. Provider-backed flows and hosted production behavior were not verified. No deployment or commit was performed.

Baseline preservation: 614 source/test files captured before this task, 589 unchanged, 25 modified and one new test file. The task-only patch excludes prior unrelated changes. `baseline-source.tar.gz` and baseline hashes are local review evidence.
