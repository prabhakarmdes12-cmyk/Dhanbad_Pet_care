import { Check } from "lucide-react";

/** Numbered/checkable horizontal step indicator (wizard header). */
export function Stepper({
  steps,
  current,
  label,
}: {
  steps: string[];
  current: number; // 0-based index of the active step
  label?: string;
}) {
  return (
    <div>
      {label ? (
        <p className="text-xs font-bold uppercase tracking-widest text-accent">{label}</p>
      ) : null}
      <ol className="mt-4 flex items-start">
        {steps.map((step, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={step} className="flex min-w-0 flex-1 items-start last:flex-none">
              <div className="flex min-w-0 flex-col items-center">
                <span
                  className={`step-num ${
                    done
                      ? "bg-primary text-primary-ink"
                      : active
                        ? "border-2 border-primary bg-elevated text-primary"
                        : "border-2 border-border bg-elevated text-muted"
                  }`}
                >
                  {done ? <Check size={15} strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={`mt-2 max-w-[9rem] text-center text-xs font-semibold leading-tight ${
                    active ? "text-primary" : "text-muted"
                  }`}
                >
                  {step}
                </span>
              </div>
              {i < steps.length - 1 ? (
                <span
                  aria-hidden
                  className={`mt-4 h-0.5 flex-1 ${done ? "bg-primary" : "bg-border"}`}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
