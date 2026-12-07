# Kemtit.com — Global UI/UX Consistency, Reuse & Shared Services Plan

> **Document type:** Evidence-based UI/UX audit + implementation plan + AI Agent handoff  
> **Date:** 11 October 2026  
> **Status:** **PROPOSED — Planning only; no product source files changed by this document**  
> **Scope:** Whole application (authenticated app + relevant auth/onboarding surfaces)  
> **Priority:** Consistency → Reuse → Global Layout → Global Elements → Global Services → Page refinement  
> **Approved Planner direction:** **Design #1 — Minimal Tabs + Filter Chips**  
> **Related master plan:** `Kemtit_UX_Redesign_Implementation_Plan.md`  
> **Existing implementation plan:** `docs/Kemtit_UI_Optimization_Implementation_Plan.md`  
> **Existing design reference:** `docs/kemtit-ui-design-system.md` (some sections explicitly marked legacy)

---

## 0. Executive decision

**Do not redesign each screen independently again.** First establish one shared presentation contract for the application, reuse existing building blocks, migrate pages in controlled batches, and verify consistency **across pages at the same viewport** as well as within each page.

The repo **already has** an application shell, a shared page header, CSS design tokens, Radix/shadcn-style UI primitives, date/locale utilities, canonical business modules, tests, and working shared services. Therefore **this is a consolidation/refinement plan, not a greenfield Design System or backend rewrite**.

### Non-negotiable outcomes

1. One recognizable Kemtit visual language across all product routes; layouts may vary by task, but shared controls must not.
2. One authoritative definition for each genuinely global design element and navigation rule; no multiple competing implementations.
3. One compact, consistent pattern for date/period navigation; preserve each module's period semantics and URL state.
4. Shared navigation, header, toolbar, view tabs, category filters, buttons, cards, empty/loading/error states, and feedback **where reuse is justified**.
5. Keep Today operational, Insights analytical, Planner Year → Month → Week → Today, and **Prepare → Suggest → Confirm → Auto-connect**.
6. **Do not** alter canonical Task/Event/Bill/Expense/Goal/Habit/Note records, authorizations, business calculations, schema, sync logic, role entitlements, or route contracts solely for visual work.
7. **No fake user data**, no colored left border/stripe on rows or menus, no decorative container nesting, no unnecessary full-width segmented controls.
8. Responsive UX and Thai/English calendar semantics must work identically across views.

### Distinguish evidence

- **CODE-CONFIRMED:** directly observed in the current repository via read-only connector on 11 Oct 2026.
- **SCREENSHOT-OBSERVED:** visible in screenshots supplied on 11 Oct 2026; severity is a UX/design judgment, not a measured end-user benchmark.
- **VERIFY:** needs browser inspection, interaction testing, or further static impact analysis; **not yet claimed as a bug**.
- **PROPOSAL:** target architecture/design, not an existing implementation.

**Audit limitation:** This handoff used static source inspection and previous QA reports. A fresh local browser session, instrumented performance profile, automated test run, real-device testing, and production deployment were **not** executed for this plan. Prior QA results are historical evidence, not new test results.

---

## 1. Current repository baseline — retain and leverage

| Existing capability | Actual source | Reuse decision |
|---|---|---|
| App route/auth boundary | `src/app/(app)/layout.tsx` | Keep auth/onboarding enforcement and global hosts. |
| Application shell | `src/components/layout/AppShell.tsx`, `ShellFrame.tsx` | Reuse; centralize content width/spacing without altering role/quick-add behavior. |
| Global top bar | `src/components/layout/TopBar.tsx` | Keep Quick Capture, notifications, profile and mobile drawer. |
| Desktop/sidebar/mobile navigation | `Sidebar.tsx`, `BottomNav.tsx`, `MobileNavigationDrawer.tsx`, `nav-items.ts` | Consolidate metadata/rules after route + role audit; keep device-specific presentation. |
| Shared Page Header | `src/components/layout/PageHeader.tsx` | Refactor existing API/composition incrementally; do not create a competing header. |
| UI primitives | `src/components/ui/{button,tabs,select,segmented-nav,calendar,popover,dialog, …}.tsx` | Prefer reuse/variants to new dependencies or duplicate controls. |
| Planning/period wrappers | `src/components/domain/PeriodSelector.tsx`, `CalendarNav.tsx` | Migrate to clearer `ViewTabs`, `FilterChips`, `PeriodNavigator` contracts. |
| Central tokens | `src/styles/globals.css`, `src/styles/theme.ts` | Extend **only when a missing semantic token is proven**. |
| Date/locale utilities | `src/lib/date.ts`, `src/lib/format.ts`, `src/i18n/config.ts` | Retain ISO dates and Buddhist/Gregorian display behavior. |
| Business period logic | `src/core/planning/planner.ts`, `src/core/domain/calendar.ts`, `src/core/finance/month.ts` | Do not duplicate or relocate business calculations into UI components. |
| URL/return links | `src/core/planning/plan-links.ts` | Keep existing validated query/return state and link semantics. |
| Global capture/feedback | `src/components/layout/QuickAddHost.tsx`, `src/components/feedback/FeedbackHost.tsx` | Reuse; do not add a second capture or feedback provider. |
| Background integrations | `src/shared-services/{events,jobs,notifications}/` | **Not a UI styling layer**; preserve job/event/notification services. |
| Validation tools | Vitest, Playwright, Storybook, lint/typecheck/build in `package.json` | Add visual and interaction contracts to existing stack. |

**Existing QA baseline (historical, dated 10 Oct):** `docs/ui-optimization/reference-production-2026-10-10/QA.md` records 747 passing tests, 128/128 responsive rendering cases and 18/18 browser functional cases. These are valuable regression baselines but do **not** prove the selected new design has been implemented, or that every UI component is visually consistent. Do not misrepresent them as tests performed during this planning task.

**Document precedence where guidance conflicts:** current running source + current user-approved decisions > most recent approved implementation docs > legacy design-spec sections. `docs/kemtit-ui-design-system.md` itself marks older persona/navigation/responsive rules as legacy. Avoid reverting modern-minimal tokens to older pastel/pill defaults.

---

## 2. Root-cause audit — findings with evidence and priority

