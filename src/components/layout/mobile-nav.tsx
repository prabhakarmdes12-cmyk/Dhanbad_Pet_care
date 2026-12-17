"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LifeBuoy, PawPrint, ShoppingBag, Stethoscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { mobileNavItems } from "@/lib/site";
import { useLanguage } from "@/components/i18n/language-provider";
import type { StringKey } from "@/config/strings";

const icons: Record<string, LucideIcon> = {
  "/": Home,
  "/care": Stethoscope,
  "/shop": ShoppingBag,
  "/account/pets": PawPrint,
  "/help": LifeBuoy,
};

const labelKeys: Record<string, StringKey> = {
  "/": "nav.home",
  "/care": "nav.care",
  "/shop": "nav.shop",
  "/account/pets": "nav.pets",
  "/help": "nav.help",
};

export function MobileNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  return (
    <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-40 border-t bg-elevated/98 backdrop-blur md:hidden">
      <ul className="grid grid-cols-5">
        {mobileNavItems.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = icons[item.href] ?? Home;
          const key = labelKeys[item.href];
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 px-2 text-[11px] font-semibold transition-colors ${
                  active ? "text-primary" : "text-muted"
                }`}
              >
                <Icon size={20} strokeWidth={active ? 2.4 : 1.8} />
                {key ? t(key) : item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
