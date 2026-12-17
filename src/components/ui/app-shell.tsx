"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, MapPin, Search } from "lucide-react";

export type ShellNavItem = { href: string; label: string; icon: ReactNode };

/**
 * Logged-in application shell: left icon sidebar (with promo card) + top bar
 * (search, city, notifications, account slot). Layout pattern from reference
 * dashboard screens; content is Dhanbad PetCare's.
 */
export function AppShell({
  navItems,
  promo,
  user,
  children,
}: {
  navItems: ShellNavItem[];
  promo?: { title: string; body: string };
  user?: { name: string; avatar?: ReactNode };
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className="hidden w-60 shrink-0 flex-col border-r bg-surface lg:flex">
        <nav aria-label="Account" className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active ? "bg-primary/10 text-primary" : "text-muted hover:bg-canvas hover:text-ink"
                }`}
              >
                <span aria-hidden>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        {promo ? (
          <div className="m-4 rounded-xl border bg-primary/[0.06] p-4">
            <p className="text-sm font-bold text-primary">{promo.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{promo.body}</p>
          </div>
        ) : null}
      </aside>
      <div className="min-w-0 flex-1">
        <div className="sticky top-16 z-30 border-b bg-canvas/95 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
            <div className="relative hidden max-w-md flex-1 sm:block">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
              <input
                type="search"
                placeholder="Search…"
                aria-label="Search"
                className="field min-h-10 pl-9"
              />
            </div>
            <span className="chip ml-auto hidden sm:inline-flex">
              <MapPin size={13} className="mr-1 text-accent" aria-hidden />
              Dhanbad
            </span>
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border bg-elevated text-muted hover:text-ink"
            >
              <Bell size={17} aria-hidden />
              <span aria-hidden className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-accent" />
            </button>
            {user ? (
              <span className="flex items-center gap-2 rounded-full border bg-elevated py-1 pl-1 pr-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-ink" aria-hidden>
                  {user.avatar ?? user.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden text-sm font-semibold sm:block">{user.name}</span>
              </span>
            ) : null}
          </div>
        </div>
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
