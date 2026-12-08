import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/data/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Custom Fight Gear, Leather & Instruments Manufacturer | Hunar Sialkot",
  description:
    "Hunar is a Sialkot, Pakistan manufacturer of private-label boxing gloves, leather jackets and professional instruments. Low MOQ, samples first, worldwide shipping.",
  openGraph: {
    type: "website",
    siteName: "Hunar Sialkot",
    images: ["/images/site/og-default.webp"],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Hunar",
  legalName: "Hunar Sialkot",
  url: SITE.url,
  email: SITE.email,
  description:
    "Manufacturer of private-label fight gear, leather goods and professional instruments in Sialkot, Pakistan.",
  address: { "@type": "PostalAddress", addressLocality: "Sialkot", addressCountry: "PK" },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", email: SITE.email, telephone: "+923227690682", availableLanguage: ["English", "Urdu"] },
  ],
  sameAs: SITE.instagram.map((i) => i.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen flex flex-col">
        <JsonLd data={organization} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
