import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Hunar — home" className="inline-block leading-none">
      <span
        className={`block text-[1.65rem] font-extrabold tracking-[0.28em] pl-[0.28em] ${light ? "text-white" : "text-ink"}`}
      >
        HUNAR
      </span>
      <span className="mx-auto mt-1 block h-[2px] w-8 bg-gold" />
    </Link>
  );
}
