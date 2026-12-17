export const featureFlags = {
  authOtp: true, // Phase 2 shipped: register/login + OTP + session (local pilot store)
  bookingRequests: true, // Phase 4 shipped: vet directory + booking wizard + appointment lifecycle
  checkout: true, // Phase 5 shipped: server quote → checkout → order request (pay-on-delivery only)
  membership: false,
  reorder: false,
  onlinePayments: false,
  partnerPortal: false,
} as const;

export type FeatureFlag = keyof typeof featureFlags;
