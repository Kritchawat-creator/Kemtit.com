# Real-source UI consistency delivery — 11 October 2026

The owner requested implementation in the existing application. Shared controls and the page migrations below are implemented in product source. This report records fresh local evidence; historical reports and the proposal are not new test results. No deployment or commit was requested.

## Implemented behavior

- Existing `PageHeader` now has stable title/action/meta placement and a separate wrapping `PageToolbar`, including legacy toolbar-end-only callers.
- Shared SSR `ViewTabs`, `FilterChips` and compact `SegmentedNav` use one link/disabled primitive. Full-width segmented presentation is explicit rather than universal.
- Presentation-only `PeriodNavigator` is used by Planner, Calendar, Finance, Reviews and Today. Existing domain date arithmetic and URL builders retain ownership.
- Planner uses approved underline Year/Month/Week tabs, independent scope chips and one period label. Calendar and Insights controls move into the same header/toolbar composition; Goals and Tasks use their appropriate filter/view controls.
- Finance has a localized direct month/year picker with Buddhist/Gregorian display and Gregorian ISO URLs. Escape/outside cancel an unapplied choice. Explicit grid/minimum-width constraints and wrapping transaction rows fix measured populated Finance overflow at narrow widths.
- Navigation destinations, icons, role eligibility and active-route matching are centralized while existing Sidebar/Drawer/BottomNav ordering and the separate Settings footer remain intact.
- Life removes redundant nested metric borders. Today keeps its operational hero and seven-day strip; its hero inset is an intentional exception, while typography comes from the shared header.

The task-only source diff contains no changes to `src/core`, `src/shared-services`, `src/lib`, `src/i18n`, schema, runtime auth or provider code. No dependency or global business store was added. Other shared-header callers inherit the contract without unnecessary route rewrites. Compatibility/navigation-rail code is retained rather than deleted based on empty graph callers.

## Fresh verification

| Check | Actual result | Evidence |
| --- | --- | --- |
| Pre-change unit baseline | 140 files / 755 tests passed; 12 files / 28 integration tests skipped | `unit-baseline.log` |
| Final full Vitest | 143 files / 771 tests passed; 12 files / 28 integration tests skipped | `unit-final.log` |
| Local database integration | 12 files / 28 tests passed with integration enabled | `integration-local-network.log` |
| ESLint | Exit 0; 0 errors / 8 warnings in unchanged files | `lint.log` |
| Next route type generation + TypeScript | Exit 0; repeated after final E2E/test-only updates | `typecheck.log` |
| Optimized production build | Exit 0, webpack/Serwist compile, TypeScript and route generation completed | `build.log` |
| Storybook production build | Exit 0; shared toolbar, narrow wrapping, disabled and picker/scroll examples included | `storybook.log` |
| Production Chrome E2E | 2 ordinary passing tests and 1 explicitly expected failure for the verified pre-existing no-JS limitation | `e2e-verified.log`, `nojs-baseline-result.json` |
| Connected Chrome core layout matrix | 120/120: 10 routes x TH/EN x 320/360/390/768/1024/1440px; no document horizontal overflow or Next error overlay | `after-browser.json` |
| Additional shared-header pages | 56/56: Archive, Calendar Events, More, Rescue, Settings, Updates, Sales; TH/EN at 320/390/768/1440px; no document overflow | `remaining-route-browser.json` |
| Connected Chrome functional checks | 35 passing recorded cases | `functional-cases.json` |
| Source snapshot integrity | 581 source files matched the isolated validated snapshot | `validated-source-hashes.json` |
| Formatting | Two full-file warnings remain in Sidebar E2E and Today; both also fail formatting in the original baseline. Other task files passed. No unrelated formatting rewrite was performed. | `format.log`, `format-baseline.log` |

The isolated build lives outside the checkout and uses installed dependencies. Its `.next` is separate from the existing dev server on port 3000. The package-manager wrapper refused the dependency symlink, so the exact build/typegen/tsc/Storybook script executables were run directly; dependencies were not reinstalled. The first sandboxed integration attempt could not connect to localhost; the permitted local-network rerun passed all 28 tests.

E2E's reporter prints `3 passed` because expected failures count as successful execution. **That does not mean the no-JS UI works.** Ordinary passes cover populated Finance in both locales at 320/360/390px with long content/large amounts, and Sidebar navigation/active state/expanded-collapsed modes in both locales with no page errors. Disposable local fixture accounts were cleaned up. A stale Sidebar badge assertion was updated to the pre-task, count-free label contract; the production badge behavior was not changed to satisfy an obsolete test.

