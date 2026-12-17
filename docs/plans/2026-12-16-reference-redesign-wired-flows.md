# Plan — Reference-driven redesign + wired workflows

- Date: 2026-12-16
- Status: Proposed (awaiting phase-by-phase approval)
- References: `PawNect_Pet_Parent_Product_Flows - Screen Journey.pdf` (6 pp.) + 9 screens:
  `landing page`, `Login1-1`, `login OTP`, `Add pet detail`, `pet parent appointment detail`,
  `pet parent online consultation`, `Vet Dashboard`, `vet consultation practice`, `vet consultation fee`

## 0. Locked decisions

| Decision | Choice |
|---|---|
| Brand | **Keep Dhanbad PetCare** — cream/evergreen/terracotta tokens, Dhanbad-only scope, SOT copy and guardrails unchanged. Borrow **layout/interaction patterns only**. |
| Order | **Public site first**, then authenticated workflows. |
| Depth | **Wired** — real API routes, server-authoritative state, sessions; not static mockups. |
| Flags | Each workflow's feature flag flips to `true` only when its phase lands; everything else stays gated. |

## 1. What we borrow from the references (patterns, not pixels)

| # | Pattern (from ref) | Lands in | Phase |
|---|---|---|---|
| P1 | Split-screen auth: brand panel (headline + heart-masked photo) left, white form card right | `/account`, register/OTP | 2 |
| P2 | 6-box OTP input + resend countdown + "use different number/email" | `/account` verify step | 2 |
| P3 | Numbered step wizard with "Step N of M" counter, Back / Save Draft / Continue footer | Add-pet (3 steps), booking wizard | 3, 4 |
| P4 | Radio-cards (icon tile + title + subtitle + radio) for single-choice questions | pet type, consult mode, coverage | 2–4 |
| P5 | Sidebar app shell: logo, icon nav, promo card pinned bottom + top bar (search, city, bell, avatar) | all logged-in pages | 4 |
| P6 | Tinted page banner: breadcrumb → big title → subtitle → pet photo cluster on the right | appointment/order detail | 4, 5 |
| P7 | Status timeline stepper (e.g. Booked → Confirmed → Visit → Completed) with timestamps | appointment + order detail | 4, 5 |
| P8 | Right action rail: quick-action grid, instructions card, payment summary card | appointment/order detail | 4, 5 |
| P9 | Pastel tinted stat tiles (count + label + icon) | account home dashboard | 6 |
| P10 | Illustrated empty states (icon + copy + CTA) for every list | all list pages | 1–6 |
| P11 | Marketing landing structure: hero, 4 image cards, problem/story, showcase, provider CTA banner, mega-footer | `/` and site chrome | 1 |
| P12 | Pill status chips (`Paid Online`, `In Progress`, `Account Active`…) | throughout | 1–6 |

**Explicitly NOT borrowed:** PawNect name/logo/copy, maroon/coral palette, Hyderabad content, diagnostics/QR-community features (out of Dhanbad R1 scope).

## 2. Phases

### Phase 0 — Foundations (no user-visible change)
- Add `lucide-react` (icon system); enable self-hosted heading font from `src/app/fonts` via `next/font/local` (fixes cross-platform font drift).
- Extend `globals.css` tokens/components: banner tints, radio-card, stat-tile, stepper, OTP boxes, mega-footer, `radius-xl`.
- New shared kit under `src/components/ui/`: `Logo` (SVG paw mark + wordmark, evergreen), `PageBanner`, `Stepper`, `RadioCard`, `StatTile`, `EmptyState`, `Timeline`, `ActionRail`, `OtpInput`, `SplitAuthShell`, `AppShell`.
- Generate imagery set with generate_image (art-directed to cream/evergreen/terracotta): hero photo, 4 service-card photos, banner pet cluster, community-care photo, logo mark refinement.
- ADR `docs/adr/0002-reference-pattern-adoption.md`.
- **Accept:** `lint`, `typecheck`, `build` green; existing pages pixel-identical except font/logo swap.

### Phase 1 — Public site first  *(user priority)*
- **Header:** real `Logo`, active-link states, sticky scroll shadow, cart/account visible on mobile.
- **Homepage** restructured per `landing page.png`: hero (eyebrow + headline + 2 CTAs + lifestyle image), "What can Dhanbad PetCare help you with?" 4 image cards (Find a Vet / Shop essentials / Check coverage / Pet records), how-it-works steps, safety/trust band, community-care teaser, "Partner with us" CTA banner, mega-footer columns.
- **`/care`:** image-led service cards + consult-mode radio-card preview → `/booking/new` CTA.
- **`/shop`:** category tiles + demo product grid (clearly chipped "Demo catalogue"), search/filter UI (client-side).
- **`/service-area`:** coverage visual (radius-style map card) beside the existing form.
- **Mobile nav:** lucide icons replace dot placeholders; footer contact shown as "configured at launch" instead of raw placeholders.
- **Accept:** all 20 routes 200, palette tokens untouched, preview verified section-by-section vs. reference layout.

