"use client";

import type { ReactNode } from "react";
import Link from "next/link";

export type RailAction = {
  label: string;
  icon: ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
};

/** Grid of quick actions (Reschedule, Cancel, Share …) used in detail-page sidebars. */
export function ActionRail({ actions, columns = 4 }: { actions: RailAction[]; columns?: 2 | 3 | 4 }) {
  const grid = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" }[columns];
  return (
    <div className={`grid ${grid} gap-2`}>
      {actions.map((a) => {
        const inner = (
          <>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border bg-elevated text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-ink" aria-hidden>
              {a.icon}
            </span>
            <span className="mt-2 text-center text-[11px] font-semibold leading-tight text-muted group-hover:text-ink">
              {a.label}
            </span>
          </>
        );
        const cls = "group flex flex-col items-center rounded-lg p-1.5 transition-colors disabled:cursor-not-allowed disabled:opacity-50";
        return a.href ? (
          <Link key={a.label} href={a.href} className={cls}>
            {inner}
          </Link>
        ) : (
          <button key={a.label} type="button" onClick={a.onClick} disabled={a.disabled} className={cls}>
            {inner}
          </button>
        );
      })}
    </div>
  );
}
