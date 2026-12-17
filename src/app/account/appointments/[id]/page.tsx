import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  CalendarDays,
  Clock,
  Home,
  Hospital,
  MapPin,
  MonitorPlay,
  Phone,
  PawPrint,
  Receipt,
  ClipboardList,
} from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { findDemoVet } from "@/config/demo-partners";
import { videoConfig } from "@/config/video";
import { formatAge, speciesLabel } from "@/lib/pets";
import {
  formatDateLong,
  formatTime12,
  modeLabel,
  runDemoLifecycle,
  statusChip,
  timelineSteps,
} from "@/lib/appointments";
import { PageBanner } from "@/components/ui/page-banner";
import { Timeline } from "@/components/ui/timeline";
import { StateCard } from "@/components/ui/state-card";
import { AppointmentActions } from "@/components/appointments/appointment-actions";
import { CopyButton } from "@/components/appointments/copy-button";

export const metadata: Metadata = { title: "Appointment details" };

function calendarLink(a: { ref: string; date: string; slot: string; mode: string }, vetName: string) {
  const [y, m, d] = a.date.split("-").map(Number);
  const [hh, mm] = a.slot.split(":").map(Number);
  const pad = (n: number) => String(n).padStart(2, "0");
  const start = `${y}${pad(m)}${pad(d)}T${pad(hh)}${pad(mm)}00`;
  const endH = hh + (mm + 30 >= 60 ? 1 : 0);
  const endM = (mm + 30) % 60;
  const end = `${y}${pad(m)}${pad(d)}T${endH}${pad(endM)}00`;
  const title = `Dhanbad PetCare — ${a.ref} (${modeLabel(a.mode)})`;
  const details = `Appointment ${a.ref} with ${vetName} (demo listing). Manage: /account/appointments`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title
  )}&dates=${start}%2B0530/${end}%2B0530&details=${encodeURIComponent(details)}`;
}

const instructions = {
  clinic: [
    "Arrive 10–15 minutes before your scheduled time.",
    "Bring any previous reports, prescriptions, or test results.",
    "Keep your pet on a leash or in a carrier; use a muzzle if needed.",
    "Running late? Contact details publish at launch — reschedule from this page.",
  ],
  home: [
    "Keep your pet secured in a quiet, accessible room.",
    "Keep prior reports and vaccination slips ready.",
    "Clear a space for the vet to set up.",
    "The vet may decline if safety or coverage cannot be confirmed.",
  ],
  video: [
    "Find a quiet, well-lit spot with your pet calmly secured.",
    "Keep prior reports and vaccination slips within reach of the camera.",
    "Test your camera and microphone before the session starts.",
    "The join link publishes on this page after confirmation (demo placeholder).",
    "Video is for initial assessment/triage — for emergencies, visit a clinic.",
  ],
} as const;

export default async function AppointmentDetailPage({ params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) {
    redirect(`/account?next=${encodeURIComponent(`/account/appointments/${params.id}`)}`);
  }

  let appt = await db.appointments.find(params.id);
  if (!appt || appt.ownerId !== user.id) notFound();
  appt = await runDemoLifecycle(appt);

  const vet = findDemoVet(appt.vetId);
  if (!vet) notFound();

  const pet = await db.pets.find(appt.petId);
  const chip = statusChip[appt.status];
  const steps = timelineSteps(appt);
  const isVideo = appt.mode === "video";
  const initials = vet.name
    .replace("Dr. ", "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${vet.clinic}, ${vet.area}, Dhanbad`
  )}`;

  const detailRows = [
    { icon: CalendarDays, label: "Date", value: formatDateLong(appt.date) },
    { icon: Clock, label: "Time", value: `${formatTime12(appt.slot)} (30 mins)` },
    appt.mode === "clinic"
      ? { icon: MapPin, label: "Clinic", value: `${vet.clinic} — ${vet.area}, Dhanbad` }
      : isVideo
        ? { icon: MonitorPlay, label: "Session", value: "Video consultation (demo)" }
        : { icon: Home, label: "Locality", value: `${appt.locality} (in our area)` },
    { icon: Phone, label: "Clinic contact", value: "Published at launch" },
    ...(appt.reason
      ? [{ icon: ClipboardList, label: "Reason", value: appt.reason }]
      : []),
  ];

  return (
    <>
      <PageBanner
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Appointments", href: "/account/appointments" },
          { label: appt.ref },
        ]}
        title="Appointment details"
        description="View complete details, instructions, and manage your appointment."
        image="/images/banner-pets.jpg"
        imageAlt="Golden retriever and tabby cat"
      />

      <div className="section">
        <div className="container-shell">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-lg border bg-elevated px-3 py-1.5 font-mono text-xs font-bold">
              Appointment ID: {appt.ref}
              <CopyButton text={appt.ref} label="Copy" />
            </span>
            <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${chip.cls}`}>{chip.label}</span>
            <span className="chip-demo">Demo vet</span>
            {isVideo ? <span className="chip-demo">Video demo</span> : null}
          </div>

          {appt.status === "requested" ? (
            <div className="mt-5 max-w-3xl">
              <StateCard
                tone="warning"
                title="Awaiting partner confirmation"
                body="Your request is with your partner. Demo partners confirm automatically about 45 seconds after a request — or use the demo controls on this page."
              />
            </div>
          ) : null}

          <div className="mt-6 grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
            {/* Main column */}
            <div className="space-y-5">
              <div className="surface-card p-5">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-primary-ink" aria-hidden>
                    {initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-bold">{vet.name}</h2>
                    <p className="text-sm text-muted">{vet.credentials}</p>
                    <p className="text-sm font-medium text-accent">{vet.clinic} · {vet.area}</p>
                  </div>
                  <Link
                    href={`/care/${vet.id}`}
                    className="btn-secondary min-h-9 px-4 py-2 text-xs"
                  >
                    View demo listing
                  </Link>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t pt-4">
                  {pet ? (
                    <div className="flex items-center gap-3">
                      {pet.photoFile ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/api/pets/${pet.id}/photo`} alt={pet.name} className="h-11 w-11 rounded-full border object-cover" />
                      ) : (
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden>
                          <PawPrint size={19} />
                        </span>
                      )}
                      <div>
                        <p className="text-sm font-bold">{pet.name}</p>
                        <p className="text-xs capitalize text-muted">
                          {speciesLabel(pet.type)}
                          {pet.gender !== "unknown" ? ` · ${pet.gender}` : ""}
                          {formatAge(pet.dateOfBirth) ? ` · ${formatAge(pet.dateOfBirth)}` : ""}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-muted">Pet profile no longer on file.</p>
                  )}
                  <span className="ml-auto inline-flex items-center gap-2 rounded-lg bg-primary/[0.07] px-3 py-2 text-sm font-bold text-primary">
                    {isVideo ? (
                      <MonitorPlay size={16} aria-hidden />
                    ) : appt.mode === "home" ? (
                      <Home size={16} aria-hidden />
                    ) : (
                      <Hospital size={16} aria-hidden />
                    )}
                    {modeLabel(appt.mode)}
                  </span>
                </div>
              </div>

              {isVideo ? (
                <div className="surface-card overflow-hidden p-0">
                  <div className="bg-primary px-5 py-3.5 text-primary-ink">
                    <h2 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider">
                      <MonitorPlay size={16} aria-hidden />
                      Video consultation {appt.status === "confirmed" ? "confirmed" : "requested"} (demo)
                    </h2>
                  </div>
                  <div className="p-5">
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Session</dt>
                        <dd className="font-semibold">{formatDateLong(appt.date)} · {formatTime12(appt.slot)}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Veterinarian</dt>
                        <dd className="font-semibold">{vet.name}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Reference</dt>
                        <dd className="font-mono font-semibold">{appt.ref}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Platform</dt>
                        <dd className="font-semibold">{videoConfig.provider ?? "not connected (demo)"}</dd>
                      </div>
                    </dl>
                    <div className="mt-4 rounded-lg border border-dashed bg-canvas px-4 py-5 text-center">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-muted">Join link</p>
                      <p className="mt-1.5 font-mono text-sm text-muted">
                        publish-after-confirmation (demo placeholder)
                      </p>
                      <p className="mt-1 text-[11px] text-muted">
                        No live video runs in this build — no recording, no SDK.
                      </p>
                    </div>
                    <p className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs leading-relaxed text-sky-900">
                      {videoConfig.safeCopy}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="surface-card divide-y p-5">
                {detailRows.map((r) => {
                  const Icon = r.icon;
                  return (
                    <div key={r.label} className="flex items-start gap-3 py-3 text-sm">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/[0.07] text-primary" aria-hidden>
                        <Icon size={15} />
                      </span>
                      <span className="w-28 shrink-0 text-muted">{r.label}</span>
                      <span className="min-w-0 flex-1 text-right font-semibold">{r.value}</span>
                      {r.label === "Clinic" ? (
                        <a
                          href={directionsHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-primary underline underline-offset-2"
                        >
                          Directions
                        </a>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div className="surface-card p-5">
                <h2 className="flex items-center gap-2 text-base font-bold">
                  <ClipboardList size={17} className="text-accent" aria-hidden /> Appointment timeline
                </h2>
                <div className="mt-5">
                  <Timeline steps={steps} />
                </div>
              </div>
            </div>

            {/* Right rail */}
            <div className="space-y-5">
              <AppointmentActions
                id={appt.id}
                status={appt.status}
                demo={appt.demo}
                calendarHref={calendarLink(appt, vet.name)}
                rescheduleHref={`/account/appointments/${appt.id}/reschedule`}
              />

              <div className="surface-card p-5">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent">
                  <MapPin size={15} aria-hidden /> {isVideo ? "Session instructions" : "Visit instructions"}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {instructions[appt.mode as keyof typeof instructions].map((line) => (
                    <li key={line} className="flex gap-2 text-sm leading-relaxed text-muted">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-card p-5">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent">
                  <Receipt size={15} aria-hidden /> Payment details
                </h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted">Consultation fee <span className="chip-demo ml-1">Demo</span></dt>
                    <dd className="font-bold">₹{vet.feeInr}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">Platform fee</dt>
                    <dd className="font-bold">₹0</dd>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <dt className="font-bold">
                      Total {isVideo ? "(pay after confirmation)" : "(pay at clinic)"}
                    </dt>
                    <dd className="font-extrabold">₹{vet.feeInr}</dd>
                  </div>
                </dl>
                <p className="mt-3 rounded-lg border bg-amber-50 px-3 py-2 text-[11px] font-medium leading-relaxed text-amber-900">
                  {isVideo
                    ? "Demo video sessions only — no payment, no live session, no recording. Telemedicine launch needs legal/clinical approval (ADR 0006)."
                    : "Pay-at-clinic only. Online payments are feature-flagged off (WF16 not enabled) — no money moves in this build."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
