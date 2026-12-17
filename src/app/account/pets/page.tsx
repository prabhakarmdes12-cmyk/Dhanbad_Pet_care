import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, PawPrint } from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { formatAge, speciesLabel } from "@/lib/pets";
import { PageShell } from "@/components/ui/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "My pets" };

const genderLabel = { male: "Male", female: "Female", unknown: "Not sure" } as const;

export default async function MyPetsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/account?next=/account/pets");

  const pets = await db.pets.listByOwner(user.id);

  return (
    <PageShell
      eyebrow="My pets"
      title="Your pets"
      description="Household pet profiles for your home. Details power appointment requests and — once enabled — care reminders."
      actions={<ButtonLink href="/account/pets/new">Add pet</ButtonLink>}
    >
      {pets.length === 0 ? (
        <EmptyState
          icon={<PawPrint size={26} />}
          title="No pets yet"
          body="Create your first pet profile in three quick steps — name, species, details, and an optional photo."
          action={<ButtonLink href="/account/pets/new">Add your first pet</ButtonLink>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pets.map((pet) => {
            const age = formatAge(pet.dateOfBirth);
            return (
              <Link
                key={pet.id}
                href={`/account/pets/${pet.id}`}
                className="card-link group p-5"
              >
                <div className="flex items-center gap-4">
                  {pet.photoFile ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/api/pets/${pet.id}/photo`}
                      alt={pet.name}
                      className="h-16 w-16 shrink-0 rounded-full border object-cover"
                    />
                  ) : (
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden>
                      <PawPrint size={26} />
                    </span>
                  )}
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-bold">{pet.name}</h2>
                    <p className="truncate text-sm capitalize text-muted">
                      {speciesLabel(pet.type)}
                      {pet.breed ? ` · ${pet.breed}` : ""}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-3">
                  <span className="chip">{genderLabel[pet.gender]}</span>
                  {age ? <span className="chip">{age}</span> : null}
                  <span className="ml-auto inline-flex items-center gap-1 text-sm font-bold text-primary">
                    View <ArrowRight size={14} aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </PageShell>
  );
}
