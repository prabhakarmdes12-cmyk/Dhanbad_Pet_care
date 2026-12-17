# ADR 0002 - Reference Pattern Adoption (layout only)

- Date: 2026-12-16
- Status: Accepted

## Context
Visual and interaction references were supplied for the Dhanbad PetCare web app
(PawNect product-flows PDF + 9 screens: landing, login/OTP, add-pet wizard,
appointment detail, online consultation, vet dashboard, practice setup).
The references use a different brand (PawNect / maroon-coral / Hyderabad).

## Decisions
- Adopt **layout and interaction patterns only**: split-screen auth, OTP boxes,
  numbered wizards, radio-cards, sidebar app shell, tinted page banners, status
  timeline steppers, action rails, stat tiles, illustrated empty states,
  marketing landing structure, status pills (inventory: `docs/plans/2026-12-16-reference-redesign-wired-flows.md` §1).
- Keep Dhanbad PetCare brand tokens (cream/evergreen/terracotta), copy, and
  Dhanbad-only / non-clinical guardrails (ADR 0001). No PawNect naming, palette,
  or Hyderabad content.
- Phase order: foundations → public site → wired auth (WF02) → pets (WF03) →
  appointments (WF06/07) → shop/orders (WF11–14) → account dashboard.
- Depth is **wired**: server-authoritative `/api/*` routes with a repository-
  backed store; feature flags flip per shipped workflow only.
- Demo-data policy: seeded partners/SKUs carry `demo: true` and render a
  visible "Demo" chip; launch blockers remain published.

## Consequences
- Public pages gain imagery, real icons, self-hosted Geist font, and a real logo
  without touching brand tokens.
- Authenticated screens share one shell/kit (`src/components/ui/*`), so later
  phases stay consistent and cheap to build.
- File-backed store is a pilot/dev store; swapping to Postgres is a repository-
  interface change only.
