import type { Metadata } from "next";
import SeoLanding, { type Landing } from "@/components/SeoLanding";
import { PLACEHOLDER } from "@/data/site";

const title = "Private Label Lash Tweezers | Hunar Sialkot";
const description =
  "Private label eyelash extension tweezers made in Sialkot, Pakistan. Laser-engraved logo, rose gold, black or rainbow finishes, custom cases and pouches. Low MOQ, samples first.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/private-label-lash-tweezers" },
  openGraph: { title, description, images: ["/images/instruments/rose-gold-eyelash-extension-tweezers-set-main.webp"] },
};

const data: Landing = {
  eyebrow: "Private label · Lash tools",
  h1: "Private label lash tweezers",
  intro:
    "Build your own lash tweezer line. We make precision eyelash extension tweezers in Sialkot with your logo laser-engraved, your choice of finish and your own case, in small first runs.",
  productsTitle: "Lash tweezers and tool sets",
  productTypes: ["Lash tweezers"],
  customiseTitle: "What you can customise",
  customise: [
    { title: "Tip styles", text: "Straight isolation, curved, volume and boot-style tips. Tell us the lash technique and we recommend the shape." },
    { title: "Finishes & colours", text: "Rose gold, black, silver, rainbow titanium and more. Send a colour reference and we match it." },
    { title: "Laser engraving", text: "Your logo or brand name engraved on the handle. Crisp, permanent and does not wear off with cleaning." },
    { title: "Cases & pouches", text: "Branded cases, pouches or boxes, packed so each set is ready to sell." },
    { title: "Sets & kits", text: "Single tweezers or multi-piece sets (isolation + volume), with your packaging." },
    { title: "Fine alignment", text: "Tips are aligned and checked by hand so lashes pick up cleanly. Samples first so you can test." },
  ],
  why: {
    title: "Made where precision tools have been made for generations",
    text: [
      "Sialkot is one of the world's best-known centres for stainless steel instruments. Our lash tweezers are produced by makers who work on precision tips every day.",
      `You can start with a small order: typical MOQ ${PLACEHOLDER}, sample lead time ${PLACEHOLDER}. We confirm exact numbers in your quote.`,
    ],
  },
  faqs: [
    { q: "What is the MOQ for private label lash tweezers?", a: `MOQ depends on the model and branding. Typical MOQ: ${PLACEHOLDER}. Request a quote and we confirm it.` },
    { q: "Can I get a sample before ordering?", a: `Yes. We make a branded sample first so you can test the tips and finish. Sample time and cost: ${PLACEHOLDER}.` },
    { q: "What logo file do you need for engraving?", a: "A vector file (AI, EPS, SVG or PDF) is best. A clear high-resolution PNG also works." },
    { q: "Can you match my brand colour?", a: "We offer standard finishes such as rose gold, black, silver and rainbow, and can discuss custom colours. Send a reference." },
    { q: "Do you ship worldwide?", a: "Yes. We ship to the UK, USA, EU, the Gulf and worldwide by courier or freight." },
  ],
  relatedLink: { href: "/custom-barber-scissors-manufacturer-sialkot", label: "custom barber scissors" },
};

export default function Page() {
  return <SeoLanding d={data} />;
}
