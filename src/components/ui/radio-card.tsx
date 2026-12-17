import type { ReactNode } from "react";

/** Single-choice radio card: icon tile + title/subtitle + radio indicator. */
export function RadioCard({
  name,
  value,
  checked,
  onChange,
  icon,
  title,
  description,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  icon?: ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <label
      className={`radio-card ${checked ? "border-primary ring-1 ring-primary/30" : "border-border"}`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      {icon ? (
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
            checked ? "bg-primary/10 text-primary" : "bg-canvas text-muted"
          }`}
          aria-hidden
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-ink">{title}</span>
        {description ? (
          <span className="mt-0.5 block text-xs leading-relaxed text-muted">{description}</span>
        ) : null}
      </span>
      <span
        aria-hidden
        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
          checked ? "border-primary" : "border-border"
        }`}
      >
        {checked ? <span className="h-2.5 w-2.5 rounded-full bg-primary" /> : null}
      </span>
    </label>
  );
}
