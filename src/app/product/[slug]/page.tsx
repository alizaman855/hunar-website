import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle } from "lucide-react";
import Gallery from "@/components/Gallery";
import JsonLd from "@/components/JsonLd";
import { ButtonAnchor, ButtonLink } from "@/components/Button";
import { Container, SectionHeading } from "@/components/Section";
import { ProductGrid } from "@/components/ProductCard";
import { getCategory } from "@/data/categories";
import { getProduct, getRelatedProducts, products } from "@/data/products";
import { CTA_LABEL, MOQ_TEXT, PRICING_NOTE, SITE, whatsappLink } from "@/data/site";
import { toView } from "@/lib/images";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const title = `${p.name} | Private Label | Hunar Instruments`;
  const description = `${p.description} Made in Sialkot, Pakistan. Your logo laser-engraved, MOQ 50 pieces, samples on request, worldwide shipping.`.slice(0, 300);
  return {
    title,
    description,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title, description, type: "website", images: [{ url: p.images[0] }] },
    twitter: { card: "summary_large_image", title, description, images: [p.images[0]] },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const raw = getProduct((await params).slug);
  if (!raw) notFound();
  const product = toView(raw);
  const category = getCategory(product.category)!;
  const related = getRelatedProducts(raw).map(toView);
  const url = `${SITE.url}/product/${product.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.type,
    image: product.images.map((i) => `${SITE.url}${i}`),
    url,
    brand: { "@type": "Brand", name: SITE.name },
    manufacturer: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };

  const waMessage = `Hi Hunar, I'm interested in "${product.name}" (${url}). Could you share the catalogue, pricing and custom branding details?`;

  return (
    <>
      <JsonLd data={jsonLd} />
      <Container className="pt-6 pb-16 md:pb-24">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-[0.08em] text-mute">
          <Link href="/" className="hover:text-ink">Home</Link> / <Link href={`/${category.slug}`} className="hover:text-ink">{category.name}</Link> /{" "}
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
          <div className="min-w-0"><Gallery images={product.imgs} name={product.name} fit={product.fit} /></div>

          <div className="min-w-0 md:pt-2">
            <p className="label text-gold">{product.type}</p>
            <h1 className="mt-3 text-2xl md:text-4xl font-extrabold uppercase tracking-tight leading-tight">{product.name}</h1>
            <p className="mt-6 leading-relaxed text-mute">{product.description}</p>

            <h2 className="label mt-8">Options</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {product.options.map((o) => (
                <li key={o} className="flex gap-3">
                  <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-8 border-t border-line py-4 flex items-center justify-between text-sm">
              <dt className="label">Minimum order</dt>
              <dd className="font-bold text-right">{product.moq || MOQ_TEXT}</dd>
            </dl>
            <ul className="border-t border-line pt-4 space-y-2 text-sm text-mute">
              <li>{PRICING_NOTE}.</li>
              <li>Samples available on request. Photos and video of every order before dispatch.</li>
              <li>Shipping worldwide, quoted per order.</li>
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <ButtonLink href={`/quote?product=${product.slug}`} className="sm:flex-1">{CTA_LABEL}</ButtonLink>
              <ButtonAnchor href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" variant="outline" className="sm:flex-1">
                <MessageCircle size={16} /> WhatsApp us
              </ButtonAnchor>
            </div>
          </div>
        </div>
      </Container>

      <section className="bg-soft py-16 md:py-20">
        <Container>
          <SectionHeading title="You may also like" />
          <div className="mt-10">
            <ProductGrid products={related} />
          </div>
        </Container>
      </section>
    </>
  );
}
