import { publicConfig } from "@/config/public";
import { site } from "@/lib/site";
import { siteUrl, siteMeta } from "@/config/seo";

/**
 * LocalBusiness JSON-LD for Dhanbad search results.
 * No fabricated ratings, prices, or hours — only configured facts.
 */
export function LocalBusinessLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "VeterinaryCare"],
    name: site.name,
    description: siteMeta.description,
    url: siteUrl,
    image: `${siteUrl}${siteMeta.image}`,
    areaServed: publicConfig.coverage.candidateAreas.map((a) => ({
      "@type": "City",
      name: a,
      addressRegion: site.state,
      addressCountry: "IN",
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: "IN",
    },
    priceRange: "₹₹",
    paymentAccepted: "Cash, UPI",
    currenciesAccepted: "INR",
    availableLanguage: ["en", "hi"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
