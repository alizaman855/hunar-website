import type { Metadata } from "next";
import { Container, PageBanner } from "@/components/Section";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy | Hunar Instruments",
  description: "What this website collects when you send a quote request, use WhatsApp or accept analytics cookies, in plain English.",
  alternates: { canonical: "/privacy" },
};

const h2 = "mt-10 text-lg font-extrabold uppercase tracking-[0.08em]";

export default function PrivacyPage() {
  return (
    <>
      <PageBanner eyebrow="Privacy" title="Privacy" text="What this website collects and what we do with it." />
      <section className="py-14 md:py-20">
        <Container className="max-w-3xl leading-relaxed text-mute [&_a]:font-bold [&_a]:text-ink [&_a]:underline [&_li]:mt-2 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
          <p>
            This is {SITE.legalName}&apos;s website (hunarsialkot.com). We collect what you send us. Our server briefly uses IP addresses to limit spam. The site is
            hosted by Vercel, which processes technical data such as IP addresses to deliver it. Analytics only runs if you accept it.
          </p>

          <h2 className={h2}>Quote form</h2>
          <p>When you send the &quot;Request catalogue &amp; pricing&quot; form, we receive what you type into it:</p>
          <ul>
            <li>your name, country and email address;</li>
            <li>optionally your company, WhatsApp number, product, message and a logo file (up to 4 MB);</li>
            <li>the quantity you need, the product line, and whether you want custom branding.</li>
          </ul>
          <p className="mt-3">
            The form sends this to us by email, and we send you an automatic confirmation email. We use it only to reply to your request. The website does not keep
            a database of submissions, so your request lives in our email inbox. To limit spam, the server briefly counts requests per IP address in memory. That count is
            not saved to a database.
          </p>

          <h2 className={h2}>Analytics (only if you accept)</h2>
          <p>
            When you first visit, a banner asks whether we may use Google Analytics 4. If you press Decline, or ignore the banner, no Analytics script is loaded and nothing is
            sent to Google. If you press Accept, Google Analytics sets cookies (named <code>_ga</code>) and records how the site is used: pages viewed, scrolling, clicks to other websites, clicks on
            WhatsApp and email links, and interactions with forms (but not what you type), plus your device and browser type and your approximate location. When a quote request is sent, we record that it happened together with the product and product line chosen. We never send your name,
            email address, phone number or anything you type into the form to Analytics.
          </p>
          <p className="mt-3">
            Your choice is stored in your browser. You can change it any time with &quot;Cookie settings&quot; in the footer. Choosing Decline stops Analytics and removes its cookies.
            Google&apos;s own privacy policy covers how Google handles the data it receives.
          </p>

          <h2 className={h2}>WhatsApp and other links</h2>
          <p>
            The WhatsApp buttons open a chat with us on WhatsApp (wa.me). From that point WhatsApp&apos;s terms and privacy policy apply, and we see the number and messages
            you send us there. Links to Instagram and other sites work the same way: they are run by those companies, not by us.
          </p>

          <h2 className={h2}>Email</h2>
          <p>If you email us directly, we receive your email address and whatever you write, and we use it to reply.</p>

          <h2 className={h2}>Contact</h2>
          <p>
            For any question about your data, or to ask us to delete a request you sent, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </Container>
      </section>
    </>
  );
}
