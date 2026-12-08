export const SITE = {
  name: "Hunar",
  legalName: "Hunar Sialkot",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hunarsialkot.com",
  email: "sales@hunarsialkot.com",
  whatsappNumber: "923227690682",
  whatsappUrl: "https://wa.me/923227690682",
  location: "Sialkot, Pakistan",
  instagram: [
    { handle: "@thehunar.pk", label: "Hunar — Fight gear", url: "https://www.instagram.com/thehunar.pk" },
    { handle: "@thehunarleather", label: "Hunar Leather", url: "https://www.instagram.com/thehunarleather" },
    { handle: "@hunarinstruments", label: "Hunar Instruments", url: "https://www.instagram.com/hunarinstruments" },
  ],
} as const;

export const PLACEHOLDER = "[PLACEHOLDER]";

export function whatsappLink(message: string) {
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { href: "/fight-gear", label: "Fight Gear" },
  { href: "/leather", label: "Leather" },
  { href: "/instruments", label: "Instruments" },
  { href: "/private-label", label: "Private Label" },
  { href: "/about", label: "About" },
] as const;
