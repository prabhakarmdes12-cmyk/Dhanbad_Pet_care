# Dhanbad PetCare Web

Public web app for Dhanbad PetCare (R1 pilot foundation). Built from Dhanbad_PetCare_Source_of_Truth.md and Chiti UDS v3 token principles.

## Status
- M1 foundation: public shell, tokenized UI, route map, config/feature flags.
- No real bookings, payments, medical records, or partner claims are enabled.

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
