import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "./Button";
import JsonLd from "./JsonLd";
import { Container, PageBanner, SectionHeading } from "./Section";
import { ProductGrid } from "./ProductCard";
import { products } from "@/data/products";
import { CTA_LABEL, PRICING_NOTE } from "@/data/site";
import { toView } from "@/lib/images";

export type Landing = {
  eyebrow: string;
  h1: string;
  intro: string;
  productTypes: string[];
  productsTitle: string;
  customise: { title: string; text: string }[];
  customiseTitle: string;
  why: { title: string; text: string[] };
  faqs: { q: string; a: string }[];
};

export default function SeoLanding({ d }: { d: Landing }) {
  const items = products.filter((p) => d.productTypes.includes(p.type)).map(toView);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={faqLd} />
      <PageBanner eyebrow={d.eyebrow} title={d.h1} text={d.intro} />

      {items.length > 0 && (
        <section className="py-16 md:py-20">
          <Container>
            <SectionHeading eyebrow="Range" title={d.productsTitle} />
            <div className="mt-10"><ProductGrid products={items} /></div>
          </Container>
        </section>
      )}

      <section className="bg-soft py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="Customisation" title={d.customiseTitle} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {d.customise.map((c) => (
              <div key={c.title} className="bg-white p-7">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.08em]">{c.title}</h3>
                <p className="mt-2 text-sm text-mute leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why Hunar" title={d.why.title} />
            <div className="mt-6 space-y-4 text-mute leading-relaxed">
              {d.why.text.map((t) => <p key={t}>{t}</p>)}
            </div>
            <ul className="mt-6 space-y-3 text-sm">
              {["MOQ 50 pieces, mixed styles allowed", "Samples available on request", "Your logo laser-engraved, pouch included", "Photos and video of every order before dispatch", "Shipping worldwide, quoted per order"].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 size={18} className="shrink-0 text-gold mt-0.5" /> {t}</li>
              ))}
            </ul>
            <p className="mt-8 text-sm">
              Also see <Link href="/instruments" className="font-bold underline">all instruments</Link> and{" "}
              <Link href="/private-label" className="font-bold underline">how private label works</Link>.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <div className="mt-8 border-t border-line">
              {d.faqs.map((f) => (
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
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight">Start with a sample</h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">{PRICING_NOTE}. Send your logo and the tools you have in mind. We reply within 1–2 business days.</p>
          <div className="mt-8"><ButtonLink href="/quote" variant="solid-light">{CTA_LABEL}</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