### Phase 2 — Wired auth (WF02) — first wired workflow
- **Store:** `src/lib/db.ts` — file-persisted JSON at `.data/db.json` (gitignored) behind a repository interface (swap-ready for Postgres). Collections: `users`, `sessions` metadata, later `pets`, `appointments`, `orders`.
- **Session:** signed httpOnly cookie (`SESSION_SECRET`; dev fallback generated once).
- **API routes:** `POST /api/auth/register`, `/api/auth/login`, `/api/auth/otp/request`, `/api/auth/otp/verify`, `/api/auth/logout`, `GET /api/auth/me`.
- **OTP rules:** 6-digit, 5-min expiry, 3 resend cap, attempt limit; code generated server-side; displayed only when `APP_ENV=development` (demo convenience), never in production builds. Consent checkbox captured per SOT WF02.
- **Screens:** split-screen Login/Register (P1) with tabs, OTP screen (P2) with resend timer — Dhanbad palette, `SplitAuthShell`.
- **Flag:** `authOtp → true`. `/account` FeatureGate replaced.

### Phase 3 — Pet profiles (WF03)
- 3-step Add-pet wizard (P3/P4): name + type radio-cards (Dog/Cat) → breed/DOB/gender → photo upload (multipart to `/api/pets`, stored under `.data/uploads`, served via route handler).
- `GET/POST/PATCH/DELETE /api/pets[/:id]`, owner-scoped by session.
- `/account/pets` list + pet detail cards (replaces gate).
- **Flag:** none separate — ships with auth.

### Phase 4 — Appointments (WF06 + WF07)
- `/care` → vet directory from **seed demo partner records** (each flagged `demo: true`, UI shows a "Demo listing" chip — satisfies "no fabricated partner claims" guardrail) → booking wizard: mode (in-clinic/home radio-cards) → date/slot → review → `POST /api/appointments` (server validates coverage + slot capacity).
- **Appointment detail** = `pet parent appointment detail.png` layout, Dhanbad tokens: P6 banner, ID chip, vet card, detail rows, P7 timeline (Requested → Confirmed → Visit → Completed), P8 action rail (Reschedule / Cancel wired, Add-to-calendar / Share as links), visit instructions, payment summary showing "Pay at clinic — not enabled".
- Reschedule + cancel with status history (WF07); `GET /api/appointments`, `GET /api/appointments/:id`, `PATCH …/:id`.
- **Flag:** `bookingRequests → true`. `/booking/new` + `/account/appointments` gates replaced.

### Phase 5 — Shop, cart, orders (WF11/12/13/14)
- Catalogue from seeded **demo SKUs** (R1: food/hygiene/accessories/litter only, no Rx), product cards + PDP drawer.
- `POST /api/cart/quote` (server price + fee snapshot + coverage check) → `POST /api/orders` (idempotency key) → order states DRAFT→REQUESTED→CONFIRMED→…→DELIVERED per SOT.
- Order detail reuses P6/P7/P8 (status timeline mirrors appointment timeline). Delivery/fulfilment actions as partner-side simulated transitions via `PATCH /api/orders/:id/status` (admin-only route, flagged).
- **Flags:** `checkout → true`; `onlinePayments` stays **false** (pay-at-delivery only, no gateway). Cart/checkout/orders gates replaced.

### Phase 6 — Account home dashboard (WF07/13/21 surfaces)
- Logged-in home per PDF "Dashboard" steps: upcoming appointment card (Join/View actions gated by status), "Needs your attention" (vaccination/deworming due from pet records), recent care/activity feed, profile completion.
- Stat tiles (P9), empty states (P10). Lightweight in-app notification centre (bell) from activity log — WF21 lite, no SMS/email.
- **Flag:** none new; membership/reorder stay gated (R1.1).

### Phase 7+ (backlog, not in this pass)
- Vet portal (WF04/23): practice-setup wizard + dashboard per `vet consultation practice/fee` + `Vet Dashboard` refs.
- Online consultation session UI (WF06 video) — needs real video infra.
- Notifications providers (WF21), privacy/security UI (WF24), reconciliation (WF25), real Console adapter.

## 3. Cross-cutting rules

1. **Demo data policy:** every seeded partner/product/slot carries `demo: true` and renders a "Demo" chip; `publicConfig.launchBlockers` and README status stay honest; nothing implies live service.
2. **Feature-flag discipline:** one flag flip per shipped phase, recorded in README "Status" + ADR.
3. **Server-authoritative:** all writes go through `/api/*`; no client-side state mutation of records; owner-scoped reads via session.
4. **Guardrails unchanged:** Dhanbad-only, non-clinical copy, no emergency claims, no payments gateway, no prescription items.
5. **Quality gate per phase:** `npm run lint && npm run typecheck && npm run build` green + route smoke (curl 200s) + visual check on live preview before calling the phase done.

## 4. Out of scope

- Real SMS/email OTP provider, payment gateway, medical records, emergency features.
- Chiti Console integration, diagnostics, community-animal QR (not in Dhanbad R1 SOT).
- PawNect branding/palette; production DB migration (repository interface makes it a later swap).

## 5. Suggested execution order & rough effort

| Phase | Focus | Est. |
|---|---|---|
| 0 | Foundations (kit, icons, fonts, imagery) | M |
| 1 | Public site redesign | L |
| 2 | Wired auth + OTP | M |
| 3 | Pet wizard | M |
| 4 | Appointments end-to-end | L |
| 5 | Shop/cart/orders | L |
| 6 | Account dashboard | M |
