import { Check } from "lucide-react";

export type TimelineStepState = "done" | "current" | "pending";

/** Horizontal status timeline: Booked → Confirmed → … with timestamps. */
export function Timeline({
  steps,
}: {
  steps: { label: string; timestamp?: string; state: TimelineStepState }[];
}) {
  return (
    <ol className="flex overflow-x-auto pb-1">
      {steps.map((step, i) => {
        const done = step.state === "done";
        const current = step.state === "current";
        return (
          <li key={step.label} className="flex min-w-[8.5rem] flex-1 items-start last:flex-none">
            <div className="flex w-full flex-col items-center px-1">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold ${
                  done
                    ? "border-success bg-success text-white"
                    : current
                      ? "border-primary bg-elevated text-primary"
                      : "border-border bg-elevated text-muted"
                }`}
              >
                {done ? <Check size={14} strokeWidth={3} /> : current ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
              </span>
              <span
                className={`mt-2 text-center text-xs font-semibold ${current || done ? "text-ink" : "text-muted"}`}
              >
                {step.label}
              </span>
              {step.timestamp ? (
                <span className="mt-0.5 text-center text-[11px] text-muted">{step.timestamp}</span>
              ) : null}
            </div>
            {i < steps.length - 1 ? (
              <span
                aria-hidden
                className={`mt-4 h-0.5 min-w-6 flex-1 ${done ? "bg-success" : "bg-border"}`}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