| ID | Status | Priority | Finding / source evidence | User impact / target |
|---|---|---|---|---|
| **CONS-01** | CODE-CONFIRMED | P0 | `src/components/ui/segmented-nav.tsx:30–63`: `w-full` outer rail and `flex-1` options; `PeriodSelector.tsx:17` wraps this unchanged. | Three short choices become stretched, bordered full-width controls. Allow compact width and add distinct semantic variants. |
| **CONS-02** | CODE-CONFIRMED + SCREENSHOT | P0 | `src/app/(app)/plan/page.tsx:85–109` places **two** `PeriodSelector` controls inside `space-y-2`. | Approved redesign: view tabs left, scope filter chips right; remove two giant control rails. |
| **CONS-03** | CODE-CONFIRMED | P0 | `PageHeader.tsx:79–122`: `meta`, `actions`, `toolbarStart`, `toolbarEnd` render into different positions based on which props are supplied and breakpoints. | The same conceptual header has variable composition; normalize placement with a documented header/toolbar contract. |
| **CONS-04** | CODE-CONFIRMED + SCREENSHOT | P0 | `Calendar/page.tsx:72–103` passes a large bordered 3-column toolbar through `PageHeader.toolbarEnd`; `Finance/page.tsx:76–113` passes month actions to `PageHeader.actions`; `Insights/page.tsx:76–82` renders tabs **below** the header separately. | Toolbar placement and composition differ per page. Keep the right elements, but give all pages the same layout rules. |
| **CONS-05** | CODE-CONFIRMED | P0 | Navigation metadata is built in `Sidebar.tsx:80–115` and again in `MobileNavigationDrawer.tsx:34–50`; `nav-items.ts:54–110` contains another model. `BottomNav.tsx` reads one subset. | Drift risk for routes, icons, roles, labels and active state. Establish one source for destination metadata; keep view-specific grouping. |
| **CONS-06** | CODE-CONFIRMED | P0 | Period controls are implemented separately in `plan/page.tsx:137–159`, `reviews/page.tsx:49–68`, `finance/page.tsx:82–111`, `CalendarNav.tsx:43–109`, and `TodayDateNavigation.tsx:36–111`. | Different previous/current/next/date-control appearance and interaction for equivalent tasks. Build a shared presentation contract, keep each domain shift function. |
| **CONS-07** | CODE-CONFIRMED + SCREENSHOT | P0 | Finance renders previous button, native `type="month"`, a submit `Show Month` button and next button, alongside header `meta` (`finance/page.tsx:76–113`). | Crowded, repetitive month navigation; propose clickable month label + compact arrows, using existing `financeMonthWindow` semantics. |
| **CONS-08** | CODE-CONFIRMED | P1 | Planner has period `meta` in header (`plan/page.tsx:88`) and again a prominent date label within separate full-width nav (`:137–159`). Reviews likewise includes header date meta and range label (`reviews/page.tsx:44–68`). | Duplicate period information and added vertical space. Preserve context once prominently; auxiliary text only when semantically distinct. |
| **CONS-09** | CODE-CONFIRMED | P1 | `SegmentedNav` reused on Goals/Insights/Calendar/Planner but represents both view switching and category/filtering; Insights uses scrollable seven-item variant (`insights/page.tsx:61–82`). | One component currently conflates two intents. Prefer an underlying shared link/interaction primitive with purpose-specific `ViewTabs` / `FilterChips` wrappers. |
| **CONS-10** | CODE-CONFIRMED | P1 | `Today/page.tsx:258–264` applies page-specific gradient/card styling to `PageHeader`; other pages render unframed headers. | Important dashboard differences may be intentional, but header typography/spacing/alignment should remain shared. Audit any decorative exception rather than blanket removing it. |
| **CONS-11** | CODE-CONFIRMED | P1 | Code search found many repeated instances of `rounded-xl border border-border bg-bg-surface …` across routes; Life `life/page.tsx:54–105` nests metric panels in a section card. | Repeated markup increases drift risk; create a small `SectionSurface`/`MetricTile` family **only after** grouping truly identical semantics. Do not mass-replace all cards. |
| **CONS-12** | CODE-CONFIRMED | P1 | `Tasks/page.tsx:60–110` renders list/card as primary/outline buttons plus a large form containing a raw `<select>` and submit; Goals uses SegmentedNav; Planner uses two segmented rows. | Shared control hierarchy and filter styles are missing. Distinguish `ViewTabs`, `FilterChips`, `FilterSelect`, `FormSelect`. |
| **CONS-13** | CODE-CONFIRMED | P1 | `src/i18n/config.ts:1–29` specifies TH Buddhist, EN Gregorian, `Asia/Bangkok`; `lib/format.ts` is locale-aware. Finance uses native `<input type="month">` (`finance/page.tsx:93–99`). | Browser-native month input text can follow browser locale rather than app language (as screenshot shows); design a consistent localized display while keeping ISO `YYYY-MM`. Confirm behavior in browsers. |
| **CONS-14** | CODE-CONFIRMED | P1 | `AppShell.tsx:49` already owns main page padding; `ShellFrame.tsx:59–69` owns sidebar offset and background; `TopBar.tsx:32–63` owns sticky global header. | Global layout foundation exists. Add shared container/toolbar spacing at correct ownership level; do not repeat padding fixes in every page. |
| **CONS-15** | CODE-CONFIRMED | P2 | `NavigationRail.tsx` exists but repository text search found no JSX call sites. `nav-items.ts` also includes rail-specific metadata; current `AppShell` uses Sidebar + TopBar + BottomNav. | Possible legacy/dead element: verify dynamic imports/exports/tests and usage before removal; **do not delete solely based on search**. |
| **CONS-16** | SCREENSHOT-OBSERVED | P1 | Insights tabs sit in a large bordered rail; Weekly Review navigation stretches edge-to-edge; Life uses nested cards; Calendar header is visually unbalanced. | Page composition must be normalized, without forcing all domains into identical grids. |
| **CONS-17** | VERIFY | P1 | Accessible keyboard behavior, iOS native date input, touch target sizes, dynamic text, 200% zoom, overflow, focus/disabled patterns. | Audit interaction and accessibility before marking as bugs. Existing QA does not cover every action/viewport combination. |
| **CONS-18** | VERIFY | P2 | AppShell calls `getDayPlan(today)` on shared layout render (`AppShell.tsx:21–25`). | Profile performance/query frequency before optimizing; do not change caching or authorization without measurement. |

### Causal diagnosis

- **Not primarily missing tokens.** Current `globals.css` already has brand, neutral, semantic colors, radii, shadows and typography. The issue is *inconsistent composition and usage*.
- **Not primarily lack of reuse.** `PageHeader` and `SegmentedNav` are reused, but a reusable primitive can still embody the **wrong universal default** (`w-full`) or too many implicit layout rules.
- **Avoid false uniformity.** Calendar legitimately requires more controls than Life. Same components/interaction semantics ≠ equal number of controls or identical card grids.
- **Layout/UX first, new API last.** A visual redesign must not invent client-side state/DB features just to realize mockups.

---

## 3. Target global architecture and ownership

```text
src/app/layout.tsx
  ├─ NextIntlClientProvider / TooltipProvider / Sonner (existing)
  └─ src/app/(app)/layout.tsx
       ├─ Auth/Onboarding gate (existing — unchanged)
       ├─ FeedbackHost / QuickAddHost / OfflineBanner (existing)
       └─ AppShell (existing)
            ├─ ShellFrame / Sidebar
            ├─ TopBar
            ├─ MainContentContainer       ← shared layout contract, not a 2nd shell
            │    ├─ PageHeader            ← existing, normalize slots/spacing
            │    ├─ PageToolbar           ← proposed shared composition
            │    │    ├─ ViewTabs          ← proposed compact underline link tabs
            │    │    ├─ FilterChips       ← proposed scope/category chip filters
            │    │    ├─ PeriodNavigator   ← proposed compact prev/current/next
            │    │    └─ PageActions       ← existing Button variants + alignment
            │    └─ Page sections/content ← page-owned features
            └─ BottomNav / Mobile Drawer

src/styles/globals.css                  ← canonical design tokens
src/components/ui/*                    ← Radix/shadcn primitives, refined rather than duplicated
src/components/layout/*                ← cross-page shell + composition
src/components/domain/* / feature/*    ← domain-specific presentation
src/lib/date.ts, src/lib/format.ts      ← canonical date + locale formatting
src/core/{planning,domain,finance}/*   ← canonical period/domain calculations
src/shared-services/*                  ← existing asynchronous/background services; NOT styling helpers
```

