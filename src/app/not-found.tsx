import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Section";

export const metadata: Metadata = { title: "Page not found | Hunar Instruments", robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="label text-gold">Error 404</p>
      <h1 className="mt-4 text-4xl md:text-6xl font-extrabold uppercase tracking-tight">Page not found</h1>
      <p className="mt-5 text-mute">The page you are looking for does not exist or has moved.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/quote" variant="outline">Get a quote</ButtonLink>
      </div>
    </Container>
  );
}
