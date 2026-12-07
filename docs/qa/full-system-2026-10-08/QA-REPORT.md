# Full-system Google Chrome QA — 2026-10-08

Available local configurations passed their latest checks after one application accessibility fix and QA harness corrections. This report does not certify live OAuth, external delivery or hosted production. Historical failed reports are retained rather than rewritten.

## Results and how to interpret them

| Evidence | Actual result |
| --- | --- |
| Final complete production UI run, three installed-Chrome projects | 231 cases: 172 passed, 56 skipped, 3 exploratory harness failures, 0 flaky |
| Follow-up after correcting those harness failures | All 15 exploratory cases passed; application code unchanged from the complete run |
| Latest result per normal-config case | **175 passed, 56 skipped, 0 unresolved failures** across the complete run and follow-up |
| Upload-enabled variant, three Chrome projects | **6 passed**, 3 mutually exclusive upload-OFF cases skipped |
| Route/layout inventory | **240 snapshots**: 30 requested routes × EN/TH × 1440/768/390/360; 0 page errors, 0 horizontal overflow |
| Explicit exploratory action evidence | 14 successful action ledgers, 81 recorded action groups; inventory is a separate case |
| Unit tests after application fix | 571 passed, 10 skipped; 102 files passed, 7 skipped |
| Local integration tests | All 7 files / 10 tests passed |
| Final typecheck | Passed, exit 0 |
| Whole-project ESLint after final harness changes | Passed, 0 errors, 9 existing warnings |
| Production webpack build after application fix and upload-OFF restoration | Passed, including TypeScript and 33 static pages |
| Final whitespace/diff check | Passed |

The 175 latest passes are not a claim that one complete 231-case invocation ended cleanly. `latest-case-results.json` joins the immutable `playwright-full-run.json` and `exploratory-final-report.json` by file, full suite title, test title and Chrome project. The three complete-run failures were asynchronous time-block readback, a numeric-only LINE-code assumption and an unscoped Thai mobile link; all were included in the successful 15-case follow-up. Upload-enabled results are separate because the build flag changes the available UI.

The 56 normal-config skips are 20 duplicate viewport-specific cases executed in desktop Chrome, 6 upload-enabled cases verified separately, and 30 mobile/tablet copies of exploratory tests whose desktop cases explicitly set their own languages/viewports. Zero retries were configured. The separate prototype, obsolete OTP audit, unconfigured LINE runner and global LINE cron tests were excluded.

## What was exercised

Existing production E2E coverage includes registration/password login, OTP onboarding, login validation/security flows, starter setup, Today/Quick Capture, tasks/recurrence/occurrences, goal progress, projects, calendar, planning, finance, habits, reviews/insights, responsive navigation and Feedback/release notes. Feedback checks retain authorization, durable request IDs, one persisted submission after lost response, retry/quota behavior and release read state.

The additional action ledgers record actual outcomes for planning context/work hours, notes create/edit/archive/restore, events create/edit/confirmed delete, decimal bills and paid status, Rescue confirmation/Undo, Year/Month/Week navigation, time-block create/edit/cancel, budget editing, task search/status/archive/Undo, goal edit/archive/restore, project edit/archive/restore, weekly carry-over without changing deadlines, display name/language/sign-out, provider availability/local LINE code, shell menus/collapsible groups/mobile drawer and habit completion/reload/uncompletion. Actions use synthetic owned records; save/reload and database readback are asserted where needed.

The final inventory contains 7,948 repeated control observations, not 7,948 clicked buttons. The 81 ledger entries group related actions and are not an individual-button count. Only exercised behavior is claimed as passed. Native disabled controls and configuration-dependent provider paths are not falsely counted as successful actions. For example, Task Library exposes no sort control and Habit List exposes no edit/archive controls to exercise.

The 30 route requests include Today, Inbox, Tasks, Plan, Calendar/events, Finance, Life, Goals/detail, Projects/detail, Sales, Reviews, Insights, Rescue, Archive, Settings, Updates/detail, More, four onboarding requests and Login/Register/root. Redirect aliases were checked after settling: dashboard → Today, entries → Sales, first-goal → starter and unauthenticated root → Login. See `control-inventory.json` and the active `control-exercise-ledger-*.json` files for individual observations. Files named `initial`, `first-attempt` or earlier failure reports are historical evidence.

Connected Google Chrome additionally exercised password visibility, registration, OTP onboarding, persona/focus choices, editing/adding a starter task and persisted onboarding state. Screenshots are in `screenshots/`; the public Google OAuth destination showed the browser limitation described below.

## Application fix and repair plan completed

The project detail heading and name input both used `project-title`. The label resolved to the earlier heading, leaving the input without its intended accessible label. The smallest fix changes only the heading ID to `project-page-title` in `src/app/(app)/work/projects/[id]/page.tsx`. No data, authorization, form contract or architecture changed.

Regression checks locate the input through its translated label, save an edited name, reload and assert persistence, then archive/restore the project. English/Thai at 1440 and 390 passed in the complete run and exploratory repeat. Screenshots `project-edit-en-1440.png`, `project-edit-en-390.png`, `project-edit-th-1440.png` and `project-edit-th-390.png` show the verified state.

