import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarClock,
  ClipboardList,
  Package,
  PawPrint,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AuthCard } from "@/components/auth/auth-card";
import { LogoutButton } from "@/components/auth/logout-button";
import { ReferralSlot } from "@/components/account/referral-slot";
import { SplitAuthShell } from "@/components/ui/split-auth-shell";
import { StatTile } from "@/components/ui/stat-tile";
import { getSessionUser } from "@/lib/session";
import { maskedContact } from "@/lib/auth";
import { getDashboard } from "@/lib/notifications";
import { formatDateLong, formatTime12 } from "@/lib/appointment-display";

export const metadata: Metadata = { title: "Account" };

function safeNext(next?: string): string | undefined {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : undefined;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export default async function AccountPage({
  searchParams,
}: {
  searchParams: { next?: string };
}) {
  const user = await getSessionUser();

  if (!user) {
    return (
      <SplitAuthShell
        headline={
          <>
            Your pet&apos;s care,
            <br />
            <span className="text-accent">all in one place.</span>
          </>
        }
        subline="Sign in to manage appointments, pets, and essentials — or create your account to get started."
        image="/images/service-vet.jpg"
        imageAlt="Veterinarian caring for a dog"
      >
        <AuthCard next={safeNext(searchParams.next)} />
      </SplitAuthShell>
    );
  }

  const active = user.status === "active";
  const data = await getDashboard(user.id);

  return (
    <div className="section">
      <div className="container-shell">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="eyebrow">Dashboard</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Hi, {user.name.split(" ")[0]}
          </h1>
          <div className="mt-4 flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                active ? "bg-success/10 text-success" : "bg-amber-100 text-amber-800"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-success" : "bg-amber-500"}`} aria-hidden />
              {active ? "Account active" : "Account pending verification"}
            </span>
            {user.contactVerified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">
                <ShieldCheck size={13} aria-hidden /> Contact verified
              </span>
            ) : null}
            <span className="chip">Serving Dhanbad</span>
          </div>
        </div>

        {/* Stat tiles */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile
            icon={<CalendarClock size={18} />}
            value={data.stats.upcoming}
            label="Upcoming visits"
            tone={data.stats.upcoming > 0 ? "green" : "neutral"}
          />
          <StatTile
            icon={<Package size={18} />}
            value={data.stats.ordersInProgress}
            label="Orders in progress"
            tone={data.stats.ordersInProgress > 0 ? "rose" : "neutral"}
          />
          <StatTile icon={<PawPrint size={18} />} value={data.stats.pets} label="Pets profiles" tone="neutral" />
          <StatTile
            icon={<Sparkles size={18} />}
            value={data.stats.attention}
            label="Needs attention"
            tone={data.stats.attention > 0 ? "amber" : "green"}
          />
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
          {/* Main column */}
          <div className="space-y-5">
            {/* Upcoming appointment */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold">
                  <CalendarClock size={17} className="text-accent" aria-hidden /> Next appointment
                </h2>
                {data.upcoming ? (
                  <Link href="/account/appointments" className="text-xs font-bold text-primary hover:underline">
                    View all
                  </Link>
                ) : null}
              </div>
              {data.upcoming ? (
                <Link href={`/account/appointments/${data.upcoming.id}`} className="group mt-4 block rounded-xl border bg-canvas p-4 transition-colors hover:border-primary/40">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-muted">{data.upcoming.ref}</span>
                    <span className="chip capitalize">{data.upcoming.statusLabel}</span>
                    {data.upcoming.mode === "home" ? <span className="chip">Home visit</span> : <span className="chip">In-clinic</span>}
                  </div>
                  <p className="mt-2.5 text-lg font-bold">{data.upcoming.vetName}</p>
                  <p className="text-sm text-muted">
                    {data.upcoming.petName} · {formatDateLong(data.upcoming.date)} · {formatTime12(data.upcoming.slot)}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    Open details <ArrowRight size={14} aria-hidden />
                  </span>
                </Link>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed bg-canvas px-4 py-6 text-center">
                  <p className="text-sm font-semibold">No upcoming visits</p>
                  <p className="mt-1 text-xs text-muted">Requests appear here the moment you book one.</p>
                  <Link href="/care" className="btn-primary mt-4 inline-flex">Find a vet</Link>
                </div>
              )}
            </div>

            {/* Needs your attention */}
            <div className="surface-card p-5">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <Sparkles size={17} className="text-accent" aria-hidden /> Needs your attention
              </h2>
              {data.attention.length === 0 ? (
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-success/30 bg-success/5 px-4 py-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-success/10 text-success" aria-hidden>
                    <ShieldCheck size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-success">All clear</p>
                    <p className="text-xs text-muted">No pending confirmations or deliveries right now.</p>
                  </div>
                </div>
              ) : (
                <ul className="mt-4 divide-y">
                  {data.attention.map((item) => (
                    <li key={item.id}>
                      <Link href={item.href} className="group flex items-center gap-3 py-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                            item.kind === "appointment" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                          }`}
                          aria-hidden
                        >
                          {item.kind === "appointment" ? <CalendarClock size={16} /> : <Package size={16} />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold">{item.title}</span>
                          <span className="block truncate text-xs text-muted">{item.body}</span>
                        </span>
                        <span className="text-xs font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                          {item.action} →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Recent activity */}
            <div className="surface-card p-5">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <ClipboardList size={17} className="text-accent" aria-hidden /> Recent activity
              </h2>
              {data.activity.length === 0 ? (
                <p className="mt-3 text-sm text-muted">Activity from bookings, orders, and pets will list here.</p>
              ) : (
                <ol className="mt-4 space-y-3">
                  {data.activity.map((a) => (
                    <li key={a.id} className="flex gap-3">
                      <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary/60" />
                      <span className="min-w-0 flex-1">
                        <Link href={a.href ?? "#"} className="block text-sm font-semibold hover:text-primary">
                          {a.title}
                        </Link>
                        <span className="text-xs text-muted">
                          {a.detail} · {timeAgo(a.at)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            <div className="surface-card p-6">
              <h2 className="text-base font-bold">Profile</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-3 border-b pb-3">
                  <dt className="text-muted">Name</dt>
                  <dd className="text-right font-semibold">{user.name}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b pb-3">
                  <dt className="text-muted">Contact</dt>
                  <dd className="text-right font-mono text-xs">{maskedContact(user)}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b pb-3">
                  <dt className="text-muted">Status</dt>
                  <dd className="text-right font-semibold capitalize">{user.status}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Member since</dt>
                  <dd className="text-right font-semibold">
                    {new Date(user.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-3 border-t pt-5">
                <LogoutButton />
                <Link href="/help" className="btn-secondary">Help</Link>
              </div>
            </div>

            <ReferralSlot />

            <div className="surface-card p-6">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <BellRing size={17} className="text-accent" aria-hidden /> Care reminders
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Vaccination and deworming reminders attach to your pet profiles in a later phase
                (WF08/WF09). Until then, appointment and order alerts arrive in the{" "}
                <span className="font-semibold text-ink">bell</span> in the header.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link href="/account/pets" className="rounded-xl border bg-canvas p-4 text-center transition-colors hover:border-primary/40">
                <PawPrint size={18} className="mx-auto text-primary" aria-hidden />
                <p className="mt-2 text-sm font-bold">My pets</p>
              </Link>
              <Link href="/account/appointments" className="rounded-xl border bg-canvas p-4 text-center transition-colors hover:border-primary/40">
                <CalendarClock size={18} className="mx-auto text-primary" aria-hidden />
                <p className="mt-2 text-sm font-bold">Appointments</p>
              </Link>
              <Link href="/account/orders" className="rounded-xl border bg-canvas p-4 text-center transition-colors hover:border-primary/40">
                <Package size={18} className="mx-auto text-primary" aria-hidden />
                <p className="mt-2 text-sm font-bold">Orders</p>
              </Link>
              <Link href="/care" className="rounded-xl border bg-canvas p-4 text-center transition-colors hover:border-primary/40">
                <Sparkles size={18} className="mx-auto text-primary" aria-hidden />
                <p className="mt-2 text-sm font-bold">Book care</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
