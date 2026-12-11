import { GENERAL_ENQUIRY_MESSAGE, SITE, waLink } from "../../lib/site";
import { WhatsAppIcon } from "../shared/WhatsAppIcon";

/** Floating WhatsApp chat button — the site's always-visible conversion action. */
export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(SITE.contact.whatsappPrimaryDigits, GENERAL_ENQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp at ${SITE.contact.whatsappPrimaryDisplay}`}
      data-testid="floating-whatsapp-button"
      className="no-print group fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-wa py-3 pl-4 pr-4 text-white shadow-[0_10px_30px_rgba(18,58,43,0.35)] transition-transform duration-200 hover:scale-105 md:pr-5"
    >
      <span className="relative">
        <span
          className="absolute inset-0 rounded-full bg-white/60 opacity-0 group-hover:animate-ping group-hover:opacity-40"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative size-6" />
      </span>
      <span className="hidden text-sm font-bold md:inline">Chat with us</span>
    </a>
  );
}