### Rules for ownership

1. **`AppShell` owns global shell spacing and page content area**, not each route. Do not introduce another nested `main`/overflow layer by accident.
2. **`PageHeader` owns page title, description, optional metadata and high-level action layout.** `PageToolbar` owns view switching, filters and period controls. Avoid placing large toolbars in arbitrary `actions`/`toolbarEnd` slots.
3. **UI primitives own appearance, keyboard/focus/tap behavior**; route pages own labels, allowed options and URL construction; domain functions own meaning of dates/periods.
4. **Navigation metadata belongs in one canonical configuration** (prefer refining `src/components/layout/nav-items.ts`), while Sidebar/Drawer/BottomNav own presentation/grouping only. Centralization must not flatten legitimate role-based menus.
5. **No global “GodService”.** Cross-cutting presentation utilities belong in small pure helpers/hooks. Existing `src/shared-services` is for background work; do **not** move UI/date link helpers into jobs/notifications services.
6. **URL search parameters remain the durable source for shareable view/date/filter state** wherever the page already uses them. Avoid duplicating this state in a new global React store without a demonstrated requirement.
7. **Server components stay server components where practical.** Do not mark root layouts/large pages `"use client"` merely to add a popover or interactive date picker; isolate interactive leaves.

### Proposed components (names provisional, confirm after inventory)

| Responsibility | Proposed API/approach | Reuse/ownership | Explicit anti-pattern |
|---|---|---|---|
| `PageHeader` | `title`, `description?`, `eyebrow?`, `meta?`, `actions?`, `density?` | Extend current `layout/PageHeader.tsx` with stable slots. | Per-page gradients/margins to correct globally broken spacing. |
| `PageToolbar` | `navigation?`, `filters?`, `period?`, `actions?`, wrap/overflow policy | Small layout component in `components/layout`; use only where controls exist. | Huge full-width framed toolbar for 2–3 options. |
| `ViewTabs` | typed link items, active key, overflow strategy, `aria-current` | Reuse existing `SegmentedNav` link logic or extract common primitive; underline variant. | Treat view changes as form filters. |
| `FilterChips` | options (`all/work/life`), selected, href | Compact explicit filter group. | Large 3-column equal-width rail; unnecessary dropdown for 3 common choices. |
| `PeriodNavigator` | `previousHref`, `nextHref`, `label`, optional `pickerTrigger`, optional `todayHref`, accessible labels | Presentation-only shared component; no domain date arithmetic. | A second calendar engine or duplicated `shift...()` formulas. |
| `MonthPicker` / `WeekPicker` / `DatePicker` | locale-aware popover/dialog input selection **where useful**; close-and-apply rules | Reuse `ui/calendar.tsx`, Popover/Radix and current locale utilities where feasible. | Forcing a day calendar in month-only workflow, unnecessary confirm CTA. |
| `SectionSurface` | meaningful sections with restrained variants | Only consolidate truly identical surfaces after auditing Card behavior. | Turning every subsection into a bordered card within another bordered card. |
| `SectionHeading` / `MetricTile` | shared typography/padding for comparable blocks | Promote if repeated enough to reduce divergence. | Uniformly replacing heterogeneous goal/timeline/finance cards. |
| Feedback states | reuse `EmptyState`, loading/error/toasts/dialog/sheet primitives | Central semantics; page-specific copy/action. | Fake real-world example data in place of actual empty data. |
| `NavLink` semantics | typed canonical config + active/role logic | Shared metadata and pure eligibility function. | Two independent destination lists with different icons/names. |

**Extraction threshold:** Create a new abstraction only if ≥2 genuine callers share behavior **and** the API is simpler than repeated code. Three near-identical lines of Tailwind alone are not sufficient reason for a high-level component.

---

## 4. Approved visual direction and layout contract

### 4.1 Planner — **Design #1 (approved)**

```text
Desktop / comfortable tablet

แผน
วางภาพใหญ่จากปี → เดือน → สัปดาห์ แล้วพาไปสู่สิ่งที่ต้องทำในวันนี้

ปี       เดือน       สัปดาห์                 ทั้งหมด    งาน    ชีวิต
         ━━━━━                              [active]

‹     ตุลาคม 2569 ▾     ›                 วันนี้ (when useful)     + เพิ่มเป้าหมาย
────────────────────────────────────────────────────────────────
Planner content
```

```text
Narrow mobile

แผน
[short description / allow wrap]

ปี          เดือน          สัปดาห์
            ━━━━━
ทั้งหมด         งาน         ชีวิต
‹       ตุลาคม 2569 ▾      ›

Planner content
```

**Precise behavior and constraints:**

- **Year/Month/Week = view**, implemented as compact **underline text tabs**; **All/Work/Life = scope filter**, implemented as **compact filter chips**. The groups must be visually distinguishable and semantically named.
- Selected view: brand-colored text + **bottom underline**, no left color stripe. Selected scope: compact high-contrast filled/tinted chip consistent with approved design, no enclosing full-width rail.
- Use link-based navigation with `aria-current="page"` or equivalent robust active semantic; preserve `view`, `date`, `scope`, `returnTo`, and browser back-forward behavior.
- `PeriodNavigator` prev/next buttons remain adjacent to label; clicking date label opens an **appropriate picker if implemented**; date shifts follow existing `shiftPlannerDate` semantics. No new `/plan` data model.
- The `Today`/current-period affordance should appear **once and only where it improves navigation**. For yearly/monthly view, label and reset behavior must accurately describe the target current period.
- No large card/border around view/filter control groups, no fixed equal widths, no new navigation icons/menus unrelated to the current route.
- On 320–390px: wrap filter to next row if required; ensure 44×44-ish touch targets, readable Thai labels, and **no page-level overflow**.

### 4.2 Unified page composition

**Standard hierarchy** (elements only when needed):

```text
Global TopBar (Quick Capture | notifications | account)
Page Header: title + optional description      [primary high-level action if any]
Page Toolbar: [view navigation] [period] [filters] [context actions]
Main Content: hero/status → primary workflow → secondary information
```

- Use **existing** `AppShell` content padding as baseline (`px-3/4/6`, with breakpoints around 381px and 761px), rather than inventing hard-coded per-page gutters.
- The shell currently changes sidebar presentation at `1151px` and collapsed/expanded width `72px/230px` (`ShellFrame.tsx`). Keep these values until responsive verification proves a change is needed.
- A single consistent main content width/behavior should apply across pages; **do not introduce an arbitrary `max-w-*` that makes desktop body narrow again**. Full available shell width is preferred except for task-focused forms, detail reading columns and modal content that benefit from a measured max width.
- Header title, description, action row and first content section use one spacing rhythm from design tokens. Avoid manually adding `mt-*` fixes in individual screens to compensate for slot differences.
- `meta` is auxiliary; if date/period is already in the navigator, suppress redundant header badge.
- Use at most **one** outer card when grouping is functionally necessary; do not frame each row of controls inside a separate rounded surface.
- Prevent `min-width: auto` overflow: apply `min-w-0` to grid/flex children; support wrapping long Thai and English labels.

