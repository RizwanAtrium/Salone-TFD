import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import { EntryGate } from "@/components/EntryGate";
import { FloatingBookButton } from "@/components/FloatingBookButton";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import { site } from "@/lib/siteData";

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-heading"
});

const body = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  variable: "--font-body"
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Lumière — Luxury Salon & Beauty",
    template: "%s | Lumière"
  },
  description: site.description,
  openGraph: {
    title: "Lumière — Luxury Salon & Beauty",
    description: site.description,
    url: site.url,
    siteName: site.legalName,
    images: [{ url: "/api/og", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "BeautySalon"],
  name: site.legalName,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: site.address,
  openingHours: site.hours,
  priceRange: "$$$",
  sameAs: ["https://instagram.com/lumiere_beauty"]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="font-body antialiased">
        <Script
          id="lumiere-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <EntryGate />
        <ScrollRevealProvider />
        <CustomCursor />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <FloatingBookButton />
        <Footer />
      </body>
    </html>
  );
}
