# Fresh route inventory

30 routes × 2 locales × 4 widths = 240 settled page states. All returned 200 after their expected navigation, with no document overflow and no page JavaScript errors.

The latest retained inventory contains 4,454 visible control observations (8,032 including hidden controls). This is rendered-route coverage, not a claim that every control was clicked. See the action ledgers, connected-Chrome cases and E2E reports for exercised behaviors.

| Route | Settled states | Destination | Overflow / page errors |
| --- | ---: | --- | --- |
| `/` | 8/8 | `/login` | None |
| `/archive` | 8/8 | `/archive` | None |
| `/calendar` | 8/8 | `/calendar` | None |
| `/calendar/events` | 8/8 | `/calendar/events` | None |
| `/dashboard` | 8/8 | `/today` | None |
| `/entries` | 8/8 | `/work/sales` | None |
| `/finance` | 8/8 | `/finance` | None |
| `/goals` | 8/8 | `/goals` | None |
| `/goals/a9ee9e77-bd84-4187-9ed2-e145ae146ba5` | 8/8 | `/goals/a9ee9e77-bd84-4187-9ed2-e145ae146ba5` | None |
| `/inbox` | 8/8 | `/inbox` | None |
| `/insights` | 8/8 | `/insights` | None |
| `/life` | 8/8 | `/life` | None |
| `/login` | 8/8 | `/login` | None |
| `/more` | 8/8 | `/more` | None |
| `/onboarding/first-goal` | 8/8 | `/onboarding/starter` | None |
| `/onboarding/focus` | 8/8 | `/onboarding/focus` | None |
| `/onboarding/persona` | 8/8 | `/onboarding/persona` | None |
| `/onboarding/starter` | 8/8 | `/onboarding/starter` | None |
| `/plan` | 8/8 | `/plan` | None |
| `/register` | 8/8 | `/register` | None |
| `/rescue` | 8/8 | `/rescue` | None |
| `/reviews` | 8/8 | `/reviews` | None |
| `/settings` | 8/8 | `/settings` | None |
| `/tasks` | 8/8 | `/tasks` | None |
| `/today` | 8/8 | `/today` | None |
| `/updates` | 8/8 | `/updates` | None |
| `/updates/c452d2ce-e248-42d2-ac89-ff68a6934842` | 8/8 | `/updates/c452d2ce-e248-42d2-ac89-ff68a6934842` | None |
| `/work/projects` | 8/8 | `/work/projects` | None |
| `/work/projects/53065dae-a8e4-4846-a6fb-44a0ed0adb0b` | 8/8 | `/work/projects/53065dae-a8e4-4846-a6fb-44a0ed0adb0b` | None |
| `/work/sales` | 8/8 | `/work/sales` | None |

Native Settings file inputs account for eight unlabeled DOM-collector observations; connected Chrome exposes the browser-native Choose File control. Settings checkbox and switch labels were verified in the accessibility tree.
