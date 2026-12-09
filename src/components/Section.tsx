import type { ReactNode } from "react";
import AppImage from "./AppImage";
import { img } from "@/lib/images";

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

/**
 * Banner for a BRIGHT photo with an empty left side: no overlay, dark text.
 * lg+: text sits on the photo (left). Smaller screens: photo first (rack kept in view), text below.
 */
export function LightPhotoBanner({
  eyebrow,
  title,
  text,
  image,
  alt,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="relative bg-white lg:h-[clamp(400px,42.9vw,560px)] overflow-hidden">
      <div className="aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto">
        <AppImage
          img={img(image)}
          alt={alt}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[70%_50%] lg:object-center"
        />
      </div>
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-10 text-ink lg:absolute lg:inset-0 lg:flex lg:max-w-none lg:items-center lg:py-0 lg:pb-[4%] lg:pl-[8%] lg:pr-[57%]">
        <BannerText eyebrow={eyebrow} title={title} text={text} />
      </div>
    </section>
  );
}

function BannerText({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div>
      {eyebrow && (
        <p className="label flex items-center gap-3 text-ink">
          <span className="h-[2px] w-8 bg-gold" /> {eyebrow}
        </p>
      )}
      <h1 className="mt-4 text-4xl md:text-5xl xl:text-6xl font-extrabold uppercase tracking-tight leading-[1.05] text-ink">{title}</h1>
      {text && <p className="mt-5 max-w-xl leading-relaxed text-ink">{text}</p>}
    </div>
  );
}
