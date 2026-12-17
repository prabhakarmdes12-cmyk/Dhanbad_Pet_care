# ADR 0004 — Community QR identity & privacy model

**Date:** 2026-12-16 · **Status:** Accepted · **Phase:** 9

## Context

Community animals (WF-adjacent community care) need a way for scanners to reach a guardian
without publishing private data. Feeders/guardians must consent to whatever is published.
We need an ops path to issue tags before any RBAC exists.

## Decision

1. **Whitelist public DTO.** The scan page renders only `publicProfile(tag)`:
   code, species, area (locality string), sterilization status, vaccination *pointer*,
   optional non-sensitive note, last-updated, channel type, consent notice.
   Guardian name, number, address, medical records, coordinates never leave the store.
2. **Consented contact channel, per tag:**
   - `whatsapp` — guardian explicitly consented to share their number with scanners.
     The number appears **only** inside the `wa.me` href (server-rendered), never as text.
   - `helpdesk` — no number exists on the public path; contact routes to `/help`.
3. **Recorded consent.** Issuance requires the consent checkbox; the tag stores
   `consent.grantedAt` + `textVersion` (`qr-consent-v1`, in `src/config/qr-consent.ts`).
   Consent text is displayed verbatim in the ops console before the checkbox.
4. **Reports are write-only.** `POST /api/qr/[code]/report` (reason/details/contact),
   honeypotted and throttled; no public report listing. Ops console shows them.
5. **Ops console is a placeholder.** `/community-care/qr/manage` requires a signed-in
   session + `communityQr` flag. **No RBAC** — any signed-in account can reach it during
   the pilot; real roles join the partner-portal backlog (explicitly documented in-page).
6. **Codes:** `DPC-XXXXXX` (no I/L/O/0/1), collision-checked at issuance; scan pages are
   `noindex`.

## Consequences

- Privacy regression is testable: `publicProfile` whitelist test in `src/lib/qr.test.ts`.
- If WhatsApp consent standards tighten, only the channel default changes.
- Deactivation flips `active: false` → scan page 404s immediately.
