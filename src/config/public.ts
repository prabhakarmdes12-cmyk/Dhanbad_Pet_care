export const publicConfig = {
  tenantId: "dhanbad-petcare",
  city: "Dhanbad",
  currency: "INR",
  timezone: "Asia/Kolkata",
  defaultLocale: "en-IN",
  coverage: {
    mode: "manual-radius",
    radiusKm: 3,
    candidateAreas: ["Nawadih", "Dhaiya", "Hirapur", "Saraidhela"],
  },
  launchBlockers: [
    "Signed vet/shop agreements",
    "Verified partner credentials and addresses",
    "Actual prices, hours, and coverage",
    "Payment/legal/tax review",
    "Privacy and support contacts",
  ],
} as const;
