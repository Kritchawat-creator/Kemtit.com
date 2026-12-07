# Feedback and release notes QA

Date: 2026-10-04 (Asia/Bangkok). Scope: local implementation and verification only.

## Baseline

- Checkout: `main`, HEAD `c8887b0`. Existing Login/registration/security changes were present before this task and retained. Baseline copies of shared translations, database types, the existing diff, and Auth user IDs were saved privately in `/tmp/kemtit-feedback-baseline/` for comparison.
- Existing local migrations through `20261004110000_signup_challenge_eligibility.sql` were already applied. The existing localhost:3000 process was retained.
- Baseline: `pnpm test`: 97 files passed, 6 skipped; 535 tests passed, 9 skipped. Integration tests require explicit local opt-in and were skipped in this baseline command.
- Baseline: `pnpm typecheck` passed. `pnpm lint` passed with 0 errors and 9 existing warnings.
- Original Auth accounts: 977. Final readback after all test runs: 977, no missing or unexpected accounts. All three new tables contain zero fixture rows. See `cleanup.json`.

## Graph review

GitNexus bound to this checkout (`Kemtit.com`), refreshed successfully: 9,132 nodes, 23,104 edges, 725 flows. `UserMenu`, `TopBar`, `AppShell`, and `QuickAddHost` were LOW. `SettingsPage` was UNKNOWN as a filesystem route entrypoint; its source and route position were checked separately. `ResponsiveDialog` was CRITICAL (27 affected symbols, 21 processes); its implementation was preserved. `createServerSupabase` was CRITICAL (326 affected callers); its implementation was preserved.

Final index: 9,464 nodes, 24,383 edges, 758 flows. MCP `detect_changes({scope: "all", repo: "Kemtit.com"})` returned 157 of 157 changed symbols, 38 files and 46 affected processes, without partial/truncated flags. Overall risk is CRITICAL because the checkout includes existing auth/security and shared-shell changes; this is not a clean-tree verdict. The complete result is in `graph-detect-changes.json`. New untracked files are indexed but are not represented by tracked-file Git diff detection. No commit was created. Source review and tests cover the new modules separately.

## Delivered behavior

- One global FeedbackHost, with profile-menu and Settings entrances, five unselected radio options, submit and thanks only. Desktop uses the existing Dialog and mobile uses the existing Sheet. No extra dependency, textarea, contact field, attachments, score, history, ticket workflow, or extra confirmation.
- Pending request ID/topic are stored per account in sessionStorage before submission. Lost outcomes retain the same key across close/reopen and reload. Authentication rejection while recovering an unknown outcome does not discard that unresolved request. Storage failure blocks a write safely.
- Database routines verify approved session identity, validate inputs, enforce unique account/request IDs, and serialize quota checks with a per-account transaction lock. Committed retries return their original row before the one-per-minute / ten-per-rolling-24-hour quota. Same key with a different topic is rejected.
- `/updates` and `/updates/[id]` render Thai/English plain text with version, build identity, date and category lists. Draft/future releases are hidden by RLS. Only the latest release drives the unread marker. Explicit acknowledgement persists a stable account/release timestamp.
- Owner operations are documented in `docs/feedback-release-notes-operations.md`. No real announcement was created.

## Verification

| Check | Actual result | Evidence |
| --- | --- | --- |
| `pnpm test` | 102 files passed, 7 skipped; 571 tests passed, 10 skipped | `unit-tests.txt` |
| Feedback/release action and query tests | 24 passed in 3 files (also included in full unit run) | `backend-unit-tests.txt` |
| Opt-in local DB integration suite | 1 scenario passed, with concurrency, quota, permissions and read-state assertions | `integration-tests.txt` |
| `pnpm typecheck` | Passed | `typecheck.txt` |
| `pnpm lint` | 0 errors, 9 pre-existing warnings | `lint.txt` |
| `pnpm build` | Passed; both updates routes present | `build.txt` |
| Installed Google Chrome against isolated local production server | All 11 tests passed | `browser-tests.txt` |
| Feedback screenshot refresh after finishing sheet animation | All 8 matrix tests passed | `browser-screenshots.txt` |
| Local migration dry run / application | Only `20261004120000_feedback_release_notes.sql` applied, no reset | `migration-dryrun.txt`, `migration-applied.txt` |
| Local DB lint | No new routine findings; 4 warnings in existing routines | `db-lint.txt` |
| Existing work preservation | Original nonshared modified files match saved hashes; existing translations unchanged; types additive versus saved baseline | `preexisting-preserved.txt`, `translations-preserved.json`, `database-types-feature.diff` |
| Cleanup | Original 977 accounts retained; new tables empty | `cleanup.json` |
| `git diff --check` | Passed | Final workspace check |

