import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { waHref } from "@/lib/whatsapp";

/**
 * Renders nothing while `site.whatsapp` is a placeholder — no fake links.
 * Opens WhatsApp click-to-chat with a prefilled message.
 */
export function WhatsAppButton({
  text,
  label = "WhatsApp us",
  className = "btn-secondary",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const href = waHref(text);
  if (!href) return null;
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} !text-ink`}
    >
      <MessageCircle size={16} className="text-success" aria-hidden />
      {label}
    </Link>
  );
}