### 4.3 Design Tokens — preserve current source baseline

**Do not create a fresh palette from old mockups.** Current source (`src/styles/globals.css`) already defines Modern Minimal indigo/neutral tokens including `brand-500: #7664d8`, semantic `bg-page/surface/subtle`, `text-primary/secondary`, `border`, `radius-sm..2xl`, shadow tokens and Thai typography. `src/styles/theme.ts` also contains metadata theme constants; follow their existing purpose.

Proposed refinement steps:

1. Inventory token usage; identify raw arbitrary values for **layout/spacing/control sizing**, not only hex codes.
2. Decide canonical semantic dimensions based on existing button sizes (`button.tsx` defaults mobile `h-11` / desktop `h-10`; desktop small `h-9`) and responsive touch usability.
3. Prefer current spacing utilities and CSS variables; add a limited semantic token only where the same dimension genuinely recurs (e.g. toolbar spacing, page rhythm).
4. Use one typography hierarchy. Page heading can remain appropriately prominent, but different pages should not override it independently without a documented exception.
5. Define states for `default / hover / active / focus-visible / disabled / loading / error / empty` for each shared control. Accessible contrast must be *measured*, not asserted from screenshots.
6. Limit shadows/borders: visual hierarchy should come mainly from typography, spacing and meaningful grouping.
7. Preserve IBM Plex Sans Thai; test Thai marks, line heights, English labels, large font settings and truncation.

**Important:** Existing documentation contains multiple historical aesthetic directions. Treat the current CSS tokens and approved modern minimal mockup as the active baseline; do not reintroduce decorative left stripes or pastel card overload.

---

## 5. Global services and cross-cutting behavior — reuse strategy

The user asked specifically for **Global Service**. This plan interprets that as **shared, cross-page functionality**. It does **not** mean moving unrelated business domains into one shared service class.

| Cross-cutting concern | Existing ownership | Required plan | Guardrail |
|---|---|---|---|
| **Date/period semantics** | `src/lib/date.ts`, `src/lib/format.ts`, `src/core/planning/planner.ts`, `src/core/domain/calendar.ts`, `src/core/finance/month.ts` | Common formatting/display and shared navigator presentation; reuse existing domain shift functions. | No copied date math inside visual controls. |
| **Language/calendar/timezone** | `src/i18n/config.ts`, `src/messages/{th,en}.json`, `next-intl` | All shared UI labels from catalogs; TH shows Buddhist year, EN Gregorian; use Asia/Bangkok for “today”. | Stored date-only keys stay ISO Gregorian, timestamps keep correct time-zone conversion. |
| **Navigation metadata/permissions** | `nav-items.ts`, Sidebar, Drawer, BottomNav + existing profile/work-mode logic | Single destination/role metadata where compatible; route-specific display maps by viewport. | Do not reveal restricted items, change permissions, or override server auth. |
| **URL state / navigation** | Next.js search params; `plan-links.ts`; existing page route builders | Typed helper conventions to preserve filters/view/date and safe returns; avoid overgeneralized route builder. | No change in deep links, browser back/forward or modal query params. |
| **Global Quick Capture** | `QuickAddHost`, `QuickAddMenu`, core capture | Preserve existing universal entry point and proposal→confirm flow. | Do not create a second Quick Capture provider or duplicate data. |
| **Notifications / feedback** | `NotificationsMenu`, `FeedbackHost`, Sonner, `shared-services/notifications` | Unify position/appearance/status semantics at UI level; preserve existing delivery services. | Never conflate UI toasts with LINE/background delivery services. |
| **Error/loading/empty** | App `error.tsx`, `loading.tsx`, `EmptyState`, `RouteErrorRecovery`, `Skeleton` | Reuse standardized status components; keep meaningful per-page messages. | Error must not look like an empty result. |
| **Auth/role/focus** | `(app)/layout.tsx`, profile modules, `getMe`, work mode / scope logic | Preserve route gating and scope; don't fetch profile separately in every visual primitive. | No authorization or data visibility change. |
| **Business canonical identity** | `core/items`, `item_registry/item_links` and domain modules | All views remain projections of canonical records. | No duplicate task/event/bill records for alternate views. |
| **Performance / data-fetching** | Next server pages, AppShell, query modules | Profile high-frequency shared fetches and avoid accidental duplicate requests after refactor. | No speculative caching, security bypass, or forced client rendering. |
| **Background job services** | `src/shared-services/events`, `jobs`, `notifications/line` | Explicitly out of UI visual-refactor scope; validate integration regression. | Do not rename/rehome these folders merely to achieve “global services”. |

### 5.1 Localization/time correctness contract

- `APP_LOCALES = ["th", "en"]`, `APP_TIME_ZONE = "Asia/Bangkok"`, Thai `th-TH-u-ca-buddhist`, English `en-GB-u-ca-gregory` already exist (`src/i18n/config.ts`).
- Selected day/month/week in URLs and database must remain ISO/Gregorian identifiers (`YYYY-MM-DD`, `YYYY-MM`) even when **Thai labels display พ.ศ.**
- Week starts on Sunday in the current domain (`src/lib/date.ts:28`). Keep this for both languages unless separately approved; do not silently change week calculations when switching locale.
- Never rely on browser-native month input rendering to honor app locale; if needed, show a localized label and a visually controlled month/year picker using existing primitives.
- Date-only value must not shift a day due to browser/server timezone conversion. Unit-test dates around month/year boundaries and DST-sensitive UTC conversions (even though Bangkok does not currently use DST).
- Mobile month selection should be direct and keyboard/screen-reader accessible; do not require navigating 12× months to choose a year.

### 5.2 Service anti-patterns to avoid

- Creating a monolithic `GlobalService` that owns date, navigation, finance, auth and UI state.
- Replacing URL query state with arbitrary React Context or localStorage on all routes.
- Sharing business queries inside UI primitives, making `PageHeader` call finance/calendar data.
- Adding a new date library or form framework without a demonstrated gap; current dependencies already include `date-fns`, `date-fns-tz`, `react-day-picker`, Radix and Zod.
- Using `shared-services/jobs` to store view-component utilities.

---

## 6. Page-by-page migration matrix

