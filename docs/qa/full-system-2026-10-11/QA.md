# Full local system QA — 2026-10-11–12

> **ผลติดตาม 2026-10-12:** บั๊ก Auth deletion และข้อจำกัด Finance no-JS ที่รายงานในรอบนี้แก้และตรวจ local แล้ว ดู [ผลแก้บั๊ก](../bugfix-2026-10-12/QA.md) ตัวเลขและสถานะด้านล่างคงไว้เป็นหลักฐานของรอบ QA เดิม

Status: COMPLETE for the documented local scope. All 180 applicable browser cases pass after targeted corrections. The 240-case matrix includes 59 intentional skips and one known no-JavaScript limitation; that limitation is not counted as a pass. This is not a production release approval.

## Final verification

| Check | Result | Evidence |
| --- | --- | --- |
| Unit suite | 780 passed; 28 integration-only tests skipped | `unit-final.log` |
| Local integration | 28 passed across 12 files | `integration-local.log` |
| Responsive-dialog regression | 4/4 passed again with final helper typing | `unit-responsive-dialog-complete.log` |
| Optimized production build | Passed with both product fixes | `build-final.log` |
| Type generation + TypeScript | Passed; final test-source check passed | `typegen-fixed.log`, `typecheck-complete-final.log` |
| ESLint | Whole-checkout baseline: zero errors, eight existing warnings; final changed-file checks clean | `lint-final.log`, `lint-complete.log`, `lint-unit-complete.log` |
| Storybook production build | Passed; bundle-size warnings | `storybook-fixed.log` |
| Installed Chrome browser matrix | 180 passed, 59 intentional skips, 1 known expected failure, 0 unexpected failures | `verification-final.json` |
| Connected user Chrome | 15 documented cases passed, including retest of both defects | `connected-chrome-cases.json` |
| Route inventory | 30 routes × 2 locales × 4 widths = 240 settled states; all HTTP 200, no horizontal document overflow or page JS errors | `control-inventory.json`, `ROUTE_COVERAGE.md` |
| Whitespace and change review | `git diff --check` passed; 615 baseline source/test files retained | `current-turn.patch`, `changed-files.json` |
| Fixture cleanup | 270 leftover synthetic accounts removed; all 981 pre-run accounts preserved | `fixture-cleanup-result.json` |

The browser result combines the full matrix and four targeted reruns, matched by project, file and test title. It is not one clean full run. The initial full matrix had 151 actual passes, 29 unexpected failures, 59 skips and the known expected failure. Reruns corrected stale UI interactions, verified persistence and preserved exact layout bounds; every previously unexpected case now passes. Each final case names its source report in `verification-final.json`.

Of the 59 skips, 56 avoid repeating tests that explicitly cover their own viewports/locales in the desktop project; three exercise uploads-disabled behavior while this build has uploads enabled. Enabled upload/profile flows passed. LINE delivery, notification cron and prototype-only tests were excluded from this local application matrix.

## Confirmed product fixes

### Confirmed product defect: Quick Capture draft lost across responsive breakpoint

Connected Chrome reproduced it in the production build: fill Quick Capture at desktop width, resize to mobile, and the open dialog loses its draft and disables Save. The reverse direction also reproduced it. Evidence: `evidence/quick-capture-draft-lost-after-resize.png`.

The existing resize regression only moved 360 → 390 px and therefore did not cross the breakpoint. Fixed by keeping a stable Dialog subtree and changing presentation with responsive CSS. Connected Chrome verified draft retention at 360, 390, 640, 767, 768 and 1440 px, including long Goal forms. Mobile remains a bottom sheet with a 40 px close target and 92dvh scroll limit. Fresh unit, build, TypeScript and Storybook runs passed. GitNexus pre-edit risk was CRITICAL (10 direct callers, 20 affected flows), so shared dialog behaviors are included in regression coverage.

### Confirmed UI defect: Today quick-add entry overlapped the mobile bottom navigation

At 390 × 844 px the empty Today page placed the quick-add input bottom at 824 px, beyond the existing 772 px safe bound. The existing QuickTaskInput invocation was moved before DailyPriorityList within the same section, preserving all props and behavior. An intermediate check caught the submit button still below the safe area. The final fix also removes the redundant plan description and top separator spacing. Connected Chrome at 390 × 844 measures input bottom 691.24 px and submit bottom 747.24 px, both above the actual bottom-navigation top at 764.5 px. The E2E check now verifies both controls against the rendered navigation. Creation, persistence and the selected date passed; at 360 × 800 the submit is reachable with a short normal scroll.

## Test suite corrections

- Updated obsolete Thai labels and scoped repeated Calendar/Habit titles to the correct schedule or current-habit region. A title also appearing in a month overview/history is valid contextual repetition; assertions now distinguish those views.
- Exercised review and explicit confirmation before task, bill, bill-payment and budget writes. Database and reload assertions remain in place.
- Waited for the actual Today priority server action before reload. A suggested checked item is toggled off/on to prove a real write, then verified after reload.
- Retried the exact same time interval for overlap rejection; the form's automatic next-free-slot suggestion had previously made the supposed conflict non-overlapping. Verified one block remains after reload.
- Opened native disclosures before interacting with their fields and waited for layout animations to settle without relaxing geometry thresholds.
- Measured the Today guide's actual container-query width and separately checked the compact Planner guide. Containment, non-overlap and page overflow assertions remain.
- Verified a created task from its canonical project route after reload, checked its saved project association, and closed the unsaved edit form before starting another action.
- Fixed the final unit helper's optional-props TypeScript annotation, then reran TypeScript and all four focused tests. Earlier failing logs are retained for traceability.

