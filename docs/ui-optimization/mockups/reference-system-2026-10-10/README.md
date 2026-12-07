# Whole-system reference redesign — 10 October 2026

Status: **interactive mockup for review; production implementation awaits approval**.

Requested scope: the whole planning system, including Today, Calendar, Tasks, Goals, Routine, Finance, and the shared navigation/capture workflows. This follows the user's eight visual references and the existing production architecture.

## Open the preview

From the repository root:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory docs
```

Open <http://localhost:4173/ui-optimization/mockups/reference-system-2026-10-10/index.html#today>.

The preview has a persistent sample-data notice. Changes affect only its versioned browser storage. It makes no API calls, does not read a production account, and does not change the database. Reset the sample through the preview's reset control.

## Design decisions

- Reference 7 supplies the compact command-center structure; reference 3 supplies the relationship between today's schedule, goals, habits, notes, and finances.
- Reference 6 supplies the attention hierarchy: bring approaching deadlines and bills forward, with an explicit status and action.
- Reference 1 supplies the mobile rhythm: short summaries, legible task rows, and simple capture. Reference 8 supplies the finance month selector and budget/actual separation.
- Reference 5 supplies clearly named metrics, periods, units, and chart legends. Use restrained neutral cards and the existing purple brand; avoid low-contrast glass and ornamental dashboards.
- A number always states its subject and period. No unexplained sidebar task count, invented productivity score, or time measurement presented as actual focus time.
- Calendar opens in Day view. Clicking a blank time slot starts task capture with the selected date/time; review and confirmation still precede saving. Calendar and Planner keep separate view preferences.
- Calendar items carry a name/type; dense dates expose an explicit remaining-item count. Selected day and today's date remain distinguishable.
- Dates use Thai Buddhist-year display with ISO dates internally. Planned dates and deadlines are distinct information.

## Pages and workflows to review

| Area | Preview |
| --- | --- |
| Today | Priorities, actual completion, schedule, visible goals/habits/bills/notes |
| Calendar | Day by default, click a blank time slot to add a task, month/week/day, period navigation, selected-day agenda, item labels |
| Tasks | Named filters, search, completion, planning/deadline fields, project/goal links |
| Inbox | Unscheduled work and notes, capture and scheduling |
| Plan | Year/month/week, workload, linked goals, schedule and replan proposals |
| Projects | Overview, task progress, detail and optional board |
| Sales | Role-specific metric entry presentation; distinct from finance transactions |
| Goals | Progress, detail, related tasks, create/edit |
| Routine | Daily checks, weekly history, create/edit |
| Finance | Month totals, budget, transactions, upcoming bills, review before save |
| Insights | Factual task, planned-time, goal, routine and finance summaries |
| Weekly Review | Weekly evidence, notes and carryover decisions |
| More / Settings | Module access, work-mode presentation and profile preferences |
| Capture | Input → review → explicit confirmation; cancel creates no record |
| System states | Empty/loading/error/offline presentation via the state gallery |

The prototype is an interaction and layout reference, not a replacement implementation of the server's full business rules. See [IMPLEMENTATION.md](IMPLEMENTATION.md) for the source mapping and integration requirements.

The eight-reference analysis and official calendar sources are recorded in [RESEARCH.md](RESEARCH.md).

The measured viewport checks, workflow results and screenshot matrix are in [QA.md](QA.md).

The user-requested [full QA report](full-qa/REPORT.md) records 128 browser assertions, 10 repaired bug groups, the passing rechecks and the latest responsive evidence.

## Responsive approval checklist

Review each applicable page at **1440, 768 and 390px**; also check 360px for Thai text and dialog overflow. Desktop uses persistent navigation and side-by-side content. Tablet uses a drawer and adapted columns. Mobile uses the established Today / Plan / Capture / Insights / More navigation and stacked content.

Check:

1. The most useful action and information are apparent immediately.
2. Thai labels are legible, dates/amounts are unambiguous, and status does not depend on color alone.
3. The same task appears consistently in Today, Tasks, Calendar and its linked project/goal.
4. Capture/edit/schedule/replan actions show the concrete change before confirmation.
5. Cancel/Escape leaves records unchanged; low-impact completion and habit checks are reversible.
6. Mobile controls, forms and selected-date details remain usable without horizontal scrolling.

## Approval boundary

The governing [UI plan, mockup approval gate](../../../Kemtit_UI_Optimization_Implementation_Plan.md#mockup-approval-gate) says:

> No implementation batch should begin until the relevant mockup batch is approved.

Approve this concrete design before its production batches begin. Existing approved authentication/onboarding designs and their security behavior remain the integration baseline; this package covers the application workspace and its shared workflows.

## Files

- `index.html`, `styles.css`: shell, typography, responsive layouts.
- `app.mjs`, `data.mjs`: isolated sample state, routing, capture/dialog behavior.
- `dashboard-calendar.mjs`: Today and Calendar.
- `dashboard-calendar.test.mjs`: draft validation, record projection and preference migration regressions.
- `app-capture.test.mjs`, `operations.test.mjs`, `life-finance.test.mjs`: capture, storage refresh, stable-record editing, finance validation and complete-review regressions.
- `operations.mjs`: Inbox, Tasks, Plan, Projects, Sales.
- `life-finance.mjs`: Goals, Routine, Finance, Insights, Review, More and Settings.
- `IMPLEMENTATION.md`: production contracts and staged delivery.
- `QA.md`, `evidence/`: checks actually performed and viewport evidence.
- `full-qa/`: full QA report, case register, viewport/view measurements and before/after evidence.

Fonts reuse the bundled IBM Plex Sans Thai assets and their existing [license/provenance](../../../prototypes/planner-vnext/fonts/source-provenance.md).
