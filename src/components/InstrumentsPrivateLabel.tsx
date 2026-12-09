import Link from "next/link";
import { Palette, Package, Zap } from "lucide-react";
import { ButtonLink } from "./Button";
import { Container, SectionHeading } from "./Section";

const items = [
  { icon: Zap, title: "Laser engraving", text: "Your logo or name, permanently engraved on the blade, handle or shank. Crisp at small sizes." },
  { icon: Palette, title: "Custom colours", text: "Rose gold, black, silver, rainbow titanium and more. Send a colour reference and we match it." },
  { icon: Package, title: "Custom cases & pouches", text: "Branded cases, pouches and boxes, packed and ready to sell or give to your clients." },
];

export default function InstrumentsPrivateLabel() {
  return (
    <section className="bg-soft py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Private label"
          title="Private label for lash & barber brands"
          text="Launch your own tool line with a low minimum order. Samples first, your branding on every detail."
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
          <ButtonLink href="/quote">Get a quote</ButtonLink>
          <Link href="/private-label-lash-tweezers" className="text-[0.6875rem] font-bold uppercase tracking-[0.08em] border-b border-ink pb-0.5 hover:text-gold hover:border-gold">
            Private label lash tweezers
          </Link>
          <Link href="/custom-barber-scissors-manufacturer-sialkot" className="text-[0.6875rem] font-bold uppercase tracking-[0.08em] border-b border-ink pb-0.5 hover:text-gold hover:border-gold">
            Custom barber scissors
          </Link>
        </div>
      </Container>
    </section>
  );
}
