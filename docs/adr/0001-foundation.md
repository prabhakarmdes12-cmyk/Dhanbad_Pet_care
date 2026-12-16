# ADR 0001 - Product Foundation

- Date: 2026-03-13
- Status: Accepted (M0/M1 foundation)

## Context
Dhanbad PetCare requires a Dhanbad-only, non-clinical pilot with strict operational controls (SOT v1.0). The target repo was empty; local folder contained SOT and a static prototype.

## Decisions
- Use Next.js App Router + TypeScript + Tailwind as the public web foundation.
- Use Chiti UDS v3 token principles; map Dhanbad PetCare brand tokens (cream/evergreen/terracotta) in `src/app/globals.css`.
- Keep transactional workflows server-authoritative in future APIs; UI routes are scaffolded but risky actions are feature-gated off.
- No real partner names/prices/availability, no payments, no medical records, no emergency claims in this build.
- Chiti Console remains the planned privileged control plane; integrate via adapter/BFF after inspecting actual Console contracts (M0 blocker).

## Consequences
- Safe to demo information architecture and design direction.
- Requires M0 confirmations (partners/legal/Console access/config) before enabling WF02+ workflows.
