"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { submitQuote, type QuoteState } from "@/app/quote/actions";
import { countries, priorityCountries } from "@/data/countries";

type Opt = { slug: string; name: string; category: string };

const input = "w-full border border-line bg-white px-4 py-3 text-sm focus:border-ink focus:outline-none";
const lab = "label block mb-2";

function Field({ label, error, children, optional }: { label: string; error?: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <div>
      <label className={lab}>
        {label} {optional && <span className="text-mute font-medium normal-case tracking-normal">(optional)</span>}
        <div className="mt-2 font-normal normal-case tracking-normal text-base">{children}</div>
      </label>
      {error && <p className="mt-1.5 text-xs text-red-700" role="alert">{error}</p>}
    </div>
  );
}

const initial: QuoteState = { status: "idle" };

/** Made to order, no product page yet (no real photos). Sent to us inside the message text. */
const MADE_TO_ORDER = [
  { value: "mto:cuticle-scissors", label: "Cuticle scissors (made to order, photos on request)" },
  { value: "mto:nail-nippers", label: "Cuticle & nail nippers (made to order, photos on request)" },
];

export default function QuoteForm({
  lines,
  products,
  whatsappUrl,
}: {
  lines: { slug: string; name: string }[];
  products: Opt[];
  whatsappUrl: string;
}) {
  const params = useSearchParams();
  const preset = products.find((p) => p.slug === params.get("product"));
  const [state, formAction, pending] = useActionState(submitQuote, initial);
  // Made-to-order picks have no product page: move them into the message so the email still says what was asked for.
  const action = (fd: FormData) => {
    const pick = MADE_TO_ORDER.find((m) => m.value === fd.get("product"));
    if (pick) {
      fd.set("product", "");
      fd.set("message", `Interested in: ${pick.label.split(" (")[0]}\n\n${String(fd.get("message") ?? "")}`.trim());
    }
    return formAction(fd);
  };
  const [line, setLine] = useState(preset?.category ?? (lines.length === 1 ? lines[0].slug : ""));
  const [product, setProduct] = useState(preset?.slug ?? "");
  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div className="border border-line p-10 text-center" role="status">
        <CheckCircle2 className="mx-auto text-gold" size={40} />
        <h2 className="mt-5 text-2xl font-extrabold uppercase tracking-tight">Thank you</h2>
        <p className="mt-3 text-mute max-w-md mx-auto">
          We have received your request and sent a confirmation to your email. Our team will reply within 1–2 business days.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="bg-ink text-white border border-ink px-7 py-3.5 text-xs font-bold uppercase tracking-[0.08em]">Back to home</Link>
          <a href={whatsappUrl} className="border border-ink px-7 py-3.5 text-xs font-bold uppercase tracking-[0.08em]">WhatsApp us</a>
        </div>
      </div>
    );
  }

  const visible = line ? products.filter((p) => p.category === line) : products;

  return (
    <form action={action} className="space-y-6" noValidate>
      {state.status === "error" && state.message && (
        <p className="border border-red-700 bg-red-50 p-4 text-sm text-red-800" role="alert">{state.message}</p>
      )}

      {/* Honeypot: hidden from people, visible to bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" error={e.name}>
          <input name="name" required autoComplete="name" defaultValue={v.name} className={input} />
        </Field>
        <Field label="Company" optional>
          <input name="company" autoComplete="organization" defaultValue={v.company} className={input} />
        </Field>
        <Field label="Country" error={e.country}>
          <select name="country" required defaultValue={v.country ?? ""} className={input}>
            <option value="" disabled>Select country</option>
            <optgroup label="Main markets">
              {priorityCountries.map((c) => <option key={c}>{c}</option>)}
            </optgroup>
            <optgroup label="All countries">
              {countries.map((c) => <option key={c}>{c}</option>)}
            </optgroup>
          </select>
        </Field>
        <Field label="Email" error={e.email}>
          <input name="email" type="email" required autoComplete="email" defaultValue={v.email} className={input} />
        </Field>
        <Field label="WhatsApp" optional>
          <input name="whatsapp" type="tel" autoComplete="tel" placeholder="+44 ..." defaultValue={v.whatsapp} className={input} />
        </Field>
        <Field label="Quantity needed" error={e.quantity}>
          <input name="quantity" required placeholder="e.g. 50 pieces, mixed styles" defaultValue={v.quantity} className={input} />
        </Field>
        {lines.length === 1 ? (
          <input type="hidden" name="line" value={lines[0].slug} />
        ) : (
          <Field label="Product line" error={e.line}>
            <select
              name="line"
              required
              value={line}
              onChange={(ev) => {
                setLine(ev.target.value);
                setProduct("");
              }}
              className={input}
            >
              <option value="" disabled>Select product line</option>
              {lines.map((l) => <option key={l.slug} value={l.slug}>{l.name}</option>)}
            </select>
          </Field>
        )}
        <Field label="Product" optional>
          <select
            name="product"
            value={product}
            onChange={(ev) => {
              const p = products.find((x) => x.slug === ev.target.value);
              setProduct(ev.target.value);
              if (p) setLine(p.category);
            }}
            className={input}
          >
            <option value="">Not sure yet / other</option>
            {visible.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            {MADE_TO_ORDER.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className={lab}>Custom branding needed?</legend>
        <div className="flex gap-8 text-sm">
          {["yes", "no"].map((o) => (
            <label key={o} className="flex items-center gap-2 uppercase font-bold tracking-[0.08em] text-xs">
              <input type="radio" name="branding" value={o} defaultChecked={(v.branding ?? "yes") === o} className="accent-black h-4 w-4" /> {o}
            </label>
          ))}
        </div>
        {e.branding && <p className="mt-1.5 text-xs text-red-700" role="alert">{e.branding}</p>}
      </fieldset>

      <Field label="Logo upload" optional error={e.logo}>
        <input
          name="logo"
          type="file"
          accept=".png,.jpg,.jpeg,.svg,.pdf,.ai,.eps,.webp"
          className="block w-full text-sm file:mr-4 file:border-0 file:bg-ink file:px-5 file:py-3 file:text-xs file:font-bold file:uppercase file:tracking-[0.08em] file:text-white"
        />
        <span className="mt-2 block text-xs text-mute">PNG, JPG, SVG, PDF, AI or EPS · max 4 MB.</span>
      </Field>

      <Field label="Message" optional>
        <textarea name="message" rows={5} defaultValue={v.message} placeholder="Styles, colors, finishes, pouch or box, deadline…" className={input} />
      </Field>

      <button
        type="submit"
        disabled={pending}
        className="w-full sm:w-auto bg-ink text-white border border-ink px-10 py-4 text-xs font-bold uppercase tracking-[0.08em] hover:bg-white hover:text-ink transition-colors disabled:opacity-50"
      >
        {pending ? "Sending…" : "Request catalogue & pricing"}
      </button>
    </form>
  );
}
