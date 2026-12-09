import type { Metadata } from "next";
import { CheckCircle2, FlaskConical, Hammer, Package, Printer, Send, Stamp, Truck, Zap } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Container, LightPhotoBanner, SectionHeading } from "@/components/Section";
import { PLACEHOLDER } from "@/data/site";

export const metadata: Metadata = {
  title: "Private Label Manufacturing from Sialkot | Hunar Sialkot",
  description:
    "How private label works at Hunar: send your logo, approve a sample, then production and worldwide shipping. Printing, embossing, laser engraving and custom packaging.",
  alternates: { canonical: "/private-label" },
  openGraph: { images: ["/images/private-label.webp"] },
};

const steps = [
  { icon: Send, title: "1. Send your logo", text: "Send your logo (vector if possible), brand colours and the products you want." },
  { icon: FlaskConical, title: "2. Sample", text: "We produce a branded sample and ship it to you for approval." },
  { icon: CheckCircle2, title: "3. Approve", text: "You confirm materials, sizes, branding and packaging, and place your order." },
  { icon: Truck, title: "4. Production & shipping", text: "We manufacture, quality-check and ship worldwide with tracking." },
];

const branding = [
  { icon: Printer, title: "Printing", text: "Screen print, heat transfer or sublimation on gloves, shorts, gis and rash guards." },
  { icon: Stamp, title: "Embossing", text: "Debossed or embossed logos on leather gloves, jackets and straps." },
  { icon: Zap, title: "Laser engraving", text: "Permanent, crisp engraving on scissors, tweezers and beauty tools." },
  { icon: Package, title: "Custom packaging", text: "Branded boxes, pouches, hang-tags, woven labels and instruction cards." },
];

const specs = [
  ["Minimum order (MOQ)", PLACEHOLDER],
  ["Sample lead time", PLACEHOLDER],
  ["Production lead time", PLACEHOLDER],
  ["Sample cost", PLACEHOLDER],
  ["Payment terms", PLACEHOLDER],
  ["Shipping", "Worldwide, courier or freight"],
];

const faqs = [
  { q: "What is your minimum order quantity?", a: `MOQs depend on the product and the level of customisation. Typical MOQ: ${PLACEHOLDER}. Tell us what you need and we will confirm in your quote.` },
  { q: "Can I get a sample before ordering?", a: "Yes. We work samples-first so you can check materials, fit and branding before bulk production. Sample timing and cost: " + PLACEHOLDER + "." },
  { q: "What file format should my logo be in?", a: "Vector files (AI, EPS, SVG or PDF) are best. A high-resolution PNG also works, and our team can help prepare your artwork." },
  { q: "Do you ship internationally?", a: "Yes. We ship to the UK, USA, EU, the Gulf and worldwide by courier or freight. We help with the documents you need." },
  { q: "Can you make my own design or pattern?", a: "Yes. Send a tech pack, sketch or reference photos and we will quote on developing it, or choose from our existing blocks." },
  { q: "How do I pay?", a: `Payment terms are confirmed in your quote: ${PLACEHOLDER}.` },
];

export default function PrivateLabelPage() {
  return (
    <>
      <LightPhotoBanner
        eyebrow="Private label"
        title="Your brand. Our workshop."
        text="Launch or grow your own label with products made in Sialkot, branded your way, with a low minimum order."
        image="/images/private-label.webp"
        alt="A workbench with black boxing gloves, leather swatches, a logo sheet, tweezers and shipping boxes"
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
            <SectionHeading eyebrow="At a glance" title="MOQ & lead times" text="Exact numbers depend on the product and branding method. Request a quote for a firm figure." />
            <dl className="mt-8 border-t border-line">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-4 border-b border-line text-sm">
                  <dt className="label">{k}</dt>
                  <dd className={v === PLACEHOLDER ? "text-mute" : "font-bold"}>{v}</dd>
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
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Send us your logo and the product you have in mind.</p>
          <div className="mt-8">
            <ButtonLink href="/quote" variant="solid-light">Get a quote</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
