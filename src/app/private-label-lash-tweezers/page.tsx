import type { Metadata } from "next";
import SeoLanding, { type Landing } from "@/components/SeoLanding";

import { DEFAULT_OG_IMAGE, MOQ_TEXT } from "@/data/site";

const title = "Private Label Lash Tweezers | Hunar Instruments, Sialkot";
const description =
  "Private label lash tweezers made in Sialkot, Pakistan: isolation, L-shape, 45° and 90° volume, mega volume and fiber tip. Laser-engraved logo, pouch included, MOQ 50 pieces, samples on request.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/private-label-lash-tweezers" },
  openGraph: { title, description, images: [DEFAULT_OG_IMAGE] },
};

const data: Landing = {
  eyebrow: "Private label · Lash tools",
  h1: "Private label lash tweezers",
  intro:
    "Build your own lash tweezer line. We make lash tweezers in Sialkot from Japanese stainless steel, hand-finished and tested piece by piece, with your logo laser-engraved and a pouch included.",
  productsTitle: "Lash tweezers and tweezer sets",
  productTypes: ["Lash tweezers"],
  customiseTitle: "What you can customize",
  customise: [
    { title: "Tip styles", text: "Isolation (straight and curved), L-shape, 45° and 90° volume, mega volume and fiber tip. Tell us the lash technique and we recommend the shape." },
    { title: "Finishes & colors", text: "Satin, mirror, rose gold, matte black, pink, mint and other colored coatings. Send a color reference and we match it." },
    { title: "Laser engraving", text: "Your logo or brand name engraved on the handle. Crisp, permanent and does not wear off with cleaning." },
    { title: "Pouch & boxes", text: "A pouch is included with every order. Branded boxes are available on request." },
    { title: "Sets & mixed styles", text: "Single tweezers or multi-piece sets. Mixed styles are allowed within the 50-piece minimum." },
    { title: "Fine alignment", text: "Tips are aligned and tested piece by piece so lashes pick up cleanly. Samples are available on request." },
  ],
  why: {
    title: "Made where professional beauty instruments are made",
    text: [
      "Sialkot, Pakistan is where most of the world's professional beauty instruments are made. Our lash tweezers are produced by makers who work on precision tips every day.",
      `MOQ ${MOQ_TEXT}. You get photos and video of every order before dispatch. Catalogue and pricing on request.`,
    ],
  },
  faqs: [
    { q: "What is the MOQ for private label lash tweezers?", a: `MOQ is ${MOQ_TEXT}.` },
    { q: "Can I get a sample before ordering?", a: "Yes. Samples are available on request, so you can test the tips and finish." },
    { q: "What logo file do you need for engraving?", a: "A vector file (AI, EPS, SVG or PDF) is best. A clear high-resolution PNG also works." },
    { q: "Can you match my brand color?", a: "We offer satin, mirror, rose gold, matte black, pink, mint and other colored coatings. Send a reference and we will advise." },
    { q: "Do you ship worldwide?", a: "Yes. Shipping is worldwide and quoted per order." },
  ],
};

export default function Page() {
  return <SeoLanding d={data} />;
}
