"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, User } from "lucide-react";
import { navItems } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Logo } from "@/components/ui/logo";
import { NotificationsBell } from "@/components/layout/notifications-bell";
import { LanguageToggle } from "@/components/i18n/language-toggle";
import { useLanguage } from "@/components/i18n/language-provider";

const navLabelKeys = {
  "/": "nav.home",
  "/care": "nav.care",
  "/shop": "nav.shop",
  "/how-it-works": "nav.how",
  "/help": "nav.help",
} as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-canvas/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-elevated focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="container-shell flex min-h-16 items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="hidden items-center gap-2 rounded-full border bg-elevated px-3 py-1 text-xs font-semibold text-muted md:inline-flex">
            <span className="live-dot inline-block h-2 w-2 rounded-full bg-success" aria-hidden />
            {t("header.serving")}
          </span>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isActive(item.href)
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:bg-elevated hover:text-ink"
              }`}
            >
              {t(navLabelKeys[item.href as keyof typeof navLabelKeys] ?? "nav.home")}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <NotificationsBell />
          <Link
            href="/cart"
            aria-label={t("nav.cart")}
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-elevated text-muted transition-colors hover:text-ink sm:hidden"
          >
            <ShoppingCart size={17} aria-hidden />
          </Link>
          <Link
            href="/account"
            aria-label={t("header.myAccount")}
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-elevated text-muted transition-colors hover:text-ink sm:hidden"
          >
            <User size={17} aria-hidden />
          </Link>
          <Link href="/cart" className="btn-secondary hidden sm:inline-flex">{t("nav.cart")}</Link>
          <Link href="/account" className="btn-secondary hidden sm:inline-flex">{t("header.myAccount")}</Link>
          <ButtonLink href="/service-area" className="hidden sm:inline-flex">{t("header.checkArea")}</ButtonLink>
        </div>
      </div>
    </header>
  );
}
