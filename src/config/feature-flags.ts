export const featureFlags = {
  authOtp: false,
  bookingRequests: false,
  checkout: false,
  membership: false,
  reorder: false,
  onlinePayments: false,
  partnerPortal: false,
} as const;

export type FeatureFlag = keyof typeof featureFlags;
