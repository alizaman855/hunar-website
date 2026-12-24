import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import { DEFAULT_OG_IMAGE, GA_ID, NAV, SITE } from "@/data/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Private Label Lash & Brow Tweezers and Cuticle Nippers | Hunar Instruments, Sialkot",
  description:
    "Hunar makes private-label lash tweezers, brow tweezers, cuticle scissors and nippers in Sialkot, Pakistan. Japanese stainless steel, your logo laser-engraved, MOQ 50 pieces, worldwide shipping.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  alternateName: "Hunar",
  legalName: "Hunar Sialkot",
  url: SITE.url,
  email: SITE.email,
  description:
    "Manufacturer of private-label lash tweezers, brow tweezers, cuticle scissors and nippers in Sialkot, Pakistan.",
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
        <Header nav={NAV} />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Analytics gaId={GA_ID} />
      </body>
    </html>
  );
}
