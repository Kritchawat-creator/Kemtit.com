# Email/password login verification

## Scope and status

Email is the username, as explicitly confirmed by the user. Existing accounts and IDs must be preserved. Normal sign-in uses password; a new/unverified browser receives email OTP after a valid password. This starting policy does not detect impossible travel or location anomalies and must not be described as native Supabase `aal2` MFA.

Session enforcement and application password/conditional OTP/recovery flows are implemented and verified against local Auth v2.196.0/PostgreSQL 17.6. Registration/onboarding E2E and final source checks also passed. Earlier login layout results are recorded in [unified surface QA](../login-unified-surface/QA.md).

## Local baseline

Before applying auth changes, the running local PostgreSQL database contained 977 Auth users, 1,867 Auth sessions, and 977 public user profiles. No database reset, account replacement, or hosted deployment is authorized or required for this local implementation.

Applied `20261004100000_login_session_security_boundary.sql` with `supabase db push --local --skip-vault`, after a dry run showing exactly one migration. Restarted local services using default backup-preserving `supabase stop`, then `supabase start` with the previously unused services excluded. No reset or `--no-backup` was used. After the proof's synthetic account was deleted, all counts were unchanged and all 1,867 existing sessions had approvals. A sorted ID comparison also confirmed the original 977 Auth user IDs were identical before and after.

## Stage 1 actual result

[Security boundary proof](security-boundary-proof.json): **17/17 checks passed** against the running local services, including direct Auth password-update denial and pending Data API/Storage denial. Service approval followed by refresh restored the real authenticated identity and kept existing owner RLS effective. Catalog checks also confirmed the pending role has no public/private schema usage and is not a member of `authenticated`.

[Policy proof](policy-proof.json): **37/37 additional checks passed** against local service RPCs. These covered trusted-device owner/session binding, expiry and revocation, password fingerprint invalidation, null-purpose and email-owner rejection, cooldown across new challenges, eight simultaneous attempts admitting exactly five, expiry, resend throttling, cross-purpose/cross-user rejection, two simultaneous consumes succeeding exactly once, replay rejection and recovery email binding when the initial user ID is absent. After applying `20261004103000_login_challenge_purpose_binding.sql`, the entire proof was rerun with the new signatures and additional checks for tampered email/purpose in attempt/resend and signup trying to overwrite an existing password. The 17 boundary checks were also rerun successfully. Expiration/cooldown time was changed only in synthetic test rows using the local database owner. All synthetic accounts and challenge rows were removed in `finally`. This verifies the SQL policy; application/UI flows still need Stage 2 tests.

## Native OTP signup audit

[Native signup audit](native-otp-signup-audit.json) found a real registration regression in the purpose-binding migration: GoTrue creates a nonempty internal password hash even for a newly created OTP-only account. All 977 baseline users also had nonempty hashes. A fresh native OTP signup successfully delivered and verified the email code, but `consume_login_challenge` rejected it because of the empty-hash assumption. Corrected by applying `20261004110000_signup_challenge_eligibility.sql`: capture server-owned signup eligibility before requesting native account creation, then verify that the consumed email/session belongs to that eligible challenge. An empty password hash or account-age heuristic no longer serves as the authority. Native successful password grants still validate actual passwords; no new password-account ledger is needed.

[Corrected native signup proof](native-otp-signup-proof.json) then passed: native email OTP was delivered and verified, the session remained pending, and the eligible new signup challenge was consumed successfully despite its internal password hash. The 37 SQL policy checks were rerun successfully against this final migration, including rejection of an existing password account through signup. The final proof additionally sets the new password, signs in again, approves and refreshes the fresh password session, reads the owned profile and verifies a later password sign-in.

## Recovery email and password boundary audits

[Recovery email audit](recovery-email-audit.json) found that the default password recovery email contained a link and no six-digit code. Added the dedicated recovery email template and configuration, restarted local services with backups preserved, then [retested in PKCE mode](recovery-email-proof.json): delivery, six-digit availability, successful recovery OTP verification and a usable Auth session all passed. Hosted recovery emails must use the same six-digit template.

[Password length audit](password-length-audit.json) verified the running provider accepts at most 72 UTF-8 bytes: 64/72 ASCII characters and 24 Thai characters were accepted; 73/128 ASCII characters and 25 Thai characters were rejected with HTTP 500. New-password validation uses the same boundary, including Unicode. This audit used synthetic accounts and did not print any passwords.

## Password-change session regression

[Full password-change audit](password-change-session-audit.json) found that Admin password update revokes the verified OTP session. Approving that old session fails. Both [native signup](native-otp-signup-proof.json) and [existing-account PKCE recovery](recovery-email-proof.json) now pass the complete corrected sequence: consume the verified challenge, set the password, perform a fresh native password sign-in, verify the same account identity and pending session, approve and refresh that fresh session, read the owned profile and verify subsequent password sign-in. Recovery preserves the old account ID. Disposable accounts were removed in `finally`.

## Existing domain integration

Ran the six affected integration files with `V2_INTEGRATION=1` against local Supabase: **6 files, 9 tests passed**. Authenticated fixtures use a native password grant, service-only owner/session approval and refresh; existing owner/RLS assertions remain intact. [Recorded output](domain-integration.log).

## Application and real Chrome verification

