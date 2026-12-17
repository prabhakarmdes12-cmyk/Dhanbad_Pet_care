"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, CalendarClock, PackageCheck } from "lucide-react";

type Notification = {
  id: string;
  at: string;
  kind: "appointment" | "order";
  title: string;
  body: string;
  href: string;
  action: string;
};

const READ_KEY = "dpc_notif_read";

/** In-app notification bell: derived actionable items with local read-state. */
export function NotificationsBell() {
  const pathname = usePathname();
  const [signedIn, setSignedIn] = useState(false);
  const [items, setItems] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);
  const [lastRead, setLastRead] = useState(0);

  useEffect(() => {
    const raw = Number(localStorage.getItem(READ_KEY) ?? 0);
    if (Number.isFinite(raw)) setLastRead(raw);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/notifications", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { signedIn: false, notifications: [] }))
      .then((d) => {
        if (cancelled) return;
        setSignedIn(Boolean(d.signedIn));
        setItems(d.notifications ?? []);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  if (!signedIn) return null;

  const unread = items.filter((i) => new Date(i.at).getTime() > lastRead).length;

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next && unread > 0) {
      const now = Date.now();
      localStorage.setItem(READ_KEY, String(now));
      setLastRead(now);
    }
  };

  return (
    <div className="relative">
      {open ? (
        <button
          type="button"
          aria-label="Close notifications"
          className="fixed inset-0 z-30 cursor-default"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <button
        type="button"
        onClick={toggle}
        aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
        aria-expanded={open}
        className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full border bg-elevated text-muted transition-colors hover:text-ink"
      >
        <Bell size={17} aria-hidden />
        {unread > 0 ? (
          <span
            aria-hidden
            className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white"
          >
            {unread > 9 ? "9+" : unread}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-xl border bg-elevated shadow-md">
          <div className="flex items-center justify-between border-b bg-surface px-4 py-3">
            <p className="text-sm font-bold">Notifications</p>
            <span className="text-[11px] font-medium text-muted">In-app only · no SMS/email</span>
          </div>
          {items.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden>
                <Bell size={19} />
              </span>
              <p className="mt-3 text-sm font-semibold">You&apos;re all clear</p>
              <p className="mt-1 text-xs text-muted">Appointments and orders will show up here.</p>
            </div>
          ) : (
            <ul className="max-h-80 divide-y overflow-y-auto">
              {items.map((n) => (
                <li key={n.id}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex gap-3 px-4 py-3 transition-colors hover:bg-canvas"
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        n.kind === "appointment" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                      }`}
                      aria-hidden
                    >
                      {n.kind === "appointment" ? <CalendarClock size={15} /> : <PackageCheck size={15} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-snug">{n.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted">{n.body}</span>
                      <span className="mt-1 block text-[11px] font-bold text-primary">{n.action} →</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
