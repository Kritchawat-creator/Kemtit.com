# Route UI inventory — 11 October 2026

Source inventory before implementation. Current user authorization: implement real product source now. Planner Design #1 and existing modern-minimal tokens govern this consolidation.

| Route | Family | Header | Existing controls |
| --- | --- | --- | --- |
| `/archive` | app | shared | page-owned |
| `/calendar/events` | app | shared | toolbarStart, toolbarEnd |
| `/calendar` | app | shared | toolbarEnd |
| `/dashboard` | app | purpose-specific / redirect | page-owned |
| `/entries` | app | purpose-specific / redirect | page-owned |
| `/finance` | app | shared | page-owned |
| `/goals/[id]` | app | shared | toolbarStart, toolbarEnd |
| `/goals` | app | shared | toolbarStart, toolbarEnd, segmented |
| `/inbox` | app | shared | toolbarEnd |
| `/insights` | app | shared | segmented |
| `/life` | app | shared | page-owned |
| `/more` | app | shared | page-owned |
| `/plan` | app | shared | toolbarStart, toolbarEnd, segmented |
| `/rescue` | app | shared | toolbarEnd |
| `/reviews` | app | shared | page-owned |
| `/settings` | app | shared | page-owned |
| `/tasks` | app | shared | page-owned |
| `/today` | app | shared | page-owned |
| `/updates/[id]` | app | shared | page-owned |
| `/updates` | app | shared | page-owned |
| `/work/projects/[id]` | app | shared | toolbarStart, toolbarEnd |
| `/work/projects` | app | shared | page-owned |
| `/work/sales` | app | shared | page-owned |
| `/login` | auth | purpose-specific / redirect | page-owned |
| `/onboarding/first-goal` | auth | purpose-specific / redirect | page-owned |
| `/onboarding/focus` | auth | purpose-specific / redirect | page-owned |
| `/onboarding/persona` | auth | purpose-specific / redirect | page-owned |
| `/onboarding/starter` | auth | purpose-specific / redirect | page-owned |
| `/register` | auth | purpose-specific / redirect | page-owned |
| `/today/print/daily` | print | purpose-specific / redirect | page-owned |
| `/today/print/weekly` | print | purpose-specific / redirect | page-owned |
| `/` | entry | purpose-specific / redirect | page-owned |
| `/prototype` | prototype | purpose-specific / redirect | page-owned |

## Preserve / approved exceptions

- Auth and onboarding keep the purpose-built auth shell and existing form validation. Print routes keep printable layout; `/prototype` remains separate.
- Today retains its operational workflow. Calendar timeline, analytical charts, detail forms and goal dials retain their domain layout.
- Existing shell owns gutters (381/761/1151 breakpoints), expanded/collapsed sidebar 230/72px. No extra main or global state store.
- URL state, date arithmetic, ISO identity, Buddhist/Gregorian display, Sunday week start, Bangkok today, role gates and canonical data remain unchanged.
- Evidence before: 10 real routes × 3 viewports × TH/EN in connected Chrome; finance overflows at390 (TH404 / EN436).
- Dynamic details and restricted role pages require suitable owned fixtures; inventory is not browser verification.
