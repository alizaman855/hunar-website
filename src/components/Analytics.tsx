"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";

const STORAGE_KEY = "hunar-analytics-consent";
const OPEN_EVENT = "hunar:cookie-settings";

type Choice = "granted" | "denied" | "none";

const CHANGE_EVENT = "hunar:consent-change";
let memoryChoice: Choice = "none"; // fallback when localStorage is blocked

function readChoice(): Choice {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v === "granted" || v === "denied") return v;
  } catch {
    /* storage blocked */
  }
  return memoryChoice;
}

function saveChoice(c: "granted" | "denied") {
  memoryChoice = c;
  try {
    window.localStorage.setItem(STORAGE_KEY, c);
  } catch {
    /* storage blocked: the choice only lasts for this visit */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Removes the Google Analytics cookies (_ga, _ga_<id>) on this host and its parent domains. */
function removeGaCookies() {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => n === "_ga" || n.startsWith("_ga_") || n === "_gid" || n.startsWith("_gat"));
  const parts = window.location.hostname.split(".");
  const domains = ["", window.location.hostname];
  for (let i = 1; i < parts.length - 1; i++) domains.push("." + parts.slice(i).join("."));
  for (const n of names) {
    for (const d of domains) {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

export default function Analytics({ gaId }: { gaId: string }) {
  // "server" on the server and during hydration, so the first client render matches the server HTML.
  const stored = useSyncExternalStore<Choice | "server">(subscribe, readChoice, () => "server");
  const choice = stored === "server" ? null : stored;
  const [reopened, setReopened] = useState(false);
  const bannerOpen = choice === "none" || reopened;
  const production = process.env.NODE_ENV === "production";

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  // One click listener for WhatsApp and email links. Only the page path is sent.
  useEffect(() => {
    if (choice !== "granted") return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (!href) return;
      const page_path = window.location.pathname;
      if (href.startsWith("mailto:")) trackEvent("email_click", { page_path });
      else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent("whatsapp_click", { page_path });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [choice]);

  function accept() {
    (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = false;
    saveChoice("granted");
    setReopened(false);
  }

  function decline() {
    // Stops any hits from a gtag.js that was already loaded on this page, then clears its cookies.
    (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = true;
    removeGaCookies();
    saveChoice("denied");
    setReopened(false);
  }

  const btn =
    "flex-1 border border-ink bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink hover:text-white";

  return (
    <>
      {production && choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `}</Script>
        </>
      )}

      {bannerOpen && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-[5.75rem] z-40 border border-line bg-white p-5 shadow-lg md:inset-x-auto md:bottom-4 md:left-4 md:max-w-md"
        >
          <p className="text-sm leading-relaxed">
            We use Google Analytics cookies to see how the site is used. Nothing is sent to Analytics unless you accept.{" "}
            <Link href="/privacy" className="font-bold underline">Privacy</Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={accept} className={btn}>Accept</button>
            <button type="button" onClick={decline} className={btn}>Decline</button>
          </div>
        </div>
      )}
    </>
  );
}

/** Footer button that reopens the consent banner. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}
