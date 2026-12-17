export const featureFlags = {
  authOtp: true, // Phase 2 shipped: register/login + OTP + session (local pilot store)
  bookingRequests: true, // Phase 4 shipped: vet directory + booking wizard + appointment lifecycle
  checkout: true, // Phase 5 shipped: server quote → checkout → order request (pay-on-delivery only)
  membership: false,
  reorder: false,
  onlinePayments: false,
  partnerPortal: false,
  referralProgram: false, // Phase 8: referral slot renders only when flipped (stays off)
  communityQr: true, // Phase 9 shipped: community QR tags MVP (ADR 0004)
  anyPetSpecies: true, // Phase 12 shipped: free-text species in add-pet; unknown species auto-logged for review
  videoConsultation: true, // Phase 13 shipped: demo video booking mode — telemedicine needs legal/clinical approval (ADR 0006)
} as const;

export type FeatureFlag = keyof typeof featureFlags;
