# Implementation log

## Batch 0 — baseline and reference map

Read repository rules, local Next.js CSS guidance, GitNexus exploration/impact skills, historical QA reports and all 43 visual references. Historical passes were treated as context, not fresh proof. Read-only reference manifest is [saved here](verification/reference-manifest.json). Captured current application before images and baseline patch. No reset/stash/clean, schema migration or environment configuration edit. A stale development server was replaced with a loopback-bound dev process for browser QA.

## Batch 1 — shared header

PageHeader actions remain visible at Desktop. End-only controls now share title row. Goals keeps its redundant month pill hidden at Desktop while preserving wizard Back. Impact warned CRITICAL: 21 caller nodes, 21 processes across 12 modules. Risk was not waived by shared axes. Three header regression tests added.

## Batches 2–3 — long-title and project containment

TaskRow has min-w-0 and anywhere wrapping. WeeklyReviewForm and RescueReview have equivalent scoped wrapping. TaskRow CRITICAL: upstream impact reports 15 nodes as a lower bound, 10 processes, 5 modules. WeeklyReviewFormContents and RescueReviewForTargetDate LOW. ProjectCreateForm LOW, 2 callers/2 flows/1 module. ProjectDetailPage UNKNOWN is a framework route, confirmed by its source entry; no zero-caller all-clear assumed. Native goal selection and mobile project grid are constrained. No handler, action payload, task identity, deadline, database or scheduling logic changed. Added one regression per changed title surface and project detail.

## Batch 4 — Reviews

Review metrics now form a two-column small-screen grid (last metric spans both), with three columns at lg. Habit-basis copy remains visible below. Full-width form follows metrics. Mobile week label spans the first row; previous/next controls occupy second row, moving to explicit three-column placement from 761px. ReviewMetric LOW; ReviewsPage UNKNOWN confirmed App Router invocation. Added route layout regression; saved review and week isolation verified through actual UI.

## Batch 5 — first-time and overlays

Auth/onboarding implementation was already source-supported and retained. Captured login/register/recovery/OTP and all three onboarding steps in both locales. OTP needed explicit approval after automatic review rejected QA sign-in; user granted it, then verification completed normally. Quick Capture and Feedback were not rewritten. Their real options, cancellation and confirmation boundaries were tested.

## Batch 6 — final checks and cleanup

Fresh unit: 755 passed, 28 integration tests skipped by normal unit command; separate local integration: 28 passed in 12 suites. Lint 0 errors with 8 baseline warnings, production webpack build and typecheck passed. Final graph scope all: 132 changed symbols, 164 affected flows, 57 changed tracked files, CRITICAL; partial=false, truncated=false, 132 listed. This includes pre-existing changes. [Task-only patch](verification/task-only.patch) separates this task's eight production files and six test files. [Preservation check](verification/baseline-preservation.json) found no changes in unrelated tracked baseline files.

430 unique reference/locale/viewport captures are indexed; published Updates detail is explicitly blocked. Transient measurements during shell animation were retaken in settled state, and raw attempts retained. Both disposable local accounts were deleted and all ten audited tables verified empty for their exact IDs. User tab language restored to Thai and browser viewport reset. No commit, push or deploy.

## Exact files changed in this task

- `src/components/layout/PageHeader.tsx`
- `src/app/(app)/goals/page.tsx`
- `src/app/(app)/reviews/page.tsx`
- `src/components/domain/TaskRow.tsx`
- `src/components/reviews/WeeklyReviewForm.tsx`
- `src/components/planning/RescueReview.tsx`
- `src/app/(app)/work/projects/[id]/page.tsx`
- `src/components/projects/ProjectCreateForm.tsx`
- `src/components/layout/PageHeader.test.tsx`
- `src/app/(app)/reviews/page.test.tsx`
- `src/components/domain/TaskRow.test.tsx`
- `src/components/reviews/WeeklyReviewForm.test.tsx`
- `src/components/planning/RescueReview.test.tsx`
- `src/app/(app)/work/projects/[id]/page.test.tsx`

Other modified files in git status are the baseline; no ownership of their fixes is claimed. Existing unrelated Prettier complaints were left untouched.
