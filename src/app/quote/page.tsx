import type { Metadata } from "next";
import { Suspense } from "react";
import QuoteForm from "@/components/QuoteForm";
import { Container, PageBanner } from "@/components/Section";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Request a Quote | Private Label Manufacturing | Hunar Sialkot",
  description: "Request a quote for custom-branded boxing gloves, leather jackets or instruments. Low MOQ, samples first. We reply within 1–2 business days.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <>
      <PageBanner eyebrow="Get a quote" title="Request a quote" text="Tell us what you need. We reply within 1–2 business days with options, MOQ and a sample plan." />
      <section className="py-14 md:py-20">
        <Container className="max-w-3xl">
          <Suspense fallback={<div className="h-96" />}>
            <QuoteForm
              lines={categories.map((c) => ({ slug: c.slug, name: c.name }))}
              products={products.map((p) => ({ slug: p.slug, name: p.name, category: p.category }))}
            />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
