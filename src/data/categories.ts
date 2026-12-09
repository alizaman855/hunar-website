export type CategorySlug = "fight-gear" | "leather" | "instruments";

export type Category = {
  slug: CategorySlug;
  name: string;
  tagline: string;
  intro: string;
  /** Short line for the home page tile */
  tileText: string;
  tileImage: string;
  bannerImage: string;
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

export const categories: Category[] = [
  {
    slug: "fight-gear",
    name: "Fight Gear",
    tagline: "Built for the ring, the mat and the gym floor.",
    intro:
      "Boxing, Muay Thai and MMA gloves, shin guards, hand wraps, fight shorts, BJJ gis and rash guards — made in Sialkot and finished with your branding. Low MOQ, samples first.",
    tileText: "Gloves, shorts, gis & more",
    tileImage: "/images/site/tile-fight-gear.webp",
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
    tagline: "Precision tools for stylists, barbers and lash artists.",
    intro:
      "Barber scissors, thinning shears, eyelash extension tweezers and beauty tools — precision-finished and laser-engraved with your brand.",
    tileText: "Scissors, tweezers & tools",
    tileImage: "/images/site/tile-instruments.webp",
    bannerImage: "/images/instruments.webp",
    bannerStyle: "light-photo",
    bannerAlt: "Barber scissors, thinning shears, lash tweezers and nippers on a shelf",
    metaTitle: "Private Label Lash Tweezers & Barber Scissors | Hunar Sialkot",
    metaDescription:
      "Private-label eyelash extension tweezers, barber scissors, thinning shears, and beauty tools made in Sialkot, Pakistan. Laser-engraved branding, low MOQ.",
    featuredTitle: "Precision instruments",
    filters: ["Lash tweezers", "Barber scissors", "Thinning shears", "Beauty tools"],
    range: [
      "Barber scissors",
      "Thinning shears",
      "Eyelash extension tweezers",
      "Beauty tools",
    ],
  },
  {
    slug: "leather",
    name: "Leather",
    tagline: "Real leather, cut and stitched by hand.",
    intro:
      "Biker, bomber and classic leather jackets plus leather gloves, made to your pattern, trims and labels. Ideal for fashion brands and boutiques that want a small first run.",
    tileText: "Jackets & leather gloves",
    tileImage: "/images/site/tile-leather.webp",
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

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
