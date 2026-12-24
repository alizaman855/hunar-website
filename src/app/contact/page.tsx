import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Container, PageBanner } from "@/components/Section";
import { InstagramIcon } from "@/components/Icons";
import { CTA_LABEL, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Hunar Instruments | Sialkot, Pakistan",
  description: "Contact Hunar Instruments by email, WhatsApp or Instagram for private-label lash tweezers, brow tweezers and nail tools.",
  alternates: { canonical: "/contact" },
};

const box = "border border-line p-7";

export default function ContactPage() {
  return (
    <>
      <PageBanner eyebrow="Contact" title="Talk to Hunar" text="The fastest way to reach us is WhatsApp. For detailed enquiries, request the catalogue and pricing." />
      <section className="py-16 md:py-20">
        <Container className="grid gap-5 md:grid-cols-2">
          <div className={box}>
            <Mail size={22} />
            <h2 className="label mt-4">Email</h2>
            <a href={`mailto:${SITE.email}`} className="mt-2 block font-bold hover:text-gold">{SITE.email}</a>
          </div>
          <div className={box}>
            <MessageCircle size={22} />
            <h2 className="label mt-4">WhatsApp</h2>
            <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block font-bold hover:text-gold">+92 322 7690682</a>
          </div>
          <div className={box}>
            <InstagramIcon size={22} />
            <h2 className="label mt-4">Instagram</h2>
            <ul className="mt-2 space-y-1">
              {SITE.instagram.map((i) => (
                <li key={i.handle}>
                  <a href={i.url} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-gold">{i.handle}</a>
                  <span className="text-sm text-mute"> — {i.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={box}>
            <MapPin size={22} />
            <h2 className="label mt-4">Workshop</h2>
            <p className="mt-2 font-bold">{SITE.location}</p>
            <p className="text-sm text-mute">Visits by appointment.</p>
          </div>
        </Container>
        <Container className="mt-10 text-center">
          <ButtonLink href="/quote">{CTA_LABEL}</ButtonLink>
        </Container>
      </section>
    </>
  );
}
