# Full-system QA completion audit — 10 October 2026

Status: **incomplete**. This reconciles the approved life-planner acceptance requirements with the full-system Chrome audit. It does not replace the route ledger or turn historical automated checks into current browser results. Implementation is in the main Kemtit application at localhost:3000; the port-8767 prototype is design evidence only.

Sources: [current findings and repair sequence](QA-REPORT.md), [route/control coverage](ROUTE-COVERAGE.md), [preceding delivery evidence](../life-planner-delivery-2026-10-09/DELIVERY.md), [acceptance scenarios](../life-planner-delivery-2026-10-09/ACCEPTANCE.md), and [approved card contracts](../../plans/2026-10-09-task-cards-calendar-groups.md).

## Original seven feature requirements

| Requirement | Evidence | Open acceptance work |
| --- | --- | --- |
| Create canonical Task cards | Creation, editing, long title, linked task and reload checks recorded | Error/recovery branches; QA-14 invalid-duration guidance |
| Drag card onto calendar | Accessible scheduling/date movement works in tested cases | Native pointer and touch drag still unverified |
| Card dates/time update when moved | Calendar/card save, move, resize, Undo, occurrence readback and locked-block preservation recorded | Native gestures and interrupted responses; QA-11 overlap inconsistency, QA-15 occurrence ambiguity and QA-18 locked guidance |
| Upload pictures; first successful selected image covers card | Earlier two-image upload/readback plus current reorder/reload evidence | Fresh upload currently unavailable; out-of-order completion, failure and uncertain-response recovery require controlled tests |
| Phone, tablet/iPad and desktop | Current 128 default render measurements; narrower dynamic sheets and keyboard evidence | Physical phone/iPad, Split View and touch; conditional states beyond measured routes. Earlier 200% zoom evidence covers only two surfaces |
| Drag cards together into groups | Accessible create/move/rename/dissolve/Undo and stale-Undo rejection recorded | Native dwell/drag; QA-16 singleton group must be retained per contract |
| Research and user-friendly experience | Original analysis/prototype and research recorded | Five-person pilot has not run; no measured usability improvement claim |

The F1–F7 above are original feature contracts. F1–F20 below are a separate scenario numbering scheme.

## Scenario reconciliation

“Partial” means some required observations have evidence; it is not a pass for the whole row. Prior automated evidence remains supporting evidence, not a new run.

| Scenario | Current status / evidence | Remaining observation |
| --- | --- | --- |
| F1 Long Thai card/reload | Browser evidence recorded in delivery and CAP/task cases | Retest if affected by repairs |
| F2 Drag to date only | Partial: accessible date scheduling verified | Actual drag and no invented time |
| F3 Timed drag/move/resize | Partial: accessible save/resize/Undo/readback, cross-midnight guard and locked fixture | Actual gesture and interrupted-write cases; QA-18 corrective guidance |
| F4 Multiple upload completion order | Partial: earlier upload/cover and current reorder/reload | Deliberately reversed completion order |
| F5 Upload failure/lost reply | Not closed by current browser audit | Controlled failed/uncertain upload, retry and cancel |
| F6 Card-to-card group | Partial: accessible equivalent works | Actual drag/dwell and unchanged schedules |
| F7 Group operations/stale Undo | Partial: GROUP cases; stale rename Undo correctly rejected | QA-16 fix/retest; other concurrency variants |
| F8 Tap/button and keyboard alternatives | Partial: move/resize/group controls and scoped keyboard/focus evidence | Complete keyboard-only path and physical tap coverage |
| F9 Recurring occurrence move | REC-06/07 verify source/destination and neighboring occurrence independence; REC-10–12 add Tomorrow/Next Week/Choose Date with original occurrence identity and restoration | QA-15 distinguish rows; native gesture/conflict variants |
| F10 Concurrent edit before save/Undo | CAL-08 and GROUP-07 reject tested stale operations; RES-08 rejects a stale preview after another tab creates a conflicting interval, without partial placements | Other mutation families remain distinct |
| F11 Lost response/same-operation retry | Prior integration evidence only | Controlled browser interruption/recovery; no blind replay |
| F12 Date/view/scope return/reload | PLAN/CAL/PRINT navigation evidence | QA-09/12 show state-isolation failures; retest after fixes |
| F13 Priorities max-three/reorder/Undo | TODAY-01/02 cover limit/replacement/reorder/persistence; TODAY-07 keyboard Undo persists after reload | Native mouse activation unresolved; semantic-click attempts did not visibly undo |
| F14 Optional wizard Back/validation/preview/confirm | Current mobile Study flow and earlier Life creation evidence | Remaining server-error states; QA-13 quarterly edit mismatch |
| F15 Wizard same-ID replay/conflict | Prior integration evidence only | Controlled replay verification, separate from double-click |
| F16 Habit historical states | Earlier history plus current completion/reversal/reload | QA-08 historical denominator and QA-10 accessible state |
| F17 Life/Work/Study starters | Life/Study creation, Work preview/no-write and GOAL-11 confirmation/reload evidence | Controlled replay/server failures and pilot remain separate |
| F18 Review save/carryover | Current save and one-off carryover; recurrence guard | QA-09 cross-week state; deadline/error variants |
| F19 TH/EN daily/weekly PDFs | Earlier TH/EN weekly two-page exports and EN daily; current screen reports | Final TH daily export, specified grayscale/background variants; QA-17 skipped task mislabeled on daily screen report |
| F20 Empty/loading/read/write errors | Some empty/validation states; FEED-02 server quota rejection retains selection and stores only the accepted submission | Network/read/server failures remain distinct from business-rule rejection; not a blanket pass |

