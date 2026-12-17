import { CONSENT_TEXT_VERSION } from "@/config/qr-consent";

/** Tiny consent footer for scan pages. */
export function SiteFooterNote() {
  return (
    <p className="mt-6 text-center text-[11px] text-muted">
      Tag profiles follow recorded guardian consent ({CONSENT_TEXT_VERSION}). Dhanbad PetCare ·
      community programme.
    </p>
  );
}