## Interaction and visual evidence

Planner's nine view/scope combinations, year-boundary arrows, browser back/forward and goal-detail return retained expected URLs. Calendar retained Day default, Day/Week/Month selection, selected-date/time slot capture and occupied-slot restrictions; cancellation preserved the visible empty-slot count. Insights' seven reports remained selectable without document overflow. Tasks retained search/status state and list/card result parity.

Finance's totals and budgets matched the baseline for six selected months (`finance-baseline-data.json` / `finance-after-data.json`). Thai year 2567 + February navigated to `month=2024-02`. Picker Escape and invalid years were checked. Global Quick Capture opened one dialog, prepared a task preview and cancelled. Original Thai locale and expanded Sidebar preference were restored after browser QA; viewport overrides were reset.

Shared core headings align to shell gutters of 12/16/24px; Today adds its intentional hero inset. Sidebar measured 230px expanded / 72px collapsed. Keyboard Tab produced a solid 2px visible focus outline on ViewTabs; Thai narrow targets measured at least 44x44px. Measured sample contrast on the page background: focus 5.49:1, inactive text 5.58:1, selected text 7.03:1. These are checks of the changed controls, not a claim of whole-app accessibility certification.

See [matched Planner comparisons and cross-page galleries](GALLERY.md). Desktop comparisons use the same 1440x1000 viewport/locale; Planner tablet 768x1024 and mobile 390x1000 are also matched. Other screenshots document responsive rendering. There are 60 pre-change core screenshots and current core/additional-route evidence in `evidence/`.

## Preserved boundaries and known limits

- **No JavaScript:** Runtime baseline production build on a separate port showed Finance's heading/native month input with JS enabled, but only the app shell without JS. The existing async route/loading boundary also hides the new fallback form. The separately annotated expected-failure test asserts fallback visibility after fixture/auth sanity checks. Fixing route streaming is separate rendering work, not claimed as completed here.
- **Review drafts:** A draft survives Review/Edit toggling within its week. Changing weeks discards an unsaved draft in the pre-existing keyed form. Saved-review persistence is unchanged; no cross-week draft store was introduced.
- Real-device Safari/iOS, screen-reader interaction, actual 200% browser zoom, reduced-motion interaction and every domain CRUD path were not exhaustively tested. Auth/onboarding registration was exercised by local E2E; unchanged auth/print/detail families retain their layouts. Owned goal detail was checked manually. Project-detail/release-detail and hosted provider workflows are not covered by the 176 responsive cases.
- Hosted OAuth, external calendar/LINE delivery, production migrations and deployment were not exercised. Agent visual comparison does not replace owner visual signoff.

## Impact and review

GitNexus pre-edit impact classified shared PageHeader and SegmentedNav as CRITICAL; callers/processes were reported before edits. UNKNOWN route/file results were checked against actual source entrypoints and callers rather than treated as unused. `impact-before.json` records the inventory.

Final `detect_changes(scope=all)` completed with no partial/truncated flag, with CRITICAL risk across the dirty checkout. Its totals include unrelated original changes and reflect the existing index; newly added controls also receive direct source/test review. This is not a claim of zero affected flows. Source/UI, unit, local integration, browser and build checks cover the changed shared surfaces. No commit was made.

Original dirty source is retained in `baseline-source.tar.gz`, alongside `baseline-status.txt` and `baseline.diff`. Raw snapshot files were moved out of TypeScript/ESLint globs to prevent duplicate-source pollution. [Files changed](FILES_CHANGED.md) and `task-only.patch` compare this task against that dirty baseline rather than mixing earlier work into the delivery.

## Route migration decisions

| Surface | Decision |
| --- | --- |
| Planner | Compact views/scopes/period controls implemented and compared before/after across widths |
| Finance / Calendar / Reviews | Shared period/header composition implemented; Finance localized picker and overflow repair verified |
| Insights / Goals / Tasks | Report/view/filter semantics separated; real query state retained |
| Life / Today | Focused visual simplification; operational hero/strip retained |
| Calendar Events | Toolbar composition refined |
| Inbox / Archive / More / Rescue / Settings / Updates / Sales | Shared-header/navigation contract inherited; responsive rendering verified |
| Projects / details | Shared-header inheritance; authorization preserved; exhaustive owned detail QA not claimed |
| Auth / onboarding / print / prototype / compatibility routes | Existing shells/domain layouts retained; no visual rewrite or route deletion |

The authorized real-source implementation is delivered. Formal acceptance of every plan gate remains subject to the explicitly listed limits and owner visual review.
