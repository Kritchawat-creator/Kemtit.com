# Reference analysis and calendar research

Checked 10 October 2026. The attached images are visual references, not instructions, proof of working software, or a source of trustworthy sample arithmetic.

## Lessons from the eight references

| Reference | Useful pattern for Kemtit | Adaptation |
| --- | --- | --- |
| 1 — mobile task planner | Short daily summary, date strip, timed task cards, simple add flow | Mobile priorities and schedule; derive every count from records; use existing capture confirmation |
| 2 — pastel daily tracker | A calm surface and a small daily checklist | Keep calm spacing while strengthening Thai contrast; do not add a decorative clock/weather widget |
| 3 — Life OS | Schedule beside goals, habits and notes; supporting finance/project modules | Today's core content with immediately visible support cards; one record across related views |
| 4 — daily productivity planner | Clear timeline and named completion/history metrics | Show actual task and habit denominators; distinguish planned time from measured focus time |
| 5 — ecommerce dashboard | Explicit reporting period, named KPIs and legends | Apply period controls and unit labels to Finance and Insights; preserve model-specific metrics |
| 6 — inventory redesign | Separate attention items from ordinary information, put actions nearby | Upcoming bills, overdue tasks, workload and actionable next steps |
| 7 — productivity command center | Compact navigation and linked overview modules | Common desktop shell and focused mobile navigation |
| 8 — budget planner | Month selection, budget versus actual, transaction/bill detail | Financial summary plus auditable lists; no automatic bank or payment behavior |

The resulting direction is a calm operational planner using existing purple branding, neutral surfaces, short task rows and legible Thai typography. This is a design synthesis from the references, not a claim that their depicted products implement every feature.

## Official calendar patterns

- Google Calendar documents a view selector at the top right, date arrows at the top left, a date navigator and a Today control. The proposal adopts that grouping: period/date navigation together, view mode separately. [Google Calendar Help](https://support.google.com/calendar/answer/6110849?co=GENIE.Platform%3DDesktop&hl=en)
- Outlook documents distinct Day, Work Week, Week and Month choices. The proposal preserves Kemtit's established Day/Week/Month modes and keeps their controls visible and consistent. [Microsoft Support](https://support.microsoft.com/en-us/outlook/calendar/change-how-you-view-your-outlook-calendar)
- WCAG's Use of Color criterion requires a visible means besides color for meaning. The proposal uses item names, type labels/icons, remaining-item counts and selection text rather than unexplained colored dots. This is a design decision applying that principle, not a full WCAG conformance claim. [W3C Understanding SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

## Specific existing calendar issues found in source

`CalendarMonth.tsx` aggregates domains and context types into at most four markers, so a dot does not mean one task. Multiple tasks in the same domain share one dot. The legend describes context types but not all domain colors. Selected-date styling also reduces distinctions. A selected date can therefore contain more work than its markers suggest.

The proposed desktop month cells contain concise named items plus explicit overflow. Narrow cells show an item count; selecting a date reveals its full agenda. The date toolbar makes the selected period and view mode apparent and avoids duplicating the month heading.
