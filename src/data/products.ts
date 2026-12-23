import type { CategorySlug } from "./categories";
import { isActiveCategory, MOQ_TEXT as MOQ } from "./site";

export type Product = {
  slug: string; // url: /product/<slug>
  name: string;
  category: CategorySlug;
  type: string; // e.g. "Boxing gloves" (used for filter chips)
  description: string;
  options: string[]; // sizes, materials, colors, branding
  moq?: string; // e.g. "50 pairs" — shows [PLACEHOLDER] if empty
  images: string[]; // 1–6 paths under /images/<category>/ (first = main)
  featured?: boolean; // show on home page
  hidden?: boolean; // keep the data but never show it (e.g. placeholder-only photos). Remove the flag once real photos exist.
  fit?: "contain" | ("cover" | "contain")[]; // "contain" for images with text so nothing is cropped; an array sets it per image
};

const LASH_OPTIONS = [
  "Japanese stainless steel, hand-finished and tip-tested",
  "Anti-slip grip",
  "Custom colors and finishes",
  "Laser-engraved logo",
  "Pouch included",
];

const NAIL_OPTIONS = [
  "Japanese stainless steel",
  "Hand-sharpened and tested",
  "Satin, mirror, rose gold or matte black finish",
  "Laser-engraved logo",
  "Pouch included",
];

const BROW_OPTIONS = [
  "Stainless steel",
  "Hand-aligned tips",
  "Custom finishes",
  "Laser-engraved logo",
  "Pouch included",
];

/**
 * EDIT THIS FILE TO ADD PRODUCTS.
 * Image convention: /images/<category>/<slug>-main.webp, -side, -detail, -branding
 * (see public/images/README.md). Run `npm run optimize-images` after adding photos.
 * All photos below are PLACEHOLDERS — replace them with your own.
 */
