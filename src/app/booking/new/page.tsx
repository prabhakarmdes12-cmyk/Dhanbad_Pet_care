import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BookingWizard } from "@/components/appointments/booking-wizard";
import { SplitAuthShell } from "@/components/ui/split-auth-shell";
import { getSessionUser } from "@/lib/session";

export const metadata: Metadata = { title: "Request appointment" };

export default async function BookingNewPage({
  searchParams,
}: {
  searchParams: { vet?: string };
}) {
  const user = await getSessionUser();
  if (!user) {
    const next = searchParams.vet
      ? `/booking/new?vet=${encodeURIComponent(searchParams.vet)}`
      : "/booking/new";
    redirect(`/account?next=${encodeURIComponent(next)}`);
  }

  return (
    <SplitAuthShell
      headline={
        <>
          Request care,
          <br />
          <span className="text-accent">confirm before you commit.</span>
        </>
      }
      subline="Appointment requests are sent to the partner — nothing is booked until they accept."
      image="/images/service-vet.jpg"
      imageAlt="Veterinarian examining a dog in a clinic"
    >
      <BookingWizard initialVetId={searchParams.vet} />
    </SplitAuthShell>
  );
}