- Production webpack build and typecheck passed. Full default unit run: **97 files passed, 535 tests passed; 6 integration files / 9 tests skipped by their opt-in guard**. The skipped integration tests were run separately and all nine passed. Focused auth tests cover claim markers, identity/session binding, wrong credentials, trusted-device decisions, OTP failure/expiry, password setup, callback policy, safe destinations and same-email registration edits.
- [Chrome browser proof](browser-auth-proof.json): **13/13 checks passed**, installed Chrome **154.0.8037.93**, isolated context and disposable local accounts. This exercised password show/hide; wrong password without mail; valid password on an untrusted browser; protected-route denial while pending; wrong OTP recovery and valid OTP destination; HttpOnly browser trust; password-only trusted-browser sign-in without another email; existing no-known-password account recovery with a Unicode password and preserved ID/profile; native password verification; Google cancellation and absence of runtime errors.
- [Responsive metrics](visual-metrics.json): **12 Thai/English credential screenshots** at 1440×900, 768×1024, 1024×768, 390×844, 360×800 and 390×667, with zero runtime errors and no horizontal overflow. Root visually reviewed mobile Thai, tablet English, desktop Thai and mobile English recovery. The tablet/mobile header and form share one white surface; the Login logo uses a transparent asset.
- Three Thai OTP and three English recovery screenshots at 360×800, 768×1024 and 1440×900 also passed no-overflow checks. A real recovery regression was found: `input-otp`'s default password-manager width expansion persisted after a desktop-to-mobile resize, producing 365px document width on a 360px viewport. Setting `pushPasswordManagerStrategy="none"` only on Login/Registration OTP inputs corrected it. The shared OTP component remains unchanged.

Examples: [Thai mobile credentials](login-th-390x844.png), [English tablet credentials](login-en-768x1024.png), [Thai OTP](otp-th-360x800.png), [English recovery](recovery-en-360x800.png).

## Final regression and data-preservation checks

- Production-mode Playwright auth/registration/onboarding matrix: **25 passed, 2 deliberately skipped** across mobile/tablet/desktop projects. The recovery desktop-to-360px resize case runs once in desktop and is skipped in the other two projects. The 19-width Thai/English Login matrix, long-email OTP layouts, wrong-code recovery, registration with password/name persistence and Starter Workspace behavior all passed. [Final output](e2e.log). An earlier run exposed ambiguous test selectors, corrected with exact role/label matching; [audit output](e2e-selector-audit.log) is retained.
- Scoped ESLint, Prettier and `git diff --check` passed. The final full unit count includes the five new redirect regression cases. Existing redirect checks were hardened to reject backslashes and C0/DEL characters, which URL normalization could otherwise turn into an external destination; valid internal paths/queries remain compatible.
- [Final data baseline](final-baseline-proof.json): all **977 original account IDs preserved**, 977 profiles and all 1,867 original Auth sessions with approvals. Removed only the 22 exactly identified synthetic accounts from this final E2E run; the original ID snapshot was an exclusion guard. No original accounts or application data were deleted or replaced.

## Reproducible provider proofs

Run from the repository root with the local `.env.local`, local Supabase and Mailpit running. These scripts explicitly require a loopback Supabase URL, never print credentials or OTP, create only disposable synthetic accounts and remove them in `finally`:

```sh
node docs/qa/password-login/proofs/security-boundary.mjs
node docs/qa/password-login/proofs/challenge-device-policy.mjs
node docs/qa/password-login/proofs/native-signup.mjs
node docs/qa/password-login/proofs/native-recovery.mjs
```

The browser proofs additionally require the isolated production preview on port 3100 and installed Chrome:

```sh
node docs/qa/password-login/proofs/browser-auth.mjs
node docs/qa/password-login/proofs/responsive-visual.mjs
```

Native provider limits remain unchanged. Do not rerun many password/OTP cases concurrently or weaken rate limits to make a test pass; batch tests across the reset window.

## Graph and source review

GitNexus pre-edit findings included LOW LoginForm/request/verify dependencies, HIGH shared BrandLogo callers and CRITICAL `getMe` callers. `getMe` remains unchanged and BrandLogo defaults preserve other callers. SQL RPCs and proxy convention had UNKNOWN graph coverage and were confirmed through source/catalog review and live enforcement tests, never treated as unused. Change analysis reports HIGH risk across the affected auth/registration/callback and fixture flows. Process generation has explicit branch/entry-point limits; its reported flows are a lower bound and do not constitute complete coverage. Final structured change report: 32 tracked changed files, 143 mapped symbols and 14 reported processes, HIGH risk, with no partial/truncated result flag. Full symbol-limit output and the [structured change report](gitnexus-changes.json) are retained. The process generator still reports index-level trace limits, and new SQL/untracked files need the separate source/provider review described above. No commit or deployment was made.

## Release requirements

Local success is distinct from hosted readiness. Hosted rollout requires applying all three migrations, enabling the Custom Access Token hook, providing working outbound email and verifying deployed login, recovery, Google OAuth and direct API access. Keep existing session backfill and activate the hook before deploying flows that rely on it. The application must fail closed when the expected hook claim is missing.

## Primary references checked

- [Supabase password authentication](https://supabase.com/docs/guides/auth/passwords)
- [Custom Access Token hook](https://supabase.com/docs/guides/auth/auth-hooks/custom-access-token-hook)
- [Supabase JWT roles](https://supabase.com/docs/guides/auth/jwts)
- [Database role behavior](https://supabase.com/docs/guides/database/postgres/roles)
- [Installed Auth version identity enforcement source](https://github.com/supabase/auth/blob/v2.196.0/internal/api/auth.go)
