/** Consent copy lives outside lib/qr so client components never pull in `fs`. */
export const CONSENT_TEXT_VERSION = "qr-consent-v1";
export const CONSENT_TEXT =
  "I consent to this tag publishing a non-sensitive public profile (species, area, sterilization status, " +
  "vaccination pointer) and to being contacted through the channel I selected. No address, phone number " +
  "(unless WhatsApp is chosen), or medical records are published.";
