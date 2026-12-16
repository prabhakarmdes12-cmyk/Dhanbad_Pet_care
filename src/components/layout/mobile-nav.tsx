"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mobileNavItems } from "@/lib/site";

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-40 border-t bg-elevated/98 backdrop-blur md:hidden">
      <ul className="grid grid-cols-5">
        {mobileNavItems.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 px-2 text-[11px] font-medium ${active ? "text-primary" : "text-muted"}`}
                aria-current={active ? "page" : undefined}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-primary" : "bg-border"}`} aria-hidden />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
