# Plan — Phases 7–11: Homepage depth, conversion/ops, community QR, multi-species, quality

**Date:** 2026-12-16 · **Status:** complete (Phases 7–11 shipped) · **Builds on:** `2026-12-16-reference-redesign-wired-flows.md` (Phases 0–6 complete)
**Branch:** `arena/d084d14e-dhanbad-pet-care` · **Trend:** every phase ends with lint + typecheck + build + route smoke + copy audit, then push.

---

## 0. How the five task groups map to phases

| Your task group | Phase(s) | Why this placement |
|---|---|---|
| 1) Homepage depth (CTA, verified block, coverage, what-we-are/not, safety, Hindi, SEO) | **Phase 7** | Foundation — everything downstream links back to the homepage |
| 4) Conversion/ops (WhatsApp, waitlists, partner leads, referral slot, pricing policy) | **Phase 8** (infra shared with 7) | Needs the WhatsApp helper + leads API introduced once, reused by QR and species |
| 2) Community QR tags MVP | **Phase 9** | Self-contained feature, own flag, own ADR — doesn't block on 7/8 except `waHref` |
| 3) Multi-species expansion (waitlist, safety notes) | **Phase 10** | Reuses the Phase 8 leads API; touches /care only |
| 5) Quality (a11y, perf, tests, docs/ADR, SOT note) | **Phase 11** + per-phase gates | Sweeps everything once, when there is something to sweep |

Ordering rationale: homepage → capture infra → QR (independent) → species (needs capture) → quality sweep.

---

## 1. Decisions in this plan (override any at "proceed")

- **D1 · WhatsApp honesty:** `site.whatsapp` is a placeholder (`+91-00000-00000`). WhatsApp buttons render **only when a real number is configured** (reuse `isPlaceholder`). No fake `wa.me` links, ever. Helper: `src/lib/whatsapp.ts` → `waHref(number, text)`, `whatsappConfigured`.
- **D2 · Hindi scope:** opt-in **en/hi toggle** in the header (client context + `localStorage dpc_lang`, syncs `<html lang>`). Dictionary covers **homepage sections, header/nav, footer labels, safety/emergency, CTAs, policy blocks** (~70 keys in `src/config/strings.ts`); everything else falls back to English. This is a user preference, **not** a feature flag. Full-app translation stays backlog.
- **D3 · Verified-partner block:** honest at all times — counts partners with a `verified` field (today: **0**), renders an empty-state ("first verified partners publish after credential checks"). Demo listings stay on `/care` with their Demo chips; the block never implies verification has happened.
- **D4 · QR contact channel (per tag, set at issuance):** `whatsapp` = guardian explicitly consented to share their number with scanners → `wa.me` click-to-chat; `helpdesk` = no number exposed → "Contact through Dhanbad PetCare" → `/help`. Public profile whitelist: tag code, species, area (locality only), sterilization status, vaccination *pointer*, last-updated, channel, privacy line. **Never:** name, address, phone (unless consented channel), medical records, coordinates.
- **D5 · QR ops console:** `/community-care/qr/manage` — requires signed-in session + `communityQr` flag, banner says "placeholder ops console (no RBAC yet)". Real RBAC joins the partner-portal backlog.
- **D6 · Species:** 6 coming categories (rabbit, birds, fish, goat, cow, buffalo) with **species-specific safety notes**; UI = segmented control on `/care` (Dogs/Cats live, others → "Coming next" panel + waitlist). **No new routes, no fake listings.**
- **D7 · Referral:** ships **behind `referralProgram: false`** — slot component exists on the dashboard, invisible until the flag flips (flipping is backlog).
- **D8 · One `leads` collection** for coverage-waitlist, partner-interest, and species-waitlist (single ops inbox, `kind` discriminates).
- **D9 · Flags:** new `communityQr` (flips **true** at Phase 9 gate, consistent with prior phases) and `referralProgram` (**stays false**). Existing flags unchanged.
- **D10 · Quality:** vitest for pure libs + `scripts/e2e-smoke.sh` codifying the curl suite; ADR 0004 (QR identity/privacy), ADR 0005 (multi-species policy); SOT gets an appended **change-note section** (not a rewrite of WF01–25).

