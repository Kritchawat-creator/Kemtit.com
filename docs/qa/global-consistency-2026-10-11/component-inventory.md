# Reuse inventory — 11 October 2026

| Owner | Decision | Reason |
| --- | --- | --- |
| AppShell / ShellFrame / TopBar | Keep | Existing auth hosts, data, canonical gutters and responsive navigation |
| PageHeader | Refine | One stable title/action/meta contract; maintain legacy prop compatibility |
| PageToolbar | Extract | Repeated cross-page controls need stable composition |
| SegmentedNav | Refine | Existing server-rendered links and disabled state; explicit compact visual variants |
| ViewTabs / FilterChips | Extract small semantic wrappers | Distinguish view navigation from scope/status filters without duplicate link behavior |
| PeriodNavigator | Extract presentation | Planner / Calendar / Finance / Review retain their domain date shifts |
| Locale month selection | Refine finance leaf | Localized year/month display with ISO route identity; no native month-display dependence |
| nav-items | Refine canonical metadata | Sidebar / drawer / bottom navigation preserve role visibility and device grouping |
| Date/format/planning/calendar/finance domain | Keep | Existing storage, period semantics, shifts and canonical query ownership |
| QuickAddHost / FeedbackHost / notifications | Keep | One global entry point and existing prepare/review/confirm and pending behavior |
| Radix primitives / Button / EmptyState | Keep | Existing focus, keyboard, overlay and state mechanisms |
| Calendar timeline / goal cards / analytical charts | Leave page-specific | Similar visual borders do not establish equivalent behavior |
| NavigationRail / compatibility routes | Retain pending proof | No deletion based on zero graph callers |
| Background shared-services | Keep | Jobs/events/LINE services are outside presentation scope |

No new dependency, persistence layer, schema or business service is required. Tests and browser evidence describe actual verified scope separately from static source inventory.
