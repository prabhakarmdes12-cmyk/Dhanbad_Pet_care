import { site } from "@/lib/site";

/** Placeholder detection mirrors the footer rule: never emit fake contact links. */
const isPlaceholder = (v: string) => /0{4,}|example\.com/.test(v);

export const whatsappConfigured = !isPlaceholder(site.whatsapp);

/** Digits only, guaranteed country code for wa.me (Indian 10-digit → 91…). */
function waDigits(number: string): string {
  const d = number.replace(/\D/g, "");
  if (d.length === 10) return `91${d}`;
  if (d.length === 12 && d.startsWith("0")) return `91${d.slice(2)}`;
  return d;
}

/** Click-to-chat href, or null while the number is still a placeholder. */
export function waHref(text: string): string | null {
  if (!whatsappConfigured) return null;
  return `https://wa.me/${waDigits(site.whatsapp)}?text=${encodeURIComponent(text)}`;
}
