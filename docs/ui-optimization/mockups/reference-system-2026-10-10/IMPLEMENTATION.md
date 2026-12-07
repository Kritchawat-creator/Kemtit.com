# Production handoff for the whole-system reference redesign

Status: proposed implementation after mockup approval. Source inspection performed on 10 October 2026. The sample preview is deliberately separate from production.

## Existing capability and proposed presentation

| Production route/source | Existing capability verified in source | Presentation change |
| --- | --- | --- |
| `src/app/(app)/today/page.tsx` | Selected-date/scope day plan, priority order, tasks, events, blocks, habits, goals, bills, notes, capacity | Bring supporting goals/habits/bills/notes out of the single collapsed details section; prioritize schedule and today's three priorities |
| `src/app/(app)/calendar/page.tsx`; `src/components/domain/CalendarNav.tsx`; `CalendarMonth.tsx`; `RangeView.tsx` | Day/week/month, range navigation, task/event/block/bill context, selected-day details | Day as initial view; blank-slot task capture with date/time prefilled; unified date/view toolbar; named items and overflow, complete textual key where color is retained |
| `src/app/(app)/tasks/page.tsx` | Planned/all/done/overdue views, query search, list/cards, task creation and goal/project options | Compact searchable task library, explicit result counts and separate planning/deadline labels |
| `src/app/(app)/inbox/page.tsx` | Unscheduled tasks, notes, capture, planning actions | Clear intake → schedule flow, accessible detail forms |
| `src/app/(app)/plan/page.tsx` | Year/month/week, scope, period goals, goal next actions, tasks/events/bills | Consistent period controls, capacity and next actions, linked goal drilldown |
| `src/app/(app)/goals/page.tsx`; `goals/[id]/page.tsx` | Period hierarchy, domain filtering, progress, wizard and detail | Readable progress cards, connected tasks/actions; preserve year→month→week relationships |
| `src/app/(app)/life/page.tsx` | Habit creation/checks, week stats/history, life goals | Today's check list plus named weekly history, support goal links |
| `src/app/(app)/finance/page.tsx` | Transactions, monthly summary/budget, bills, finance-goal entries/settings | Clear monthly totals and actual versus budget, transactions and bill attention list |
| `src/app/(app)/insights/page.tsx` | Overview/productivity/time/finance/goals/routine/life-balance reports | Preserve seven reports, expose factual denominators/periods and explicit legends |
| `src/app/(app)/reviews/page.tsx` | Week navigation, previous review, task/habit/planned-time evidence, carryover tasks | Evidence alongside review input and concrete next-week decisions |
| `src/app/(app)/work/projects/page.tsx`; `work/projects/[id]/page.tsx` | Role-conditioned projects, creation, goals and project detail | Project progress from linked tasks; optional board preserves canonical status values |
| `src/app/(app)/work/sales/page.tsx` | Seller mode, monthly work metric goal, canonical goal Entries | Entry summary tied to goal; do not silently convert sales Entries into FinanceTransactions |
| `src/app/(app)/more/page.tsx`; `settings/page.tsx`; layout navigation | Role-conditioned access, profile/settings, desktop/mobile navigation | Shared shell spacing and accessibility; retain real settings and role restrictions |
| `src/core/capture/actions.ts`; existing QuickCapture | Canonical capture and related path revalidation | Input → proposal/review → confirm presentation; retain authorization, validation and idempotency |

## Preserve the production contracts

1. The same canonical Task ID backs all views. Editing a task does not create a replacement. Completion must retain actual goal-progress semantics; do not equate metric goals with task counts.
2. Keep planned date, deadline and time blocks distinct. A linked TimeBlock references its task; its calendar representation must not cause two independently editable copies of the same task.
3. A replan preview changes only explicitly selected fields after confirmation. Keep deadlines, task status, goal/project links and unrelated records intact. Preserve undo and concurrency handling.
4. Sales Entries, FinanceTransactions, Bills and goal Entries remain distinct models. Existing explicit linking rules control any cross-record updates. Marking a bill paid is a record update, not payment execution.
5. Scope filters apply consistently to cards, lists, metrics and empty states. Navigation/query state continues to support bookmarks, reload and browser back.
6. Use existing `next-intl` catalogs and formatter/date helpers. Production requires both Thai and English visible and accessible copy; the first mockup is Thai. Thai displays Buddhist years, English Gregorian years, with ISO storage and Bangkok semantics retained.
7. Every production mutation keeps current user authorization, server input validation, data integrity, confirmation rules, idempotency and error handling. The prototype's local state cannot validate these.
8. Preserve Feedback's exact topic-only flow and keep it separate from Release Notes. No team/collaboration features, bank sync, weather, new AI provider or external calendar write is implied by these references.
9. A Calendar slot click starts capture rather than writing a task. Carry the clicked date/time through review and confirmation; keep the deadline independent. Clicking an existing item must not create a new task. Calendar and Planner view preferences remain separate, and any default-view migration preserves records and subsequent explicit choices.

## Batches after approval

| Batch | Scope | Required evidence |
| --- | --- | --- |
| 1 | Shared shell, page header, navigation, date/view controls and capture presentation | GitNexus impact for touched symbols; Thai/English and1440/768/390/360 checks; preserve auth/onboarding and route behavior |
| 2 | Today and Calendar | Cross-view same-ID checks; date/week/month boundaries; labels/overflow; priorities and cancellation |
| 3 | Tasks, Inbox, Planner and Projects/Sales | Search/filter/list/card compatibility; deadline versus planned date; role access; edit/replan/undo/link regressions |
| 4 | Goals and Routine | Hierarchy, metric/checklist progress semantics, date history, create/edit/check reversal |
| 5 | Finance | Month rollover, budget and amount validation, transactions/bills, separate entry types, confirmation/duplicate-save checks |
| 6 | Insights, Review, More/Settings and common states | Seven-report parity, factual metrics, carryover/review persistence, offline/error/empty recovery |

Before each production batch: refresh/check graph freshness, run upstream impact, report HIGH/CRITICAL and resolve UNKNOWN through source evidence, capture current baseline, then make scoped edits. Add behavior regressions rather than snapshots mirroring implementation. Run lint/typecheck, applicable unit and browser tests, and the production build when integration reaches that stage. Analyze graph changes before any commit.

## New capability versus visual reference

The references contain weather, focus scores, Pomodoro, financial forecasts, and extra dashboards. Those are not automatically production requirements. This package implements their useful information hierarchy using verified planner capabilities. A month selector or added drilldown must receive explicit server/query-state integration if the current route lacks it; a prototype click alone does not prove backend support.

Approval authorizes translating this visual/interaction system into the existing modules in the batches above. It does not authorize production deployment, external provider writes, data migration, or replacing the domain architecture.
