import type { ReactNode } from "react";
import { Logo } from "./logo";

/**
 * Split-screen auth/onboarding shell: brand panel (headline + photo) left,
 * white form card right. Layout pattern borrowed from reference screens.
 */
export function SplitAuthShell({
  headline,
  subline,
  image,
  imageAlt = "",
  children,
}: {
  headline: ReactNode;
  subline?: string;
  image?: string;
  imageAlt?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-[1.05fr_.95fr]">
      <div className="relative hidden overflow-hidden bg-primary/[0.04] lg:block">
        <span aria-hidden className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-accent/10" />
        <span aria-hidden className="absolute -bottom-32 left-16 h-72 w-72 rounded-full bg-primary/10" />
        <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
          <Logo tagline="Pet care, close to home" />
          <div>
            <h1 className="max-w-md text-4xl font-extrabold leading-[1.08] tracking-tight xl:text-5xl">
              {headline}
            </h1>
            {subline ? <p className="mt-4 max-w-md text-lg text-muted">{subline}</p> : null}
          </div>
          {image ? (
            <div className="relative mt-8 max-w-lg overflow-hidden rounded-[2.5rem] border shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={imageAlt} className="h-72 w-full object-cover xl:h-80" />
            </div>
          ) : (
            <div aria-hidden className="h-8" />
          )}
        </div>
      </div>
      <div className="flex items-center justify-center bg-canvas px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:hidden">
            <Logo tagline="Pet care, close to home" />
          </div>
          <div className="rounded-2xl border bg-elevated p-6 shadow-sm sm:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
