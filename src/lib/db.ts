import { promises as fs } from "fs";
import path from "path";
import type { QrReportRecord, QrTagRecord } from "@/lib/qr";

/**
 * File-persisted JSON store (pilot/dev scale).
 * All writes go through mutateDb(), serialized per process. The repository
 * interface is intentionally small so a Postgres swap later only replaces
 * this module.
 */

export type UserRecord = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  passwordHash: string;
  consent: { terms: boolean; privacy: boolean; acceptedAt: string };
  status: "pending" | "active";
  contactVerified: boolean;
  createdAt: string;
};

export type OtpRecord = {
  id: string;
  userId: string;
  purpose: "register" | "login";
  codeHash: string;
  expiresAt: string;
  attempts: number;
  issued: number;
};

export type PetRecord = {
  id: string;
  ownerId: string;
  name: string;
  /** "dog" | "cat" quick picks, or free-text species when anyPetSpecies is on. */
  type: string;
  breed: string | null;
  dateOfBirth: string | null; // ISO yyyy-mm-dd
  gender: "male" | "female" | "unknown";
  photoFile: string | null; // filename under .data/uploads
  createdAt: string;
  updatedAt: string;
};

export type AppointmentStatus =
  | "requested"
  | "confirmed"
  | "rescheduled"
  | "cancelled"
  | "completed";

export type AppointmentRecord = {
  id: string;
  ref: string; // display id e.g. APT-7F3K2M
  ownerId: string;
  petId: string;
  vetId: string;
  mode: "clinic" | "home" | "video";
  date: string; // yyyy-mm-dd
  slot: string; // "09:00"
  locality: string | null; // required for home mode (coverage check)
  reason: string | null;
  status: AppointmentStatus;
  demo: true; // partner listing is demo data (WF04 not shipped)
  history: { status: AppointmentStatus; at: string; note?: string }[];
  createdAt: string;
  updatedAt: string;
};

export type OrderStatus =
  | "requested"
  | "confirmed"
  | "packing"
  | "ready"
  | "picked_up"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type OrderLine = {
  sku: string;
  name: string;
  pack: string;
  qty: number;
  unitPriceInr: number;
  lineTotalInr: number;
};

export type OrderRecord = {
  id: string;
  ref: string; // display id e.g. ORD-7F3K2M
  ownerId: string;
  lines: OrderLine[];
  address: { locality: string; landmark: string | null; pin: string | null; phone: string };
  quote: { subtotalInr: number; deliveryFeeInr: number; totalInr: number; quotedAt: string };
  status: OrderStatus;
  payment: "pay_on_delivery"; // onlinePayments flag stays off (WF16)
  demo: true; // demo shop (WF10 not shipped)
  idempotencyKey: string | null;
  history: { status: OrderStatus; at: string; note?: string }[];
  createdAt: string;
  updatedAt: string;
};

export type LeadKind = "coverage" | "partner" | "species" | "species_request" | "service";

export type LeadRecord = {
  id: string;
  kind: LeadKind;
  detail: string | null; // partner type / species, per kind
  locality: string;
  name: string;
  contact: string;
  message: string | null;
  source: string; // page the form lived on
  status: "new";
  createdAt: string;
};

type DbShape = {
  users: UserRecord[];
  otps: OtpRecord[];
  pets: PetRecord[];
  appointments: AppointmentRecord[];
  orders: OrderRecord[];
  leads: LeadRecord[];
  qrTags: QrTagRecord[];
  qrReports: QrReportRecord[];
};

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "db.json");

const EMPTY: DbShape = {
  users: [],
  otps: [],
  pets: [],
  appointments: [],
  orders: [],
  leads: [],
  qrTags: [],
  qrReports: [],
};

async function readDb(): Promise<DbShape> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<DbShape>;
    return {
      users: parsed.users ?? [],
      otps: parsed.otps ?? [],
      pets: parsed.pets ?? [],
      appointments: parsed.appointments ?? [],
      orders: parsed.orders ?? [],
      leads: parsed.leads ?? [],
      qrTags: parsed.qrTags ?? [],
      qrReports: parsed.qrReports ?? [],
    };
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT") return EMPTY;
    throw err;
  }
}

async function writeDb(db: DbShape): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${DB_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmp, DB_FILE);
}

let queue: Promise<unknown> = Promise.resolve();