---

## 2. Phase 7 — Homepage depth, trust & local SEO

**Flag change:** none. **New copy must pass the slop audit.**

### 7a. Above-the-fold conversion
- Hero: primary CTA stays **"Check my locality"**; add a **WhatsApp button** (secondary) rendered only per D1, and a quiet **"Help"** text link.
- `src/lib/whatsapp.ts` (D1) + `src/components/ui/whatsapp-button.tsx`.

### 7b. Verified-partner block (honest empty state)
- `src/components/home/verified-partners.tsx` — server component; counts `demoVets` with `verified: true` (add optional `verified?: true` to `DemoVet`, unset today) → **empty state by design**: "No partner listings are verified yet — credential checks come before anyone appears here." + links `/partners` (lead capture, Phase 8 wires it) and `/care`.
- Placement: between Services and How-it-works.

### 7c. Coverage strip & what-we-are / are-not
- TrustStrip: add one line — "Localities confirmed manually before any booking or delivery." (keeps manual-confirmation promise visible).
- `src/components/home/what-we-are.tsx` — two columns:
  - **We are:** a local coordinator · pay-on-delivery · manual coverage checks · registered vets only
  - **We are not:** an emergency/ambulance service · a prescription-medicine seller · an unverified marketplace · an online-payments app
- `src/components/home/emergency-banner.tsx` — upgrade the existing warning StateCard into a referral banner: what to do *right now* for bites/seizures/poisoning + link to `/help` and the support contact. Keeps `site.emergencyNote` as source text.

### 7d. Hindi-friendly microcopy (D2)
- `src/config/strings.ts` — typed dictionary `en`/`hi`.
- `src/components/i18n/language-provider.tsx` (client context, `localStorage`, `<html lang>` sync) + `language-toggle.tsx` (EN | हिं in header).
- Convert to consume the dict: header/nav, mobile-nav, footer labels, all `home/*` sections, emergency banner, policy blocks. Server pages keep English fallback.

### 7e. SEO / local-business metadata
- `src/app/layout.tsx` metadata: `metadataBase`, `alternates.canonical`, OpenGraph (title/description/image `/images/hero.jpg`), `locale: en_IN`.
- `src/app/robots.ts` + `src/app/sitemap.ts` (static routes now; dynamic account routes excluded).
- `src/components/seo/local-business-ld.tsx` — JSON-LD `LocalBusiness` (or `VeterinaryCare` type): name, city/state, `areaServed` = candidateAreas, `priceRange`, openingHours from `site.hours`, no fabricated ratings.
- Page-level `description` metadata for care/shop/service-area (already exist — enrich with locality keywords).

### 7f. Policy blocks (component + home placement)
- `src/components/ui/policy-blocks.tsx` — three blocks: **Price before you pay** (quote pre-checkout; delivery ₹39, free ≥ ₹499), **Nothing is confirmed early** (requests until partner acceptance), **What you pay on delivery** (order total, no card data). Shop/checkout placements land in Phase 8.

**Gate:** lint + typecheck + build + smoke + slop audit + `/` markers (verified block, what-we-are, JSON-LD present, `hreflang`/lang attr) + manual check: WhatsApp button absent while placeholder.

---

## 3. Phase 8 — Conversion & ops capture

**Flag change:** none flipped (`referralProgram` added, **false**).

