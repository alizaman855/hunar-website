import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { CookieSettingsButton } from "./Analytics";
import { InstagramIcon } from "./Icons";
import { categories } from "@/data/categories";
import { CTA_LABEL, SITE } from "@/data/site";

const col = "label text-white/50 mb-5";
const link = "block py-1.5 text-sm text-white/85 hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-6 text-sm text-white/70 leading-relaxed max-w-xs">
            Private-label lash tweezers, brow tweezers and nail tools, made in Sialkot, Pakistan for lash academies, supply stores, beauty brands and salons.
          </p>
        </div>

        <div>
          <h3 className={col}>Shop the range</h3>
          {categories.map((c) => (
            <Link key={c.slug} href={`/${c.slug}`} className={link}>{c.name}</Link>
          ))}
          <Link href="/private-label-lash-tweezers" className={link}>Private Label Lash Tweezers</Link>
        </div>

        <div>
          <h3 className={col}>Company</h3>
          <Link href="/private-label" className={link}>Private Label</Link>
          <Link href="/about" className={link}>About</Link>
          <Link href="/quote" className={link}>{CTA_LABEL}</Link>
          <Link href="/contact" className={link}>Contact</Link>
        </div>

        <div>
          <h3 className={col}>Get in touch</h3>
          <a href={`mailto:${SITE.email}`} className={`${link} flex items-center gap-2`}>
            <Mail size={15} /> {SITE.email}
          </a>
          <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${link} flex items-center gap-2`}>
            <MessageCircle size={15} /> WhatsApp
          </a>
          {SITE.instagram.map((i) => (
            <a key={i.handle} href={i.url} target="_blank" rel="noopener noreferrer" className={`${link} flex items-center gap-2`}>
              <InstagramIcon size={15} /> {i.handle}
            </a>
          ))}
          <p className={`${link} flex items-center gap-2 text-white/60`}>
            <MapPin size={15} /> {SITE.location}
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-6 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <CookieSettingsButton className="hover:text-white" />
            <span className="uppercase tracking-[0.08em]">Handcrafted in Sialkot</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
