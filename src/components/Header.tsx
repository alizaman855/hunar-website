"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import Logo from "./Logo";

type NavItem = { href: string; label: string };

export default function Header({ nav: NAV }: { nav: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="bg-ink text-white text-center label py-2.5 px-4">
        Your logo laser-engraved · MOQ 50 pieces · Worldwide shipping
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-line">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-[44px_minmax(0,1fr)_44px] md:grid-cols-3 items-center h-16 gap-2">
            <div>
              <button
                type="button"
                className="md:hidden -ml-2 h-11 w-11 flex items-center justify-center"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
              >
                <Menu size={22} />
              </button>
            </div>
            <div className="text-center min-w-0">
              <Logo />
            </div>
            <div className="flex justify-end">
              <Link
                href="/quote"
                aria-label="Request catalogue and pricing"
                className="md:hidden -mr-2 h-11 w-11 flex items-center justify-center"
              >
                <FileText size={22} />
              </Link>
              <Link
                href="/quote"
                className="hidden md:inline-block bg-ink text-white border border-ink px-6 py-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.08em] hover:bg-white hover:text-ink transition-colors"
              >
                Request catalogue &amp; pricing
              </Link>
            </div>
          </div>

          <nav className="hidden md:flex justify-center gap-10 h-11 items-center border-t border-line" aria-label="Main">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-xs font-bold uppercase tracking-[0.08em] py-1 border-b-2 ${
                    active ? "border-gold" : "border-transparent hover:border-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[82%] max-w-sm bg-white flex flex-col transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-label="Menu"
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-line">
            <Logo />
            <button type="button" aria-label="Close menu" className="p-2 -mr-2" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-col px-5 py-4" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="py-4 border-b border-line text-sm font-bold uppercase tracking-[0.08em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto p-5">
            <Link
              href="/quote"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="block text-center bg-ink text-white py-4 text-xs font-bold uppercase tracking-[0.08em]"
            >
              Request catalogue &amp; pricing
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
