# Bug-fix verification — 2026-10-12

**Result: both planned bugs fixed and verified locally.** No commit or hosted deployment. The existing dirty checkout was preserved; `baseline-hashes.json`, `baseline-source.tar.gz`, `baseline-status.txt` and `changed-files.json` distinguish this patch from earlier work.

## Changes

| Bug | Cause | Fix |
| --- | --- | --- |
| Auth Admin account deletion returns HTTP 500 when metric goal entries exist | The aggregate trigger ran as the Auth caller, which has no public-schema access during cascades | Additive migration hardens only this trigger as SECURITY DEFINER, owned by postgres, fixed `pg_catalog` search path, fully qualified relations and goal/owner/metric constraints; revoke direct execution from public/client roles |
| Finance remains behind loading with JavaScript disabled | Ancestor `(app)/loading.tsx` streams page content requiring script to reveal it | Move the unchanged Finance page to sibling `(finance)` and re-export the existing authenticated AppLayout; `/finance`, root layout, auth/onboarding gates and other routes' loading remain |

The moved Finance page is byte-identical to the task baseline (SHA-256 verified). No new renderer, endpoint, dependency or duplicated auth logic.

## Red → green evidence

### Auth deletion

- Before: dedicated integration **1 pass / 1 failure**. Auth deletion returned HTTP 500; local Auth log confirms `permission denied for schema public`, SQLSTATE 42501 (`auth-baseline.log`, `auth-baseline-server-errors.log`).
- Applied only `20261012100000_goal_entries_sync_goal_auth_delete.sql` to **local** Supabase without reset (`migration-local.log`). The preceding 52 migrations were already applied.
- After: **13 integration files / 30 cases passed** (`integration.log`). After tightening missing-user assertions, the dedicated **2 cases passed again** (`auth-final.log`); these are repeats, not two additional distinct cases.
- Coverage: insert/update/delete aggregates, zero clamp, parent→child goal cascade, owner-only read/update/delete, forged inserts, anonymous rejection, no-goal/empty-goal/multiple-populated-goal account deletion, cascade cleanup, and unchanged separate-user data.
- Deleted Auth users return `404 / user_not_found`, not merely a null response.
- Metadata readback: postgres owner, SECURITY DEFINER, `search_path=pg_catalog`, only postgres has direct EXECUTE. Auth still has **no public-schema USAGE** (`trigger-before.txt`, `trigger-after.txt`). No RLS policy or broad schema/table grants changed.
- The account created by the browser Finance contribution flow also deleted through Auth API successfully; all three exact legacy-test fixtures cleaned through API, **zero SQL fallback** (`fixture-cleanup-results.json`).

### Finance without JavaScript

- The old expected-failure test reproduced the known issue (`nojs-baseline.json`); its reported pass is an expected failure, not successful behavior.
- The new normal regression failed against the unchanged optimized baseline: Finance heading absent in **all eight observations**, despite hidden streamed form markup existing (`nojs-red.json`, `nojs-red-matrix.json`, `nojs-red-evidence/`).
- The fixed optimized build passes the normal regression (`nojs-green.json`, `nojs-settled.log`, `nojs-green-matrix.json`, `nojs-green-evidence/`). There is no expected-failure annotation.
- **TH/EN × 320/360/390/1440px**: visible heading, summary, native month form, actual transaction/amount and no horizontal overflow. Native GET submission at 320px changes the selected month and removes the previous month's transaction/amount, preserves the source and repeated query values, and survives reload.
- JS-enabled populated transaction layout, login redirect, incomplete-onboarding redirect, and Today↔Finance link navigation passed (`finance-first-run.json`, two passing cases).
- Intermediate harness failures are retained (`finance-first-run.json`, `nojs-foreground-attempt.json`). Resizing immediately before click produced unstable geometry; Playwright then stalled in its page-side retry timer with scripts disabled. Foregrounding alone did not solve it. The final test reloads at the intended viewport and waits for fonts before a **real locator click**; no force-click, synthetic form submission or relaxed assertion.
- Local response-start samples: baseline median **63.5ms** (56–87.4ms); fixed median **55.6ms** (51.3–79.7ms), eight sequential observations each. These are equivalent-shape local fixtures, **not a controlled performance benchmark** or evidence of improved hosted performance (`render-timing-comparison.json`).

## Verification matrix

| Check | Result | Evidence |
| --- | --- | --- |
| Unit tests | 144 files / 780 cases passed; 13 integration files / 30 cases skipped in this runner and run separately | `unit.log` |
| Local integration | 13 files / 30 cases passed | `integration.log` |
| Final Auth regression | 2 cases passed after strict 404 readback assertion | `auth-final.log` |
| TypeScript | Passed after stale generated Next route references were removed; source had moved | `typecheck-final.log`; initial failure in `typecheck.log`, stale files archived in `stale-generated-types.tar.gz` |
| ESLint | Full source exit 0, eight existing warnings; changed files final exit 0 with no warnings | `lint.log`, `lint-changed-final.log` |
| Optimized Next webpack build | Passed in isolated snapshot | `build.log` |
| Finance E2E | 3 distinct cases passed across recorded runs, including no-JS matrix and route guards | `finance-first-run.json`, `nojs-green.json` |
| Route inventory | 240/240 states, zero page errors or horizontal overflow | `control-inventory.json` |
| Sidebar, V2 Finance contribution, desktop Today/Quick Capture | Passed | `regression.json` |
| Mobile Today CTA / Quick Capture | Passed at 390px, with additional 360px reachability check | `mobile-regression.json` |

Browser aggregate: **8 distinct passing E2E cases**; one includes the 240-state inventory and one includes the eight no-JS states. Inventory covers **30 routes × 2 locales × 4 widths**; it is route/control presence and layout coverage, not a claim that every control was clicked in this fix run. The earlier full QA remains a separate historical run.

Month parsing, invalid input fallback, leap years and year boundaries are also covered by the existing finance-month unit tests. Finance page contents and parser behavior were preserved.

## Data preservation and scope

- Final local Auth count **981/981 baseline accounts**, no missing baseline IDs, no remaining new test users (`user-preservation-final.json`). All test writes were fixture-owned.
- Stopped this task's port-3200 QA server and removed its temporary `.env.local` copy. The project environment file was not changed.
- GitNexus returned UNKNOWN / unresolved callers for the framework route and SQL trigger; this was not treated as low risk. Checked Next's installed route/loading documentation, source references and live trigger binding/permissions (`impact.json`). No commit was made; pre-commit graph change analysis remains required if committing later.
- Hosted migration/deployment, live external providers and release readiness are not verified by this local run. Apply the additive migration through the deployment process before expecting the Auth fix in another environment.

## Files changed in this task

- `supabase/migrations/20261012100000_goal_entries_sync_goal_auth_delete.sql`
- `src/integration/goal-entries-auth-delete.integration.test.ts`
- `src/app/(app)/finance/page.tsx` → `src/app/(finance)/finance/page.tsx` (unchanged contents)
- `src/app/(finance)/layout.tsx`
- `e2e/global-presentation-finance.spec.ts`
- This QA evidence directory and follow-up status notes in the remediation plan / previous QA report.
