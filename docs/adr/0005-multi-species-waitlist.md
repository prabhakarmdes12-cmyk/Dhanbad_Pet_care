# ADR 0005 — Multi-species expansion: waitlist-first, no fake services

**Date:** 2026-12-16 · **Status:** Accepted · **Phase:** 10

## Context

R1 scope is dogs & cats only (SOT). Stakeholders want rabbit, birds, fish, goat, cow, and
buffalo covered — but no verified partners or vets for them exist, and large-animal/exotic
care has real safety differences. Showing species without service would be dishonest.

## Decision

1. **Two-state species model** (`src/config/species.ts`): `status: "live" | "coming"`.
   Only dogs & cats are `live` and link to the real directory/booking flow.
2. **Every `coming` species carries a mandatory `safetyNote`** — species-specific,
   honest about what we do *not* offer (exotic-pet vet scarcity, no DIY bird treatment,
   fish = preventive water quality, large-animal = no home visits in R1).
   Config invariant tested: no coming species without a safety note.
3. **Waitlist, not listings.** Coming species open a panel with the safety note + a
   `kind: "species"` lead form (segmented by species & locality) writing to the shared
   `leads` collection. Zero prices, zero partners, zero service claims.
4. **No new feature flag** — honest empty/waitlist states carry no backend risk; the
   `leads` API is already live from Phase 8.
5. **Promotion path:** when a verified partner for a species exists, flip its status to
   `live` in config — the directory/booking flows already gate on real data.

## Consequences

- Copy stays truthful by construction (config is the only species source).
- Waitlist volume per species is measurable from `leads` (kind=species, detail=key)
  before committing to onboarding work.
