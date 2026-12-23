import type { Metadata } from "next";
import SeoLanding, { type Landing } from "@/components/SeoLanding";
import { MOQ_TEXT } from "@/data/site";

const title = "Custom Barber Scissors Manufacturer Sialkot | Hunar";
const description =
  "Custom barber scissors and thinning shears made in Sialkot, Pakistan. Private label with laser-engraved logo, custom finishes and cases. Low MOQ, samples first, worldwide shipping.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/custom-barber-scissors-manufacturer-sialkot" },
  // Parked: noindex until there are real barber scissor photos. Not in nav or sitemap.
  robots: { index: false, follow: false },
};

const data: Landing = {
  eyebrow: "Private label · Hair tools",
  h1: "Custom barber scissors manufacturer in Sialkot",
  intro:
    "Barber scissors and thinning shears made in Sialkot, finished to your specification and branded as yours. Ideal for barber brands, salons, academies and distributors.",
  productsTitle: "Barber scissors and thinning shears",
  productTypes: ["Barber scissors", "Thinning shears"],
  customiseTitle: "Customise your scissors",
  customise: [
    { title: "Sizes & handles", text: "Common barber sizes, with offset, crane or even handle styles. Tell us your preferred grip." },
    { title: "Blade type", text: "Straight cutting scissors, thinning shears with different tooth counts and texturising styles." },
    { title: "Finish & colour", text: "Matte, mirror, black, rose gold or coloured finishes, plus coloured tension screws and finger rest options." },
    { title: "Laser engraving", text: "Your logo on the blade or shank, permanent and sharp." },
    { title: "Cases & pouches", text: "Cases, pouches and boxed sets with your branding." },
    { title: "Matching sets", text: "Scissor and thinner combinations in matching finishes for your brand line." },
  ],
  why: {
    title: "Why source barber scissors from Sialkot",
    text: [
      "Sialkot has produced stainless steel scissors and instruments for generations. Makers, polishers and finishers work side by side, so quality is checked at every step.",
      `Samples available on request. MOQ ${MOQ_TEXT}. Catalogue and pricing on request.`,
    ],
  },
  faqs: [
    { q: "Do you make barber scissors with my own brand?", a: "Yes. We laser-engrave your logo on the blade or shank and can supply branded cases and packaging." },
    { q: "What is the minimum order?", a: `MOQ is ${MOQ_TEXT}.` },
    { q: "Can I order a sample first?", a: "Yes. Samples are available on request, so you can check balance, sharpness and finish before bulk production." },
    { q: "Can you copy a model I already sell?", a: "Send photos, dimensions or a sample and we advise on the closest match. We only produce to designs you have the right to use." },
    { q: "Do you ship to the UK, USA and Gulf?", a: "Yes. We ship worldwide by courier or freight and help with the shipping documents." },
  ],
};

export default function Page() {
  return <SeoLanding d={data} />;
}
