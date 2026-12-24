import type { Metadata } from "next";
import { CheckCircle2, FlaskConical, Hammer, Package, Palette, Send, Truck, Zap } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Container, PageBanner, SectionHeading } from "@/components/Section";
import { CTA_LABEL, DEFAULT_OG_IMAGE, MOQ_TEXT } from "@/data/site";

export const metadata: Metadata = {
  title: "Private Label Manufacturing from Sialkot | Hunar Instruments",
  description:
    "How private label works at Hunar: send your logo, approve a sample, then production and worldwide shipping. Laser-engraved logo, pouch included, branded boxes on request. MOQ 50 pieces.",
  alternates: { canonical: "/private-label" },
  openGraph: { images: [DEFAULT_OG_IMAGE] },
};

const steps = [
  { icon: Send, title: "1. Send your logo", text: "Send your logo (vector if possible), brand colors and the styles you want." },
  { icon: FlaskConical, title: "2. Sample", text: "Samples are available on request: we make a branded sample and ship it to you for approval." },
  { icon: CheckCircle2, title: "3. Approve", text: "You confirm styles, finishes, branding and packaging, and place your order." },
  { icon: Truck, title: "4. Production & shipping", text: "We manufacture and test every piece, send you photos and video before dispatch, and ship worldwide." },
];

const branding = [
  { icon: Zap, title: "Laser engraving", text: "Your logo laser-engraved on lash tweezers, brow tweezers and nail tools. Permanent and crisp." },
  { icon: Palette, title: "Finishes & colors", text: "Satin, mirror, rose gold, matte black, pink, mint and other colored coatings." },
  { icon: Package, title: "Pouch included", text: "Every order comes with a pouch. Branded boxes are available on request." },
  { icon: FlaskConical, title: "Mixed styles", text: "Isolation, L-shape, 45° and 90° volume, mega volume, fiber tip, slanted and pointed brow tweezers in one order." },
];

const specs = [
  ["Minimum order (MOQ)", MOQ_TEXT],
  ["Samples", "Available on request"],
  ["Pricing", "Catalogue and pricing on request"],
  ["Before dispatch", "Photos and video of every order"],
  ["Shipping", "Worldwide, quoted per order"],
];

const faqs = [
  { q: "What is your minimum order quantity?", a: `MOQ is ${MOQ_TEXT}. You can mix lash tweezer styles, brow tweezers and nail tools in one order.` },
  { q: "Can I get a sample before ordering?", a: "Yes. Samples are available on request, so you can check the tips, finish and engraving before bulk production." },
  { q: "What file format should my logo be in?", a: "Vector files (AI, EPS, SVG or PDF) are best. A high-resolution PNG also works, and our team can help prepare your artwork." },
  { q: "Do you ship internationally?", a: "Yes. We ship worldwide, quoted per order, and we help with the documents you need." },
  { q: "Do I get to see my order before it ships?", a: "Yes. You receive photos and video of every order before dispatch." },
  { q: "What about prices?", a: "Catalogue and pricing on request. Send us the styles and quantities and we reply with a quote." },
];

export default function PrivateLabelPage() {
  return (
    <>
      <PageBanner
        eyebrow="Private label"
        title="Your brand. Our workshop."
        text="Launch or grow your own tweezer and nail tool line, made in Sialkot with your logo laser-engraved and a pouch included."
      />

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Process" title="Four steps from logo to delivery" />
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.title} className="border-t-2 border-ink pt-6">
                <s.icon size={24} />
                <h3 className="mt-4 text-sm font-extrabold uppercase tracking-[0.08em]">{s.title}</h3>
                <p className="mt-2 text-sm text-mute leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-soft py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Branding options" title="Put your name on every detail" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {branding.map((b) => (
              <div key={b.title} className="bg-white p-7">
                <b.icon size={24} />
                <h3 className="mt-5 text-sm font-extrabold uppercase tracking-[0.08em]">{b.title}</h3>
                <p className="mt-2 text-sm text-mute leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="At a glance" title="MOQ, samples & shipping" text="Request the catalogue and pricing for a firm quote." />
            <dl className="mt-8 border-t border-line">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-4 border-b border-line text-sm">
                  <dt className="label">{k}</dt>
                  <dd className="font-bold text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <div className="mt-8 border-t border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-bold uppercase tracking-[0.08em] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="pb-5 text-sm text-mute leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink text-white">
        <Container className="py-16 text-center">
          <Hammer className="mx-auto" size={28} />
          <h2 className="mt-4 text-2xl md:text-4xl font-extrabold uppercase tracking-tight">Start with a sample</h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Send us your logo and the styles you have in mind.</p>
          <div className="mt-8">
            <ButtonLink href="/quote" variant="solid-light">{CTA_LABEL}</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
