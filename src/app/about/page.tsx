import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Container, PageBanner, SectionHeading } from "@/components/Section";
import { CTA_LABEL, DEFAULT_OG_IMAGE, MOQ_TEXT } from "@/data/site";

export const metadata: Metadata = {
  title: "About Hunar Instruments | Manufacturer in Sialkot, Pakistan",
  description:
    "Hunar makes private-label lash tweezers, brow tweezers, cuticle scissors and nippers in Sialkot, Pakistan, where most of the world's professional beauty instruments are made.",
  alternates: { canonical: "/about" },
  openGraph: { images: [DEFAULT_OG_IMAGE] },
};

const why = [
  ["MOQ 50 pieces", "Mixed styles allowed, so you can start small and test your market."],
  ["Samples on request", "Check the tips, finish and engraving before bulk production."],
  ["Your logo, laser-engraved", "Pouch included. Branded boxes available on request."],
  ["Tested piece by piece", "Japanese stainless steel, hand-finished and tested."],
  ["Photos & video before dispatch", "You see every order before it ships."],
  ["Shipping worldwide", "Quoted per order."],
];

export default function AboutPage() {
  return (
    <>
      <PageBanner eyebrow="About Hunar" title="Made by hand in Sialkot" text="Precision lash tweezers, brow tweezers and nail tools for the beauty trade." />

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <SectionHeading eyebrow="Our story" title="Craftsmanship that travels the world" />
          <div className="space-y-5 text-mute leading-relaxed">
            <p>
              Sialkot is where most of the world&apos;s professional beauty instruments are made. Hunar grew out of that tradition. We work with skilled
              makers so that lash and brow academies, supply stores, beauty brands and salons anywhere can have their own tools without the usual barriers.
            </p>
            <p>
              Every piece is hand-finished and tested before it ships, and you get photos and video of your order before dispatch. Samples are available on request.
            </p>
            <p className="text-sm">MOQ {MOQ_TEXT}.</p>
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Why Hunar" title="Built for brands that want to start small" center />
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {why.map(([t, d]) => (
              <div key={t} className="border-t-2 border-ink pt-5">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.08em]">{t}</h3>
                <p className="mt-2 text-sm text-mute leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink text-white">
        <Container className="py-16 text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight">Let&apos;s make something together</h2>
          <div className="mt-8"><ButtonLink href="/quote" variant="solid-light">{CTA_LABEL}</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
