import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, BellRing, PawPrint } from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { formatAge, speciesLabel } from "@/lib/pets";
import { DeletePetButton } from "@/components/pets/delete-pet-button";

export const metadata: Metadata = { title: "Pet profile" };

const genderLabel = { male: "Male", female: "Female", unknown: "Not sure" } as const;

export default async function PetDetailPage({ params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) redirect(`/account?next=/account/pets/${params.id}`);

  const pet = await db.pets.find(params.id);
  if (!pet || pet.ownerId !== user.id) notFound();

  const age = formatAge(pet.dateOfBirth);

  const rows: { label: string; value: string }[] = [
    { label: "Species", value: speciesLabel(pet.type) },
    { label: "Breed", value: pet.breed ?? "Not specified" },
    { label: "Gender", value: genderLabel[pet.gender] },
    { label: "Date of birth", value: pet.dateOfBirth ? new Date(pet.dateOfBirth).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "Not specified" },
    { label: "Age", value: age ?? "Unknown" },
    { label: "Profile created", value: new Date(pet.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) },
  ];

  return (
    <div className="section">
      <div className="container-shell">
        <Link
          href="/account/pets"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-ink"
        >
          <ArrowLeft size={15} aria-hidden /> Back to my pets
        </Link>

        <div className="mt-6 grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
          <div className="surface-card overflow-hidden">
            <div className="flex aspect-[4/3] items-center justify-center bg-primary/[0.06]">
              {pet.photoFile ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/api/pets/${pet.id}/photo`} alt={pet.name} className="h-full w-full object-cover" />
              ) : (
                <PawPrint size={72} className="text-primary/40" aria-hidden />
              )}
            </div>
            <div className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip capitalize">{speciesLabel(pet.type)}</span>
                {pet.breed ? <span className="chip">{pet.breed}</span> : null}
                {age ? <span className="chip">{age}</span> : null}
              </div>
              {!["dog", "cat"].includes(pet.type) ? (
                <div className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-3 text-xs leading-relaxed text-sky-900">
                  Services for <strong>{pet.type}</strong> pets are opening as verified partners
                  join. <Link href={`/services?species=${encodeURIComponent(pet.type)}`} className="font-extrabold text-primary underline underline-offset-2">Request service for this pet type →</Link>
                </div>
              ) : null}
              <div className="mt-5 flex flex-wrap gap-3">
                <DeletePetButton petId={pet.id} petName={pet.name} />
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="surface-card p-6">
              <p className="eyebrow">Pet profile</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight">{pet.name}</h1>
              <dl className="mt-5 divide-y">
                {rows.map((r) => (
                  <div key={r.label} className="flex justify-between gap-4 py-3 text-sm">
                    <dt className="text-muted">{r.label}</dt>
                    <dd className="text-right font-semibold capitalize">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="surface-card flex items-start gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden>
                <BellRing size={20} />
              </span>
              <div>
                <h2 className="text-base font-bold">Reminders &amp; records</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Vaccination, deworming, and health-record reminders attach to this profile in a later
                  phase (WF08/WF09) — the profile is ready for them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
