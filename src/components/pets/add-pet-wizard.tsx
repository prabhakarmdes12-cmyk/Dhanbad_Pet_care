"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Cat, Dog, ImagePlus, PawPrint, Trash2 } from "lucide-react";
import { RadioCard } from "@/components/ui/radio-card";
import { Stepper } from "@/components/ui/stepper";
import { breedsFor, speciesLabel, type PetGender } from "@/lib/pets";
import { featureFlags } from "@/config/feature-flags";

const STEPS = ["Pet basics", "Details", "Photo & review"];

type TypeChoice = "dog" | "cat" | "other" | "";

export function AddPetWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState<TypeChoice>("");
  const [speciesText, setSpeciesText] = useState(""); // free-text species when "other"
  const [breed, setBreed] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState<PetGender | "">("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const anySpecies = featureFlags.anyPetSpecies;
  const effectiveType =
    type === "other" ? speciesText.trim().toLowerCase() : type;

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const next = () => {
    setError(null);
    if (step === 0) {
      if (name.trim().length < 1) return setError("Enter your pet's name.");
      if (!type) return setError("Choose dog, cat, or another species.");
      if (type === "other") {
        const s = speciesText.trim();
        if (s.length < 2 || s.length > 40) {
          return setError("Enter your pet's species (2–40 letters), e.g. rabbit.");
        }
        if (!/^[\p{L}\p{M}\s-]+$/u.test(s)) {
          return setError("Species can use letters, spaces, and hyphens only.");
        }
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
    setBusy(true);
    setError(null);
    try {
      const form = new FormData();
      form.set("name", name.trim());
      form.set("type", effectiveType);
      form.set("breed", breed);
      form.set("dateOfBirth", dob);
      form.set("gender", gender || "unknown");
      if (file) form.set("photo", file);

      const res = await fetch("/api/pets", { method: "POST", body: form });
      const data = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setError(data.error?.message ?? "Could not add your pet. Please try again.");
        return;
      }
      router.push("/account/pets");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const isDogCat = type === "dog" || type === "cat";
  const breeds = isDogCat ? breedsFor(type) : [];

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">
          Add pet · Step {step + 1} of {STEPS.length}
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
          <h1 className="text-2xl font-extrabold tracking-tight">Add pet details</h1>
          <p className="mt-1.5 text-sm text-muted">
            Tell us a bit about your pet to get personalized care and recommendations.
          </p>

          <label className="label mt-6 block" htmlFor="pet-name">Pet name</label>
          <input
            id="pet-name"
            className="field mt-2"
            placeholder="Enter pet name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={50}
          />

          <p className="label mt-5">Pet type</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            <RadioCard
              name="pet-type"
              value="dog"
              checked={type === "dog"}
              onChange={(v) => setType(v as TypeChoice)}
              icon={<Dog size={20} />}
              title="Dog"
              description="Supported now."
            />
            <RadioCard
              name="pet-type"
              value="cat"
              checked={type === "cat"}
              onChange={(v) => setType(v as TypeChoice)}
              icon={<Cat size={20} />}
              title="Cat"
              description="Supported now."
            />
            {anySpecies ? (
              <RadioCard
                name="pet-type"
                value="other"
                checked={type === "other"}
                onChange={(v) => setType(v as TypeChoice)}
                icon={<PawPrint size={20} />}
                title="Other"
                description="Rabbit, goat, bird, fish…"
              />
            ) : null}
          </div>

          {type === "other" ? (
            <div className="mt-4 rounded-xl border bg-primary/[0.04] p-4">
              <label className="label block" htmlFor="pet-species">
                Species <span className="font-normal text-muted">(required)</span>
              </label>
              <input
                id="pet-species"
                className="field mt-2"
                placeholder="e.g., rabbit, goat, cow, buffalo, bird, fish"
                value={speciesText}
                onChange={(e) => setSpeciesText(e.target.value)}
                maxLength={40}
                autoComplete="off"
              />
              <p className="mt-2 text-xs text-muted">
                Any species is welcome. Services for uncommon species open as verified partners
                join — we&apos;ll note your request for review.
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight">A few more details</h1>
          <p className="mt-1.5 text-sm text-muted">Optional, but they help vets and reminders fit better.</p>

          {isDogCat ? (
            <>
              <label className="label mt-6 block" htmlFor="breed">
                Breed <span className="font-normal text-muted">(optional)</span>
              </label>
              <select id="breed" className="field mt-2" value={breed} onChange={(e) => setBreed(e.target.value)}>
                <option value="">Select breed</option>
                {breeds.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </>
          ) : (
            <>
              <label className="label mt-6 block" htmlFor="breed-text">
                Breed <span className="font-normal text-muted">(optional — free text for uncommon species)</span>
              </label>
              <input
                id="breed-text"
                className="field mt-2"
                placeholder="e.g., Netherland Dwarf, local breed, mixed"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                maxLength={60}
              />
            </>
          )}

          <label className="label mt-4 block" htmlFor="dob">
            Date of birth <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="dob"
            type="date"
            className="field mt-2"
            value={dob}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setDob(e.target.value)}
          />

          <p className="label mt-4">
            Gender <span className="font-normal text-muted">(optional)</span>
          </p>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            <RadioCard name="gender" value="male" checked={gender === "male"} onChange={(v) => setGender(v as PetGender)} title="Male" />
            <RadioCard name="gender" value="female" checked={gender === "female"} onChange={(v) => setGender(v as PetGender)} title="Female" />
            <RadioCard name="gender" value="unknown" checked={gender === "unknown"} onChange={(v) => setGender(v as PetGender)} title="Not sure" />
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight">Photo &amp; review</h1>
          <p className="mt-1.5 text-sm text-muted">A photo is optional — it makes the profile recognisable at a glance.</p>

          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null;
              if (f && f.size > 5 * 1024 * 1024) {
                setError("Photo must be 5 MB or smaller.");
                e.target.value = "";
                return;
              }
              setError(null);
              setFile(f);
            }}
          />
          <div className="mt-5">
            {preview ? (
              <div className="flex items-center gap-4 rounded-xl border bg-canvas p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Pet photo preview" className="h-20 w-20 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{file?.name}</p>
                  <p className="text-xs text-muted">Looks good — ready to upload.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  className="btn-secondary min-h-9 px-3 py-1.5 text-xs"
                >
                  <Trash2 size={14} aria-hidden /> Remove
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex w-full flex-col items-center gap-1.5 rounded-xl border border-dashed bg-canvas px-6 py-8 text-center transition-colors hover:border-primary/50 hover:bg-primary/[0.03]"
              >
                <ImagePlus size={26} className="text-primary" aria-hidden />
                <span className="text-sm font-bold">Click to upload a photo</span>
                <span className="text-xs text-muted">JPG, PNG or WebP up to 5 MB · optional</span>
              </button>
            )}
          </div>

          <dl className="mt-5 space-y-2.5 rounded-xl border bg-canvas p-4 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Name</dt>
              <dd className="font-semibold">{name}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Species</dt>
              <dd className="font-semibold capitalize">{speciesLabel(effectiveType)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Breed</dt>
              <dd className="font-semibold">{breed || "—"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Date of birth</dt>
              <dd className="font-semibold">{dob || "—"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Gender</dt>
              <dd className="font-semibold capitalize">
                {gender === "unknown" || !gender ? "Not sure" : gender}
              </dd>
            </div>
          </dl>
        </div>
      ) : null}

      <div className="mt-7 flex items-center justify-between gap-3 border-t pt-5">
        <button
          type="button"
          onClick={back}
          disabled={step === 0 || busy}
          className="btn-secondary disabled:opacity-50"
        >
          Back
        </button>
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="btn-primary">
            Continue →
          </button>
        ) : (
          <button type="button" onClick={submit} disabled={busy} className="btn-primary disabled:opacity-60">
            {busy ? "Adding…" : "Add Pet"}
          </button>
        )}
      </div>
    </div>
  );
}
