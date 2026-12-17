"use client";

import { Gift } from "lucide-react";
import { featureFlags } from "@/config/feature-flags";

/**
 * Referral slot — renders only while `referralProgram` flag is on.
 * Ships invisible (flag stays false until programme mechanics exist).
 */
export function ReferralSlot() {
  if (!featureFlags.referralProgram) return null;
  return (
    <div className="surface-card p-6">
      <h2 className="flex items-center gap-2 text-base font-bold">
        <Gift size={17} className="text-accent" aria-hidden /> Refer a friend
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Share your referral code — you both get a thank-you when the programme opens.
        Codes and rewards activate in a later release.
      </p>
      <div className="mt-4 flex gap-2">
        <input
          readOnly
          value="Coming soon"
          aria-label="Referral code"
          className="field flex-1 font-mono text-sm"
        />
        <button type="button" className="btn-secondary" disabled aria-disabled="true">
          Copy
        </button>
      </div>
    </div>
  );
}