| Surface / route | Current verified pattern | Target after global components | P |
|---|---|---|---|
| **Planner `/plan`** | Two full-width `PeriodSelector`s in `PageHeader.toolbarStart`; separate boxed period nav | **Approved #1** compact `ViewTabs` (year/month/week) + `FilterChips` (all/work/life) + shared `PeriodNavigator`; preserve `view/date/scope` and goal creation | **P0** |
| **Calendar `/calendar`** | Large bordered toolbar inside `PageHeader.toolbarEnd`; `CalendarViewNav` and `CalendarRangeNav` | Standard header and compact toolbar: view tabs + period nav + event/task actions; retain Day default and day/week/month behavior, capture/drag/slots | **P0** |
| **Finance `/finance`** | `meta` + previous/next text buttons + native month input + submit | One month navigator with month/year picker; no duplicated month label; preserve selected-month totals/budget/bills/transaction default date | **P0** |
| **Weekly Review `/reviews`** | Full-width grid prev/range/next, header meta | Compact week navigator with adjacent controls; previous-reference banner becomes contextual and non-dominant; preserve review persistence/carryover | **P0** |
| **Insights `/insights`** | Scrollable 7-item framed `SegmentedNav` below header; header period badge | Compact underline report tabs + period context; local horizontal scroll on narrow screens; preserve seven reports and metrics | **P1** |
| **Life `/life`** | Shared header but nested metric surfaces and independent section styles | Shared section/metric hierarchy; simplify decorative nesting; keep habit progress and goal semantics | **P1** |
| **Today `/today`** | Special gradient `PageHeader`; separate rich day navigation | Audit intentional hero; normalize typography/spacing and reuse compact date behaviors without removing required 7-day strip if useful | **P1** |
| **Goals `/goals`, `/goals/[id]`** | SegmentedNav filter and custom wizard/header actions | Reuse FilterChips or true filter tabs according to semantics; preserve domain/period hierarchy and wizard | **P1** |
| **Tasks `/tasks`** | List/card toggle styled as primary buttons; separate large search/filter form | Common view control + filter/search toolbar; preserve queries, `q/mode/view` and create/edit | **P1** |
| **Inbox `/inbox`** | Repeated section-card surfaces + toolbar-end Quick Capture action | Standard page header/primary action and restrained section cards; retain inbox capture & notes | **P2** |
| **Projects `/work/projects`, detail** | Header and cards, role-aware presentation | Align with global page composition and semantic status/action patterns | **P2** |
| **Sales `/work/sales`** | Header metadata + separate finance-like cards | Align global header/cards/filters; keep seller-only access and distinct finance identity | **P2** |
| **Calendar events `/calendar/events`** | Independent event manager | Harmonize toolbar/form/dialog/date controls; preserve capture/edit/cancel and role checks | **P2** |
| **More `/more` + Settings `/settings`** | Module link and settings surfaces | Shared section/form controls, alignment, feedback states; preserve language and profile settings | **P2** |
| **Archive, Entries, Rescue, Updates, Dashboard compatibility** | Mixed global/page-specific patterns | Audit usage, apply shared contract when applicable without unnecessary rewrites | **P2** |
| **Login/Register/Onboarding `(auth)`** | Separate auth layout and workflows | Use same base tokens/form controls, **but retain purpose-built auth layout**; verify desktop/tablet/mobile | **P2** |

**Do not silently delete a route or hide a function because it is absent from the screenshots.** This table is a migration worklist, not an exhaustive verified feature inventory. Discover all actual routes during Phase 0 and append detailed owners/status.

---

## 7. Step-by-step implementation roadmap

### Phase 0 — Inventory, baseline, decision log **(P0, prerequisite)**

**Deliverables:** `route-ui-inventory.md`, `component-inventory.md`, baseline screenshots, `consistency-audit.csv`, list of approved exceptions.

- [ ] Confirm latest branch/status, dirty changes and release baseline; **never reset, clean, stash or overwrite unrelated edits**.
- [ ] Read `AGENTS.md` and current Next.js 16 guidance; use GitNexus impact/query/context where configured before editing shared symbols, then cross-check text search when index returns UNKNOWN/stale/empty.
- [ ] Enumerate all actual app/auth routes and capture page structure: header, meta, view tabs, filter, date controls, actions, cards, dialogs, empty/error states.
- [ ] Build **cross-page screenshot contact sheets** by viewport/language, not only isolated page screenshots.
- [ ] Capture Desktop `1440×1000` + `1280×800`; Tablet `768×1024` + `1024×768`; Mobile `390×844`, `360×800`, `320×700` where test environment supports.
- [ ] Record current query strings, selected state, real labels, permitted roles, action outcomes, spacing measurements.
- [ ] Compare current code with 10-Oct QA artifacts, flag previously accepted behavior as **preserve**.
- [ ] Separate code-confirmed defects, visual judgments, and unverified interaction concerns.
- [ ] Agree exception policy for Today hero, complex calendar timeline, full-width charts and auth forms.

**Gate:** Owner signs off *one* page-level visual contract and preservation inventory before high-blast-radius refactors.

### Phase 1 — Global shell and design tokens **(P0)**

**Candidate files:** `AppShell.tsx`, `ShellFrame.tsx`, `TopBar.tsx`, `PageHeader.tsx`, `src/styles/globals.css`.

- [ ] Establish page canvas/gutters/header vertical rhythm and content-width policy at shell level.
- [ ] Document Desktop/Tablet/Mobile breakpoints consistent with existing source, particularly `381`, `761`, `1151` pixel behavior; choose responsive policy based on content constraints, not arbitrary device names.
- [ ] Stabilize `PageHeader` alignment for title/description/meta/actions; ensure empty slots do not change placement unpredictably.
- [ ] Extract a small `PageToolbar` layout primitive rather than making every page position its own controls.
- [ ] Audit typography, control heights, border radius, border, shadow, focus and overlay z-index tokens; extend only if necessary.
- [ ] Audit/fix nested `main`, overflow clipping and flex item minimum widths without changing the global navigation contract.

**Gate:** Header/toolbar reference demonstrates the same vertical rhythm on ≥3 structurally different pages and ≥3 breakpoints.

### Phase 2 — Global navigation and reusable controls **(P0)**

**Candidate files:** `nav-items.ts`, `Sidebar.tsx`, `MobileNavigationDrawer.tsx`, `BottomNav.tsx`, `segmented-nav.tsx`, `PeriodSelector.tsx`, `tabs.tsx`, `button.tsx`, `select.tsx`.

- [ ] Choose one navigation metadata/role eligibility source; refactor Sidebar/Drawer/BottomNav to use it without losing approved role-specific grouping.
- [ ] Preserve nested-route active behavior, query-dependent active state where relevant, drawer closing and mobile quick add placement.
- [ ] Implement compact link-based `ViewTabs` (underline) and `FilterChips` with accessible labels/active state.
- [ ] Retain `SegmentedNav` for any places where a **compact segmented control** is still semantically appropriate, but **remove `w-full` as a universal assumption**; use an explicit `fullWidth`/`compact` variant only when necessary.
- [ ] Align `Button`, link-button, form select, filter-select and date-control dimensions according to context; no mass replacement of domain-specific controls.
- [ ] Add Storybook states and unit tests for focus, selected, disabled, wrapping, role visibility.

**Gate:** Same function → same appearance and keyboard/touch behavior across at least Planner, Goals, Insights, Calendar.

### Phase 3 — Unified date/period navigation **(P0)**

**Candidate files:** `CalendarNav.tsx`, `TodayDateNavigation.tsx`, `src/lib/date.ts`, `src/lib/format.ts`, `src/i18n/config.ts`, route page wrappers.

- [ ] Implement presentation-only `PeriodNavigator` (prev/current/next + optional today/reset + optional picker trigger).
- [ ] Reuse domain shift functions: `shiftPlannerDate`, `shiftCalendarDate`, `shiftFinanceMonth`, `addDaysISO`, etc. Do **not** copy algorithms.
- [ ] Implement/show a locale-aware month/year selection UI **only if it solves the verified native input problem**; reuse existing Popover/calendar primitives first.
- [ ] Month/year/week/day pickers must represent the selected granularity truthfully; preserve Sunday week start.
- [ ] Avoid redundant `Show Month` submit if picker can safely apply directly; still keep keyboard and no-JS/fallback behavior where needed.
- [ ] Preserve all selected route/query state and deep link restoration; test using browser back/forward.
- [ ] Test Thai Buddhist year vs EN Gregorian year and Bangkok day boundaries.

