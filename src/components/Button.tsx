import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "solid" | "outline" | "solid-light" | "outline-light";

const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.08em] transition-colors border [text-shadow:none]";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-white border-ink hover:bg-white hover:text-ink",
  outline: "bg-transparent text-ink border-ink hover:bg-ink hover:text-white",
  "solid-light": "bg-white text-ink border-white hover:bg-transparent hover:text-white",
  "outline-light": "bg-transparent text-white border-white hover:bg-white hover:text-ink",
};

export function buttonClasses(variant: Variant = "solid", extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim();
}

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "solid", className = "", ...props }: LinkProps) {
  return <Link {...props} className={buttonClasses(variant, className)} />;
}

/** Plain <a> button for external links (WhatsApp, mailto). */
export function ButtonAnchor({
  variant = "solid",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a {...props} className={buttonClasses(variant, className)} />;
}