## Full-system scope beyond the planner

The route ledger includes auth/onboarding, finance/sales, projects, insights, archive, settings, updates, redirects and shared Capture/Feedback surfaces. It remains the source for each executed case and unexecuted branch. The 128 layout observations cover default rendering of 16 primary routes in two locales at four widths; they do not mean 128 functional scenarios passed.

Eighteen confirmed findings are documented, with reproduction, impact and retest criteria. Highest priority is cross-week Review state (QA-09) and cross-date daily-plan state (QA-12). Repair order is state isolation → scheduling/recovery → metric correctness → group/period contracts → accessibility/localization → duplicate feedback copy. QA-18 adds incorrect locked-block guidance in the legacy editor. No application fixes are claimed by this audit.

## Dependencies and next executable work

| Dependency | Exact remaining boundary |
| --- | --- |
| Native Chrome control | User explicitly confirms the Mac is unlocked. Fresh surface inventory still returns a native-control “Mac locked” error, while the Chrome extension successfully reads the authenticated Today page. Treat this as an unresolved native-tool access/status discrepancy, not a confirmed OS lock or product gesture failure; do not repeatedly ask the user to unlock |
| Upload access | Extension file-URL permission request remains pending; permission unchanged. Earlier native upload evidence remains separately labeled |
| Authentication | Main QA credentials are unknown; keep that session. Successful login/OTP and fresh onboarding need an isolated authorized test account/session |
| External integrations | Google/Outlook unavailable locally and LINE unlinked; do not infer sync success from disabled-state rendering |
| Destructive Sales check | #K0047, 1.25, awaits its own permanent-delete permission; prior event-deletion permission does not cover it |
| Controlled test fixtures | Locked block fixture now executed and reversibly cleaned up (CAL-10/RES-07). Updates are shared across approved accounts; current schema has no per-account release audience. Lost replies/server failures still require controlled setup; do not invoke global jobs to populate coverage |
| Physical devices/pilot | Real phone/iPad interactions and five consenting participants required; emulation/agent walkthroughs cannot substitute |

Task-reschedule shortcuts now have REC-10–12 and TASK-05–07 evidence for both recurring and one-off tasks in Today; locked fixtures have CAL-10/RES-07 evidence. UPD-03 confirms a draft is hidden even by direct URL. Exact synthetic draft `cf18a5f0-477f-4a96-8fc6-4068d2713a96`, version `qa-local-20261010-browser`, is prepared with publication permission pending. Content is recorded in `evidence/updates-draft-fixture.json`; it is not a real release announcement.

