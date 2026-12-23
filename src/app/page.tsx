import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, FlaskConical, Globe2, Palette, Send, Truck, Zap } from "lucide-react";
import AppImage from "@/components/AppImage";
import { ButtonLink } from "@/components/Button";
import { Container, SectionHeading } from "@/components/Section";
import { ProductGrid } from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { getFeaturedByCategory } from "@/data/products";
import { CTA_LABEL, MOQ_TEXT, PRICING_NOTE } from "@/data/site";
import { img, toView } from "@/lib/images";

export const metadata: Metadata = {
  title: "Private Label Lash & Brow Tweezers and Cuticle Nippers | Hunar Instruments, Sialkot",
  description:
    "Private-label lash tweezers, brow tweezers, cuticle scissors and nippers made in Sialkot, Pakistan. Japanese stainless steel, laser-engraved logo, MOQ 50 pieces, samples on request.",
};

const steps = [
  { icon: Send, title: "Send your logo", text: "Share your logo, colors and the styles you want. We reply with options and a catalogue." },
  { icon: FlaskConical, title: "Get a sample", text: "Samples are available on request, so you can check the tips, finish and engraving first." },
  { icon: CheckCircle2, title: "Approve", text: "Confirm styles, finishes, pouches or boxes and quantities (MOQ 50 pieces, mixed styles allowed)." },
  { icon: Truck, title: "Production & shipping", text: "You get photos and video of every order before dispatch. Shipping worldwide, quoted per order." },
];

const trust = [
  { icon: Zap, label: "Your logo laser-engraved" },
  { icon: Palette, label: "Custom finishes & colors" },
  { icon: Camera, label: "Photos & video before dispatch" },
  { icon: Globe2, label: "Shipping worldwide" },
];

const makes = [
  {
    title: "Lash tweezers",
    text: "Isolation (straight and curved), L-shape, 45° and 90° volume, mega volume and fiber tip.",
    image: "/images/instruments/curved-isolation-lash-tweezers-main.webp",
  },
  {
    title: "Brow tweezers",
    text: "Slanted tips for shaping and stray hairs, pointed tips for ingrown and fine hairs.",
    image: "/images/instruments/pointed-brow-tweezers-main.webp",
  },
  {
    title: "Cuticle scissors & nippers",
    text: "Cuticle scissors, cuticle and nail nippers, made to order. Photos on request.",
    image: null,
  },
];

const audience = [
  ["Lash & brow academies", "Student kits with your academy's logo."],
  ["Lash & beauty supply stores", "Your own tool line, mixed styles in one order."],
  ["Beauty brands", "Private label with branded pouches or boxes."],
  ["Salons", "Matching tools for your team, engraved with your name."],
];

export default function HomePage() {
  return (
    <>
      {/* Hero: real product photo on a clean light background */}
      <section className="bg-white border-b border-line">
        <Container className="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-20">
          <div>
            <p className="label text-gold">Hunar Instruments · Sialkot, Pakistan</p>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight uppercase">
              Private label lash &amp; brow tweezers
            </h1>
            <p className="mt-6 max-w-xl text-mute leading-relaxed">
              Lash tweezers, brow tweezers, cuticle scissors and nippers, made in Sialkot from Japanese stainless steel, hand-finished and tested piece by
              piece. Your logo laser-engraved, pouch included. {PRICING_NOTE}.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/quote">{CTA_LABEL}</ButtonLink>
              <ButtonLink href="/instruments" variant="outline">View instruments</ButtonLink>
            </div>
          </div>
          <div className="relative aspect-square w-full overflow-hidden bg-white">
            <AppImage
              img={img("/images/instruments/black-fiber-tip-lash-tweezer-set-box.webp")}
              alt="Hunar black fiber-tip lash tweezer set with branded box"
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
        </Container>
      </section>

      {/* Trust band */}
      <section className="bg-soft">
        <Container className="py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {trust.map((t) => (
            <div key={t.label} className="flex items-center justify-center gap-3 text-center">
              <t.icon size={20} className="hidden sm:block shrink-0" />
              <span className="text-[0.6875rem] md:text-xs font-bold uppercase tracking-[0.08em]">{t.label}</span>
            </div>
          ))}
        </Container>
      </section>

      {/* What we make */}
      <section id="range" className="scroll-mt-32 py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Our range" title="Precision tools for lash, brow and nails" center />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {makes.map((m) => (
              <Link key={m.title} href="/instruments" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden border border-line bg-white">
                  {m.image ? (
                    <AppImage
                      img={img(m.image)}
                      alt={m.title}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                      <p className="label text-mute">Made to order · photos on request</p>
                    </div>
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <h3 className="text-lg md:text-xl font-extrabold uppercase tracking-[0.08em]">{m.title}</h3>
                    <p className="mt-1 text-sm text-mute leading-relaxed">{m.text}</p>
                  </div>
                  <ArrowRight size={20} className="mt-1 shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured products */}
      {categories.map((c) => {
        const items = getFeaturedByCategory(c.slug).map(toView);
        if (!items.length) return null;
        return (
          <section key={c.slug} id={`featured-${c.slug}`} className="py-14 md:py-20 bg-soft">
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

      {/* How private label works */}
      <section className="py-16 md:py-24">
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

      {/* Who it's for */}
      <section className="bg-soft py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="Who it's for" title="Made for the lash and beauty trade" center />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audience.map(([t, d]) => (
              <div key={t} className="bg-white p-7">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.08em]">{t}</h3>
                <p className="mt-2 text-sm text-mute leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Sialkot */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <SectionHeading eyebrow="Why Sialkot" title="Where most of the world's professional beauty instruments are made" />
          <div>
            <p className="text-mute leading-relaxed">
              Sialkot has made precision steel instruments for generations. Skilled makers, polishers and finishers work side by side, so even a small brand
              can get workshop-quality tweezers and nail tools without a huge minimum order.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Japanese stainless steel, hand-finished and tested piece by piece",
                "Finishes: satin, mirror, rose gold, matte black, pink, mint and other colored coatings",
                `MOQ ${MOQ_TEXT}`,
                "Samples available on request",
              ].map((t) => (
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
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight">Ready to launch your own tool line?</h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">{PRICING_NOTE}. Tell us the styles and finishes you need.</p>
          <div className="mt-8">
            <ButtonLink href="/quote" variant="solid-light">{CTA_LABEL}</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
