# Dhanbad PetCare Web

Public web app for Dhanbad PetCare (R1 pilot foundation). Built from Dhanbad_PetCare_Source_of_Truth.md and Chiti UDS v3 token principles.

## Status
- M1 foundation: public shell, tokenized UI, route map, config/feature flags.
- Workflow routes are scaffolded but feature-gated (cart/checkout/orders/account/booking/membership).
- Premium visual system: local-care identity, hero visual, icon set, skeleton states, reduced-motion support.
- No real bookings, payments, medical records, or partner claims are enabled.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` (keep secrets server-only).
3. `npm run dev`

## Commands
- `npm run dev` - local dev
- `npm run lint` - lint
- `npm run typecheck` - TypeScript check
- `npm run build` - production build

## Architecture
- `src/app/*` - Next.js App Router routes (SOT screen map)
- `src/components/*` - UI/layout components (UDS v3 tokens, skeletons, icon set, premium local-care shell)
- `src/lib/*` - domain/config helpers
- `src/config/*` - runtime-safe public config
- `docs/adr/*` - architecture decisions

## Guardrails
- Dhanbad-only, non-clinical coordination scope.
- Server-authoritative transactional state for future APIs.
- No secrets in client; no fabricated partner/price/availability claims.
- Feature flags default off for risky flows.
- Distinct visual identity; do not reuse PawNect client designs, code, or data without explicit rights.
