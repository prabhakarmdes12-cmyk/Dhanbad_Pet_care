import type { Metadata } from "next";
import { PageShell } from "@/components/ui/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { StateCard } from "@/components/ui/state-card";
import { ArrowRightIcon, ClockIcon, PinIcon, ShieldCheckIcon, StethoscopeIcon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Care" };

const modes = [
  { title: "Clinic consultation", body: "Visit a verified clinic at a confirmed slot. Fees and hours are shown before commitment.", Icon: PinIcon },
  { title: "Home visit request", body: "Available only in vet-approved areas after address and capacity confirmation.", Icon: StethoscopeIcon },
  { title: "Clear confirmation", body: "We coordinate. Registered vets make clinical decisions and confirm their own fees.", Icon: ShieldCheckIcon },
];

export default function CarePage() {
  return (
    <PageShell
      eyebrow="Veterinary care"
      title="Request care from a registered veterinarian"
      description="Clinic and home visits are coordinated with verified partners. Appointment requests are confirmed only after partner acceptance."
      actions={<ButtonLink href="/booking/new">Request appointment <ArrowRightIcon className="h-4 w-4" /></ButtonLink>}
    >
      <div className="grid gap-5 md:grid-cols-3">
        {modes.map(({ title, body, Icon }) => (
          <div key={title} className="surface-card group p-6 transition-shadow hover:shadow-md">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
            <h2 className="mt-4 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <div className="overflow-hidden rounded-2xl border bg-gradient-to-br from-primary to-[#173f36] p-7 text-primary-ink shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-ink/70">How requests work</p>
          <h2 className="mt-3 text-2xl font-semibold">No appointment until a partner confirms.</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Send request", "Vet confirms / offers", "You accept & attend"].map((s, i) => (
              <div key={s} className="rounded-xl bg-white/10 p-4 text-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/15 text-xs font-semibold">{i + 1}</span>
                <p className="mt-3 font-medium">{s}</p>
              </div>
            ))}
          </div>
        </div>
        <StateCard tone="warning" title="No verified partner published yet" body="Vet profiles, fees, schedules, and booking actions will appear only after credential verification and partner agreement. Do not treat this page as live availability." />
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl border bg-surface p-5 text-sm text-muted">
        <ClockIcon className="h-5 w-5 shrink-0 text-accent" />
        Requests outside published hours are queued with a clear next-response time, not promised as instant.
      </div>
    </PageShell>
  );
}
