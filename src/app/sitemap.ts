import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/private-label", "/private-label-lash-tweezers", "/custom-barber-scissors-manufacturer-sialkot", "/about", "/quote", "/contact"].map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: now,
    priority: p === "" ? 1 : 0.7,
  }));
  const cats = categories.map((c) => ({ url: `${SITE.url}/${c.slug}`, lastModified: now, priority: 0.9 }));
  const prods = products.map((p) => ({ url: `${SITE.url}/product/${p.slug}`, lastModified: now, priority: 0.8 }));
  return [...pages, ...cats, ...prods];
}