### 8a. Leads API (D8)
- `db.ts`: `leads` collection `{id, kind: "coverage"|"partner"|"species", species?, locality, name, contact, message?, source, honeypot?, createdAt, status: "new"}` + repo.
- `POST /api/leads` — validation (contact format, locality length), honeypot → silent accept, per-IP in-memory throttle (≈5/10 min), returns `{ok, id}`.
- `GET /api/leads` — signed-in only (lightweight ops view) — or defer listing to Phase 9 manage console; **decision: defer**, keep API write-only in this phase.

### 8b. Forms wired
- **Service area:** "Not covered yet? Join the waitlist" → `LeadForm kind=coverage` (replaces dead-end copy).
- **Partners page:** replace `action="#"` dead form with `LeadForm kind=partner` (same fields + consent checkbox; submit becomes real).
- `src/components/ops/lead-form.tsx` — generic client form: segmented fields by `kind`, inline validation, `aria-live` success/error, consent checkbox where required.

### 8c. Referral slot (D7)
- `src/components/account/referral-slot.tsx` — dashboard card: "Refer a friend" placeholder (explains mechanics coming later), rendered only when `flags.referralProgram` is true → **ships invisible**.

### 8d. Policy placements
- PolicyBlocks onto `/shop`, `/checkout`, `/care` (one line under page headers where full blocks feel heavy).

**Gate:** lint/typecheck/build; E2E: leads POST 201 (all kinds) + validation 400 + honeypot silent + throttle 429; partners form submits; referral card absent (flag false).

---

## 4. Phase 9 — Community QR tags MVP

**Flag:** add `communityQr`, flip **true** at gate. **New ADR 0004. SOT change note.**

### 9a. Data & lib
- `db.ts`: `qrTags` `{id, code ("DPC-XXXXXX"), species, area, sterilization: "yes"|"no"|"unknown", vaccinationPointer: string, guardianName? (internal only), channel: {type: "whatsapp", number} | {type: "helpdesk"}, consent: {grantedAt, textVersion}, note (non-sensitive), createdAt, active}`; `qrReports` `{id, code, reason, details?, contact?, createdAt, status: "new"}` + repos.
- `src/lib/qr.ts`: code generation (collision-safe), `publicProfile(tag)` — **whitelist DTO per D4**, report validation.

### 9b. Pages & components
- `/community-care/qr` — explainer: what the tag is, privacy notice, sample card, "scan a tag" input (code → redirect), link to manage console (authed).
- `/community-care/qr/[code]` — **public scan page** (server): non-sensitive profile, consented contact action (D4), privacy footer line, "Report this tag" (`<details>` disclosure → report form), 404 for unknown/inactive codes.
- `/community-care/qr/manage` — ops placeholder (D5): list issued tags + issue form (consent checkbox with exact consent text, channel choice, species/area), signed-in + flag gated.
- `POST /api/qr/[code]/report` — honeypot + throttle, stores report. Issuance writes via server actions or `POST /api/qr/tags` (authed) — **decision: API route**, consistent with the rest.

### 9c. QR rendering
- `npm i qrcode` (+ `@types/qrcode`) — server-side `toString(text, {type: "svg"})` on manage page (download/print). Scan page doesn't need to render a code.

### 9d. Copy & privacy
- Every scan page shows: "Public profile — no phone, address, or medical records. Guardian consented to [channel]."
- Privacy notice on issuance + explainer page; consent text versioned in the tag record.

**Gate:** lint/typecheck/build; E2E: issue (authed) → public GET whitelist (assert **no** guardian number/name fields in HTML when channel=helpdesk; wa.me link only when whatsapp) → unknown code 404 → report 201 + throttle → anon manage 307; flag on; slop audit.

---

## 5. Phase 10 — Multi-species expansion (no fake services)

**Flag change:** none. **New ADR 0005. SOT change note.**

- `src/config/species.ts` — 8 entries: `{key, label, status: "live"|"coming", order, safetyNote}`:
  - live: dog, cat (current R1 scope)
  - coming: rabbit (exotic-pet vet needed; no home handling guidance), birds (avian vets are rare — no DIY treatment), fish (water quality is preventive care; no emergency service), goat, cow, buffalo (large-animal vets only; **no home visits in R1**, clinic/farm visits via partner later)
