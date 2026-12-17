/**
 * Video consultation configuration (demo — ADR 0006).
 *
 * `provider` stays null until a video provider is chosen and the
 * telemedicine/legal review clears production enablement. While null,
 * appointment detail shows a join-link placeholder (no real SDK).
 */
export const videoConfig = {
  provider: null as string | null,

  /** Required safe copy wherever video mode is offered (parent-facing). */
  safeCopy:
    "Vet-led video consultation for initial assessment/triage; veterinarian is responsible for medical advice. Not for emergencies.",
} as const;
