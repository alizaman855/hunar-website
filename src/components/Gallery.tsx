"use client";

import { useRef, useState } from "react";
import AppImage from "./AppImage";
import { fitClass, type Img } from "@/lib/images";
import type { Product } from "@/data/products";

/** Swipeable (scroll-snap) gallery with thumbnails. */
export default function Gallery({ images, name, fit }: { images: Img[]; name: string; fit?: Product["fit"] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
    setIndex(i);
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  return (
    <div className={images.length > 1 ? "md:grid md:grid-cols-[88px_minmax(0,1fr)] md:gap-4" : ""}>
      {images.length > 1 && (
        <div className="hidden md:flex md:flex-col gap-3 order-first">
          {images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className={`relative aspect-[4/5] bg-white border ${i === index ? "border-ink" : "border-transparent hover:border-line"}`}
            >
              <AppImage img={im} alt="" sizes="88px" className={`h-full w-full ${fitClass(fit, i)}`} />
            </button>
          ))}
        </div>
      )}

      <div className="min-w-0">
        <div
          ref={track}
          onScroll={onScroll}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar bg-white"
          aria-roledescription="carousel"
          aria-label={`${name} photos`}
        >
          {images.map((im, i) => (
            <div key={im.src} className="w-full shrink-0 snap-center aspect-[4/5]">
              <AppImage
                img={im}
                alt={`${name} — photo ${i + 1}`}
                priority={i === 0}
                sizes="(min-width: 768px) 50vw, 100vw"
                className={`h-full w-full ${fitClass(fit, i)}`}
              />
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <div className="flex md:hidden justify-center gap-2 mt-4" aria-hidden="true">
            {images.map((im, i) => (
              <span key={im.src} className={`h-1.5 w-1.5 rounded-full ${i === index ? "bg-ink" : "bg-line"}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