**Gate:** Finance, Calendar, Planner, Review period selectors share styling and interaction rules while retaining their own period arithmetic/data queries.

### Phase 4 — First migration: Planner **(P0, approved visual)**

**Candidate files:** `src/app/(app)/plan/page.tsx`, related view/period components and tests.

- [ ] Remove two full-width segmented rows from `PageHeader.toolbarStart`.
- [ ] Use **Design #1**: `ViewTabs` for ปี/เดือน/สัปดาห์; `FilterChips` for ทั้งหมด/งาน/ชีวิต; compact `PeriodNavigator` close to controlled content.
- [ ] Keep links and `view/date/scope`; maintain yearly/monthly/weekly projections and goal/action flows.
- [ ] Verify mobile stacking, no clipped labels, RTL-independent arrow meaning, small viewport/no horizontal document overflow.
- [ ] Verify queries/canonical data unchanged; compare view filtering with baseline screenshots/data.

**Gate:** Explicit side-by-side screenshot approval (desktop/tablet/mobile) + tests. **Do not generalize to every page until Planner passes**.

### Phase 5 — Second migration: Finance, Calendar, Weekly Review **(P0/P1)**

- [ ] **Finance:** remove duplicated month presentation/submit clutter; retain `financeMonthWindow` and selected-month data/draft behavior; verify actual totals and bills.
- [ ] **Calendar:** relocate toolbar from oversized `PageHeader.toolbarEnd` card to common toolbar composition; retain Day default, day/week/month views, click-to-capture, occupied slots, calendar events, and add-task navigation.
- [ ] **Review:** compact adjacent week arrows and period label; preserve prior-review reference, draft isolation and carryover.
- [ ] Each migration requires visual approval and full affected-route functional regression before moving on.

### Phase 6 — Insights, Life, Today, remaining routes **(P1/P2)**

- [ ] **Insights:** 7 report tabs → underline/compact navigation with local overflow strategy; preserve all real metrics, labels, period meanings, and cross-locale state.
- [ ] **Life:** reduce unnecessary card-on-card nesting, harmonize headings, metrics and progress states. Verify meaning of special progress end-dot before changing it.
- [ ] **Today:** align global header typography/spacing while retaining useful special operational hierarchy and compact 7-day navigation if validated.
- [ ] **Goals/Tasks/Inbox/Projects/Sales/More/Settings/Auth/etc.:** adopt shared pattern based on true intent; keep distinct workflows and role access.
- [ ] Deduplicate pure visual markup only when behavior/styling is genuinely shared; don't flatten dashboard/timeline-specific components.

### Phase 7 — Global regression, accessibility, documentation **(P0 release gate)**

- [ ] Run format/lint/typecheck/build/unit/targeted DB integration/E2E from `package.json`, serializing conflicting build/typegen stages if necessary (per prior QA notes).
- [ ] Add Storybook coverage for shared component states and Playwright screenshot/interaction coverage for representative page families.
- [ ] Verify each eligible route at mobile/tablet/desktop in **both TH and EN**, plus 200% zoom, keyboard-only, reduced-motion and long-content tests.
- [ ] Compare screenshots **horizontally across routes** for header baseline, toolbar height, control density, spacing and active states.
- [ ] Check all auth/access controls, URL state, data identity, undo, cancel-no-write, pending states and external integration boundaries.
- [ ] Update source of truth in UI docs; mark old conflicting patterns as deprecated **after migration evidence**, without erasing history.
- [ ] After code changes, run GitNexus `detect_changes` where available; investigate affected callers/processes and unknown/truncated analysis.
- [ ] Do not claim production deployment or provider integration verification unless actually executed.

---

## 8. AI Agent work packages — PR/ticket breakdown

| Ticket | Depends on | Ownership/files | Acceptance evidence |
|---|---|---|---|
| `UI-00` Audit + route matrix + baseline | — | Read-only app, tests, design docs | Route/component inventory + screenshot board + risk list |
| `UI-01` Normalize PageHeader/PageToolbar | UI-00 | `components/layout`, `globals.css` if needed | Cross-page visual snapshots + existing header tests |
| `UI-02` Navigation config consolidation | UI-00 | `nav-items`, `Sidebar`, `MobileNavigationDrawer`, `BottomNav` | Role × viewport matrix, active links, drawer tests |
| `UI-03` ViewTabs and FilterChips | UI-01 | `components/ui`, `domain/PeriodSelector` | Storybook states, keyboard, responsive no-wrap/controlled-wrap policy |
| `UI-04` Shared PeriodNavigator and locale | UI-01 | `components/domain`, `lib/format`, date UI | Unit tests for boundary dates/queries + UI snapshots |
| `UI-05` Approved Planner migration | UI-03, UI-04 | `/plan`, planning components | Visual signoff + Year/Month/Week + scope/deep links |
| `UI-06` Finance month toolbar | UI-04 | `/finance`, finance UI | Month totals/budget/bills/draft date unchanged |
| `UI-07` Calendar toolbar | UI-03, UI-04 | `/calendar`, `CalendarNav` | Day default, slots/capture/cancel, Month/Week views unchanged |
| `UI-08` Weekly Review navigator | UI-04 | `/reviews` | Prev/next, carryover, draft state and selected-week tests |
| `UI-09` Insights and Goals tabs | UI-03 | `/insights`, `/goals` | Seven reports, filters and selected state |
| `UI-10` Reusable surface patterns | UI-01, UI-00 | `components/domain`, selected page cards | Less divergence with no lost content or card semantics |
| `UI-11` Remaining routes alignment | UI-05…10 | Today/Tasks/Inbox/Life/Work/Settings/Auth/etc. | Route-level visual and action matrix |
| `UI-12` Final consistency QA | UI-01…11 | e2e, unit, Storybook, docs | All gates green; regression notes and evidence |

**Batch size rule:** one reusable primitive or one closely related family of pages per change set. Never combine shell refactor, navigation semantics, new backend API and domain schema changes in a single visual PR.

---

## 9. Acceptance criteria — measurable definition of done

### Global composition

- [ ] All applicable app routes follow the same Page Header typography, description spacing, content gutter and toolbar hierarchy; deviations are documented and approved.
- [ ] Global TopBar/Sidebar/BottomNav remain reachable and functionally unchanged for permitted users.
- [ ] There is **no duplicated date/period label conveying the same selection** within a single header+toolbar region unless an accessibility/data reason is documented.
- [ ] No oversized full-width segmented view/filter control for 2–3 options unless product requirement explicitly calls for that layout.
- [ ] No nested decorative borders/cards around controls; all remaining containers serve a clear information/grouping purpose.
- [ ] Main content uses available shell width without the previous artificially narrowed body, while text-heavy/detail forms may use justified reading widths.

### Reuse and source ownership

