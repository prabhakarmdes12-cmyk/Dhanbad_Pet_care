import type { ReactNode } from "react";

/** Illustrated empty state: icon + title + body + optional action. */
export function EmptyState({
  icon,
  title,
  body,
  action,
  compact = false,
}: {
  icon?: ReactNode;
  title: string;
  body?: string;
  action?: ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed bg-elevated px-6 text-center ${
        compact ? "py-8" : "py-14"
      }`}
    >
      {icon ? (
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden>
          {icon}
        </span>
      ) : null}
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      {body ? <p className="mt-2 max-w-md text-sm text-muted">{body}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
