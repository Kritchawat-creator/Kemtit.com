# Functional regression

## Executed checks

| Check | Result | Evidence |
|---|---|---|
| Unit / component | 755 passed, 28 skipped across 152 files (140 passed, 12 skipped); 8 added regression cases | [unit log](verification/final-unit.log) |
| Local persistent integration | 28 passed, 12 suites; local Supabase only, fixtures cleaned by suites | [integration log](verification/integration.log) |
| Lint | 0 errors, 8 pre-existing warnings | [lint log](verification/final-lint.log) |
| Typecheck | Pass; existing Serwist/Turbopack notice | [typecheck log](verification/final-typecheck.log) |
| Production build | Pass, next build --webpack | [build log](verification/final-build.log) |
| Browser | Actual Chrome actions below; 430 state captures | [action records](verification/browser-functional.json), [matrix](VISUAL_QA_MATRIX.md) |
| Standalone Playwright E2E command | NOT RUN; UI was exercised through connected Chrome | Existing e2e suites remain available |

## Actual browser journeys

| Journey | Status | Observed outcome |
|---|---|---|
| Finance desktop month navigation | PASS | Previous October→September and Next→October retain month query; visible at1440 |
| Desktop goal wizard back | PASS | Visible link returns to /goals without creating a record |
| Feedback exact scope and cancel | PASS | Five named topics; no free text; disabled until one selection; selection enables Send; close without submission; TH+EN five sizes |
| Quick Capture prepared preview and Escape | PASS | 7 source kinds, typed preview date tomorrow in both locales, no confirm, Escape closes; local account fixture counts checked separately |
| Review confirm, persistence and week isolation | PASS | Typed→review→confirm; QA43 saved review retained after reload; Next week 2026-10-18 blank |
| Role switching | PASS | Disposable freelancer→seller via Settings; Sales visible in seller context; role records remain same account |
| Trusted-device sign-in | PASS | Password sign-in returns to Today for already verified disposable browser |
| Thai onboarding | PASS | Role Seller → Work focus → starter → Today; zero tasks and habits visible before adding. |
| OTP login | PASS | Local Mailpit code entered through actual OTP input; automatic verification reached Today. Both locales and five viewport sizes captured; resend cooldown disabled. |
| Task completion and cross-screen restore | PASS | Task 4 checked on Today; reload shows 1/12. Same task checked in Project; unchecked there and reload aria-checked=false. |
| Project edit persistence | PASS | Changed QA project description through Save project; reload textbox contains QA43 saved project edit. |
| Project archive and restore | PASS | Archive toast; project visible in Archive; Restore returned same project ID with 12 active linked tasks. |
| Quick Capture confirm and canonical readback | PASS | Confirmed one tomorrow task; local API readback shows exactly one new task dated 2026-10-12, unchanged event/block counts, and existing block linked to original task ID. Canceled feedback has zero submissions. |

Goal and project were created through existing UI before the disposable populated fixture was linked. Local fixture readback: 13 tasks (12 seeded plus one confirmed), one goal/project/habit/event/block/review; zero finance transactions and Feedback records. Only one confirmation task, date/due date 2026-10-12, block references an existing task ID. Second onboarding account had zero unconfirmed records. [Readback](verification/fixture-audit-result.json). [Cleanup](verification/fixture-cleanup-result.json) confirms both accounts absent and all ten audited tables empty for their IDs. These are isolated localhost fixtures, not production samples.

## QA-01 through QA-18 guards

These tests ran in the fresh full unit or local integration suite. A PASS here means automated coverage, not that each scenario was manually repeated on every route/device.

| Guard | Contract | Test evidence | Status |
|---|---|---|---|
| QA-01 | Weekly recurring cohort | src/core/tasks/queries.test.ts | PASS automated |
| QA-02 | Planned date wording | src/components/planning/PlanGoalOverview.test.tsx; src/core/planning/print-task-date-status.test.ts | PASS automated |
| QA-03 | TH/EN duration | src/lib/format.test.ts | PASS automated |
| QA-04 | Accessible sales input | src/components/domain/EntryForm.test.tsx | PASS automated |
| QA-05 | Single Feedback thanks state | src/components/feedback/FeedbackHost.test.tsx; src/integration/feedback-releases.integration.test.ts | PASS automated |
| QA-06 | Rescue Undo after reload | src/components/planning/RescueReview.test.tsx; src/integration/schedule-conflicts.integration.test.ts | PASS automated |
| QA-07 | Timed versus all-day capture | src/components/domain/QuickCapture.test.tsx; src/core/capture/confirm-payload.test.ts | PASS automated |
| QA-08 | Habit effective start | src/core/habits/queries.test.ts | PASS automated |
| QA-09 | Review week isolation | src/components/reviews/WeeklyReviewForm.test.tsx; actual browser save/reload/week switch | PASS automated + browser |
| QA-10 | Habit pressed state | src/components/habits/HabitList.test.tsx | PASS automated |
| QA-11 | Persistent event overlap | src/integration/schedule-conflicts.integration.test.ts; src/integration/task-card-schedule.integration.test.ts | PASS automated |
| QA-12 | Daily-plan date isolation | src/components/planning/DailyPlanForm.test.tsx | PASS automated |
| QA-13 | Quarterly goal edit | src/components/domain/GoalForm.test.tsx | PASS automated |
| QA-14 | Duration bounds and guidance | src/components/domain/TaskForm.test.tsx | PASS automated |
| QA-15 | Moved occurrence identity and accessible distinction | src/core/domain/dayplan.test.ts; src/components/domain/TaskRow.test.tsx | PASS automated |
| QA-16 | Singleton task groups | src/integration/task-cards.integration.test.ts | PASS automated |
| QA-17 | Skipped is not completed | src/core/domain/dayplan.test.ts; src/components/domain/TaskList.test.tsx; src/app/(app)/today/page.test.tsx | PASS automated; print skipped-state browser NOT RUN |
| QA-18 | Locked/stale/inactive guidance | src/components/planning/TimeBlockActions.test.tsx; src/integration/schedule-conflicts.integration.test.ts | PASS automated |

## Not fully exercised

Physical mobile/touch and screen-reader testing, real OAuth/Calendar provider connections, password-recovery email submission/reset, physical printing/PDF output, every photo and recurrence variant, and exhaustive browser create/delete/Undo coverage are NOT RUN. Persistent authorization/conflict/idempotency/Undo cases are covered by local integration, not claimed as fresh physical-device coverage. Feedback success was verified by component/integration tests; actual browser workflow stopped at cancel, avoiding messages. No external provider calls, user data deletion, commit or deployment.

A React hydration attribute warning appeared when a global dialog opened during streamed navigation. The saved log is [here](verification/dialog-hydration-warning.json); subsequent normal reload worked. Its cause and clean production-server reproduction remain unresolved.
