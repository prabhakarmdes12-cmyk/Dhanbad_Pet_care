import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/seo";

const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/care",
    "/shop",
    "/service-area",
    "/services",
    "/how-it-works",
    "/help",
    "/about",
    "/partners",
    "/community-care",
    "/community-care/qr",
    "/status",
    "/legal/terms",
    "/legal/privacy",
    "/legal/refunds",
    "/legal/delivery",
    "/legal/grievance",
  ];
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route === "/care" || route === "/shop" ? 0.8 : 0.6,
  }));
}