Other failures were corrected in tests: stale Today button text; ambiguous Quick Capture labels; time-dependent suggested scheduling; unreliable Service Worker interception of Feedback POSTs; streaming redirects; semantic action scopes; waiting for asynchronous persistence; the actual LINE code alphabet; and mobile navigation scope. Save, completion, persistence, quota and one-request assertions were retained. See `FINDINGS.md` for cause, repair and retest evidence.

## Files changed in this QA round

- `src/app/(app)/work/projects/[id]/page.tsx`: one heading-ID correction.
- `e2e/dashboard.spec.ts`: observed Today button name.
- `e2e/qa/batch-b.visual.spec.ts`: independent badge and definition assertions.
- `e2e/workflow-personas.spec.ts`: three explicit scheduling-input lines. Its existing password-auth migration is preserved.
- `e2e/feedback-releases.spec.ts`: narrowly scoped lost-response interception, durable request/row assertions retained; this file was already untracked before full QA.
- `e2e/full-system-exploratory.spec.ts`: new route inventory and uncovered action/regression tests.
- `playwright.full-qa.config.ts`: new local-only port-3200 Chrome configuration, one worker, no retries and report output.
- `docs/qa/full-system-2026-10-08/`: plan, findings, reports, logs, action evidence and screenshots.

`own-change-scope.json` verifies only four tracked source files changed relative to the already-dirty QA baseline. Existing Login/security and Feedback/release work was retained. All 141 original QA evidence files were restored to their archived bytes; 20 newly generated replacements were retained separately under `retested-prior-artifacts/`. The requested completed handoff `docs/feedback-release-notes-handoff-2026-10-04.md` is absent. Its implementation/operations documentation remains.

## Safety, cleanup and graph review

Cleanup removed 324 newly introduced fixture accounts and 6 owned storage objects. Readback confirmed all 977 original account IDs/emails unchanged, no remaining owned accounts, and zero owned rows in the checked profile/task/goal/metric-entry/project/note/event/bill/block/habit/Feedback/release-read tables. Aggregate evidence is in `cleanup-final.json`; private identities and raw authentication traces remain outside versioned docs.

The first Auth cleanup failed before deleting any account. Read-only inspection identified the invoker-rights `goal_entries_sync_goal` trigger lacking public-schema permission under Auth admin cascade deletion. The safe fixture cleanup removed only owned metric entries using the service role before Auth deletion. No schema changes, grants or security bypasses were made. Automatic review initially blocked a blind retry; evidence-based cleanup subsequently passed approval and readback.

Both agent-created connected-Chrome tabs were closed. The port-3200 QA server was stopped; the original port-3000 server, PID 4741, remains listening. Upload-OFF was restored for the final build, without editing `.env.local`.

Pre-edit GitNexus reported LOW impact for `ProjectCreateForm` (two page callers/two processes), and UNKNOWN upstream for the filesystem route `ProjectDetailPage`; source/ID-reference inspection supplemented UNKNOWN. No dependent `aria-labelledby` reference uses the changed heading ID.

Final index refresh succeeded: 9,878 nodes, 25,314 edges, 315 clusters, 758 flows. Final `detect_changes(scope: all)` reports 159 changed symbols, 57 affected flows, 41 changed files and **critical** aggregate risk across the entire pre-existing dirty working tree. The response has no partial/truncated flag and lists all 159 symbols; this is not a claim the whole working tree is ready to release. The index's process extraction separately warns about 802 dropped entry-point candidates, 47 budget-cut walks and 2,285 skipped callees. Missing graph flows cannot establish absence of impact. No commit or deployment was performed.

## Remaining unavailable branches

- Google login: after explicit user approval to inspect the public local OAuth destination, connected Chrome displayed `ERR_BLOCKED_BY_CLIENT`. The sign-in result remains unverified. Screenshot: `screenshots/google-oauth-chrome-blocked.jpg`. Browser protections were preserved.
- Google/Outlook calendar: local unavailable/error states and isolated backend contracts were tested; live OAuth and external calendar synchronization are not configured/verified.
- LINE: local code issuance and provider-unavailable states passed; actual external linking/delivery and global notification cron execution were not verified.
- Hosted deployment, hosted migrations and live provider configuration were outside this local audit.

## Reproduction

Use a disposable local Supabase environment and installed Google Chrome. Keep the local guards and fixture ownership checks. Build with `NEXT_PUBLIC_FLAG_UPLOADS=0 pnpm build`, start on `127.0.0.1:3200`, then run `pnpm exec playwright test --config=playwright.full-qa.config.ts`. The exploratory repeat is `pnpm exec playwright test e2e/full-system-exploratory.spec.ts --config=playwright.full-qa.config.ts --project=desktop-chrome`. The upload variant requires a separate build/start with `NEXT_PUBLIC_FLAG_UPLOADS=1` and `e2e/photos.spec.ts`, followed by restoring the original flag/build. Do not run global cron tests against existing users.

Evidence logs: `unit-final-after-fix.log`, `integration-all.log`, `uploads-enabled.log`, `typecheck-completion.log`, `lint-completion.log`, `build-final.log`; reports: `playwright-full-run.json`, `exploratory-final-report.json`, `latest-case-results.json`, `gitnexus-changes.json`, `cleanup-final.json`. Raw failure ZIPs/unpacked browser traces remain private because they can contain authentication data.