## Coverage and environment

- Original dirty checkout preserved. QA ran against an isolated optimized build at `/private/tmp/kemtit-full-qa-20261011`, bound only to local port 3200, using local Supabase and Mailpit.
- Automated Chrome projects: mobile, 768px tablet, desktop. Additional tests explicitly cover 360, 390, 768 and 1440px, plus guide/container boundaries. Connected Chrome verified the dialog across 360, 390, 640, 767, 768 and 1440px.
- Exercised registration/login/recovery, onboarding roles, navigation, tasks/subtasks, Inbox, goals, projects, Calendar/time blocks, habits, Finance/bills/budgets, Rescue, review/carryover, settings/language, Feedback/updates and enabled uploads. Detailed action evidence is in `control-exercise-ledger-*.json` and browser reports.
- Connected Chrome independently covered proposal/confirmation, invalid inputs, draft retention, persisted editing, completion, archive/restore, Finance review and Buddhist-year month navigation. No application console errors/warnings were recorded; unrelated EverBee extension warnings were excluded.
- The retained inventory contains 4,454 visible control observations (8,032 including hidden controls). This is inventory coverage, not a claim that every control was clicked. Eight unnamed DOM observations are browser-native Settings file inputs; checkbox/switch labels were confirmed in Chrome's accessibility tree.

## Remaining limitations and observations

- **Known product limitation:** Finance without JavaScript stays behind the existing async route loading boundary. The existing expected-failure test reproduced it; it remains unfixed and is counted separately.
- **Cleanup API anomaly:** local auth-admin deletion returned a generic database error for four synthetic Finance fixture accounts. A guarded local SQL transaction deleted only those verified IDs. No schema or permissions were changed; the API failure's root cause was not established. Evidence is retained in `fixture-cleanup-api-result.json` and `fixture-cleanup-sql.log`.
- Browser-native number validation and file-picker text follow browser language. A Thai app with English Chrome can show English native validation text.
- Connected-Chrome upload was blocked by extension file-URL permission. Installed-Chrome E2E independently verified uploads; no permission was broadened.
- Hosted OAuth/provider callbacks, LINE delivery, production migrations/deployment, physical mobile devices, other browser engines and actual 200% browser zoom were not verified by this local run.
- No deployment, commit, paid provider call, external notification or production-data write was performed.

## Cleanup and preservation

- Removed 270 leftover accounts belonging only to this QA run: 266 through the local auth API and four through the guarded transaction. Final inventory has zero unrecognized new accounts, zero remaining fixture accounts and all 981 baseline account IDs present.
- Two synthetic connected-Chrome tasks in the existing QA account remain recoverably archived. Existing tasks and Finance records were not modified by those manual checks.
- Closed the agent-created Chrome tab and restored its temporary viewport override. Stopped only the owned port-3200 QA server. The pre-existing development server was not controlled or restarted.
- Removed the temporary snapshot `.env.local` copy; the original environment file remains untouched. Reproduction requires supplying the existing local environment again.

## Reviewable changes and reproduction

- `FILES_CHANGED.md`, `changed-files.json` and `current-turn.patch` compare against the start-of-turn archive, excluding unrelated pre-existing work. This pass changes 24 source/test files: two production behavior fixes, one unit-test update, one comment correction and 20 E2E files.
- All final modified product and unit sources match the verified snapshot (`product-source-verification.json`). No dependency, database schema, deployment or environment configuration change was introduced by this QA pass.
- Pre-edit shared-dialog GitNexus impact was CRITICAL; direct consumers were included in regression review. UNKNOWN test/route graph results were followed by source confirmation.
- Final complete GitNexus detection covers the entire dirty checkout: 247 changed symbols, 197 affected flows and 98 files, aggregate CRITICAL risk, neither partial nor truncated. These are whole-checkout figures, not the task-only change count.
- Exact local-only E2E configuration is retained as `playwright-config.txt`. With the local environment and optimized app running on port 3200, run `node node_modules/@playwright/test/cli.js test --config=playwright.full-qa-2026-10-11.config.ts` from the snapshot. The local database and Mailpit must be available.
- All initial and targeted JSON/log reports are retained. Positive screenshots and responsive defect evidence are in `screenshots/`, `ui-optimization/`, `workflow-personas/` and `evidence/`.

## Analysis follow-up — 2026-10-12

A subsequent read-only investigation found that all four Auth API cleanup failures logged `permission denied for schema public (SQLSTATE 42501)`. Local metadata confirms that `supabase_auth_admin` lacks public-schema USAGE and the goal-entry aggregate trigger runs as invoker. This identifies the permission mechanism and a strong trigger candidate; controlled reproduction is still required to prove the precise causal trigger. No application/database fix was applied during this planning follow-up.

The prioritized remediation plan, regression criteria and impact limitations are recorded in [the bug remediation plan](../../plans/qa-bug-remediation-2026-10-12.md). Sanitized evidence: `bug-analysis-auth-errors.json`, `bug-analysis-db-trigger.json`, `bug-analysis-impact.json`.
