import type { Metadata } from "next";
import AppImage from "@/components/AppImage";
import { ButtonLink } from "@/components/Button";
import { Container, SectionHeading } from "@/components/Section";
import { PLACEHOLDER } from "@/data/site";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Hunar | Manufacturer in Sialkot, Pakistan",
  description:
    "Hunar is a family of workshops in Sialkot, Pakistan making private-label fight gear, leather goods and professional instruments for brands worldwide.",
  alternates: { canonical: "/about" },
};

const why = [
  ["Low MOQ", "Start small, test your market, then scale."],
  ["Samples first", "Approve quality before any bulk production."],
  ["Custom branding", "Printing, embossing, laser engraving and packaging."],
  ["Direct from the maker", "You talk to the people who make your product."],
  ["Worldwide shipping", "UK, USA, EU, Gulf and beyond."],
  ["Three specialist lines", "Fight gear, leather and instruments under one roof."],
];

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-ink text-white">
        <AppImage
          img={img("/images/site/about-banner.webp")}
          alt="The Hunar workshop in Sialkot"
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <Container className="relative py-24 md:py-36 text-center">
          <p className="label text-gold">About Hunar</p>
          <h1 className="mt-4 text-3xl md:text-6xl font-extrabold uppercase tracking-tight">Made by hand in Sialkot</h1>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <SectionHeading eyebrow="Our story" title="Craftsmanship that travels the world" />
          <div className="space-y-5 text-mute leading-relaxed">
            <p>
              Sialkot has a long tradition of making things well, from sports goods and leather to surgical and beauty instruments. Hunar grew out of that tradition.
              We bring together skilled makers in each trade so that brands, gyms and shops anywhere can have their own products without the usual barriers.
            </p>
            <p>
              We are not a trading middleman. We manage production, quality checks and shipping ourselves, and we work with every customer on samples first,
              so you see exactly what you are getting.
            </p>
            <p className="text-sm">Founded: {PLACEHOLDER} · Team size: {PLACEHOLDER} · Workshop area: {PLACEHOLDER}</p>
          </div>
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="relative aspect-[4/5] bg-soft overflow-hidden">
                <AppImage img={img(`/images/site/about-${n}.webp`)} alt={`Hunar workshop photo ${n}`} sizes="(min-width: 768px) 25vw, 50vw" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Why Hunar" title="Built for brands that want to start small" center />
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {why.map(([t, d]) => (
              <div key={t} className="border-t-2 border-ink pt-5">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.08em]">{t}</h3>
                <p className="mt-2 text-sm text-mute leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink text-white">
        <Container className="py-16 text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight">Let&apos;s make something together</h2>
          <div className="mt-8"><ButtonLink href="/quote" variant="solid-light">Get a quote</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
