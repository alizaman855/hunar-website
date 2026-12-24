import type { CategorySlug } from "./categories";

/**
 * MASTER SWITCH. Only categories listed here appear on the site (nav, pages, products,
 * sitemap, quote form, home page). Everything else is kept in the repo but hidden (404).
 * To bring fight gear / leather back: ACTIVE_CATEGORIES = ["instruments", "fight-gear", "leather"].
 */
export const ACTIVE_CATEGORIES: CategorySlug[] = ["instruments"];

export const isActiveCategory = (slug: string) => (ACTIVE_CATEGORIES as string[]).includes(slug);

const INSTAGRAM_ALL = [
  { handle: "@hunarinstruments", label: "Hunar Instruments", url: "https://www.instagram.com/hunarinstruments", category: "instruments" },
  // Shown only when their category is in ACTIVE_CATEGORIES:
  { handle: "@thehunar.pk", label: "Hunar — Fight gear", url: "https://www.instagram.com/thehunar.pk", category: "fight-gear" },
  { handle: "@thehunarleather", label: "Hunar Leather", url: "https://www.instagram.com/thehunarleather", category: "leather" },
] as const;

export const SITE = {
  name: "Hunar Instruments",
  legalName: "Hunar Sialkot",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hunarsialkot.com",
  email: "sales@hunarsialkot.com",
  whatsappNumber: "923227690682",
  whatsappUrl: "https://wa.me/923227690682",
  location: "Sialkot, Pakistan",
  instagram: INSTAGRAM_ALL.filter((i) => isActiveCategory(i.category)),
};

export function whatsappLink(message: string) {
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

/** Real photo used for social sharing. */
export const DEFAULT_OG_IMAGE = "/images/instruments/black-fiber-tip-lash-tweezer-set-box.webp";

/** Google Analytics 4 measurement ID. */
export const GA_ID = "G-TYR7XFWJY5";

export const CTA_LABEL = "Request catalogue & pricing";
export const PRICING_NOTE = "Catalogue and pricing on request";
export const MOQ_TEXT = "50 pieces, mixed styles allowed";

const NAV_ALL = [
  { href: "/fight-gear", label: "Fight Gear", category: "fight-gear" },
  { href: "/instruments", label: "Instruments", category: "instruments" },
  { href: "/leather", label: "Leather", category: "leather" },
  { href: "/private-label", label: "Private Label", category: null },
  { href: "/about", label: "About", category: null },
  { href: "/contact", label: "Contact", category: null },
] as const;

export const NAV = NAV_ALL.filter((n) => n.category === null || isActiveCategory(n.category)).map(({ href, label }) => ({ href, label }));
