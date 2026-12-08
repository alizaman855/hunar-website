import Image from "next/image";
import type { Img } from "@/lib/images";

type Props = {
  img: Img;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Local, pre-optimised image: no Vercel image optimisation, real width/height, blur placeholder. */
export default function AppImage({ img, alt, className, sizes, priority }: Props) {
  return (
    <Image
      src={img.src}
      alt={alt}
      width={img.width}
      height={img.height}
      sizes={sizes}
      className={className}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      placeholder={img.blur ? "blur" : "empty"}
      blurDataURL={img.blur}
      unoptimized
    />
  );
}