/** Every product, including hidden ones. Use `products` (visible only) in the UI. */
export const allProducts: Product[] = [
  // ---------- FIGHT GEAR ----------
  {
    slug: "olive-leather-boxing-gloves",
    name: "Olive Leather Boxing Gloves",
    category: "fight-gear",
    type: "Boxing gloves",
    description:
      "Training and sparring gloves in olive leather with multi-layer foam padding and a secure wrist closure. Made in Sialkot and finished with your logo, colours and packaging.",
    options: ["8 / 10 / 12 / 14 / 16 oz", "Genuine or premium synthetic leather", "Velcro or lace-up", "Custom logo & colours"],
    images: [
      "/images/fight-gear/olive-leather-boxing-gloves-main.webp",
      "/images/fight-gear/olive-leather-boxing-gloves-side.webp",
      "/images/fight-gear/olive-leather-boxing-gloves-detail.webp",
      "/images/fight-gear/olive-leather-boxing-gloves-branding.webp",
    ],
    featured: true,
  },
  {
    slug: "red-black-boxing-gloves",
    name: "Red & Black Boxing Gloves",
    category: "fight-gear",
    type: "Boxing gloves",
    description:
      "Classic two-tone boxing gloves for gyms and clubs. Durable stitching, breathable palm and a comfortable fit for daily training.",
    options: ["10 / 12 / 14 / 16 oz", "Leather or synthetic", "Velcro closure", "Embroidery, print or embossing"],
    images: [
      "/images/fight-gear/red-black-boxing-gloves-main.webp",
      "/images/fight-gear/red-black-boxing-gloves-side.webp",
      "/images/fight-gear/red-black-boxing-gloves-detail.webp",
      "/images/fight-gear/red-black-boxing-gloves-branding.webp",
    ],
    featured: true,
  },
  {
    slug: "muay-thai-boxing-gloves",
    name: "Muay Thai Boxing Gloves",
    category: "fight-gear",
    type: "Muay Thai gloves",
    description:
      "Flexible-wrist Muay Thai gloves with extra-dense padding for pad work, bag work and clinch. Finished with your logo, colours and packaging.",
    options: ["10 / 12 / 14 / 16 oz", "Leather or premium synthetic", "Velcro closure", "Custom logo & colours"],
    images: [
      "/images/fight-gear/muay-thai-boxing-gloves-main.webp",
      "/images/fight-gear/muay-thai-boxing-gloves-side.webp",
      "/images/fight-gear/muay-thai-boxing-gloves-detail.webp",
      "/images/fight-gear/muay-thai-boxing-gloves-branding.webp",
    ],
    featured: true,
  },
  {
    slug: "muay-thai-fight-shorts",
    name: "Muay Thai Fight Shorts",
    category: "fight-gear",
    type: "Fight shorts",
    description:
      "Lightweight satin Thai shorts with a wide waistband and side splits for full kick range. Sublimation or embroidery with your design.",
    options: ["S – XXL", "Satin or microfibre", "Sublimation / embroidery", "Custom waistband"],
    images: [
      "/images/fight-gear/muay-thai-fight-shorts-main.webp",
      "/images/fight-gear/muay-thai-fight-shorts-side.webp",
      "/images/fight-gear/muay-thai-fight-shorts-detail.webp",
      "/images/fight-gear/muay-thai-fight-shorts-branding.webp",
    ],
    featured: true,
  },

  // ---------- LEATHER ----------
  {
    slug: "classic-leather-biker-jacket",
    name: "Classic Leather Biker Jacket",
    category: "leather",
    type: "Leather jackets",
    description:
      "A timeless asymmetric-zip biker jacket in soft genuine leather with quilted lining. Your pattern, your labels, your hardware — or choose from our standard block.",
    options: ["XS – XXL, made-to-measure available", "Cow, sheep or goat leather", "Black / brown / custom colour", "Custom labels & hardware"],
    images: [
      "/images/leather/classic-leather-biker-jacket-main.webp",
      "/images/leather/classic-leather-biker-jacket-side.webp",
      "/images/leather/classic-leather-biker-jacket-detail.webp",
      "/images/leather/classic-leather-biker-jacket-branding.webp",
    ],
    featured: true,
  },
  {
    slug: "leather-bomber-jacket",
    name: "Leather Bomber Jacket",
    category: "leather",
    type: "Leather jackets",
    description:
      "Clean-lined bomber with ribbed cuffs and hem, zip front and a soft inner lining. A strong staple for streetwear and fashion labels.",
    options: ["S – XXL", "Lambskin or cowhide", "Custom colours", "Woven labels & embossing"],
    images: [
      "/images/leather/leather-bomber-jacket-main.webp",
      "/images/leather/leather-bomber-jacket-side.webp",
      "/images/leather/leather-bomber-jacket-detail.webp",
      "/images/leather/leather-bomber-jacket-branding.webp",
    ],
    featured: true,
  },
  {
    slug: "leather-driving-gloves",
    name: "Leather Driving Gloves",
    category: "leather",
    type: "Leather gloves",
    description:
      "Soft, close-fitting leather gloves with a snug wrist. Available lined or unlined, with your brand label or embossing.",
    options: ["S – XL", "Sheepskin / goatskin", "Lined or unlined", "Custom logo & packaging"],
    images: [
      "/images/leather/leather-driving-gloves-main.webp",
      "/images/leather/leather-driving-gloves-side.webp",
      "/images/leather/leather-driving-gloves-detail.webp",
      "/images/leather/leather-driving-gloves-branding.webp",
    ],
    featured: true,
  },

  // ---------- INSTRUMENTS: catalogue (real photos) ----------
  {
    slug: "straight-isolation-lash-tweezers",
    name: "Straight Isolation Lash Tweezers",
    category: "instruments",
    type: "Lash tweezers",
    description: "A fine straight tip for isolating natural lashes and placing classic lashes.",
    options: LASH_OPTIONS,
    moq: MOQ,
    images: ["/images/instruments/straight-isolation-lash-tweezers-main.webp"],
    fit: "contain",
    featured: true,
  },
  {
    slug: "curved-isolation-lash-tweezers",
    name: "Curved Isolation Lash Tweezers",
    category: "instruments",
    type: "Lash tweezers",
    description: "A curved tip for isolation and classic lashing, with clear visibility at the lash line.",
    options: LASH_OPTIONS,
    moq: MOQ,
    images: ["/images/instruments/curved-isolation-lash-tweezers-main.webp"],
    fit: "contain",
    featured: true,
  },
  {
    slug: "slanted-brow-tweezers",
    name: "Slanted Brow Tweezers",
    category: "instruments",
    type: "Brow tweezers",
    description: "A precision slanted tip for brow shaping and stray hairs.",
    options: BROW_OPTIONS,
    moq: MOQ,
    images: ["/images/instruments/slanted-brow-tweezers-main.webp"],
    fit: "contain",
    featured: true,
  },
  {
    slug: "pointed-brow-tweezers",
    name: "Pointed Brow Tweezers",
    category: "instruments",
    type: "Brow tweezers",
    description: "A needle-point tip for ingrown and fine hairs.",
    options: BROW_OPTIONS,
    moq: MOQ,
    images: ["/images/instruments/pointed-brow-tweezers-main.webp"],
    fit: "contain",
    featured: true,
  },

  {
    slug: "cuticle-scissors",
    name: "Cuticle Scissors",
    category: "instruments",
    type: "Cuticle scissors",
    description: "A fine curved tip for precise cuticle and hangnail trimming.",
    options: NAIL_OPTIONS,
    moq: MOQ,
    images: ["/images/instruments/cuticle-scissors-main.webp"],
    fit: "contain",
    featured: true,
  },
  {
    slug: "nail-nippers",
    name: "Nail Nippers",
    category: "instruments",
    type: "Nippers",
    description: "Stainless nail nippers with a double spring for thick and ingrown nails. A sharp, clean cut tip to tip.",
    options: NAIL_OPTIONS,
    moq: MOQ,
    images: ["/images/instruments/nail-nippers-main.webp"],
    fit: "contain",
    featured: true,
  },

  // ---------- INSTRUMENTS: lash tweezer sets ----------
  {
    slug: "pink-butterfly-lash-tweezer-set",
    name: "Pink Butterfly Lash Tweezer Set (5 pcs)",
    category: "instruments",
    type: "Lash tweezers",
    description: "5-piece lash tweezer set with diamond grip, heart cut and butterfly charm. Your logo engraved in gold.",
    options: [
      "Isolation, L-shape, 45°, 90° and curved tips",
      "Fiber-grip tip option available",
      "Japanese stainless steel, hand-finished",
      "Diamond anti-slip grip",
      "Heart-cut end with butterfly charm",
      "Pink coating, other colors available",
      "Custom logo engraving",
      "Samples available on request",
    ],
    moq: MOQ,
    images: ["/products/instruments/pink-set-1.webp", "/products/instruments/pink-set-2.webp", "/images/instruments/pink-butterfly-lash-tweezer-set-collection.webp"],
    fit: ["contain", "cover", "contain"],
    featured: true,
  },
  {
    slug: "mint-lash-tweezer-set",
    name: "Mint Lash Tweezer Set",
    category: "instruments",
    type: "Lash tweezers",
    description: "Lash extension tweezer set in mint finish. Private label with your logo available.",
    options: [
      "Isolation, L-shape, volume and curved tips",
      "Japanese stainless steel, hand-finished and tip-tested",
      "Anti-slip grip",
      "Mint color coating",
      "Custom logo engraving, colors and branded pouch",
    ],
    moq: MOQ,
    images: ["/products/instruments/mint-set-1.webp", "/products/instruments/mint-set-2.webp", "/images/instruments/mint-lash-tweezer-set-case.webp"],
    fit: "contain",
    featured: true,
  },
  {
    slug: "black-fiber-tip-lash-tweezer-set",
    name: "Black Fiber-Tip Lash Tweezer Set (4 pcs)",
    category: "instruments",
    type: "Lash tweezers",
    description:
      "4-piece lash extension tweezer set with fiber tips, diamond grip and gift box. Private label available.",
    options: [
      "Isolation (straight), L-shape, 90° volume and curved tips",
      "Fiber-tip grip for easy lash pickup",
      "Japanese stainless steel, hand-finished",
      "Diamond-pattern anti-slip grip",
      "Black coating",
      "Custom logo engraving, colors and branded box",
    ],
    moq: MOQ,
    images: [
      "/products/instruments/fiber-tip-set-1.jpg",
      "/products/instruments/fiber-tip-set-2.jpg",
      "/products/instruments/fiber-tip-set-3.jpg",
      "/images/instruments/black-fiber-tip-lash-tweezer-set-box.webp",
    ],
    featured: true,
  },
  {
    hidden: true, // placeholder photos only: un-hide once real photos are added
    slug: "rose-gold-eyelash-extension-tweezers-set",
    name: "Rose Gold Eyelash Extension Tweezers Set",
    category: "instruments",
    type: "Lash tweezers",
    description:
      "Precision-aligned stainless steel tweezers in a rose gold finish for isolation and volume lashing. Supplied as a set in a branded case, with your logo laser-engraved.",
    options: ["Straight / curved / volume tips", "Rose gold, silver or black finish", "Laser-engraved logo", "Branded case or pouch"],
    images: [
      "/images/instruments/rose-gold-eyelash-extension-tweezers-set-main.webp",
      "/images/instruments/rose-gold-eyelash-extension-tweezers-set-side.webp",
      "/images/instruments/rose-gold-eyelash-extension-tweezers-set-detail.webp",
      "/images/instruments/rose-gold-eyelash-extension-tweezers-set-branding.webp",
    ],
    featured: true,
  },
  {
    hidden: true, // placeholder photos only: un-hide once real photos are added
    slug: "professional-barber-scissors",
    name: "Professional Barber Scissors",
    category: "instruments",
    type: "Barber scissors",
    description:
      "Razor-sharp, hand-finished hairdressing scissors with an ergonomic offset handle. Laser engrave your brand on the blade or shank.",
    options: ["5.5\" / 6\" / 6.5\"", "Stainless steel", "Matte, mirror or coloured finish", "Laser-engraved logo"],
    images: [
      "/images/instruments/professional-barber-scissors-main.webp",
      "/images/instruments/professional-barber-scissors-side.webp",
      "/images/instruments/professional-barber-scissors-detail.webp",
      "/images/instruments/professional-barber-scissors-branding.webp",
    ],
    featured: true,
  },
  {
    hidden: true, // placeholder photos only: un-hide once real photos are added
    slug: "hair-thinning-shears",
    name: "Hair Thinning Shears",
    category: "instruments",
    type: "Thinning shears",
    description:
      "Smooth-action thinning shears with fine teeth for blending and texturising. Finished to your specification and branded for your salon or label.",
    options: ["5.5\" / 6\"", "28 / 30 / 40 teeth", "Stainless steel", "Laser-engraved logo"],
    images: [
      "/images/instruments/hair-thinning-shears-main.webp",
      "/images/instruments/hair-thinning-shears-side.webp",
      "/images/instruments/hair-thinning-shears-detail.webp",
      "/images/instruments/hair-thinning-shears-branding.webp",
    ],
    featured: true,
  },
  {
    hidden: true, // placeholder photos only: un-hide once real photos are added
    slug: "professional-cuticle-nippers",
    name: "Professional Cuticle Nippers",
    category: "instruments",
    type: "Beauty tools",
    description:
      "Sharp, precisely aligned cuticle nippers for manicure and nail-care professionals. Laser-engrave your brand and choose your finish and pouch.",
    options: ["Half or full jaw", "Stainless steel", "Matte, rose gold or black finish", "Laser-engraved logo & custom pouch"],
    images: [
      "/images/instruments/professional-cuticle-nippers-main.webp",
      "/images/instruments/professional-cuticle-nippers-side.webp",
      "/images/instruments/professional-cuticle-nippers-detail.webp",
      "/images/instruments/professional-cuticle-nippers-branding.webp",
    ],
    featured: true,
  },
];

/** Products shown on the site: active category and not hidden. */
export const products: Product[] = allProducts.filter((p) => isActiveCategory(p.category) && !p.hidden);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug) {
  return products.filter((p) => p.category === category);
}

export function getFeaturedByCategory(category: CategorySlug) {
  return products.filter((p) => p.featured && p.category === category);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(product: Product, limit = 4) {
  const same = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const sameType = same.filter((p) => p.type === product.type);
  const rest = same.filter((p) => p.type !== product.type);
  const others = products.filter((p) => p.slug !== product.slug && p.category !== product.category);
  return [...sameType, ...rest, ...others].slice(0, limit);
}
