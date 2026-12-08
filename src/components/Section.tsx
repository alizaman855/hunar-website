import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`label ${light ? "text-gold" : "text-gold"}`}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={`mt-3 text-2xl md:text-4xl font-extrabold leading-tight tracking-tight ${light ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 leading-relaxed ${light ? "text-white/70" : "text-mute"}`}>{text}</p>}
    </div>
  );
}

/** Grey page banner with H1 + intro (used on inner pages). */
export function PageBanner({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <section className="bg-soft">
      <Container className="py-14 md:py-20 text-center">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight uppercase">{title}</h1>
        {text && <p className="mt-5 max-w-2xl mx-auto text-mute leading-relaxed">{text}</p>}
      </Container>
    </section>
  );
}
