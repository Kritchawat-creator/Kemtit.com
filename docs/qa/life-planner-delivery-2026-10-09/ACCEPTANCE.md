# Life planner acceptance scenarios

This is an execution checklist, not a claim that these checks passed. Run against the main application with clearly labelled test-account data. Record route, locale, device/input method, observed result, and evidence for each result. Implementation and automated QA do not substitute for the human pilot or physical-device checks below.

## Functional scenarios

| ID | Scenario | Required observation |
| --- | --- | --- |
| F1 | Create a card with a long Thai title, then reload | One canonical task; complete title available; no overflow |
| F2 | Drag an unscheduled card onto a date | Same task gains selected planning date; no arbitrary time invented |
| F3 | Drop onto a timed slot, move it, then resize | Card and calendar agree on start/end; task identity and deadline remain unchanged |
| F4 | Upload multiple pictures where completion order differs | Cover follows selected order among successful uploads; title remains visible; reload agrees |
| F5 | One upload fails or reply is lost, then retry/cancel | No duplicated attachment or permanent full-slot lock; recovery is visible |
| F6 | Drag one card onto another, then open the group | A single-level group contains the same tasks; calendars/dates unchanged |
| F7 | Move a member between groups, remove it, rename/dissolve, Undo | All membership changes are atomic; tasks persist; stale Undo cannot overwrite later changes |
| F8 | Use only taps/buttons and only keyboard for scheduling/grouping | Equivalent outcome without drag; visible focus and readable status |
| F9 | Move one recurring occurrence | Only selected occurrence changes; recurrence identity and other dates remain correct |
| F10 | Modify a record in a second tab before save/Undo | Conflict shown; later edit preserved; refresh/recovery possible |
| F11 | Retry a request after a lost reply | Same operation ID returns the same outcome without duplicate data |
| F12 | Change date/view/scope, open details, return and reload | URL and displayed context remain consistent |
| F13 | Edit top priorities, reorder and Undo | At most three distinct tasks; time budget and notes unchanged |
| F14 | Open optional wizard, go back, validate, preview and confirm | Three steps; answers retained; field-level errors; exactly one goal and one task |
| F15 | Retry wizard with same ID; reuse ID with changed payload | Same result for same payload; conflict for changed payload |
| F16 | View habit history before creation, without a completion and after completion | States are distinguished; no invented missed-day judgement; reload preserves completion |
| F17 | Preview Life/Work/Study starter | No write until explicit wizard confirmation; editable goal/task preview |
| F18 | Save review, select carry-over tasks and confirm | Notes persist; preview lists selected tasks/date; canonical tasks move and deadlines remain |
| F19 | Print daily and weekly plans in Thai and English | Saved PDF contains selected dates/data, readable long titles and complete multi-page content |
| F20 | Empty, loading, failed read and failed write | Each has a distinct honest state; errors are not presented as empty data |

Scheduling boundary: the existing application supports a time block within one Bangkok calendar day. A drag or resize that would cross midnight must show an explicit explanation and preserve the original data and duration. It must not silently shorten the block, invent a next-day schedule, or report success. This boundary also needs a direct-RPC no-write regression check.

## Responsive and input matrix

- Chrome desktop: 1440px, mouse and keyboard; inspect focus after dialogs and Undo.
- Chrome viewport checks: 768px, 390px and 360px; distinguish temporary reflow from settled overflow. Horizontal history/grid scrolling must be contained within its region.
- 200% browser zoom: primary actions and text remain accessible without overlapping controls.
- Physical phone: scrolling must not accidentally start dragging; long press/tap alternatives and image picker work.
- Physical iPad: portrait, landscape and Split View; touch/trackpad as available. Viewport emulation is not evidence for these input checks.
- Print: A4 daily/weekly, Thai/English, long titles, enough records for multiple pages, backgrounds off and grayscale readability. Check first/last content at every page boundary.

## Five-person pilot protocol

Recruit five consenting representative users, mixing first-time and returning planners. Do not put real personal information into shared test fixtures. Run the same tasks on the old baseline and new interface where a comparable baseline is available; counterbalance order to reduce learning effects.

Without coaching, ask each person to:

1. Identify the selected date and the next scheduled item.
2. Capture a task, find its goal context, and choose a priority.
3. Schedule the task, move it, and explain whether its deadline changed.
4. Add a cover image, group two cards, and take a card out again.
5. Recover from a failed save or unintended move using the visible controls.
6. Start a goal using the optional guide, or explain how to skip it.

Record completion, time, mistakes, requests for help, and the participant's own explanation of the result. Record failures as well as successes; do not report the small sample as population statistics.

The proposed pilot threshold from the plan is at least four of five people identifying the date, next item and scheduling action without coaching. No pilot has been run as part of the automated checks recorded here.

| Participant | New/returning | Device/input | Date + next item + schedule unaided | Errors/time | Notes |
| --- | --- | --- | --- | --- | --- |
| P1 | Pending | Pending | Not tested | Not recorded | |
| P2 | Pending | Pending | Not tested | Not recorded | |
| P3 | Pending | Pending | Not tested | Not recorded | |
| P4 | Pending | Pending | Not tested | Not recorded | |
| P5 | Pending | Pending | Not tested | Not recorded | |
