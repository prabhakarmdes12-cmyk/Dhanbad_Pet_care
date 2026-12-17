import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { findDemoVet } from "@/config/demo-partners";
import { RescheduleForm } from "@/components/appointments/reschedule-form";
import { PageShell } from "@/components/ui/page-shell";

export const metadata: Metadata = { title: "Reschedule appointment" };

export default async function ReschedulePage({ params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) {
    redirect(`/account?next=${encodeURIComponent(`/account/appointments/${params.id}/reschedule`)}`);
  }

  const appt = await db.appointments.find(params.id);
  if (!appt || appt.ownerId !== user.id) notFound();
  if (!["requested", "confirmed", "rescheduled"].includes(appt.status)) {
    redirect(`/account/appointments/${params.id}`);
  }

  const vet = findDemoVet(appt.vetId);

  return (
    <PageShell
      eyebrow="Appointments"
      title="Reschedule appointment"
      description={
        vet
          ? `${appt.ref} · ${vet.name} · currently ${appt.date} at ${appt.slot}`
          : `${appt.ref}`
      }
    >
      <div className="max-w-xl">
        <div className="surface-card p-6">
          <RescheduleForm
            appointmentId={appt.id}
            currentDate={appt.date}
            currentSlot={appt.slot}
          />
        </div>
      </div>
    </PageShell>
  );
}
