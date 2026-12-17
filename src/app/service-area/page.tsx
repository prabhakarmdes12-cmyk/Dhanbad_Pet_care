import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { publicConfig } from "@/config/public";

export const metadata: Metadata = { title: "Service area" };

const areaDots: { name: string; cx: number; cy: number }[] = [
  { name: "Nawadih", cx: 96, cy: 74 },
  { name: "Dhaiya", cx: 206, cy: 88 },
  { name: "Hirapur", cx: 112, cy: 172 },
  { name: "Saraidhela", cx: 198, cy: 162 },
];

function CoverageMap() {
  return (
    <svg viewBox="0 0 300 240" role="img" aria-label="Illustrative pilot coverage map centred on Dhanbad" className="w-full">
      <rect width="300" height="240" fill="hsl(var(--bg-canvas))" rx="12" />
      {/* radius rings */}
      {[44, 78, 112].map((r) => (
        <circle
          key={r}
          cx="150"
          cy="120"
          r={r}
          fill="hsl(var(--accent-primary) / 0.05)"
          stroke="hsl(var(--accent-primary) / 0.35)"
          strokeDasharray="5 6"
        />
      ))}
      {/* centre */}
      <circle cx="150" cy="120" r="7" fill="hsl(var(--accent-primary))" />
      <circle cx="150" cy="120" r="13" fill="none" stroke="hsl(var(--accent-primary) / 0.4)" strokeWidth="2" />
      <text x="150" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="hsl(var(--text-primary))">
        Dhanbad
      </text>
      {/* candidate areas */}
      {areaDots.map((a) => (
        <g key={a.name}>
          <circle cx={a.cx} cy={a.cy} r="5" fill="hsl(var(--accent-warm))" />
          <text x={a.cx} y={a.cy - 11} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="hsl(var(--text-muted))">
            {a.name}
          </text>
        </g>
      ))}
      <text x="150" y="228" textAnchor="middle" fontSize="9.5" fill="hsl(var(--text-muted))">
        Illustrative only · {publicConfig.coverage.radiusKm} km manual-radius pilot
      </text>
    </svg>
  );
}

export default function ServiceAreaPage() {
  return (
    <PageShell
      eyebrow="Coverage"
      title="Check if we can serve your address"
      description="Dhanbad-only pilot. We confirm eligibility manually before accepting any paid delivery or home-visit request."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
        <form className="surface-card p-6" action="#" method="post">
          <label className="label" htmlFor="locality">Locality or landmark</label>
          <input id="locality" name="locality" className="field mt-2" placeholder="e.g., Saraidhela" autoComplete="address-level2" />
          <label className="label mt-4 block" htmlFor="pin">PIN code (optional)</label>
          <input id="pin" name="pin" className="field mt-2" inputMode="numeric" placeholder="826xxx" />
          <label className="label mt-4 block" htmlFor="phone">Mobile number for callback (optional)</label>
          <input id="phone" name="phone" className="field mt-2" inputMode="tel" autoComplete="tel" placeholder="+91" />
          <p className="mt-4 text-xs text-muted">Coverage checks are not saved as a service promise. Location permission is never required.</p>
          <button type="button" className="btn-primary mt-6" aria-disabled="true">Submit check (enabled at launch)</button>
        </form>
        <div className="space-y-4">
          <div className="surface-card overflow-hidden p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-base font-bold">Pilot coverage radius</h2>
              <span className="chip">{publicConfig.coverage.radiusKm} km radius</span>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border">
              <CoverageMap />
            </div>
            <p className="mt-3 text-xs text-muted">
              Candidate clusters only. Final eligibility is address-checked before any request is accepted.
            </p>
          </div>
          <div className="surface-card p-6">
            <h2 className="text-base font-bold">Pilot candidate areas</h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted">
              {publicConfig.coverage.candidateAreas.map((a) => (
                <li key={a} className="rounded-md border bg-canvas px-3 py-2">{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