Current connected Chrome advertises only the viewport capability. Its documented API has no request interception/offline toggle; native control is the remaining route for DevTools-based network failure tests and is unavailable as recorded in NATIVE-06. No server was stopped, global database disrupted, request intercepted through an unsupported API or failure inferred from a successful save. F5/F11/F15/F20 remain explicitly incomplete where they require controlled failures/replay; prior integration coverage is supporting evidence only.

GOAL-11 subsequently closes Work-starter creation: one goal and one linked task persist after reload, with planned date and absent deadline verified in task detail. LIFE-RECOVERY-01 records recovery through Retry after an observed query error; its cause is unresolved. These are new browser observations after the earlier impasse audit below.

The next gated work is concrete: published Updates TH/EN list/detail/acknowledgement/filter; Sales #K0047 deletion; fresh upload/order/failure recovery; isolated successful auth/OTP/onboarding; native drag/resize/zoom/print and network-failure controls; physical devices/pilot and configured external providers. Generic “remaining variants” in the route ledger refer to these conditional/error/concurrency gaps, not a request to rerun every already-tested permutation indefinitely. Concurrent fixture cases still executable through ordinary UI should be reconciled before declaring a complete impasse. Do not repeat the default layout matrix without changed code or a new concern. Close the audit only when applicable acceptance gaps have evidence or an explicit scope resolution.

## Fixture integrity and verification limits

### Dependency impasse audit — first consecutive turn

The preceding turn made concrete progress (RES-08/09 and FEED-02). This turn revalidated dependencies but added no functional test result: a fresh native Chrome binding again returned Mac locked (NATIVE-07), and the connected Chrome capability list still contains only viewport. The main authenticated session remains on Today for 11 October. No pending publication, deletion or file-access permission received a human answer in this continuation. This is **no progress**, not a verified wait on a live process.

Ordinary-UI concurrency work identified by the prior audit is now covered by CAL-08, GROUP-07 and RES-08; failure/replay cases requiring unavailable network controls are not inferred from those passes. The remaining concrete queue above requires user input, native/device access, an isolated authenticated session or provider configuration. Do not invent additional permutations to keep the audit running, repeat completed width checks, or claim the audit complete. Keep the goal active at this first impasse; apply the goal's three-consecutive-turn blocked threshold if the same dependency impasse persists without independent progress.

Second consecutive impasse continuation: fresh native Chrome acquisition still returned Mac locked. No new human permission or external access change was received; the concrete remaining queue was re-read and no independent executable case identified. This is again **no progress**, not a live-process wait. Goal remains active until the third consecutive impasse audit. This bookkeeping is not a new functional test or progress toward coverage.

Third consecutive impasse continuation: another fresh native Chrome acquisition returned the same Mac-locked result. Pending human authorizations and external-session/device/provider dependencies remain unresolved. No independent meaningful test can now be executed within the available controls and approved scope. The three-turn threshold is satisfied; mark the goal **blocked**, not complete. Resume from the concrete dependency queue when a relevant human answer or access change arrives. Preserve the authenticated browser session, unpublished Updates fixture, Sales fixture and all evidence; do not replay completed tests merely to restart progress accounting.

- QA-16 recovery recreated the original group title/members with a new group record; tasks and schedules persisted. This is not same-ID restoration.
- QA-17 recovery used completion then reversal to restore the skipped occurrence to active/incomplete; operation history remains.
- Current Sales total includes the retained 1.25 deletion fixture. Do not silently remove it or report the preceding total as current.
- Main checkout contains substantial pre-existing dirty work. This audit changes QA documentation/evidence only; no reset, commit, deployment or production verification.
- Before implementing repairs: inspect current source, perform GitNexus impact, preserve authorization/ownership/idempotency, add behavioral regressions and rerun actual Chrome reproductions. Earlier passing test counts do not close newly found defects.
