import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { Services } from "@/components/home/services";
import { HowItWorks } from "@/components/home/how-it-works";
import { SafetyCommunity } from "@/components/home/safety-community";
import { Cta } from "@/components/home/cta";
import { PawDivider } from "@/components/art/paw-divider";
import { Reveal } from "@/components/ui/reveal";
import { transparencyNote } from "@/config/home-content";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Services />
      <PawDivider className="pt-2 pb-10" />
      <HowItWorks />
      <SafetyCommunity />
      <Cta />

      {/* Transparency note */}
      <section className="border-t bg-surface py-6">
        <div className="container-shell">
          <Reveal className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm text-muted">
            <span>{transparencyNote}</span>
            <Link href="/about" className="font-semibold text-primary underline underline-offset-4">
              About the service
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
