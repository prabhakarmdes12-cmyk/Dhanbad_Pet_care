import type { ReactNode } from "react";

const tones = {
  neutral: "border-border bg-elevated",
  green: "border-success/25 bg-success/10",
  amber: "border-amber-300 bg-amber-50",
  rose: "border-accent/25 bg-accent/10",
} as const;

/** Pastel stat tile: icon + big count + label. */
export function StatTile({
  icon,
  value,
  label,
  tone = "neutral",
}: {
  icon?: ReactNode;
  value: string | number;
  label: string;
  tone?: keyof typeof tones;
}) {
  return (
    <div className={`stat-tile ${tones[tone]}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-2xl font-bold tracking-tight">{value}</p>
        {icon ? <span className="text-muted" aria-hidden>{icon}</span> : null}
      </div>
      <p className="mt-1 text-xs font-medium text-muted">{label}</p>
    </div>
  );
}
