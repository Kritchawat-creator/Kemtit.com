# Global UI composition contract — 11 October 2026

This contract implements the owner's Global UI/UX Consistency & Reuse direction in the existing product. The owner explicitly requested real source implementation on 11 October; historical mockup gates are not new approval requirements for this authorized work. The original proposal is retained in [approved-plan.md](qa/global-consistency-2026-10-11/approved-plan.md). Fresh delivery evidence is maintained in [the QA folder](qa/global-consistency-2026-10-11/).

## Ownership and hierarchy

- `AppShell` owns one `main`, full available content width, and the existing 381/761/1151px responsive gutters. Sidebar widths remain 230px expanded and 72px collapsed.
- `PageHeader` owns page title, supporting copy, auxiliary metadata and high-level actions. Shared header callers inherit one typography and spacing contract.
- `PageToolbar` owns view navigation, filters, period controls and contextual actions. Each slot is optional; empty slots do not create decorative rails or nesting.
- `ViewTabs` uses compact underline links for views. `FilterChips` uses independent compact links for scope/category/status. Both retain URLs, accessible group names, selected state, keyboard navigation and visible focus.
- `PeriodNavigator` renders adjacent previous / label or picker / next controls and an optional current-period link. Pages supply links and localized labels; the primitive contains no domain date arithmetic.
- Navigation destination metadata and work-mode eligibility live in `nav-items.ts`; Sidebar, Drawer and BottomNav retain their own presentation and ordering.

## Preservation rules

Keep server pages server-rendered; isolate interactive picker leaves. Retain existing date helpers, ISO Gregorian URL/storage keys, Thai Buddhist labels, English Gregorian labels, Sunday week start and Bangkok today. Use the existing domain period shifts; view controls must not create records or introduce a global state store.

Retain auth/onboarding, role gates, allowed destinations, route/query/return contracts, Quick Capture, Feedback, notifications, canonical linking, undo, review/back/cancel and pending behavior. Background services remain outside UI ownership. No schema, persistence, query, permission or synchronization change is required by this contract.

## Visual rules

Use the current modern-minimal tokens in `src/styles/globals.css`. Historical pastel/pill directions are references and must not override the active source. Prefer typography and spacing to stacked bordered containers. Short view/filter groups do not stretch across the whole page. Do not add colored left stripes, fake records, or arbitrary desktop width restrictions.

Show a selected period once in the header/toolbar region. Other period text is allowed when it explains a different fact, such as a budget period or a report range. Controls wrap or scroll within their own group at narrow widths; the document must not overflow. Changed shared controls use visible focus and approximately 44px mobile targets.

## Intentional exceptions

- Today keeps its operational hero and useful seven-day navigation. Its framed hero intentionally adds a 17px narrow / 25px comfortable inset; the title inherits shared typography. Other audited core headers align to the shell gutter.
- Calendar keeps its timeline/grid/agenda semantics and slot-capture interactions.
- Insights keeps report-specific periods, metric definitions and charts.
- Goal/detail/form surfaces retain appropriate reading widths and domain layouts.
- Auth/onboarding and print routes retain their purpose-built layouts; `/prototype` remains separate from product source.
- Existing error/loading/empty and Radix overlay primitives retain their meaning and behavior.

Extraction requires at least two genuine callers and a simpler API. Do not abstract heterogeneous cards or create a global business service merely for visual consistency.

## Verification and release

Fresh source/unit/browser/build results govern delivery. Historical results are baselines only. Check TH/EN at 320, 360, 390, 768, 1024 and 1440px, view/date/filter URLs and back-forward, month/year boundaries, allowed navigation, keyboard/focus, long content, cancel-no-write and canonical identity. Record skipped/unverified scope separately. Local evidence does not establish physical-device behavior, hosted integrations or production deployment.

## UI copy

- Give each element one purpose: headings name a section, labels identify a value, help text adds necessary guidance, and buttons describe the next action. A review button must not imply that data is already saved.
- Remove repeated information within the same context. Keep labels that distinguish separate records, navigation destinations or metrics. A selected-month total and a goal's cumulative progress are different facts even when their numbers happen to match.
- Use short, concrete Thai and English. Prefer familiar product terms over implementation details. Keep consequences, required input, dates, permissions and recovery guidance explicit.
- Keep visible and accessible names consistent. Use one semantic heading for a label; do not repeat a dialog title as its accessible description. Supply descriptions only when they add information.
- Preserve translation keys, required dynamic information, brands, shortcuts and user-written content. When removing a repeated interpolated value, update both locales and their consumers together. Use appropriate English singular/plural forms and the existing localized date helpers.
- Review default, empty, error, pending and confirmation copy in both locales. Source/catalog coverage and browser-state coverage must be reported separately; repeated standard actions are not automatically defects.

Text-audit evidence and before/after decisions are recorded in [the copy audit](qa/text-audit-2026-10-11/).
