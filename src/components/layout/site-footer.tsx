"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { whatsappConfigured } from "@/lib/whatsapp";

const serviceLinks = [
  { href: "/care", label: "nav.care" },
  { href: "/shop", label: "nav.shop" },
  { href: "/how-it-works", label: "nav.how" },
  { href: "/service-area", label: "header.checkArea" },
] as const;
const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partner with us" },
  { href: "/community-care", label: "community.eyebrow" },
  { href: "/status", label: "Service status" },
] as const;
const legalLinks = [
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/refunds", label: "Refunds" },
  { href: "/legal/delivery", label: "Delivery" },
  { href: "/legal/grievance", label: "Grievance" },
] as const;

const isPlaceholder = (v: string) => /0{4,}|example\.com/.test(v);

export function SiteFooter() {
  const { t } = useLanguage();
  const phone = isPlaceholder(site.supportPhone) ? "Published at launch" : site.supportPhone;
  const email = isPlaceholder(site.supportEmail) ? "Published at launch" : site.supportEmail;
  const wa = whatsappConfigured ? site.whatsapp : null;

  const linkLabel = (label: string) =>
    label.includes(".") ? t(label as never) : label;

  return (
    <footer className="border-t bg-surface pb-24 md:pb-8">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tagline="Pet care, close to home" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
          <p className="mt-4 text-xs text-muted">{site.operator}</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-ink">{t("footer.service")}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-primary">{linkLabel(l.label)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-ink">{t("footer.company")}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-primary">{linkLabel(l.label)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-ink">{t("footer.support")}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <Link href="/help" className="transition-colors hover:text-primary">{t("footer.help")}</Link>
            </li>
            <li>{t("footer.hours")}: {site.hours}</li>
            <li>
              {t("footer.phone")}:{" "}
              {wa ? (
                <a
                  href={`https://wa.me/${wa.replace(/\D/g, "").replace(/^(?!91)/, "91")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  {wa}
                </a>
              ) : (
                phone
              )}
            </li>
            <li>{t("footer.email")}: {email}</li>
          </ul>
          <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-900">
            {site.emergencyNote}
          </p>
        </div>
      </div>
      <div className="container-shell flex flex-col gap-3 border-t py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Dhanbad, Jharkhand. {t("footer.payNote")}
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
