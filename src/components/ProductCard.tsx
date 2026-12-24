import Link from "next/link";
import AppImage from "./AppImage";
import { fitClass, type ProductView } from "@/lib/images";

export default function ProductCard({ product, priority = false }: { product: ProductView; priority?: boolean }) {
  const [main, second] = product.imgs;
  return (
    <article className="group">
      <Link href={`/product/${product.slug}`} className="block relative aspect-[4/5] bg-white border border-line overflow-hidden" aria-label={product.name}>
        <AppImage
          img={main}
          alt={product.name}
          priority={priority}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className={`absolute inset-0 h-full w-full ${fitClass(product.fit, 0)}`}
        />
        {second && (
          <AppImage
            img={second}
            alt={`${product.name}, second view`}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={`absolute inset-0 h-full w-full ${fitClass(product.fit, 1)} bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
          />
        )}
      </Link>
      <div className="pt-4">
        <h3 className="text-xs md:text-[0.8125rem] font-bold uppercase tracking-[0.08em] leading-snug">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-1.5 text-xs text-mute line-clamp-1">{product.options.slice(0, 2).join(" · ")}</p>
        <Link
          href={`/quote?product=${product.slug}`}
          className="mt-3 inline-block text-[0.6875rem] font-bold uppercase tracking-[0.08em] border-b border-ink pb-0.5 hover:text-gold hover:border-gold"
        >
          Request catalogue &amp; pricing
        </Link>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: ProductView[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-10 md:gap-x-6 md:gap-y-14">
      {products.map((p, i) => (
        <ProductCard key={p.slug} product={p} priority={i < 4} />
      ))}
    </div>
  );
}
