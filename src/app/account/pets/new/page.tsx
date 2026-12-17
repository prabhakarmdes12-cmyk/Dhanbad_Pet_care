import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AddPetWizard } from "@/components/pets/add-pet-wizard";
import { SplitAuthShell } from "@/components/ui/split-auth-shell";
import { getSessionUser } from "@/lib/session";

export const metadata: Metadata = { title: "Add pet" };

export default async function AddPetPage() {
  const user = await getSessionUser();
  if (!user) redirect("/account?next=/account/pets/new");

  return (
    <SplitAuthShell
      headline={
        <>
          Your pet,
          <br />
          <span className="text-accent">part of the family.</span>
        </>
      }
      subline="Three quick steps to create a profile — details unlock appointment context and, later, care reminders."
      image="/images/hero.jpg"
      imageAlt="Pet parent with a dog and cat at home"
    >
      <AddPetWizard />
    </SplitAuthShell>
  );
}
