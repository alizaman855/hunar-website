import Link from "next/link";
import { Palette, Package, Zap } from "lucide-react";
import { ButtonLink } from "./Button";
import { CTA_LABEL } from "@/data/site";
import { Container, SectionHeading } from "./Section";

const items = [
  { icon: Zap, title: "Laser engraving", text: "Your logo or name, permanently engraved on the handle. Crisp at small sizes." },
  { icon: Palette, title: "Finishes & colors", text: "Satin, mirror, rose gold, matte black, pink, mint and other colored coatings." },
  { icon: Package, title: "Pouch included", text: "Every order comes with a pouch. Branded boxes are available on request." },
];

export default function InstrumentsPrivateLabel() {
  return (
    <section className="bg-soft py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Private label"
          title="Private label for lash & brow brands"
          text="Launch your own tool line. MOQ 50 pieces, mixed styles allowed, samples on request."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((i) => (
            <div key={i.title} className="bg-white p-7">
              <i.icon size={24} />
              <h3 className="mt-5 text-sm font-extrabold uppercase tracking-[0.08em]">{i.title}</h3>
              <p className="mt-2 text-sm text-mute leading-relaxed">{i.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href="/quote">{CTA_LABEL}</ButtonLink>
          <Link href="/private-label-lash-tweezers" className="text-[0.6875rem] font-bold uppercase tracking-[0.08em] border-b border-ink pb-0.5 hover:text-gold hover:border-gold">
            Private label lash tweezers
          </Link>
        </div>
      </Container>
    </section>
  );
}
