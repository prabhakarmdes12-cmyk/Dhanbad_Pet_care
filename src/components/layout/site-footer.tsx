import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "@/components/ui/logo";

const serviceLinks = [
  { href: "/care", label: "Care" },
  { href: "/shop", label: "Shop" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/service-area", label: "Service area" },
];
const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partner with us" },
  { href: "/community-care", label: "Community care" },
  { href: "/status", label: "Service status" },
];
const legalLinks = [
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/refunds", label: "Refunds" },
  { href: "/legal/delivery", label: "Delivery" },
  { href: "/legal/grievance", label: "Grievance" },
];

const isPlaceholder = (v: string) => /0{4,}|example\.com/.test(v);

export function SiteFooter() {
  const phone = isPlaceholder(site.supportPhone) ? "Published at launch" : site.supportPhone;
  const email = isPlaceholder(site.supportEmail) ? "Published at launch" : site.supportEmail;

  return (
    <footer className="border-t bg-surface pb-24 md:pb-8">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tagline="Pet care, close to home" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
          <p className="mt-4 text-xs text-muted">{site.operator}</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-ink">Service</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-primary">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-ink">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-primary">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-ink">Support</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <Link href="/help" className="transition-colors hover:text-primary">Help &amp; support</Link>
            </li>
            <li>Hours: {site.hours}</li>
            <li>Phone/WhatsApp: {phone}</li>
            <li>Email: {email}</li>
          </ul>
          <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-900">
            {site.emergencyNote}
          </p>
        </div>
      </div>
      <div className="container-shell flex flex-col gap-3 border-t py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Dhanbad, Jharkhand. Informational pilot build; no real transactions enabled.
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {legalLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-primary">{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
