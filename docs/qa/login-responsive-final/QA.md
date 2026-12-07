# Responsive Final Login — QA record

Scope: implement the user's final responsive UI brief after explicit instruction to proceed on 2026-10-04. The reference is preserved in [the project](../../plans/Kemtit_Login_Responsive_Final_AI_Agent_Prompt.md).

This replaces the earlier compact tablet/mobile presentation. The earlier screenshot sets and verification remain in `../login-lifestyle/`. Password authentication and the Feedback proposal are separate work; this UI request preserves the current OTP/Google flow.

## Acceptance targets

- Desktop begins at 1152px: wider lifestyle scene and 420–480px authentication card, with restrained hero size and a top-right language control.
- Tablet covers 768–1151px: brand, lifestyle copy, landscape and a wider card below; page max-width 760–900px and card max-width 620–720px.
- Mobile ends at 767px: compact brand, 28–32px hero, short lifestyle copy, small illustration and a soft white authentication card. Page padding 16–20px; card padding 18–24px. Short screens reduce decoration.
- Consistent form text alignment, 44px minimum targets, 48px primary controls, 16px email text, connected field errors and natural vertical scrolling.
- Both locales, the boundary widths, tablet landscape, short mobile, long email/OTP states, validation, sending, wrong code, recovery, resend and Google errors must be covered.
- Language changes must preserve the destination URL and fit the compact header.

## Verification results — 2026-10-04

- `pnpm typecheck`: passed. Two byte-identical generated copies, `.next/types/cache-life.d 2.ts` and `.next/types/routes.d 2.ts`, caused duplicate declarations initially. Only those copies were moved to `/tmp/kemtit-login-responsive-final-types-backup/`; the canonical files and TypeScript configuration were preserved.
- `pnpm build`: passed the production webpack build, TypeScript check and generation of 32 routes.
- `pnpm exec vitest run 'src/app/(auth)/login/login-form.test.tsx' 'src/app/(auth)/register/register-form.test.tsx' src/i18n/catalogs.test.ts src/core/auth/actions.test.ts`: **30 passed across four files**. Coverage includes blank/invalid email, pending controls, Google errors, OTP verification errors, resend cooldown, recovery and redirects. The existing language switcher is mocked only in the LoginForm unit suite and exercised through the browser below.
- `pnpm exec playwright test e2e/login.spec.ts --workers=1`: **15 passed across three projects** in 24.7 seconds. Each project checks both locales across the 19-size matrix below, language switching and preserved `next`/registration URLs, validation, long-email OTP layout, wrong-code recovery, and a valid local email code leading to onboarding.
- Focused ESLint, Prettier and `git diff --check`: passed.
- An isolated **Google Chrome 154.0.8037.93** context against the local production build on port 3100 captured 12 initial-form screenshots and seven OTP/error screenshots. No runtime page errors occurred. Stable captures have no horizontal overflow; language controls meet 44px targets. Language changes preserve the redirect and, during OTP entry, preserve the email/code stage.
- Selected title, subtitle, email-label, consent and primary-button text contrasts against their backgrounds were at least **4.97:1**. This is a scoped contrast check, not a complete WCAG audit. Measurements are in [visual-metrics.json](./visual-metrics.json) and [otp-visual-metrics.json](./otp-visual-metrics.json).
- Visual review checked desktop, tablet portrait/landscape, Thai/English mobile, short mobile, six-slot OTP and wrong-code feedback. Long email wraps within the card; short screens retain natural scrolling to Google and registration controls.

The responsive E2E matrix includes `360×800`, `375×812`, `390×844`, `393×852`, `430×932`, `390×667`, `767×900`, `768×1024`, `820×1180`, `834×1194`, `1024×768`, `1024×1366`, `1151×900`, `1152×900`, `1280×720`, `1366×768`, `1440×900`, `1728×1117` and `1920×1080`. OTP geometry is also checked in both locales at 360, 768 and 1440px.

### Production-build screenshots

| State | Thai | English |
| --- | --- | --- |
| Desktop 1440×900 | [View](./login-th-1440x900.png) | [View](./login-en-1440x900.png) |
| Desktop 1280×720 | [View](./login-th-1280x720.png) | [View](./login-en-1280x720.png) |
| Tablet 768×1024 | [View](./login-th-768x1024.png) | [View](./login-en-768x1024.png) |
| Tablet landscape 1024×768 | [View](./login-th-1024x768.png) | [View](./login-en-1024x768.png) |
| Mobile 390×844 | [View](./login-th-390x844.png) | [View](./login-en-390x844.png) |
| Short mobile 390×667 | [View](./login-th-390x667.png) | [View](./login-en-390x667.png) |
| OTP mobile 360×800 | [View](./otp-th-360x800.png) | [View](./otp-en-360x800.png) |
| OTP tablet 768×1024 | [View](./otp-th-768x1024.png) | [View](./otp-en-768x1024.png) |
| OTP desktop 1440×900 | [View](./otp-th-1440x900.png) | [View](./otp-en-1440x900.png) |
| Wrong OTP 360×800 | — | [View](./otp-error-en-360x800.png) |

Initial capture attempts resized a reused page before images/notifications finished settling; they produced incomplete paint and one transient overflow reading. Final initial-form captures use a fresh document per size and decoded images. Final OTP captures wait for the existing send-success notification to finish and validate the stable form. The final captures replace the incomplete attempts; no auth/toast behavior was changed.

### Change review

- Before implementation, GitNexus CLI impact for `LoginForm` reported LOW risk, one direct caller (`LoginPage`) and no indexed processes. `AuthLayout` returned UNKNOWN; the route-group default export and scoped CSS were checked by text rather than interpreting the empty graph result as safe. `AuthLayout.tsx` remains unchanged.
- Final `node .gitnexus/run.cjs detect-changes --scope all --repo .`: five tracked files, four symbols (one production symbol `LoginForm`, three unit-test helpers), zero indexed affected processes, LOW risk. Untracked CSS, E2E and evidence files were reviewed separately because this report does not include them.
- Auth handlers, Supabase actions/schema, registration behavior, routing and session enforcement were preserved. Changes are presentation, localized copy and error-to-field accessibility links; no dependency or migration was added.
- QA used synthetic local test accounts and local email delivery. Existing user sessions and data were preserved. No commit or deployment was made.

## Limits

The supplied reference consists of written specifications and composition diagrams. No additional final rendered mockup was attached. Visual review uses these specifications and the existing project brand assets.

Local checks do not establish hosted deployment, production OAuth, physical mobile keyboard or full screen-reader support.
