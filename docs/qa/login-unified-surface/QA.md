# Unified login surface — 2026-10-04

User correction: the Tablet/Mobile header background and separate form card looked disconnected. The logo must also have no white background. This correction supersedes the earlier separate-card presentation; earlier evidence remains in `../login-responsive-final/`.

## Change scope

- Tablet/Mobile use a single white shell containing brand, lifestyle copy, softened landscape and form. The form has no independent border, rounded outline or shadow. Content alignment, controls, responsive breakpoints and natural scrolling are retained.
- The landscape fades to transparency at its bottom, removing its rectangular cutoff against the form.
- Login explicitly opts into a transparent logo asset. The shared `BrandLogo` default and original PNG remain available to existing callers.
- No authentication, account/session, database, Google provider or redirect logic changes.

## Transparent logo provenance

Built-in `imagegen` was used with the existing `public/brand/kemtit-logo-v2.png` as the sole edit target and `transparent_background: true`. Output saved to `public/brand/kemtit-logo-v2-transparent.png`; original preserved.

Prompt:

> Use case: background-extraction. Edit target: existing Kemtit compass logo PNG. Remove only the white square background, including the white negative space around and inside the purple compass ring and white negative-space gap around the center purple pivot. Produce actual transparent alpha background. Preserve the exact existing purple circular compass ring, all four inward ticks, pink upper-right needle, lavender lower-left needle, purple center dot, pink sparkle at upper right, gradients, positions, proportions and canvas composition. Do not redraw, redesign, add shadows, add words, or change colors. The source logo is the sole edit target. Keep all visible colored shapes exactly as provided. This is a precise transparent cutout for the existing website logo, not a new logo.

Read-only image validation: 1254×1254 PNG, alpha present, four corners alpha 0, 1,234,616 completely transparent pixels of 1,572,516. Visual review in the page is used to judge the extracted logo; generated output is not claimed to be pixel-identical to the input.

## Impact review

- `LoginForm`: LOW, one direct caller `LoginPage`, zero indexed processes.
- `BrandLogo`: HIGH, five direct callers (Login, Register, Prototype, Drawer, Sidebar), 12 upstream nodes and four indexed process groups. This warning was reported before edits. The added optional flag defaults to false, keeping existing callers on the original asset; only Login opts in.

## Verification

- `pnpm typecheck`: passed without changing generated types or configuration.
- `pnpm build`: production webpack build passed, including TypeScript and 32 generated routes.
- Focused Vitest across LoginForm, RegisterForm, locale catalogs, auth actions and BrandLogo: **31 tests passed across five files**. New coverage preserves the shared logo's original default while allowing Login's explicit transparent variant.
- Focused ESLint, Prettier, Playwright discovery and `git diff --check`: passed.
- Isolated Google Chrome **154.0.8037.93** against local production port 3100: **12 screenshots** across Thai/English desktop, tablet portrait/landscape, 360/390px mobile and short mobile. No runtime page errors or horizontal overflow. The rendered logo references the transparent asset. Stacked layouts have a white shared shell, transparent introduction, no form border/shadow, and a landscape fade.
- Visual review confirms no white square behind the logo on the desktop gradient, and one continuous header/form surface on tablet and mobile. Measurements are in [visual-metrics.json](./visual-metrics.json).
- Final GitNexus change report: six tracked files, six symbols, one indexed flow (`AppShell → BrandLogo`), MEDIUM change risk. The default asset is explicitly regression-tested; untracked CSS, E2E, image and QA files were reviewed separately.
- `PLAYWRIGHT_BASE_URL=http://localhost:3100 PORT=3100 pnpm exec playwright test e2e/login.spec.ts --workers=1`: **15/15 passed** across three projects, both locales and 19 viewport sizes, including shared-shell initial/OTP layout, validation, wrong-code recovery and redirects. The first unapproved sandbox run could not probe local port 3000 and attempted a blocked bind (`EPERM`); it did not test the UI. The approved rerun reused the production preview. Existing development server PID 4741 on port 3000 remained running.

| View | Thai | English |
| --- | --- | --- |
| Desktop 1440×900 | [View](./login-th-1440x900.png) | [View](./login-en-1440x900.png) |
| Tablet 768×1024 | [View](./login-th-768x1024.png) | [View](./login-en-768x1024.png) |
| Tablet landscape 1024×768 | [View](./login-th-1024x768.png) | [View](./login-en-1024x768.png) |
| Mobile 390×844 | [View](./login-th-390x844.png) | [View](./login-en-390x844.png) |
| Mobile 360×800 | [View](./login-th-360x800.png) | [View](./login-en-360x800.png) |
| Short mobile 390×667 | [View](./login-th-390x667.png) | [View](./login-en-390x667.png) |

## Limits

Local browser checks do not establish hosted deployment, live Google OAuth or physical mobile keyboard behavior. Existing user sessions are preserved; QA uses isolated browser contexts and local test email delivery.
