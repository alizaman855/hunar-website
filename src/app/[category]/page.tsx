import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { Container, LightPhotoBanner, PageBanner } from "@/components/Section";
import ProductBrowser from "@/components/ProductBrowser";
import InstrumentsPrivateLabel from "@/components/InstrumentsPrivateLabel";
import { categories, getCategory } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { toView } from "@/lib/images";
import { CTA_LABEL, DEFAULT_OG_IMAGE, PRICING_NOTE } from "@/data/site";

type Params = { category: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: `/${c.slug}` },
    openGraph: { title: c.metaTitle, description: c.metaDescription, images: [c.bannerImage ?? DEFAULT_OG_IMAGE] },
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const products = getProductsByCategory(c.slug).map(toView);

  return (
    <>
      {c.bannerStyle === "light-photo" && c.bannerImage ? (
        <LightPhotoBanner eyebrow={c.tagline} title={c.name} text={c.intro} image={c.bannerImage} alt={c.bannerAlt ?? c.name} />
      ) : (
        <PageBanner eyebrow={c.tagline} title={c.name} text={c.intro} />
      )}
      <section className="py-12 md:py-16">
        <Container>
          <ProductBrowser products={products} filters={c.filters} />
          {c.slug === "instruments" ? (
            <p className="mt-12 text-sm text-mute">
              Also made to order: cuticle scissors, cuticle &amp; nail nippers (photos on request). {PRICING_NOTE}.
            </p>
          ) : (
            <p className="mt-12 text-sm text-mute">Also made to order: {c.range.join(", ").toLowerCase()}.</p>
          )}
        </Container>
      </section>
      {c.slug === "instruments" && <InstrumentsPrivateLabel />}
      <section className="bg-soft">
        <Container className="py-14 text-center">
          <h2 className="text-xl md:text-3xl font-extrabold uppercase tracking-tight">Want it with your brand on it?</h2>
          <p className="mt-3 text-mute max-w-xl mx-auto">Your logo laser-engraved, finishes and colors of your choice, pouch included. MOQ 50 pieces, mixed styles allowed.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/private-label">How private label works</ButtonLink>
            <ButtonLink href="/quote" variant="outline">{CTA_LABEL}</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
