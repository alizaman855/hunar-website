import meta from "@/data/image-meta.json";
import type { Product } from "@/data/products";

export type Img = { src: string; width: number; height: number; blur?: string };

type Meta = Record<string, { w: number; h: number; blur: string }>;

/** Resolve a /images/... path to its real size + blur placeholder (from `npm run optimize-images`). */
export function img(src: string): Img {
  const m = (meta as Meta)[src];
  return m ? { src, width: m.w, height: m.h, blur: m.blur } : { src, width: 1200, height: 1500 };
}

/** Tailwind object-fit class for image `i` of a product. */
export function fitClass(fit: Product["fit"], i: number): string {
  const f = Array.isArray(fit) ? fit[i] : fit;
  return f === "contain" ? "object-contain" : "object-cover";
}

export type ProductView = Product & { imgs: Img[] };

export function toView(p: Product): ProductView {
  return { ...p, imgs: p.images.map(img) };
}
