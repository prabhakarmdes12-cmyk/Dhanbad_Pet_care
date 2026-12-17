import { db, type AppointmentRecord, type PetRecord } from "@/lib/db";
import { findDemoVet } from "@/config/demo-partners";
import { orderStatusChip, formatMoney } from "@/lib/orders";
import { statusChip, formatDateLong, formatTime12 } from "@/lib/appointments";
import { speciesLabel } from "@/lib/pets";

/**
 * Dashboard + notification derivation (WF07/WF13/WF21 surfaces).
 * Everything is derived from existing records — no separate feed store.
 */

export type AttentionItem = {
  id: string;
  at: string; // event time — drives bell read-state
  kind: "appointment" | "order";
  title: string;
  body: string;
  href: string;
  action: string;
};

export type ActivityItem = {
  id: string;
  at: string;
  title: string;
  detail: string;
  href?: string;
};

export type UpcomingAppointment = {
  id: string;
  ref: string;
  date: string;
  slot: string;
  mode: "clinic" | "home" | "video";
  status: AppointmentRecord["status"];
  statusLabel: string;
  vetName: string;
  petName: string;
};

export type DashboardData = {
  stats: {
    upcoming: number;
    ordersInProgress: number;
    pets: number;
    attention: number;
  };
  upcoming: UpcomingAppointment | null;
  attention: AttentionItem[];
  activity: ActivityItem[];
  pets: PetRecord[];
};

const IN_PROGRESS_ORDER = [
  "requested",
  "confirmed",
  "packing",
  "ready",
  "picked_up",
  "out_for_delivery",
] as const;

export async function getDashboard(userId: string): Promise<DashboardData> {
  const [appointments, orders, pets] = await Promise.all([
    db.appointments.listByOwner(userId),
    db.orders.listByOwner(userId),
    db.pets.listByOwner(userId),
  ]);

  const today = new Date().toISOString().slice(0, 10);

  /* ---------- upcoming appointment ---------- */
  const upcomingList = appointments
    .filter(
      (a) =>
        ["requested", "confirmed", "rescheduled"].includes(a.status) && a.date >= today
    )
    .sort((a, b) => a.date.localeCompare(b.date) || a.slot.localeCompare(b.slot));

  let upcoming: UpcomingAppointment | null = null;
  if (upcomingList[0]) {
    const a = upcomingList[0];
    const vet = findDemoVet(a.vetId);
    const pet = pets.find((p) => p.id === a.petId);
    upcoming = {
      id: a.id,
      ref: a.ref,
      date: a.date,
      slot: a.slot,
      mode: a.mode,
      status: a.status,
      statusLabel: statusChip[a.status].label,
      vetName: vet?.name ?? "Local vet",
      petName: pet?.name ?? "Pet",
    };
  }

  /* ---------- needs your attention ---------- */
  const attention: AttentionItem[] = [];

  for (const a of appointments) {
    if (a.status === "requested" || a.status === "rescheduled") {
      attention.push({
        id: `appt-await-${a.id}`,
        at: a.updatedAt,
        kind: "appointment",
        title: a.status === "rescheduled" ? "Rescheduled visit needs confirmation" : "Appointment awaiting confirmation",
        body: `${a.ref} · ${formatDateLong(a.date)} · ${formatTime12(a.slot)}`,
        href: `/account/appointments/${a.id}`,
        action: "View request",
      });
    } else if (a.status === "confirmed") {
      const days = Math.round(
        (new Date(a.date).getTime() - new Date(today).getTime()) / 86_400_000
      );
      if (days <= 3) {
        const vet = findDemoVet(a.vetId);
        attention.push({
          id: `appt-soon-${a.id}`,
          at: a.updatedAt,
          kind: "appointment",
          title: days <= 0 ? "Visit is today" : `Visit in ${days} day${days === 1 ? "" : "s"}`,
          body: `${a.ref} · ${vet?.name ?? "Local vet"} · ${formatTime12(a.slot)}`,
          href: `/account/appointments/${a.id}`,
          action: "View details",
        });
      }
    }
  }

  for (const o of orders.filter((x) =>
    (IN_PROGRESS_ORDER as readonly string[]).includes(x.status)
  )) {
    attention.push({
      id: `order-${o.id}`,
      at: o.updatedAt,
      kind: "order",
      title: `Order ${orderStatusChip[o.status].label.toLowerCase()}`,
      body: `${o.ref} · ${formatMoney(o.quote.totalInr)} · pay on delivery`,
      href: `/orders/${o.id}`,
      action: "Track order",
    });
  }

  attention.sort((a, b) => b.at.localeCompare(a.at));
  const attentionCapped = attention.slice(0, 6);

  /* ---------- recent activity ---------- */
  const activity: ActivityItem[] = [];

  for (const a of appointments) {
    const vet = findDemoVet(a.vetId);
    for (const h of a.history) {
      activity.push({
        id: `appt-h-${a.id}-${h.status}-${h.at}`,
        at: h.at,
        title: `Appointment ${statusChip[h.status].label.toLowerCase()}`,
        detail: `${a.ref} · ${vet?.name ?? "Local vet"}`,
        href: `/account/appointments/${a.id}`,
      });
    }
  }
  for (const o of orders) {
    for (const h of o.history) {
      activity.push({
        id: `ord-h-${o.id}-${h.status}-${h.at}`,
        at: h.at,
        title: `Order ${orderStatusChip[h.status].label.toLowerCase()}`,
        detail: `${o.ref} · ${formatMoney(o.quote.totalInr)}`,
        href: `/orders/${o.id}`,
      });
    }
  }
  for (const p of pets) {
    activity.push({
      id: `pet-${p.id}`,
      at: p.createdAt,
      title: `Added ${p.name}`,
      detail: `${speciesLabel(p.type)} profile`,
      href: `/account/pets/${p.id}`,
    });
  }
  activity.sort((a, b) => b.at.localeCompare(a.at));

  return {
    stats: {
      upcoming: upcomingList.length,
      ordersInProgress: orders.filter((o) =>
        (IN_PROGRESS_ORDER as readonly string[]).includes(o.status)
      ).length,
      pets: pets.length,
      attention: attentionCapped.length,
    },
    upcoming,
    attention: attentionCapped,
    activity: activity.slice(0, 8),
    pets,
  };
}

/** Notification-centre payload (bell) — actionable items only. */
export async function getNotifications(userId: string): Promise<AttentionItem[]> {
  const data = await getDashboard(userId);
  return data.attention;
}
