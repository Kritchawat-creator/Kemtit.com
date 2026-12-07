# Login Lifestyle UI verification — 2026-10-04

This report covers the presentation redesign requested in `Kemtit_Login_Lifestyle_Inspiring_AI_Agent_Prompt.md`. It records the existing email OTP behavior before the subsequent request to replace the primary sign-in method with username/password and conditional verification. It does not certify that the new authentication policy has been implemented.

## Responsive correction after user screenshot review

The user's tablet/mobile screenshots exposed a visual problem that the original overflow and touch-target checks did not catch: the tablet introduction and form used different column widths and text insets, and the hero changed scale too sharply at the mobile breakpoint.

- At widths up to 1150px, the brand, hero and form now share one centered column of at most 520px. Brand mark, hero, form heading, label and input left edges align within 2px, including the tablet card border.
- Tablet uses a compact 28px hero; mobile uses 24px. Both use a 24px form heading, 20px brand name, 13px tagline/labels/metadata, and comfortable Thai line height. The email input uses 16px text at these widths.
- Brand-to-hero spacing is 24px on tablet and 20px on mobile; hero-to-form spacing is 24px. Tablet begins near the top of the page instead of vertically centering the whole stack. Small-screen eyebrow, benefits, description and artwork are hidden to keep the form close to the identity block.
- Desktop presentation remains the two-column lifestyle layout. Registration and authentication handlers were unchanged by this correction.
- Extended `e2e/login.spec.ts` now verifies actual text-edge alignment, centering, typography, vertical spacing and email focus in addition to the original behavior and overflow checks. Both locales passed the existing 15-size matrix on each of three Chromium projects.
- Final rerun: **29 unit/catalog/auth tests passed**, **9 E2E tests passed**, **typecheck passed**, **production webpack build passed**, focused ESLint and `git diff --check` passed. GitNexus impact for `LoginForm` remained LOW, one direct caller (`LoginPage`); final change analysis reported one production symbol and LOW risk.
- Final screenshots below were recaptured from isolated browser contexts after the correction. Thai tablet/mobile and English tablet/mobile screenshots were visually reviewed, together with the Thai desktop regression image. Previous tablet/mobile captures are preserved in `before-responsive-fix/`.

## Verified presentation

- Desktop: spacious lifestyle area and a centered 420–480px form card; CSS landscape uses existing color tokens.
- Tablet: one centered column with matching introduction/form text insets, compact hero and no decorative footer.
- Mobile: no outer form card, compact brand/hero, 24px gap before the form, 48px email input and primary controls, naturally scrollable content.
- Thai and English: 360×800, 390×844, 430×932, 760×900, 761×900, 768×1024, 820×1180, 1024×1366, 1150×900, 1151×900, 1280×720, 1366×768, 1440×900, 1728×1117, 1920×1080.
- Browser tests verify no horizontal overflow, form placement, card widths and minimum 44px targets. Chrome visual inspection identified and corrected cramped mobile heading spacing and tablet artwork overlapping benefit text.
- OTP hints/errors are linked to the input via `aria-describedby`. Existing auth handlers, schemas and redirects were unchanged by the UI work.

## Checks actually run

- `pnpm exec vitest run 'src/app/(auth)/login/login-form.test.tsx' 'src/app/(auth)/register/register-form.test.tsx' src/i18n/catalogs.test.ts src/core/auth/actions.test.ts`: **29 passed** across four files.
- `pnpm exec playwright test e2e/login.spec.ts --workers=1`: **9 passed** across mobile, tablet and desktop Chromium projects. Each responsive test checks both languages at 15 widths. Real local Supabase/Mailpit checks cover code sending, cooldown, wrong code recovery, change email and valid code redirect to onboarding.
- `pnpm exec playwright test e2e/login.spec.ts --project=desktop-chrome --workers=1 -g 'stays usable'`: **1 passed**, final six screenshots saved below.
- `pnpm typecheck`: **passed**.
- `pnpm build`: **passed**, optimized production build completed.
- Focused ESLint on the login form, component test and login E2E test: **passed** by the implementation agent. `git diff --check`: **passed**.
- GitNexus CLI impact: `LoginForm` LOW, direct caller `LoginPage`. CLI index refreshed to HEAD `c8887b0`.
- GitNexus CLI `detect-changes --scope all --repo .`: five tracked files, one changed production symbol (`LoginForm`), zero recorded affected processes, LOW. New CSS/tests/screenshots were reviewed separately because they were untracked at analysis time.

## Screenshots

| Viewport | Thai | English |
| --- | --- | --- |
| Desktop 1440×900 | [Thai](login-th-1440x900.png) | [English](login-en-1440x900.png) |
| Tablet 768×1024 | [Thai](login-th-768x1024.png) | [English](login-en-768x1024.png) |
| Mobile 390×844 | [Thai](login-th-390x844.png) | [English](login-en-390x844.png) |

## Environment and limits

- Docker was initially stopped. Starting the existing Docker installation brought the existing local Supabase containers back online; no database reset was performed.
- Typecheck initially found an identical duplicate generated file `.next/types/cache-life.d 2.ts`. Its hash matched `cache-life.d.ts`; the duplicate was moved to `/tmp/kemtit-login-generated-types-backup/` before a successful rerun. No source or TypeScript configuration change was needed.
- Existing Chrome and in-app-browser local sessions became valid again after Supabase restarted. Those sessions were preserved; final automated screenshots used isolated Playwright contexts.
- The existing Serwist/Turbopack development warning remains; webpack production build passed.
- No hosted deployment, production OAuth verification, physical mobile keyboard verification or full application test suite was performed.
