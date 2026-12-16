import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partner with us" },
  { href: "/community-care", label: "Community care" },
  { href: "/status", label: "Service status" },
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/privacy", label: "Privacy" },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface pb-24 md:pb-8">
      <div className="container-shell grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-primary">{site.name}</p>
          <p className="mt-2 max-w-md text-sm text-muted">{site.description}</p>
          <p className="mt-4 text-xs text-muted">{site.operator}</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Service</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-ink">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Contact</p>
          <p className="mt-3 text-sm text-muted">{site.hours}</p>
          <p className="mt-2 text-sm text-muted">Support: {site.supportPhone}</p>
          <p className="mt-2 text-sm text-muted">Email: {site.supportEmail}</p>
          <p className="mt-4 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            {site.emergencyNote}
          </p>
        </div>
      </div>
      <div className="container-shell border-t py-4 text-xs text-muted">
        © {new Date().getFullYear()} {site.name}. Dhanbad, Jharkhand. Informational pilot build; no real transactions enabled.
      </div>
    </footer>
  );
}
