"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, Hospital, PawPrint, Video } from "lucide-react";
import { RadioCard } from "@/components/ui/radio-card";
import { Stepper } from "@/components/ui/stepper";
import { SlotPicker } from "@/components/appointments/slot-picker";
import { demoVets, type DemoVet } from "@/config/demo-partners";
import { featureFlags } from "@/config/feature-flags";
import { videoConfig } from "@/config/video";
import { formatDateLong, formatTime12 } from "@/lib/appointment-display";
import { speciesLabel } from "@/lib/pets";
import { publicConfig } from "@/config/public";

type Pet = { id: string; name: string; type: string; photoFile?: string | null };
type Mode = "clinic" | "home" | "video" | "";

const STEPS = ["Vet & mode", "Date & time", "Pet & review"];

function modeText(m: Mode): string {
  if (m === "home") return "home visit";
  if (m === "video") return "video consultation";
  if (m === "clinic") return "in-clinic";
  return "";
}

export function BookingWizard({ initialVetId }: { initialVetId?: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [vetId, setVetId] = useState(initialVetId ?? "");
  const [mode, setMode] = useState<Mode>("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [locality, setLocality] = useState("");
  const [petId, setPetId] = useState("");
  const [reason, setReason] = useState("");
  const [pets, setPets] = useState<Pet[]>([]);
  const [petsLoaded, setPetsLoaded] = useState(false);

  const videoOn = featureFlags.videoConsultation;
  const needsLocality = mode === "home" || mode === "video";

  useEffect(() => {
    fetch("/api/pets", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { pets: [] }))
      .then((d) => setPets(d.pets ?? []))
      .finally(() => setPetsLoaded(true));
  }, []);

  const vet: DemoVet | null = demoVets.find((v) => v.id === vetId) ?? null;

  const chooseVet = (v: DemoVet) => {
    setVetId(v.id);
    setMode(""); // modes differ per vet
    setError(null);
  };

  const next = () => {
    setError(null);
    if (step === 0) {
      if (!vet) return setError("Choose a veterinarian.");
      if (!mode) return setError("Choose a visit mode.");
    }
    if (step === 1) {
      if (!date) return setError("Pick a date.");
      if (!slot) return setError("Pick a time slot.");
      if (needsLocality && !locality.trim()) {
        return setError("Enter your locality for the coverage check.");
      }
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => {
    setError(null);
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = async () => {
    if (busy) return;
    if (!petId) return setError("Choose the pet this appointment is for.");
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ petId, vetId, mode, date, slot, locality, reason }),
      });
      const data = (await res.json()) as {
        appointment?: { id: string };
        error?: { message?: string };
      };
      if (!res.ok || !data.appointment) {
        setError(data.error?.message ?? "Could not request the appointment.");
        return;
      }
      router.push(`/account/appointments/${data.appointment.id}`);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">
          Request appointment · Step {step + 1} of {STEPS.length}
        </span>
      </div>
      <div className="mt-4">
        <Stepper steps={STEPS} current={step} />
      </div>

      {error ? (
        <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {error}
        </p>
      ) : null}

      {step === 0 ? (
        <div className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight">Choose your vet &amp; visit mode</h1>
          <p className="mt-1.5 text-sm text-muted">
            Listings are <span className="chip-demo">Demo</span> — real partners publish after
            onboarding (WF04).
          </p>

          <div className="mt-5 grid gap-3">
            {demoVets.map((v) => (
              <RadioCard
                key={v.id}
                name="vet"
                value={v.id}
                checked={vetId === v.id}
                onChange={() => chooseVet(v)}
                icon={<PawPrint size={19} />}
                title={`${v.name} · ${v.credentials}`}
                description={`${v.clinic} · ${v.area} · from ₹${v.feeInr} (demo fee) · ${v.modes
                  .map((m) => (m === "clinic" ? "In-clinic" : "Home visit"))
                  .join(" + ")}${videoOn ? " + Video" : ""}`}
              />
            ))}
          </div>

          {vet ? (
            <>
              <p className="label mt-6">Visit mode</p>
              <div className={`mt-2 grid gap-3 ${videoOn ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {vet.modes.includes("clinic") ? (
                  <RadioCard
                    name="mode"
                    value="clinic"
                    checked={mode === "clinic"}
                    onChange={() => setMode("clinic")}
                    icon={<Hospital size={19} />}
                    title="In-clinic visit"
                    description={`See ${vet.name} at ${vet.clinic}.`}
                  />
                ) : null}
                {vet.modes.includes("home") ? (
                  <RadioCard
                    name="mode"
                    value="home"
                    checked={mode === "home"}
                    onChange={() => setMode("home")}
                    icon={<Home size={19} />}
                    title="Home visit"
                    description={`Approved areas only: ${publicConfig.coverage.candidateAreas.join(", ")}.`}
                  />
                ) : null}
                {videoOn ? (
                  <RadioCard
                    name="mode"
                    value="video"
                    checked={mode === "video"}
                    onChange={() => setMode("video")}
                    icon={<Video size={19} />}
                    title="Video consultation"
                    description="Online, vet-led · initial assessment. Not for emergencies."
                  />
                ) : null}
              </div>
              {mode === "video" ? (
                <p className="mt-3 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs leading-relaxed text-sky-900">
                  {videoConfig.safeCopy}
                </p>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight">Date &amp; time</h1>
          <p className="mt-1.5 text-sm text-muted">
            {vet ? `${vet.name} · ${modeText(mode)}` : ""}
          </p>
          <div className="mt-5">
            <SlotPicker
              date={date}
              slot={slot}
              onDate={(v) => { setDate(v); setError(null); }}
              onSlot={(v) => { setSlot(v); setError(null); }}
              maxDate={new Date(Date.now() + 21 * 86_400_000).toISOString().slice(0, 10)}
            />
          </div>

          {needsLocality ? (
            <div className="mt-6 rounded-xl border bg-primary/[0.04] p-4">
              <label className="label block" htmlFor="locality">
                Locality <span className="font-normal text-muted">(coverage check)</span>
              </label>
              <input
                id="locality"
                className="field mt-2"
                list="pilot-areas"
                placeholder="e.g., Saraidhela"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
              />
              <datalist id="pilot-areas">
                {publicConfig.coverage.candidateAreas.map((a) => (
                  <option key={a} value={a} />
                ))}
              </datalist>
              <p className="mt-2 text-xs text-muted">
                {mode === "video" ? "Video consultations" : "Home visits"} are limited to:{" "}
                {publicConfig.coverage.candidateAreas.join(", ")}.
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight">Pet &amp; review</h1>
          <p className="mt-1.5 text-sm text-muted">Who is this visit for?</p>

          {!petsLoaded ? (
            <p className="mt-4 text-sm text-muted">Loading your pets…</p>
          ) : pets.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed bg-canvas p-6 text-center">
              <p className="text-sm font-semibold">You need a pet profile first.</p>
              <Link href="/account/pets/new" className="btn-primary mt-4 inline-flex">
                Add a pet
              </Link>
            </div>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {pets.map((p) => (
                <RadioCard
                  key={p.id}
                  name="pet"
                  value={p.id}
                  checked={petId === p.id}
                  onChange={() => setPetId(p.id)}
                  icon={<PawPrint size={19} />}
                  title={p.name}
                  description={speciesLabel(p.type)}
                />
              ))}
            </div>
          )}

          <label className="label mt-5 block" htmlFor="reason">
            Reason <span className="font-normal text-muted">(optional, non-clinical)</span>
          </label>
          <textarea
            id="reason"
            className="field mt-2 min-h-20 py-3"
            maxLength={300}
            placeholder="e.g., routine check-up, vaccination discussion (vet advises on medical matters)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          {mode === "video" ? (
            <p className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs leading-relaxed text-sky-900">
              {videoConfig.safeCopy}
            </p>
          ) : null}

          <dl className="mt-5 space-y-2.5 rounded-xl border bg-canvas p-4 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Vet</dt>
              <dd className="text-right font-semibold">{vet?.name ?? "—"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Mode</dt>
              <dd className="text-right font-semibold">
                {mode === "home" ? "Home visit" : mode === "video" ? "Video consultation" : mode === "clinic" ? "In-clinic" : "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">When</dt>
              <dd className="text-right font-semibold">
                {date && slot ? `${formatDateLong(date)} · ${formatTime12(slot)}` : "—"}
              </dd>
            </div>
            {needsLocality ? (
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Locality</dt>
                <dd className="text-right font-semibold">{locality || "—"}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Pet</dt>
              <dd className="text-right font-semibold">{pets.find((p) => p.id === petId)?.name ?? "—"}</dd>
            </div>
            <div className="flex justify-between gap-3 border-t pt-2.5">
              <dt className="text-muted">Fee (demo)</dt>
              <dd className="text-right font-semibold">
                ₹{vet?.feeInr ?? "—"} · {mode === "video" ? "confirmed before session" : "pay at clinic"}
              </dd>
            </div>
          </dl>
        </div>
      ) : null}

      <div className="mt-7 flex items-center justify-between gap-3 border-t pt-5">
        <button type="button" onClick={back} disabled={step === 0 || busy} className="btn-secondary disabled:opacity-50">
          Back
        </button>
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="btn-primary">Continue →</button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={busy || pets.length === 0}
            className="btn-primary disabled:opacity-60"
          >
            {busy ? "Requesting…" : "Request appointment"}
          </button>
        )}
      </div>
      <p className="mt-4 text-center text-xs text-muted">
        A request is not a booking — the partner confirms before anything is committed (WF06).
      </p>
    </div>
  );
}
