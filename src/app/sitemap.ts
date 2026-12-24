import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { SITE } from "@/data/site";

/** Real edit dates. Change a date only when that page's content changes, not on every deploy. */
const PRODUCTS_UPDATED = "2026-12-24";
const PAGES: { path: string; updated: string; priority: number }[] = [
  { path: "", updated: "2026-12-23", priority: 1 },
  { path: "/private-label", updated: "2026-12-24", priority: 0.7 },
  { path: "/private-label-lash-tweezers", updated: "2026-12-23", priority: 0.7 },
  { path: "/about", updated: "2026-12-24", priority: 0.7 },
  { path: "/quote", updated: "2026-12-23", priority: 0.7 },
  { path: "/contact", updated: "2026-12-24", priority: 0.7 },
  { path: "/privacy", updated: "2026-12-24", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.map((p) => ({ url: `${SITE.url}${p.path}`, lastModified: p.updated, priority: p.priority }));
  const cats = categories.map((c) => ({ url: `${SITE.url}/${c.slug}`, lastModified: PRODUCTS_UPDATED, priority: 0.9 }));
  const prods = products.map((p) => ({ url: `${SITE.url}/product/${p.slug}`, lastModified: PRODUCTS_UPDATED, priority: 0.8 }));
  return [...pages, ...cats, ...prods];
}
