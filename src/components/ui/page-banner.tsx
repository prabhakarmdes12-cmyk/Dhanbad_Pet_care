import type { ReactNode } from "react";
import Link from "next/link";

/** Tinted page banner: breadcrumb → title → description, optional image cluster right. */
export function PageBanner({
  breadcrumb,
  title,
  description,
  image,
  imageAlt = "",
  actions,
}: {
  breadcrumb?: { label: string; href?: string }[];
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  actions?: ReactNode;
}) {
  return (
    <section className="border-b bg-primary/[0.04]">
      <div className="container-shell relative grid gap-8 py-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:py-12">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-accent/10" />
          <span className="absolute right-40 -bottom-28 h-52 w-52 rounded-full bg-primary/10" />
        </div>
        <div className="relative">
          {breadcrumb?.length ? (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              {breadcrumb.map((c, i) => (
                <span key={c.label} className="flex items-center gap-1.5">
                  {i > 0 ? <span aria-hidden>/</span> : null}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-ink">{c.label}</Link>
                  ) : (
                    <span className="font-medium text-ink">{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : null}
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          {description ? <p className="mt-3 max-w-2xl text-base text-muted">{description}</p> : null}
          {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {image ? (
          <div className="relative hidden overflow-hidden rounded-2xl border shadow-sm lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={imageAlt} className="h-56 w-full object-cover" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
