import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { site } from "@/lib/site";
import { siteMeta } from "@/config/seo";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dhanbadpetcare.in"),
  title: {
    default: siteMeta.title,
    template: `%s | ${site.name}`,
  },
  description: siteMeta.description,
  applicationName: site.name,
  keywords: [
    "Dhanbad pet care",
    "vet in Dhanbad",
    "home visit vet Dhanbad",
    "pet shop Dhanbad",
    "dog cat care Dhanbad",
    "Jharkhand veterinarian",
  ],
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    locale: siteMeta.locale,
    type: "website",
    siteName: site.name,
    images: [{ url: siteMeta.image, width: 960, height: 720, alt: "Dhanbad PetCare" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
    images: [siteMeta.image],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <LanguageProvider>
          <SiteHeader />
          <main id="main" className="min-h-[calc(100vh-4rem)]">{children}</main>
          <SiteFooter />
          <MobileNav />
        </LanguageProvider>
      </body>
    </html>
  );
}
