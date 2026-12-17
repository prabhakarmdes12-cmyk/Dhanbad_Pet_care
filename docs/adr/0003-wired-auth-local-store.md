# ADR 0003 - Wired auth (WF02) on local pilot store

- Date: 2026-12-16
- Status: Accepted (flag `authOtp = true`)

## Context
Phase 2 of `docs/plans/2026-12-16-reference-redesign-wired-flows.md`: turn the
feature-gated `/account` placeholder into a real end-to-end auth flow (WF02),
with no external providers (no SMS/OTP vendor, no managed DB) in this sandbox.

## Decisions
- **Store:** file-persisted JSON at `.data/db.json` (gitignored) behind the
  repository interface in `src/lib/db.ts`; writes serialized per process.
  Swap to Postgres later = replace this module only.
- **Sessions:** stateless signed cookies (HMAC-SHA256, 7-day expiry, httpOnly,
  SameSite=Lax). Secret from `SESSION_SECRET` or a generated `.data/session-secret`.
- **Passwords:** scrypt (Node crypto), constant-time compare; no plaintext.
- **OTP:** 6 digits, 5-minute expiry, 5 attempts, 3 resends, 30s resend
  cooldown; single live challenge per user+purpose; codes stored HMAC-hashed.
  The code is returned to the client **only when `APP_ENV != production`**
  (dev-preview box on the verify screen) because no SMS provider exists yet.
- **Flow:** register (phone required, email optional, terms+privacy consent)
  → `status: pending` → OTP verify → `active` + contact verified + session.
  Login = password → OTP → session. Existing contact returns 409 → sign in.
- **UI:** `SplitAuthShell` layout pattern from the reference (login/register
  tabs, OTP boxes, resend timer) in Dhanbad tokens.
- `featureFlags.authOtp` flipped `true`; other flags unchanged.

## Consequences
- `/account` and `/account/verify` are fully usable in the preview; API smoke
  tests cover register → verify → me → logout.
- `.data/` holds pilot data; it is disposable and never committed.
- Forgot-password, passwordless OTP login, rate limiting beyond per-challenge
  caps, and SMS delivery remain deferred (launch blockers).