Real DB command:

```sh
V2_INTEGRATION=1 node --env-file=.env.local node_modules/vitest/vitest.mjs run src/integration/feedback-releases.integration.test.ts
```

Browser command (existing localhost:3000 was retained):

```sh
pnpm start --hostname 127.0.0.1 --port 3200
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3200 pnpm exec playwright test --config playwright.feedback.config.ts
```

The isolated port-3200 QA server was stopped after verification. Both test suites reject nonlocal targets and clean up only their own synthetic accounts/releases.

### Browser coverage and screenshots

| Language | 1440px | 768px | 390px | 360px |
| --- | --- | --- | --- | --- |
| Thai | PASS | PASS | PASS | PASS |
| English | PASS | PASS | PASS | PASS |

Each combination checks one dialog, accessible topic labels, no initial selection, disabled submit without selection, no textarea and no horizontal overflow. Release list and detail are checked at the same eight combinations, with visible metadata and acknowledgement. Screenshots: `screenshots/feedback-{th,en}-{width}.png`, `screenshots/updates-list-{th,en}-{width}.png`, and `screenshots/updates-detail-{th,en}-{width}.png` (24 files).

Additional browser cases cover keyboard focus trapping, Escape and Settings focus restoration; Feedback selection across mobile/desktop/mobile resizing; actual server commit followed by a deliberately lost HTTP response, full reload and same-key retry producing one row; quota error; draft/future list omission and direct-link rejection; acknowledgement in a new browser context for the same account and isolation from a second account; and Quick Capture draft/query preservation through mobile resize before Feedback opens normally.

DB integration additionally checks forged owners, direct table reads/writes, anonymous/pending session denial, service-role rejection by user RPC, invalid topics, concurrent duplicate submissions, concurrent quota competition, the rolling daily limit, duplicate retry at full quota, unpublished acknowledgement rejection, stable repeated acknowledgement, and cross-account read isolation.

### Review corrections

- Release acknowledgement and metadata were made visible at every breakpoint. Latest-only markers remain on the menu/list.
- Unresolved Feedback keys survive a subsequent auth failure; acknowledgement honors updated server read state. Component regression tests cover both.
- The existing QuickCapture retry test waited for the retry button to become enabled after its error; assertions and product logic were retained. The full suite passes afterward.
- Initial E2E selector/sequencing failures were corrected without reducing acceptance checks. Intentional response loss triggered the Next development error overlay, so the final complete browser run used the isolated production build. Screenshot capture now finishes finite opening animations; visual inspection confirmed the mobile sheet is fully shown.

## Files in this feature

New modules: `src/core/feedback/`, `src/core/releases/`, `src/components/feedback/`, `src/components/releases/`, updates routes, the additive migration, DB integration test, browser spec/config, this QA evidence and the owner guide.

Existing integration points: app layout, Settings, AppShell, TopBar, UserMenu, additive messages/types, and the one-line QuickCapture test wait. Existing Login/security files were not changed by this task. The latest plan is retained with its local completion status; the requested temporary handoff was removed after acceptance.

## Hosted boundary

Local implementation and acceptance are complete. This task did not deploy, reset a database, publish real release announcements, or change the existing Login flow. Synthetic published records were removed after tests. Hosted migration, deployed build verification, owner retention/privacy decisions, and the first real publication remain separate operations. Other opt-in integration suites were not rerun; the full unit suite and the new real DB suite were run as listed above.
