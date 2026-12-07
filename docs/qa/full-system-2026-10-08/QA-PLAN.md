# Full-system Google Chrome QA

Client date: 2026-10-08 (Asia/Bangkok). Status: completed for available local configurations. See QA-REPORT.md for latest results, actual action coverage and unavailable provider branches. This is not hosted production certification.

## Requested outcome

Exercise actual production UI routes and controls through Google Chrome, identify bugs, document the smallest safe fixes, implement them, and repeat the failed scenarios plus affected regression coverage. Inventory alone is not proof a button works.

## Baseline and boundaries

- Existing modified/untracked Login/security and Feedback/release work is retained. Private diff/status and account snapshots are saved under `/tmp/kemtit-full-qa-2026-10-05/` (directory named when work began).
- Original local Auth accounts: 977. Use isolated synthetic accounts and clean up only records introduced by this run. No database reset or destructive operation on existing records; sign-out tests use synthetic accounts.
- Keep the user's localhost:3000 server. Production QA runs on a separate local port 3200; refresh the build after application fixes.
- Installed Google Chrome is used by Playwright (`channel: chrome`) and the connected Chrome extension for exploratory UI checks.
- Current local upload flag is off; Google/Outlook calendar and live LINE delivery are unconfigured. Verify their UI availability/error states, and report live provider execution as unavailable. Global cron runners are not invoked against existing users; isolate any backend checks.
- No deployment or real release publication is included.

## Coverage plan

1. Run all current production E2E specs in mobile/tablet/desktop Chrome, including login/register/onboarding, quick capture, task/goal/project flows, planning, calendar, finance, habits, review/insights, navigation, responsive layout and feedback/releases. Exclude the separate prototype and obsolete OTP-login audit. Keep assertions; diagnose product defects separately from stale selectors.
2. Inventory authenticated routes and visible controls at Thai/English × 1440/768/390/360, including empty and populated states. Check page errors, overflow, modal focus, validation, action outcomes, persisted reload state and destructive branches only on owned fixtures.
3. Add behavior checks for uncovered Settings, Archive/restore, Rescue, notes/events/bills and Plan/time-block controls. Record actual exercised controls and conditional disabled controls separately.
4. Use connected Chrome for exploratory checks and confirm reported failures on the rendered UI. Save reproducible steps, expected/actual behavior and screenshots.
5. For each product bug: graph-first trace, pre-edit impact/risk, narrow fix plan, implementation under AGENTS model routing, regression test, then Chrome rerun. Update the findings ledger rather than suppressing failures.
6. After fixes: full relevant Chrome suite again, unit/integration checks for changed behavior, typecheck, lint, production build and final graph/diff review. Preserve reports and screenshots in this directory.
7. Read back original account identities and fixture cleanup, stop only the QA server, and report confirmed outcomes and remaining unavailable branches accurately.

## Completion evidence

The final report must show route/control coverage, pass/fail/blocked counts, fixes and retest results. A passing suite without uncovered-control accounting does not establish that every UI action was checked.
