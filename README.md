# Dhanbad PetCare Web

Public web app for Dhanbad PetCare (R1 pilot foundation). Built from Dhanbad_PetCare_Source_of_Truth.md and Chiti UDS v3 token principles.

## Status
- M1 foundation: public shell, tokenized UI, route map, config/feature flags.
- Phase 0/1 (2026-12-16): reference-pattern redesign of the public site — real logo, lucide icons, self-hosted Geist font, generated imagery, new homepage/care/shop/service-area layouts, mega-footer (see `docs/plans/2026-12-16-reference-redesign-wired-flows.md`).
- Phase 2 (2026-12-16): wired auth (WF02) — register/login + 6-digit OTP + signed sessions on the local `.data` store; flag `authOtp = true` (ADR 0003).
- Phase 3 (2026-12-16): pet profiles (WF03) — 3-step add-pet wizard with photo upload, owner-scoped `/api/pets`, pet list & detail pages (ships with auth; no separate flag).
- Phase 4 (2026-12-16): appointments end-to-end (WF06/WF07) — demo vet directory, booking wizard with coverage/capacity checks, appointment detail with timeline + reschedule/cancel; flag `bookingRequests = true`. All partner listings are seeded demo data.
- Phase 5 (2026-12-16): shop/cart/orders end-to-end (WF11–WF14) — wired add-to-cart, server-side quote with coverage check, idempotent checkout, order detail with fulfillment timeline + demo shop controls; flag `checkout = true`, `onlinePayments` stays **false** (pay on delivery only).
- Phase 6 (2026-12-16): account dashboard + in-app notification centre (WF21 lite) — stat tiles, next-appointment card, needs-attention list, recent activity feed, header bell with local read-state (derived from records; no SMS/email). Plan complete; WF08/09 reminders, vet portal, payments remain backlog.
- Phase 7 (2026-12-16): homepage depth — verified-partner block (honest empty state), what-we-are/are-not columns, emergency referral banner, **WhatsApp click-to-chat wired to +91 99729 34937**, en/hi microcopy toggle, local SEO (JSON-LD LocalBusiness, sitemap, robots, OG/Twitter, canonical).
- Phase 8 (2026-12-16): conversion/ops — `leads` API (validation + honeypot + throttle), coverage waitlist, live partner-lead form, policy blocks on shop/checkout/care, referral slot behind `referralProgram` (stays **false**).
- Phase 9 (2026-12-16): community QR tags MVP (flag `communityQr` **on**, ADR 0004) — issuance console (consent-recorded), public scan page with whitelist profile, WhatsApp/helpdesk consented channels, report flow. Privacy regression test guards the DTO.
- Phase 10 (2026-12-16): multi-species waitlist (ADR 0005) — dogs/cats live; rabbit/birds/fish/goat/cow/buffalo "coming next" panels with species-specific safety notes + waitlist leads. No fake services.
- Phase 11 (2026-12-16): quality — vitest suite (30 tests: quote math, QR privacy whitelist, leads validation, species invariants), `npm run e2e` smoke script, AVIF/WebP images, ADR 0004/0005, SOT §15 change notes.
- Workflow routes are scaffolded but feature-gated (cart/checkout/orders/account/booking/membership).
- No real bookings, payments, medical records, or partner claims are enabled. Shop catalogue rows are seeded demo data (visible "Demo" chips).

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` (keep secrets server-only).
3. `npm run dev`

## Commands
- 
pm run dev - local dev
- 
pm run lint - lint
- 
pm run typecheck - TypeScript check
- 
pm run build - production build

## Architecture
- src/app/* - Next.js App Router routes (SOT screen map)
- src/components/* - UI/layout components
- src/lib/* - domain/config helpers
- src/config/* - runtime-safe public config
- docs/adr/* - architecture decisions

## Guardrails
- Dhanbad-only, non-clinical coordination scope.
- Server-authoritative transactional state for future APIs.
- No secrets in client; no fabricated partner/price/availability claims.
- Feature flags default off for risky flows.
