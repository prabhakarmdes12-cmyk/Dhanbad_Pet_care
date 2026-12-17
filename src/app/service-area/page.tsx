import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { LeadForm } from "@/components/ops/lead-form";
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
    <svg viewBox="0 0 300 240" role="img" aria-label="Illustration of our coverage around Dhanbad" className="w-full">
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
        Illustrative only · {publicConfig.coverage.radiusKm} km service radius
      </text>
    </svg>
  );
}

export default function ServiceAreaPage() {
  return (
    <PageShell
      eyebrow="Coverage"
      title="Check if we can serve your address"
      description="Dhanbad-only service. We confirm eligibility manually before accepting any paid delivery or home-visit request."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
        <div className="space-y-4">
          <LeadForm kind="coverage" titleKey="lead.waitlistTitle" />
          <p className="text-xs text-muted">
            Tell us your locality — we&apos;ll contact you as coverage opens there.
          </p>
        </div>
        <div className="space-y-4">
          <div className="surface-card overflow-hidden p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-base font-bold">Coverage radius</h2>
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
            <h2 className="text-base font-bold">Areas we serve</h2>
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
