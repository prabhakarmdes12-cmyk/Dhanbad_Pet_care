export type AuditEvent = {
  eventId: string;
  tenantId: string;
  type: string;
  occurredAt: string;
  resourceType: string;
  resourceId: string;
  actorRole: "system" | "owner" | "vet" | "shop" | "ops" | "admin";
  correlationId: string;
  payload: Record<string, unknown>;
};

export function makeAuditEvent(input: Omit<AuditEvent, "eventId" | "occurredAt">): AuditEvent {
  return {
    eventId: crypto.randomUUID(),
    occurredAt: new Date().toISOString(),
    ...input,
  };
}