/** Serialized read-modify-write transaction. */
export function mutateDb<T>(fn: (db: DbShape) => T | Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const db = await readDb();
    const result = await fn(db);
    await writeDb(db);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

/** Read-only query. */
export async function queryDb<T>(fn: (db: DbShape) => T): Promise<T> {
  return fn(await readDb());
}

export const db = {
  users: {
    findById: (id: string) => queryDb((d) => d.users.find((u) => u.id === id) ?? null),
    findByEmail: (email: string) =>
      queryDb((d) => d.users.find((u) => u.email?.toLowerCase() === email.toLowerCase()) ?? null),
    findByPhone: (phone: string) =>
      queryDb((d) => d.users.find((u) => u.phone === phone) ?? null),
    findByIdentifier: (identifier: string) =>
      queryDb((d) => {
        const v = identifier.trim().toLowerCase();
        return d.users.find((u) => u.email?.toLowerCase() === v || u.phone === v) ?? null;
      }),
    create: (user: UserRecord) =>
      mutateDb((d) => {
        d.users.push(user);
        return user;
      }),
    update: (id: string, patch: Partial<UserRecord>) =>
      mutateDb((d) => {
        const u = d.users.find((x) => x.id === id);
        if (!u) return null;
        Object.assign(u, patch);
        return u;
      }),
  },
  pets: {
    listByOwner: (ownerId: string) =>
      queryDb((d) => d.pets.filter((p) => p.ownerId === ownerId)),
    find: (id: string) => queryDb((d) => d.pets.find((p) => p.id === id) ?? null),
    create: (pet: PetRecord) =>
      mutateDb((d) => {
        d.pets.push(pet);
        return pet;
      }),
    update: (id: string, patch: Partial<PetRecord>) =>
      mutateDb((d) => {
        const p = d.pets.find((x) => x.id === id);
        if (!p) return null;
        Object.assign(p, patch, { updatedAt: new Date().toISOString() });
        return p;
      }),
    drop: (id: string) =>
      mutateDb((d) => {
        d.pets = d.pets.filter((p) => p.id !== id);
      }),
  },
  appointments: {
    listByOwner: (ownerId: string) =>
      queryDb((d) =>
        d.appointments
          .filter((a) => a.ownerId === ownerId)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      ),
    find: (id: string) => queryDb((d) => d.appointments.find((a) => a.id === id) ?? null),
    create: (appt: AppointmentRecord) =>
      mutateDb((d) => {
        d.appointments.push(appt);
        return appt;
      }),
    update: (id: string, patch: Partial<AppointmentRecord>) =>
      mutateDb((d) => {
        const a = d.appointments.find((x) => x.id === id);
        if (!a) return null;
        Object.assign(a, patch, { updatedAt: new Date().toISOString() });
        return a;
      }),
    /** Active appointments for a vet slot (capacity checks). */
    countActiveForSlot: (vetId: string, date: string, slot: string, excludeId?: string) =>
      queryDb((d) =>
        d.appointments.filter(
          (a) =>
            a.vetId === vetId &&
            a.date === date &&
            a.slot === slot &&
            a.id !== excludeId &&
            ["requested", "confirmed", "rescheduled"].includes(a.status)
        ).length
      ),
  },
  orders: {
    listByOwner: (ownerId: string) =>
      queryDb((d) =>
        d.orders
          .filter((o) => o.ownerId === ownerId)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      ),
    find: (id: string) => queryDb((d) => d.orders.find((o) => o.id === id) ?? null),
    findByIdempotencyKey: (ownerId: string, key: string) =>
      queryDb((d) => d.orders.find((o) => o.ownerId === ownerId && o.idempotencyKey === key) ?? null),
    create: (order: OrderRecord) =>
      mutateDb((d) => {
        d.orders.push(order);
        return order;
      }),
    update: (id: string, patch: Partial<OrderRecord>) =>
      mutateDb((d) => {
        const o = d.orders.find((x) => x.id === id);
        if (!o) return null;
        Object.assign(o, patch, { updatedAt: new Date().toISOString() });
        return o;
      }),
  },
  leads: {
    create: (lead: LeadRecord) =>
      mutateDb((d) => {
        d.leads.push(lead);
        return lead;
      }),
    list: () =>
      queryDb((d) => [...d.leads].sort((a, b) => b.createdAt.localeCompare(a.createdAt))),
    countSince: (sinceIso: string) =>
      queryDb((d) => d.leads.filter((l) => l.createdAt >= sinceIso).length),
  },
  qrTags: {
    list: () =>
      queryDb((d) => [...d.qrTags].sort((a, b) => b.createdAt.localeCompare(a.createdAt))),
    findByCode: (code: string) =>
      queryDb((d) => d.qrTags.find((t) => t.code === code) ?? null),
    allCodes: () => queryDb((d) => new Set(d.qrTags.map((t) => t.code))),
    create: (tag: QrTagRecord) =>
      mutateDb((d) => {
        d.qrTags.push(tag);
        return tag;
      }),
    deactivate: (code: string) =>
      mutateDb((d) => {
        const t = d.qrTags.find((x) => x.code === code);
        if (!t) return null;
        t.active = false;
        return t;
      }),
  },
  qrReports: {
    create: (report: QrReportRecord) =>
      mutateDb((d) => {
        d.qrReports.push(report);
        return report;
      }),
    listForCode: (code: string) =>
      queryDb((d) => d.qrReports.filter((r) => r.code === code)),
    listAll: () =>
      queryDb((d) => [...d.qrReports].sort((a, b) => b.createdAt.localeCompare(a.createdAt))),
  },
  otps: {
    /** Keep at most one live challenge per user+purpose. */
    replaceForUser: (userId: string, purpose: OtpRecord["purpose"], record: OtpRecord) =>
      mutateDb((d) => {
        d.otps = d.otps.filter((o) => !(o.userId === userId && o.purpose === purpose));
        d.otps.push(record);
        return record;
      }),
    find: (id: string) => queryDb((d) => d.otps.find((o) => o.id === id) ?? null),
    save: (record: OtpRecord) =>
      mutateDb((d) => {
        const i = d.otps.findIndex((o) => o.id === record.id);
        if (i >= 0) d.otps[i] = record;
        else d.otps.push(record);
        return record;
      }),
    drop: (id: string) =>
      mutateDb((d) => {
        d.otps = d.otps.filter((o) => o.id !== id);
      }),
    /** Housekeeping: clear expired challenges. */
    pruneExpired: () =>
      mutateDb((d) => {
        const now = Date.now();
        d.otps = d.otps.filter((o) => new Date(o.expiresAt).getTime() > now);
      }),
  },
};
