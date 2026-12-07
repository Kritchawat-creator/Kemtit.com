# Sidebar consolidation QA — 2026-10-08

Implemented one left-sidebar link per distinct page. Fully expanded main navigation decreases from 22 to 10 links for general accounts, and from 23 to 11 for professional/seller accounts. Counts exclude brand home, scope controls, Quick Add and footer Settings. No destination route was removed.

## Decisions

| Before | After | Reason |
| --- | --- | --- |
| Plan + Year / Month / Week | Plan | The existing page-local horizon selector provides those views |
| Calendar + Day / Week / Month | Calendar | The existing page-local selector provides those views |
| Insights + four report shortcuts | Insights | The existing page offers seven report tabs |
| Workspace → Inbox, with a parent link also going to Inbox | Direct Inbox, Tasks and role-specific Projects/Sales | Each distinct destination appears once and is immediately accessible |
| Routine → Life, with a parent link also going to Life | Direct Life and Reviews | Preserve two distinct workflows without a duplicate parent destination |

All/Work/Life remains because it filters actual Today records. Plan and Calendar remain separate goal-planning and scheduling tools. Inbox and Tasks, and Life and Reviews, also retain their different behaviors.

Both expanded and icon-only navigation expose every applicable destination. Translated labels, selected-page state on query/detail routes, task count, profile, scope controls, Quick Add and Settings remain available in their existing shell locations. The task badge stays inside the collapsed link bounds.

## Files

- `src/components/layout/Sidebar.tsx`: flat unique destination list, direct work-mode links and collapsed badge placement; removed the redundant group toggles and submenu arrays.
- `src/components/layout/Sidebar.test.tsx`: 16 behavior cases covering EN/TH, null/professional/seller work modes, uniqueness, active query/detail routes, translated icon labels, badges and retained shell controls.
- `e2e/sidebar-navigation.spec.ts`: new local-only fixture and installed-Chrome checks for all ten default destinations in both languages, actual page-local view changes and badge geometry; saves four screenshots.
- `e2e/full-system-exploratory.spec.ts`: updated the obsolete group-toggle assertions to unique destination assertions; preserves the task-count accessible name. This broader shell test was not rerun in this change because it writes the previous full-QA ledgers; equivalent focused navigation/responsive checks ran instead.
- `docs/plans/2026-10-08-sidebar-consolidation.md`: analysis and implementation decisions.
- This directory: report, test logs, JSON results and screenshots. Earlier full-system evidence was preserved.

Only Sidebar and its unit test changed among tracked files compared with this task's already-dirty baseline. The exploratory spec was already untracked; prior Login/security/Feedback and earlier QA changes were preserved.

## Verified results

| Check | Result |
| --- | --- |
| New Chrome navigation case | Passed: 10 destination clicks in English and Thai, unique destinations, one current main-nav link, scope state, collapse/expand, visible count-1 badge within link bounds |
| Page-local controls | Passed actual clicks to Plan Month, Calendar Week and Insights Productivity in both languages, with correct URL and active navigation |
| Existing sidebar responsive case | Passed at 1151, 1440, 1800, 1024, 768, 390 and 360px; containment, collapse, Quick Add and mobile drawer |
| Existing responsive route smoke case | Passed |
| Chrome total for this change | 3 passed, 0 skipped, 0 failed, 0 flaky; installed Google Chrome via `channel: chrome`, no retries |
| Whole unit suite | 584 passed, 10 skipped; 102 files passed, 7 skipped |
| Production build / TypeScript | Passed |
| Final scoped TypeScript check | Agent reported `tsc --noEmit` passed after test changes |
| Whole-project ESLint | 0 errors, 9 existing warnings |
| `git diff --check` | Passed |

Root visually inspected the new Thai expanded and collapsed screenshots. The focused browser case used the default work mode; role-specific membership and labels are covered by the unit matrix. Project/Sales route implementations were not changed. This is focused navigation regression coverage, not a repeat of every full-system test from the earlier audit.

The first build attempt caught unsupported Testing Library `exact` options in the new unit tests. Those options were removed; string accessible-name matching remains exact by default. The final production build passed. No application failure remained in the Chrome runs.

## Cleanup and impact review

The focused case removed its own synthetic account. Two remaining accounts from the existing responsive specs were then removed after a baseline/ownership dry run. Readback confirms all 977 original account IDs/emails remain and no owned fixture rows remain in the checked tables; see `cleanup-final.json`. QA port 3200 was stopped; original dev server PID 4741 on port 3000 remains listening. Environment files were not changed.

Pre-edit GitNexus impact for Sidebar and hrefMatches was LOW, with Sidebar called through ShellFrame → AppShell → AppLayout. Local Next.js navigation documentation was read before editing. Final index refresh succeeded (9,956 nodes, 25,459 edges, 320 clusters, 758 flows). Whole-working-tree `detect_changes(scope: all)` reports 124 changed symbols, 59 affected flows, 43 changed files and critical aggregate risk, including the substantial pre-existing work. All 124 symbols are listed with no partial/truncated response flag. Index process-extraction limits still prevent treating absent flows as proof of no impact. No commit or deployment was performed.

## Evidence and reproduction

- `navigation-results.json` / `navigation.log`: focused EN/TH route and view-control checks.
- `responsive-results.json` / `responsive.log`: two existing responsive cases.
- `unit.log`, `build-final.log`, `lint.log`, `cleanup-final.json`, `gitnexus-changes.json`.
- `screenshots/sidebar-th-expanded.png`, `sidebar-th-collapsed.png`, English equivalents and 1151/1800px containment screenshots.

With the isolated production app running at `http://127.0.0.1:3200`, run `pnpm exec playwright test e2e/sidebar-navigation.spec.ts e2e/sidebar-layout.spec.ts e2e/v2-responsive.spec.ts --config=playwright.full-qa.config.ts --project=desktop-chrome`. Set a new `PLAYWRIGHT_JSON_OUTPUT_FILE` and use `--reporter=list,json --output=<new-directory>` to preserve earlier audit evidence. Only use local Supabase fixtures.
