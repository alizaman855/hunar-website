import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Boxes, CheckCircle2, FlaskConical, Globe2, Palette, Send, Truck } from "lucide-react";
import AppImage from "@/components/AppImage";
import { ButtonLink } from "@/components/Button";
import { Container, SectionHeading } from "@/components/Section";
import { ProductGrid } from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { getFeaturedByCategory } from "@/data/products";
import { img, toView } from "@/lib/images";

export const metadata: Metadata = {
  title: "Custom Fight Gear, Leather & Instruments Manufacturer | Hunar Sialkot",
  description:
    "Private-label boxing gloves, leather jackets and professional instruments made in Sialkot, Pakistan. Custom branding, low MOQ, samples first, worldwide shipping.",
};

const steps = [
  { icon: Send, title: "Send your logo", text: "Share your logo, colours and the product you want. Our team replies with options and a quote." },
  { icon: FlaskConical, title: "Get a sample", text: "We make a branded sample so you can check quality, fit and finish before committing." },
  { icon: CheckCircle2, title: "Approve", text: "Confirm the sample and the final details: sizes, materials, packaging and quantities." },
  { icon: Truck, title: "Production & shipping", text: "We produce your order and ship worldwide: UK, USA, EU and the Gulf." },
];

const trust = [
  { icon: Boxes, label: "Low MOQ" },
  { icon: FlaskConical, label: "Samples first" },
  { icon: Palette, label: "Custom branding" },
  { icon: Globe2, label: "Worldwide shipping" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[78svh] items-end bg-ink text-white md:min-h-0 md:block">
        <AppImage
          img={img("/images/site/hero.webp")}
          alt="Craftsmen at work in a Sialkot workshop"
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover object-[72%_35%] md:object-[75%_center]"
        />
        <div className="absolute inset-0 bg-black/35 md:bg-black/20" />
        <Container className="relative w-full pt-40 pb-12 [text-shadow:0_1px_14px_rgba(0,0,0,0.7)] md:py-44 md:[text-shadow:none]">
          <p className="label text-gold">Hunar · Sialkot, Pakistan</p>
          <h1 className="mt-5 max-w-3xl text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight uppercase">
            Handcrafted in Sialkot. Your brand, our craft.
          </h1>
          <p className="mt-6 max-w-xl text-white/80 leading-relaxed">
            Private-label fight gear, leather and instruments for gyms, brands and shops worldwide. Low MOQ, samples first.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#range" variant="solid-light">View range</ButtonLink>
            <ButtonLink href="/quote" variant="outline-light">Get a quote</ButtonLink>
          </div>
        </Container>
      </section>

      {/* Category tiles */}
      <section id="range" className="scroll-mt-32 py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Our range" title="Three product lines. One workshop city." center />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {categories.map((c) => (
              <Link key={c.slug} href={`/${c.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-soft">
                  <AppImage
                    img={img(c.tileImage)}
                    alt={`${c.name}: ${c.tileText}`}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-end justify-between pt-5">
                  <div>
                    <h3 className="text-lg md:text-xl font-extrabold uppercase tracking-[0.08em]">{c.name}</h3>
                    <p className="mt-1 text-sm text-mute">{c.tileText}</p>
                  </div>
                  <ArrowRight size={20} className="mb-1 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* How private label works */}
      <section className="bg-soft py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Private label" title="How private label works" text="From your logo to your door in four simple steps." center />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center bg-ink text-white">
                    <s.icon size={20} />
                  </span>
                  <span className="label text-gold">Step {i + 1}</span>
                </div>
                <h3 className="mt-5 text-sm font-extrabold uppercase tracking-[0.08em]">{s.title}</h3>
                <p className="mt-2 text-sm text-mute leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <ButtonLink href="/private-label" variant="outline">Learn more</ButtonLink>
          </div>
        </Container>
      </section>

      {/* Featured, one section per product line (same order as the tiles) */}
      {categories.map((c) => {
        const items = getFeaturedByCategory(c.slug).map(toView);
        if (!items.length) return null;
        return (
          <section key={c.slug} id={`featured-${c.slug}`} className="py-14 md:py-20 border-t border-line first-of-type:border-t-0">
            <Container>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <p className="label text-gold">Featured</p>
                  <h2 className="mt-3 text-2xl md:text-4xl font-extrabold uppercase tracking-tight">{c.featuredTitle}</h2>
                </div>
                <Link href={`/${c.slug}`} className="inline-flex items-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.08em] border-b border-ink pb-0.5 hover:text-gold hover:border-gold">
                  View all {c.name} <ArrowRight size={14} />
                </Link>
              </div>
              <ProductGrid products={items} />
            </Container>
          </section>
        );
      })}

      {/* Trust band */}
      <section className="bg-soft">
        <Container className="py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {trust.map((t) => (
            <div key={t.label} className="flex items-center justify-center gap-3 text-center">
              <t.icon size={20} className="hidden sm:block shrink-0" />
              <span className="text-[0.6875rem] md:text-xs font-bold uppercase tracking-[0.08em]">{t.label}</span>
            </div>
          ))}
        </Container>
      </section>

      {/* Why Sialkot */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/3] bg-soft overflow-hidden">
            <AppImage
              img={img("/images/site/sialkot.webp")}
              alt="Sialkot workshop"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Why Sialkot" title="A city that has made things by hand for generations" />
            <p className="mt-5 text-mute leading-relaxed">
              Sialkot is one of the world&apos;s best-known manufacturing hubs for sporting goods, leather wear and precision instruments. Skilled
              artisans, specialised suppliers and export know-how sit side by side, so a small brand can get workshop-quality product without a huge minimum order.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Generations of hands-on craft in leather, steel and fabric", "Specialist suppliers within the same city", "Experienced in shipping to the UK, USA, EU and Gulf"].map((t) => (
                <li key={t} className="flex gap-3">
                  <CheckCircle2 size={18} className="shrink-0 text-gold mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/about" variant="outline">About Hunar</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA band */}
      <section className="bg-ink text-white">
        <Container className="py-16 md:py-20 text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight">Ready to launch your own brand?</h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Tell us what you need. We reply with options, MOQ and a sample plan.</p>
          <div className="mt-8">
            <ButtonLink href="/quote" variant="solid-light">Get a quote</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
