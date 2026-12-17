import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { Services } from "@/components/home/services";
import { VerifiedPartners } from "@/components/home/verified-partners";
import { HowItWorks } from "@/components/home/how-it-works";
import { WhatWeAre } from "@/components/home/what-we-are";
import { PolicyBlocks } from "@/components/ui/policy-blocks";
import { SafetyCommunity } from "@/components/home/safety-community";
import { Cta } from "@/components/home/cta";
import { PawDivider } from "@/components/art/paw-divider";
import { LocalBusinessLd } from "@/components/seo/local-business-ld";
import { TransparencyNote } from "@/components/home/transparency";

export default function Home() {
  return (
    <>
      <LocalBusinessLd />
      <Hero />
      <TrustStrip />
      <Services />
      <VerifiedPartners />
      <PawDivider className="pt-8 pb-2" />
      <HowItWorks />
      <WhatWeAre />
      <section className="section pt-8">
        <div className="container-shell">
          <PolicyBlocks />
        </div>
      </section>
      <SafetyCommunity />
      <Cta />
      <TransparencyNote />
    </>
  );
}
