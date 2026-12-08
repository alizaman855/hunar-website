import { MessageCircle } from "lucide-react";
import { SITE, whatsappLink } from "@/data/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hi Hunar, I'd like to know more about private-label products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp ${SITE.whatsappNumber}`}
      className="md:hidden fixed bottom-4 right-4 z-30 h-14 w-14 rounded-full bg-ink text-white flex items-center justify-center border border-white/30"
    >
      <MessageCircle size={26} />
    </a>
  );
}
