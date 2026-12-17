# ADR 0006: Any pet species, demo video consultations, and an honest service catalog

- **Status:** Accepted (2026-12-16)
- **Flags:** `anyPetSpecies` (ON), `videoConsultation` (ON — demo only)
- **Supersedes/extends:** ADR 0005 (species waitlist — still governs *service* coverage)

## Context

Three related gaps surfaced after Phases 7–11:

1. **Species ceiling.** The add-pet wizard hard-coded dog/cat (with a small breed list).
   Dhanbad households also keep rabbits, goats, cows, buffalo, birds, and fish — but the
   platform could not even record them as pets, so every downstream surface (booking,
   reminders, shop) silently excluded those owners.
2. **No video mode.** Owners asked for remote triage/assessment, and a "video
   consultation" mode lets the platform show a complete visit flow (vet → mode → slot →
   pet → confirm) without physical dispatch. No video SDK exists in this build.
3. **Fragmented service story.** The landing page and care pages mention services that
   are not actually bookable, with no single source of truth for what is open, coming
   soon, or available on request — risking fake availability and invented prices.

## Decisions

### D1 — Species is a free-form string, never a blocker

- `PetRecord.type` is a `string` (validated: 2–40 letters/spaces/hyphens). `"dog"` and
  `"cat"` remain the *quick picks*; an "Other" choice requires free text.
- Known species keep breed selects; unknown species get optional free-text breed.
- All display surfaces use `speciesLabel()` (capitalize) — no `type === "dog" ? … : "Cat"`
  ternaries anywhere.
- **Unknown species never blocks a pet from being saved.** Instead, saving a non-dog/cat
  pet auto-creates a `species_request` lead (admin review) — the same waitlist-first
  posture as ADR 0005 — and the pet profile shows a
  **"Request service for this pet type"** CTA that deep-links to `/services?species=…`.
- Service *coverage* per species still follows ADR 0005: a species being recorded ≠
  services being available for it.

### D2 — `video` is a third visit mode, demo-flagged

- `mode ∈ {clinic, home, video}` end-to-end (wizard → API → appointment → detail page).
- While `featureFlags.videoConsultation` is ON, **any** listed vet accepts video mode
  (platform-level capability, not a per-vet mode), and locality/coverage validation still
  applies — video is **Dhanbad-only**, like home visits (out-of-area → `OUT_OF_COVERAGE`).
- The appointment detail page shows a **"Video consultation requested/confirmed (demo)"**
  panel with session details (date, time, vet, reference), a **join-link placeholder**
  (`publish-after-confirmation (demo placeholder)`), and `provider: null` in
  `src/config/video.ts`. **No SDK, no live session, no recording.**
- Mandatory copy (booking + detail): *"Vet-led video consultation for initial
  assessment/triage; veterinarian is responsible for medical advice. Not for
  emergencies."*
- The platform never diagnoses or prescribes; medical responsibility stays with the
  registered veterinarian (same as ADR 0001/0005). Verified-partner and Dhanbad-only
  rules are unchanged.

### D3 — One service catalog, honest statuses

- `src/config/services.ts` is the SOT for services: each entry has
  `status ∈ {active, coming_soon, requestable}`, species applicability, a blurb, an href,
  and an optional launch note.
- Active: vet clinic visit, vet home visit, vet video (flag-gated) → bookable in-flow.
- Everything else (grooming, training, boarding/daycare, pickup/transport, diagnostics,
  vaccination coordination, nutrition guidance, pharmacy pickup, livestock/bird/fish
  care) renders **without prices or slots** — "Coming soon" / "On request" chips only —
  and funnels to a `service`-kind lead (waitlist) on `/services`.
- Admin review path: signed-in `GET /api/leads?kind=service|species_request` (no RBAC
  yet — same stance as QR manage in ADR 0005).

## Consequences

- New leads kinds: `species_request` (free-text species) and `service` (catalog key) —
  both validated in `src/lib/leads.ts`, covered by tests.
- Feature flags `anyPetSpecies` and `videoConsultation` are **both ON** in
  `src/config/feature-flags.ts`; flipping either reverts that surface to the previous
  behaviour (dog/cat-only wizard; two-mode booking).
- **Telemedicine remains DEMO.** Production enablement of video consultations requires,
  before any real session: (a) legal/regulatory review of telemedicine/vet-practice
  rules in Jharkhand, (b) clinical protocol sign-off (what video may/may not triage,
  escalation rules), (c) consent + recording policy (this build records nothing),
  (d) a chosen provider with DTCPA-appropriate data handling, and (e) a new ADR
  superseding D2. Until then the join link stays a placeholder.
- Coming-soon services must never gain fake availability: prices/slots may only appear
  in `services.ts` when a real supplier/stock exists (flag: catalog status flips to
  `active`).

## Alternatives considered

- **Keep dog/cat only** — rejected: excludes the majority of Dhanbad pet/livestock
  households and blocks the entire any-species workstream.
- **Ship a real video SDK now** — rejected: no provider, no consent/recording policy,
  no legal review; a placeholder keeps the flow honest and testable.
- **Show prices for coming services** — rejected: invented prices violate the no-fake-
  data guardrail (SOT §15).
