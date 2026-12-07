# Reference-system production integration — 10 October 2026

Status: implemented in the real application source and locally verified. No deployment or commit requested or performed.

## Authorization and scope

The user approved the complete reference system (Today, Calendar, Tasks, Goals, Habits, Finance and their connected modules), requested Calendar Day as the active initial view with click-to-add task capture, and then explicitly authorized production source integration with “ปรับลง code เลย”. The mockup approval gate is satisfied for the reference package at `../mockups/reference-system-2026-10-10/`.

The implementation follows that package's `IMPLEMENTATION.md`. Real routes, server authorization, canonical records, planned-date/deadline distinctions, proposal/confirmation, undo, role restrictions and bilingual catalogs are retained. Prototype fixtures and local-storage records are not production data. Deployment and external-provider writes are outside this approval.

## Baseline

- Checkout: existing `main`, with tracked Sidebar and Sidebar test changes from the earlier task-count request, and pre-existing untracked QA/prototype artifacts. No reset, clean or stash.
- GitNexus: repository `Kemtit.com`, indexed 2026-10-10 at commit `960d486a8ef55a849ff80b2a81bb96a447dd5bde`.
- Existing authenticated local UI available at `http://localhost:3000/`.
- Baseline: 707 tests passed, 28 skipped. The existing Sidebar test had an invalid Testing Library `exact` option; corrected using an anchored role-name expression. Baseline lint had zero errors and ten warnings.

## Verification

Final source: 747 unit tests passed, 28 skipped; TypeScript, production build and diff checks passed. Lint has zero errors and eight existing warnings. Six real local-database suites passed all seventeen selected regression tests.

Current application browser QA passed 128 layout cases (16 surfaces × Thai/English × four sizes) and 18 functional cases. The real Calendar task created at 09:00 for 45 minutes persists and appears in Today, Tasks, Planner, Calendar and Insights. Cancellation, review/back editing, linked-block deduplication and occupied-entry editing were checked.

See `QA.md`, `verification-final.json`, `responsive-cases.json`, `functional-cases.json` and `evidence/`. Historical prototype QA is design evidence, not verification of these production changes. Goals and Settings retain their existing canonical behavior and inherit the shared visual system; they were not unnecessarily rewritten.

Local test records are visibly prefixed QA. One captured task and one renamed habit remain in the local QA account; the temporary habit completion was reverted. No financial records were saved through browser QA.
