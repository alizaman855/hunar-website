import type { Metadata } from "next";
import { Suspense } from "react";
import QuoteForm from "@/components/QuoteForm";
import { Container, PageBanner } from "@/components/Section";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { CTA_LABEL, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Request Catalogue & Pricing | Private Label Tweezers | Hunar Instruments, Sialkot",
  description: "Request the catalogue and pricing for private-label lash tweezers, brow tweezers, cuticle scissors and nippers. MOQ 50 pieces, samples on request. We reply within 1–2 business days.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <>
      <PageBanner eyebrow="Catalogue & pricing" title={CTA_LABEL} text="Catalogue and pricing on request. Tell us what you need and we reply within 1–2 business days with options, MOQ and a sample plan." />
      <section className="py-14 md:py-20">
        <Container className="max-w-3xl">
          <Suspense fallback={<div className="h-96" />}>
            <QuoteForm
              whatsappUrl={SITE.whatsappUrl}
              lines={categories.map((c) => ({ slug: c.slug, name: c.name }))}
              products={products.map((p) => ({ slug: p.slug, name: p.name, category: p.category }))}
            />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
