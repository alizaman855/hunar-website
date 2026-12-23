"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductGrid } from "./ProductCard";
import type { ProductView } from "@/lib/images";

export default function ProductBrowser({ products, filters }: { products: ProductView[]; filters?: string[] }) {
  const types = useMemo(() => filters ?? Array.from(new Set(products.map((p) => p.type))), [products, filters]);
  const [active, setActive] = useState<string>("All");
  const shown = active === "All" ? products : products.filter((p) => p.type === active);

  const chip = (on: boolean) =>
    `shrink-0 px-5 py-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.08em] border transition-colors ${
      on ? "bg-ink text-white border-ink" : "bg-white text-ink border-line hover:border-ink"
    }`;

  return (
    <div>
      {types.length > 1 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 mb-10" role="group" aria-label="Filter by type">
          {["All", ...types].map((t) => (
            <button key={t} type="button" onClick={() => setActive(t)} className={chip(active === t)} aria-pressed={active === t}>
              {t}
            </button>
          ))}
        </div>
      )}
      {shown.length ? (
        <ProductGrid products={shown} />
      ) : (
        <p className="text-mute py-16 text-center">{active} are made to order (photos on request). <Link href="/quote" className="underline">Request catalogue &amp; pricing</Link>.</p>
      )}
    </div>
  );
}