- [ ] Navigation destination metadata/role eligibility has one authoritative implementation and all responsive navs render from it or documented mappings.
- [ ] Controls performing the same job use the same component/variant and design tokens; route pages contain mostly data, content and links.
- [ ] No new global service duplicates existing date, locale, capture, notification, auth or background services.
- [ ] Shared components remain presentation-focused and do not embed business persistence or authorization decisions.

### Planner — approved Design #1

- [ ] Year/Month/Week shown as minimal underline tabs with clear active state.
- [ ] All/Work/Life shown as independent compact chips, not second full-width rail.
- [ ] Desktop/tablet organize controls compactly; mobile reflows without clipping or loss of selection.
- [ ] Selected period is navigable by adjacent prev/next and a picker appropriate to the view (if implemented).
- [ ] `view`, `date`, `scope`, return path, deep links and back-forward work exactly as prior behavior.

### Functional preservation

- [ ] All existing tasks/events/goals/habits/bills/notes still appear in expected pages; **no duplicate canonical record** from navigation changes.
- [ ] Finance monthly totals, selected budget, bill state, transaction draft date, review-before-save and decimal validations remain correct.
- [ ] Calendar Day default and click-to-add/schedule editing/cancel-without-write and month agenda deduplication remain correct.
- [ ] Today/Planner/Calendar/Insights projections stay consistent with the same source record.
- [ ] Role restrictions, onboarding, Universal Quick Capture, user data semantics, notifications and feedback continue to work.

### Responsive and accessibility

- [ ] No document-level horizontal overflow at **320, 360, 390, 768, 1024 and 1440 CSS px** for representative states (including long Thai/English titles and >10 calendar events).
- [ ] No hidden primary action behind hover-only behavior; touch controls are comfortably targetable (aim ~44 CSS px on mobile).
- [ ] Every navigation/selector is keyboard operable, has visible focus, accessible name, selected/current state and meaningful disabled behavior.
- [ ] Contrast checked against WCAG 2.2 AA targets where applicable (normal text ≥4.5:1, large text ≥3:1, meaningful UI boundaries/focus ≥3:1); **verify with measurement**.
- [ ] Screen readers can distinguish View Navigation, Filters, Date Navigator and Page Actions; scrollable tab lists have usable focus/scroll behavior.
- [ ] Thai labels use Buddhist year and English Gregorian year; date storage and Bangkok “today” stay stable at boundaries.
- [ ] Reduced-motion preferences respected; loading/error/empty states are visibly distinct.

### Quality gate

- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` pass in the active environment (record any known existing warnings/skips distinctly).
- [ ] Targeted Playwright E2E tests pass for **affected** routes; retain historical 10-Oct QA invariants and add new visual checks.
- [ ] Screenshot baseline vs final attached for **all changed shared components and representative pages** at Desktop/Tablet/Mobile in TH/EN.
- [ ] No unrelated route/schema/API/visual rewrite; source diff limited to approved scope.
- [ ] A human compares multiple pages side by side and confirms **system-wide consistency**, not only “each page looks okay alone”.

---

## 10. Cross-page QA matrix / test scenarios

| Area | Required scenarios |
|---|---|
| Shell | Sidebar expanded 230px/collapsed 72px; TopBar Quick Capture; mobile drawer; BottomNav; role-based item visibility; active nav; safe area. |
| Planner | View `year/month/week`; scope `all/work/life`; previous/next around year boundary; fresh URL/deep link; return from goal detail; empty/full data. |
| Calendar | `day/week/month`; initial Day; Today; date shifts; >10 events, grid/agenda parity, click-to-capture, occupied slot, review/cancel, month transition. |
| Finance | Previous/next month; direct month selection; Thai/EN; selected month's totals/budget/bills and transaction draft; February/leap year; empty/negative values. |
| Weekly Review | Previous/current/next week; carryover, previous-review banner, draft persistence and return. |
| Insights | Seven tabs, report period labels, scrolling tabs on 320px, keyboard focus, both locales and consistent selected state. |
| Life | Habit done/undo, rename/history, progress accuracy, linked goal, no deceptive progress-end-dot semantics, dense content. |
| Today | Date navigation, quick capture, selected scope, task priority, long titles, capacity/time blocks, canonical projection. |
| Goals/Tasks/Inbox | Filters/sort/search, list-card view parity, add/edit/undo, dialog keyboard, empty/error and long-content behavior. |
| Work/Settings/Auth | Role-specific destinations, validation, language changes, profile changes, onboarding and return routes; preserve separate auth shell. |
| Shared UI | Default/hover/active/focus/disabled/loading/error states; zoom 200%; reduced motion; pointer and keyboard; device density. |

### Suggested automated tests (implementation guidance)

1. **Component tests:** active `ViewTabs` / `FilterChips`; control selection only updates expected `href`; labels and accessibility states; PeriodNavigator optional slots; mobile wrapping.
2. **Pure date tests:** `shiftPlannerDate`, `shiftCalendarDate`, `shiftFinanceMonth`; locale rendering of 2026 ↔ 2569; `todayBkk` midnight; ISO values stable.
3. **Navigation tests:** one config for Sidebar/Drawer/BottomNav with supported role scenarios; prohibited links not exposed through role-specific UI and server gates unchanged.
4. **Visual regression:** one representative page per composition type + Planner/Finance/Calendar/Reviews/Insights, all viewports and both locales; measure alignment/gutters rather than only no-overflow.
5. **E2E smoke:** real approved workflow from quick capture to Today/Planner/Calendar/Insights; validate no duplicate record and no unwanted writes upon cancel.
6. **Performance comparison:** only profile and record server render/query counts for AppShell if performance is measurably affected; no speculative optimization.

---

## 11. Risks, migration policy, and rollback

| Risk | Why | Mitigation |
|---|---|---|
| High blast radius in shared PageHeader / AppShell | Used across many routes | GitNexus impact first if available; component test + staggered route migration, feature-level rollback. |
| Navigation config consolidation breaks role visibility | Sidebar/Drawer currently have independent lists | Compare route×role×viewport matrix **before** replacing, preserve server authorization. |
| Date picker changes date semantics | Thai year differs from storage year; native controls follow browser locale | ISO storage, explicit TH/EN display, unit tests around month/year edges. |
| Losing URL state when moving controls | Existing pages persist view/date/scope in URLs | Keep link-based navigation and existing href builders; test back/forward and modal params. |
| Global CSS changes regress many screens | Token consumers span every module | Add tokens rather than rewriting them; diff screenshots; avoid raw global element selectors. |
| Over-extracting Card components | Visually similar cards can have different behavior | Consolidate proven shared patterns only, with clear semantic variants. |
| Interfering with Quick Capture / async jobs | Shared layouts host cross-cutting behavior | No backend/DB changes; smoke global hosts and existing job regressions. |
| Historical QA confidence overstated | 10-Oct verification is not a new 11-Oct run | Rerun affected tests, record fresh evidence and skips separately. |
| Legacy docs conflict with source | Prior UI direction is partially deprecated | Update documentation after approval; use current tokens and approved design as authority. |

**Rollback strategy:** Keep changes split by UI ticket; revert a specific component/page batch without reverting canonical domain changes. Preserve pre-change screenshots, test cases and URL-state invariants. Never reset/stash unrelated local work. No DB migration is expected; if implementation unexpectedly requires one, stop and obtain separate architecture approval.

---

## 12. AI Agent execution prompt — copy into a coding agent

> You are implementing the Kemtit.com **Global UI/UX Consistency & Reuse Plan** in the **existing repository**, not creating a new application. Follow `AGENTS.md`, this document, the master UX plan and current source of truth.
>
> **FIRST:** inspect current branch and all relevant code, inventory every route/component, review previous QA artifacts, and run graph impact analysis when editing shared code (treat UNKNOWN as unresolved). Distinguish verified findings from hypotheses. Present the Phase 0 evidence and proposed component/API changes before broad refactoring.
>
> **ARCHITECTURE:** Reuse AppShell, PageHeader, existing UI primitives, design tokens, existing Date/Locale helpers, canonical domain services, QuickAddHost, FeedbackHost and current auth boundary. Consolidate navigation metadata and shared presentation patterns; do **not** create an alternative design system, a new global business service or a rewritten architecture.
>
> **APPROVED PLANNER UI:** Implement **Design #1 Minimal Tabs + Filter Chips**. Use underline view tabs for ปี/เดือน/สัปดาห์, separate compact scope chips for ทั้งหมด/งาน/ชีวิต, and one compact period navigator. Do not return to two full-width framed segmented rows. No colored left stripes/borders on navigation or task cards.
>
> **CONSISTENCY:** Normalize global page layout, header, toolbar, paddings/gutters, spacing rhythm, control heights, typography, borders/radius, semantic states and responsive behavior. Same action must behave consistently across pages. Do not force Calendar and Life to display the same quantity of controls.
>
> **GLOBAL SERVICES:** Reuse `src/lib/date.ts`, `src/lib/format.ts`, `src/i18n/config.ts`, existing period/domain logic and safe route builders. Do not mix UI utilities into `src/shared-services/jobs` or duplicate server services. Keep Thai Buddhist / English Gregorian labels, ISO storage and Asia/Bangkok logic.
>
> **SCOPE:** Migrate Planner first after shared primitives, then Finance/Calendar/Weekly Review, then Insights/Life/Today and other routes. Preserve current data/authorization, view/date/scope query state, onboarding, role visibility, Quick Capture, canonical item linking, undo, pending/cancel behavior and all existing features. No fake user data and no out-of-scope visual redesign.
>
> **QA:** Validate desktop/tablet/mobile, TH/EN, keyboard/focus/accessibility, long content, no document overflow and functional regressions. Compare pages side by side, not only individual screenshots. Run format/lint/typecheck/build/unit/E2E as applicable, report actual results and unverified scope honestly. Attach a route-by-route before/after checklist and list every changed file.
>
> **STOP conditions:** If a refactor changes role permissions, domain semantics, DB schema, data persistence, external sync, route contract, or requires a major new library, stop and request approval with alternatives and risk analysis.

---

## 13. Deliverable checklist / signoff

The AI Agent should deliver, in order:

- [ ] **A.** Route-level UI audit with screenshot evidence and current vs target gap matrix.
- [ ] **B.** Reuse inventory with *keep / refine / extract / leave page-specific / deprecate only after proof* decisions.
- [ ] **C.** Stable global layout, PageHeader/PageToolbar and nav/filter/date UX contract.
- [ ] **D.** Approved Planner desktop/tablet/mobile before/after and functional tests.
- [ ] **E.** Finance/Calendar/Review and remaining page migrations in small, reviewable batches.
- [ ] **F.** Side-by-side consistency gallery (same viewport/locale) for all core routes.
- [ ] **G.** Actual lint/typecheck/unit/e2e/build results with skips and limitations.
- [ ] **H.** Updated authoritative UI docs and migration notes, not destructive rewrites of history.
- [ ] **I.** No business logic/schema/role/permissions regressions and no duplicate canonical records.

### Final acceptance statement

> **DONE** means the product feels like **one coherent application across every page**, with compact, task-appropriate controls, reusable global elements/services, preserved real data and behaviors, and verified desktop/tablet/mobile consistency. Merely changing button colors or making six isolated screenshots look better is **not DONE**.

---

## 14. Source evidence index (audited 11 Oct 2026)

**Current source — key paths / line references**

- `src/components/layout/AppShell.tsx:21–52` — shell data, main padding, topbar and bottom nav.
- `src/components/layout/ShellFrame.tsx:43–69` — desktop sidebar switch, collapsed 72px/expanded 230px offset.
- `src/components/layout/PageHeader.tsx:39–124` — header layout and conditional toolbar slots.
- `src/components/layout/TopBar.tsx:32–63` — global utility bar.
- `src/components/layout/Sidebar.tsx:65–115` — one navigation metadata definition.
- `src/components/layout/MobileNavigationDrawer.tsx:34–50` — another destination list.
- `src/components/layout/nav-items.ts:54–110` — shared navigation metadata models.
- `src/components/layout/BottomNav.tsx:14–72` — approved five-way mobile nav.
- `src/components/ui/segmented-nav.tsx:28–69` — current full-width rail behavior.
- `src/components/ui/tabs.tsx:24–65` — existing default/line variants in client-state tabs.
- `src/components/domain/PeriodSelector.tsx:10–18` — SegmentedNav wrapper.
- `src/components/domain/CalendarNav.tsx:16–109` — current view + period navigation.
- `src/components/planning/TodayDateNavigation.tsx:25–145` — current today date navigation/date form.
- `src/app/(app)/plan/page.tsx:53–159` — view/filter/header/date navigator and URL state.
- `src/app/(app)/insights/page.tsx:36–92` — seven reports / framed navigation.
- `src/app/(app)/reviews/page.tsx:20–72` — full-width week nav.
- `src/app/(app)/finance/page.tsx:34–113` — five-part month controls and format context.
- `src/app/(app)/calendar/page.tsx:49–111` — boxed toolbar in header.
- `src/app/(app)/life/page.tsx:51–156` — metrics in a section card, goals column.
- `src/app/(app)/today/page.tsx:256–272` — specially styled header and date nav.
- `src/app/(app)/tasks/page.tsx:56–110` — buttons + filter/search form.
- `src/styles/globals.css:20–206` — current brand, semantic, radii, shadows and type scales.
- `src/lib/date.ts:23–51`, `src/lib/format.ts:86–136`, `src/i18n/config.ts:1–39` — date-only/locale/timezone contract.
- `src/core/planning/planner.ts:4–26`, `src/core/domain/calendar.ts:20–51`, `src/core/finance/month.ts:29–55` — established shift/window functions.
- `src/core/planning/plan-links.ts:8–54` — safe planner links and return behavior.
- `docs/ui-optimization/reference-production-2026-10-10/{QA.md,ACCEPTANCE.md,DELIVERY.md}` — historical local functional and responsive QA.

**Screenshot observations provided by owner, 11 Oct 2026:** Planner double full-width selectors; Insights bordered seven-tab rail; Weekly Review stretched date nav; Life nested metrics; Finance repeated month controls; Calendar top-right oversized toolbar and misbalanced header. Mockup Decision #1 was explicitly selected for Planner in the conversation.

**Execution note:** This plan is a *work instruction* and not evidence of completed implementation. All source paths should be reconfirmed at implementation time in case the repository changes.
