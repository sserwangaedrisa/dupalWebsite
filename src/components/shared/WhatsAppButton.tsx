import { buttonVariants } from "../ui/button";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { GENERAL_ENQUIRY_MESSAGE, SITE, waLink } from "../../lib/site";
import { cn } from "../../lib/utils";

interface WhatsAppButtonProps {
  digits?: string;
  message?: string;
  /** "gold" (primary CTA on green/cream) or "wa" (WhatsApp-green) or "outline". */
  appearance?: "gold" | "wa" | "outline";
  size?: "sm" | "default" | "lg";
  className?: string;
  children: React.ReactNode;
  testId?: string;
}

/**
 * The site-wide WhatsApp call-to-action. Opens a pre-filled chat in a new
 * tab / the WhatsApp app. The number always comes from the site config —
 * never hardcoded.
 */
export function WhatsAppButton({
  digits = SITE.contact.whatsappPrimaryDigits,
  message = GENERAL_ENQUIRY_MESSAGE,
  appearance = "gold",
  size = "default",
  className,
  children,
  testId = "whatsapp-cta-button",
}: WhatsAppButtonProps) {
  return (
    <a
      href={waLink(digits, message)}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
      className={cn(
        buttonVariants({
          size,
          variant: appearance === "outline" ? "outline" : "default",
        }),
        appearance === "gold" && "bg-gold text-forest hover:bg-gold-soft",
        appearance === "wa" && "bg-wa text-white hover:bg-wa/90",
        appearance === "outline" && "border-wa/60 text-forest hover:bg-wa/10",
        className,
      )}
    >
      <WhatsAppIcon className="size-4 shrink-0" />
      {children}
    </a>
  );
}
