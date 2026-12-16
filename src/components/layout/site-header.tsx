import Link from "next/link";
import { navItems, site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-canvas/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-elevated focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="container-shell flex min-h-16 items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-primary">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-ink">DP</span>
            <span className="text-lg">{site.name}</span>
          </Link>
          <span className="hidden rounded-full border bg-elevated px-3 py-1 text-xs text-muted md:inline-flex">
            {site.city} only
          </span>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-muted hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/cart" className="btn-secondary hidden sm:inline-flex">Cart</Link>
          <Link href="/account" className="btn-secondary hidden sm:inline-flex">My account</Link>
          <ButtonLink href="/service-area" className="hidden sm:inline-flex">Check service area</ButtonLink>
        </div>
      </div>
    </header>
  );
}