- `/care` top: `SpeciesSwitcher` (client) — Dogs/Cats → existing directory; coming species → **Coming-next panel**: safety note + honest "not offered yet" + `LeadForm kind=species` segmented by species (and locality field).
- `/care` metadata + `what-we-are` unchanged (no claim of multi-species service).
- SOT change note: species policy = waitlist-first, safety-note-first, zero fake listings.

**Gate:** lint/typecheck/build; E2E: species lead 201 per species; coming panels contain safety note + waitlist; no invented service text; live species directory unaffected.

---

## 6. Phase 11 — Quality, tests & docs

### 6a. Accessibility (WCAG AA) pass
- Contrast audit of new tints (honey/sage/blush on canvas & on primary) — fix any < 4.5:1 text usage; art-only tints exempt.
- Forms: every input labelled, errors linked (`aria-describedby`), `aria-live` on submit status; report `<details>` keyboard-usable; toggle buttons `aria-pressed`; JSON-LD validated.
- Reduced-motion + focus-visible verified on all new components.

### 6b. Performance
- `next.config.mjs`: `images.formats: ["image/avif", "image/webp"]`.
- Confirm below-fold images lack `priority`; hero keeps `priority`; total hero SVG < ~8 KB (already inline); dictionary chunk is client-only.

### 6c. Tests
- `npm i -D vitest` + `src/lib/*.test.ts`: quote math, `publicProfile` whitelist (privacy regression test!), species config invariants (every coming species has a safety note), lead validation, notification derivation.
- `scripts/e2e-smoke.sh` — the curl suite from Phases 2–9 as one runnable script (auth, pets, appointments, orders, leads, qr).
- `npm run test` wired in `package.json`; gate = lint + typecheck + **test** + build.

### 6d. Docs
- **ADR 0004** — community QR identity: whitelist DTO, consent model, no-RBAC ops placeholder.
- **ADR 0005** — multi-species: waitlist-first, safety-note requirement, no fake services.
- **SOT change note** — append `## 2026-12-16 addenda` section to `Dhanbad_Pet_Care_Source_of_Truth.md`: QR workflow definition (fields, privacy), species policy, referral flag decision; WF01–25 untouched.
- README: Phase 7–11 bullets; plan doc status → complete.

**Final gate:** lint + typecheck + test + build + full smoke + copy audit + a11y checklist → push.

---

## 7. Flag register (end state)

| Flag | Value | Phase |
|---|---|---|
| authOtp / bookingRequests / checkout | true | 0–5 |
| **communityQr** | **true** (new) | 9 |
| referralProgram | **false** (new, slot invisible) | 8 |
| membership / reorder / onlinePayments / partnerPortal | false | unchanged |

## 8. Out of scope (stays backlog)

Real SMS/WhatsApp Business API · forgot-password · online payments · RBAC/admin roles · full-app Hindi · verification workflow UI for partners (WF04) · referral mechanics · vet portal · prescription catalogues · GPS-precise QR locations.

## 9. New files (summary)

```
src/lib/{whatsapp,qr,leads}.ts
src/config/{strings,species}.ts
src/components/{i18n/*, home/{verified-partners,what-we-are,emergency-banner}.tsx,
  ops/lead-form.tsx, account/referral-slot.tsx, seo/local-business-ld.tsx,
  ui/{whatsapp-button,policy-blocks}.tsx, qr/*}
src/app/{robots.ts, sitemap.ts, community-care/qr/{page,[code]/page,manage/page}.tsx}
src/app/api/{leads/route.ts, qr/tags/route.ts, qr/[code]/report/route.ts}
src/lib/*.test.ts · scripts/e2e-smoke.sh · docs/adr/0004-*.md · docs/adr/0005-*.md
```
