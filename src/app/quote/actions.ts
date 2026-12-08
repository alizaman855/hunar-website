"use server";

import nodemailer from "nodemailer";
import { headers } from "next/headers";
import { categories } from "@/data/categories";
import { getProduct } from "@/data/products";
import { SITE } from "@/data/site";

export type QuoteState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<string, string>>;
  values?: Record<string, string>;
};

export const MAX_LOGO_BYTES = 4 * 1024 * 1024; // Vercel caps serverless request bodies at ~4.5 MB
const ALLOWED_LOGO_EXT = ["png", "jpg", "jpeg", "svg", "pdf", "ai", "eps", "webp"];

// Best-effort in-memory rate limit (per server instance): 3 requests / 10 min / IP.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 3;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const str = (fd: FormData, k: string, max = 2000) => String(fd.get(k) ?? "").trim().slice(0, max);

export async function submitQuote(_prev: QuoteState, fd: FormData): Promise<QuoteState> {
  // Honeypot: bots fill the hidden "website" field. Pretend success.
  if (str(fd, "website")) return { status: "success" };

  const values = {
    name: str(fd, "name", 120),
    company: str(fd, "company", 160),
    country: str(fd, "country", 80),
    email: str(fd, "email", 200),
    whatsapp: str(fd, "whatsapp", 40),
    line: str(fd, "line", 40),
    product: str(fd, "product", 120),
    quantity: str(fd, "quantity", 80),
    branding: str(fd, "branding", 10),
    message: str(fd, "message", 4000),
  };

  const fieldErrors: Record<string, string> = {};
  if (!values.name) fieldErrors.name = "Please enter your name.";
  if (!values.country) fieldErrors.country = "Please select your country.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) fieldErrors.email = "Please enter a valid email address.";
  if (!values.quantity) fieldErrors.quantity = "Please tell us the quantity you need.";
  if (!values.line) fieldErrors.line = "Please choose a product line.";
  if (!["yes", "no"].includes(values.branding)) fieldErrors.branding = "Please choose yes or no.";

  const file = fd.get("logo");
  const logo = file instanceof File && file.size > 0 ? file : null;
  if (logo) {
    const ext = logo.name.split(".").pop()?.toLowerCase() ?? "";
    if (logo.size > MAX_LOGO_BYTES) fieldErrors.logo = `Logo must be under ${MAX_LOGO_BYTES / 1024 / 1024} MB. Email larger files to ${SITE.email}.`;
    else if (!ALLOWED_LOGO_EXT.includes(ext)) fieldErrors.logo = `Allowed logo formats: ${ALLOWED_LOGO_EXT.join(", ")}.`;
  }

  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors, values };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many requests. Please wait a few minutes or contact us on WhatsApp.", values };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, QUOTE_TO, QUOTE_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[quote] SMTP is not configured (SMTP_HOST / SMTP_USER / SMTP_PASS).");
    return {
      status: "error",
      message: `Our form is temporarily unavailable. Please email ${SITE.email} or message us on WhatsApp.`,
      values,
    };
  }

  const product = getProduct(values.product);
  const lineName = categories.find((c) => c.slug === values.line)?.name ?? values.line;
  const productLabel = product ? `${product.name} (${SITE.url}/product/${product.slug})` : "—";
  const port = Number(SMTP_PORT) || 465;
  const from = QUOTE_FROM || SMTP_USER;

  const rows: [string, string][] = [
    ["Name", values.name],
    ["Company", values.company || "—"],
    ["Country", values.country],
    ["Email", values.email],
    ["WhatsApp", values.whatsapp || "—"],
    ["Product line", lineName],
    ["Product", productLabel],
    ["Quantity", values.quantity],
    ["Custom branding", values.branding === "yes" ? "Yes" : "No"],
    ["Logo attached", logo ? logo.name : "No"],
    ["Message", values.message || "—"],
  ];

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const attachments = logo ? [{ filename: logo.name, content: Buffer.from(await logo.arrayBuffer()) }] : [];

    await transporter.sendMail({
      from,
      to: QUOTE_TO || SITE.email,
      replyTo: `"${values.name.replace(/["\r\n]/g, "")}" <${values.email}>`,
      subject: `Quote request: ${product?.name ?? lineName} — ${values.name} (${values.country})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="font-weight:bold;vertical-align:top;white-space:nowrap">${esc(k)}</td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
        .join("")}</table>`,
      attachments,
    });

    // Auto-reply to the customer (failure here must not fail the request).
    try {
      await transporter.sendMail({
        from,
        to: values.email,
        replyTo: QUOTE_TO || SITE.email,
        subject: "We received your quote request | Hunar Sialkot",
        text: `Hi ${values.name},\n\nThank you for contacting Hunar. We have received your request${product ? ` for ${product.name}` : ""} and will reply within 1–2 business days with options, MOQ and sample details.\n\nFor anything urgent, message us on WhatsApp: ${SITE.whatsappUrl}\n\nHunar — Sialkot, Pakistan\n${SITE.url}`,
        html: `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#111"><p>Hi ${esc(values.name)},</p><p>Thank you for contacting <strong>Hunar</strong>. We have received your request${product ? ` for <strong>${esc(product.name)}</strong>` : ""} and will reply within 1–2 business days with options, MOQ and sample details.</p><p>For anything urgent, message us on <a href="${SITE.whatsappUrl}">WhatsApp</a>.</p><p>Hunar — Sialkot, Pakistan<br><a href="${SITE.url}">${SITE.url}</a></p></div>`,
      });
    } catch (e) {
      console.error("[quote] auto-reply failed", e);
    }

    return { status: "success" };
  } catch (e) {
    console.error("[quote] send failed", e);
    return {
      status: "error",
      message: `Sorry, we could not send your request. Please email ${SITE.email} or message us on WhatsApp.`,
      values,
    };
  }
}
