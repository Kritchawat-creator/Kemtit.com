# Production reference integration acceptance

This ledger describes the approved presentation and interactions. A row is complete only with current source and verification evidence. Existing canonical actions remain the authority for mutations.

| Surface | Acceptance |
| --- | --- |
| Shell | Consistent typography, calm surfaces, reachable role-appropriate navigation, no unexplained task badge, mobile navigation and keyboard focus preserved |
| Today | Priorities and schedule lead; real goals, habits, bills and notes are visible supporting sections; selected-day/scope data and limits remain consistent |
| Calendar | Initial Day view independent from Planner; full-day half-hour slots start date/time-prefilled task capture; review then confirm, cancellation no write; occupied entries remain editable; named week/month items, textual type key and overflow |
| Tasks | Search/filter and list/card parity; meaningful counts; planned date and deadline distinct; edit/completion/link identity preserved |
| Inbox | Unplanned tasks and notes remain canonical; accessible planning and cancellation do not create duplicate records |
| Planner | Year/month/week and scope retain query state; factual scheduled capacity; linked goals/actions; replan/deadline/undo contracts preserved |
| Projects / Sales | Real linked progress and entries; role access retained; sales and finance records remain distinct |
| Goals | Hierarchy and metric/checklist semantics retained; clear progress, period/domain and linked tasks; create/edit remain available |
| Routine | Named checklist/history, reversible completion and existing creation/edit/link controls |
| Finance | Valid selected-month state across totals, budget, transactions and draft dates; decimal validation; real actual versus budget; review before transaction/budget/bill changes |
| Insights | All seven reports retained; metrics show subject, period and denominator; visible legends |
| Review | Weekly evidence alongside input, persistence and carryover preserve dates/identity |
| More / Settings | Real profile/role/focus/scope controls retained, accessible module links, Feedback and Updates remain separate |
| Capture | Every supported canonical kind remains distinct; complete visible review; back/edit retains draft; cancellation no write; no unsupported fields silently ignored |

## Current verification matrix

- Baseline Vitest: 128 files passed, 12 skipped; 707 tests passed, 28 skipped.
- Baseline TypeScript: failed at the already modified Sidebar test because Testing Library's `ByRoleOptions` does not support `exact`. Corrected; final serial TypeScript check passed.
- Baseline ESLint: zero errors, ten existing warnings. Local Supabase scheduling/linked-task/daily-priority suites: all three files and eleven tests passed after sandbox network access was enabled for the loopback test target.
- Browser baseline: authenticated local Calendar, Today, Tasks, Goals, Life, Finance and Settings inspected; five representative page screenshots and route measurements retained in `baseline/`.
- Final unit tests: 137 files passed, 12 skipped; 747 tests passed, 28 skipped.
- Final TypeScript, production build and `git diff --check`: passed. Lint: zero errors, eight existing warnings; scoped changed-component lint: zero warnings.
- Local database: six selected suites, seventeen tests passed with unchanged assertions and timeouts; isolated fixture users cleaned by the suites.
- Current browser layout: sixteen surfaces at 1440×1000, 768×1024, 390×844 and 360×800 in Thai and English; 128/128 passed. This verifies layout/rendering, not every action on every size.
- Current browser interaction: 18/18 cases passed; complete case data is in `functional-cases.json`. All seven Insights reports inspected in both languages.
- Calendar: bare route activates Day; actual click-to-capture saved 09:00–09:45, reload retained it, occupied slots open the existing schedule editor, late-slot draft cancellation saved nothing. Month grid and selected-day agenda both count one linked task/block. No new React error after the keyed capture-layer fix.
- Goals/Settings: existing capabilities preserved, route layout and goal-kind/required-field validation checked. Goal detail fixtures, Sales writes under Seller role, external providers and hosted execution are not claimed as browser-verified.

External calendar providers, LINE delivery, physical devices and production deployment require separate configured environments. A local UI or skipped integration test is not evidence that those integrations passed.
