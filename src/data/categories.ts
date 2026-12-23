import { isActiveCategory } from "./site";

export type CategorySlug = "fight-gear" | "leather" | "instruments";

export type Category = {
  slug: CategorySlug;
  name: string;
  tagline: string;
  intro: string;
  /** Short line for the home page tile */
  tileText: string;
  tileImage?: string;
  bannerImage?: string;
  /** "light-photo": bright photo banner, dark text on the left, no overlay */
  bannerStyle?: "light-photo";
  bannerAlt?: string;
  metaTitle: string;
  metaDescription: string;
  /** Product types we make in this line (shown on the page even before products are added) */
  range: string[];
  /** Title of the featured section on the home page */
  featuredTitle: string;
  /** Fixed filter chips (in order). If omitted, chips are derived from product types. */
  filters?: string[];
};

/** Every category, including hidden ones. Use `categories` (active only) in the UI. */
export const allCategories: Category[] = [
  {
    slug: "fight-gear",
    name: "Fight Gear",
    tagline: "Built for the ring, the mat and the gym floor.",
    intro:
      "Boxing, Muay Thai and MMA gloves, shin guards, hand wraps, fight shorts, BJJ gis and rash guards — made in Sialkot and finished with your branding. Low MOQ, samples first.",
    tileText: "Gloves, shorts, gis & more",
    tileImage: "/images/tile-fight-gear.webp",
    bannerImage: "/images/fight-gear.webp",
    bannerStyle: "light-photo",
    bannerAlt: "Boxing gloves, shin guards and hand wraps on a gym rack",
    metaTitle: "Custom Boxing Gloves Manufacturer | Hunar Sialkot",
    metaDescription:
      "Private-label boxing gloves, Muay Thai gloves, MMA gear, shin guards, fight shorts and BJJ gis made in Sialkot, Pakistan. Low MOQ, samples first, worldwide shipping.",
    featuredTitle: "Fight gear",
    range: [
      "Boxing gloves",
      "Muay Thai gloves",
      "MMA gloves",
      "Junior gloves",
      "Shin guards",
      "Hand wraps",
      "Thai / fight shorts",
      "BJJ gis",
      "Rash guards",
    ],
  },
  {
    slug: "instruments",
    name: "Instruments",
    tagline: "Lash tweezers, brow tweezers and nail tools, made in Sialkot.",
    intro:
      "Isolation, L-shape, volume and fiber-tip lash tweezers, slanted and pointed brow tweezers, cuticle scissors and nippers. Japanese stainless steel, hand-finished and tested piece by piece, with your logo laser-engraved.",
    tileText: "Lash & brow tweezers, nail tools",
    bannerAlt: "Hunar lash and brow tweezers",
    metaTitle: "Private Label Lash & Brow Tweezers and Cuticle Nippers | Hunar Instruments, Sialkot",
    metaDescription:
      "Private-label lash tweezers, brow tweezers, cuticle scissors and nippers made in Sialkot, Pakistan. Laser-engraved logo, pouch included, MOQ 50 pieces, samples on request.",
    featuredTitle: "Lash & brow tweezers",
    filters: ["Lash tweezers", "Brow tweezers", "Cuticle scissors", "Nippers"],
    range: ["Lash tweezers", "Brow tweezers", "Cuticle scissors", "Cuticle & nail nippers"],
  },
  {
    slug: "leather",
    name: "Leather",
    tagline: "Real leather, cut and stitched by hand.",
    intro:
      "Biker, bomber and classic leather jackets plus leather gloves, made to your pattern, trims and labels. Ideal for fashion brands and boutiques that want a small first run.",
    tileText: "Jackets & leather gloves",
    tileImage: "/images/tile-leather.webp",
    bannerImage: "/images/leather.webp",
    bannerStyle: "light-photo",
    bannerAlt: "Leather biker and bomber jackets on a rail with leather gloves on a workbench",
    metaTitle: "Custom Leather Jackets & Gloves Manufacturer | Hunar Sialkot",
    metaDescription:
      "Private-label leather jackets (biker, bomber, classic) and leather gloves made in Sialkot, Pakistan. Custom labels, low MOQ and worldwide shipping.",
    featuredTitle: "Leather",
    range: ["Biker jackets", "Bomber jackets", "Classic jackets", "Leather gloves"],
  },
];

export const categories: Category[] = allCategories.filter((c) => isActiveCategory(c.slug));

/** Active categories only: hidden ones return undefined (pages then 404). */
export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
