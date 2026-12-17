import Image from "next/image";
import { ArrowRight, Heart, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { HeroScene } from "@/components/art/hero-scene";
import { HandUnderline } from "@/components/art/hand-underline";
import { heroContent } from "@/config/home-content";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b"
      style={{
        background:
          "radial-gradient(110% 85% at 85% 8%, hsl(var(--tint-honey) / 0.45), transparent 58%), radial-gradient(95% 80% at 5% 95%, hsl(var(--tint-sage) / 0.55), transparent 55%), hsl(var(--bg-canvas))",
      }}
    >
      <div className="container-shell grid gap-10 py-14 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:gap-6 lg:py-18">
        {/* Copy */}
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border bg-elevated/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-muted shadow-sm">
            <span className="live-dot inline-block h-2 w-2 rounded-full bg-success" aria-hidden />
            {heroContent.eyebrow}
          </p>

          <h1 className="headline-in mt-5 max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {heroContent.titleLead}{" "}
            <span className="relative inline-block text-primary">
              {heroContent.titleAccent}
              <HandUnderline />
            </span>{" "}
            {heroContent.titleTail}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{heroContent.sub}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/service-area">
              Check my locality <ArrowRight size={15} aria-hidden />
            </ButtonLink>
            <ButtonLink href="/care" variant="secondary">Meet the vets</ButtonLink>
            <ButtonLink href="/shop" variant="secondary">Shop essentials</ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {heroContent.chips.map((chip) => (
              <li key={chip} className="chip bg-elevated/80 backdrop-blur-sm">
                {chip}
              </li>
            ))}
          </ul>
        </div>

        {/* Living illustration */}
        <div className="relative">
          <HeroScene className="mx-auto w-full max-w-[640px]" />

          {/* Floating trust card */}
          <div className="floaty absolute right-1 top-2 hidden rounded-2xl border bg-elevated/95 px-4 py-3 shadow-[var(--shadow-float)] backdrop-blur sm:block">
            <p className="flex items-center gap-2 text-xs font-bold text-ink">
              <ShieldCheck size={15} className="text-success" aria-hidden />
              Checked local partners
            </p>
            <p className="mt-0.5 text-[11px] text-muted">Credentials before listings</p>
          </div>

          {/* Floating photo collage card */}
          <div className="absolute -bottom-4 left-0 w-40 rotate-[-3.5deg] overflow-hidden rounded-2xl border-4 border-elevated shadow-[var(--shadow-float)] sm:w-48">
            <Image
              src={heroContent.photo.src}
              alt={heroContent.photo.alt}
              width={384}
              height={288}
              priority
              className="h-28 w-full object-cover sm:h-32"
            />
            <span
              className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border bg-elevated shadow-sm"
              aria-hidden
            >
              <Heart size={16} className="fill-accent text-accent" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
