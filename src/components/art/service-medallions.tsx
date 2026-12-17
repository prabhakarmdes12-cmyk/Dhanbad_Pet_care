import type { LucideIcon } from "lucide-react";
import { BookHeart, HeartHandshake, MapPinned, ShoppingBag } from "lucide-react";

export type MedallionKey = "vet" | "shop" | "coverage" | "records";

/**
 * Hand-tuned icon set for the service medallions — slightly heavier
 * stroke and rounded joins so they sit naturally beside the artwork.
 */
export const medallions: Record<MedallionKey, LucideIcon> = {
  vet: HeartHandshake,
  shop: ShoppingBag,
  coverage: MapPinned,
  records: BookHeart,
};

export function ServiceMedallion({ name, size = 24 }: { name: MedallionKey; size?: number }) {
  const Icon = medallions[name];
  return <Icon size={size} strokeWidth={2.1} aria-hidden />;
}
