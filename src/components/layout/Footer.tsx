import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  TreePine,
} from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "@icons-pack/react-simple-icons";
import { WhatsAppIcon } from "../shared/WhatsAppIcon";
import {
  getCategories,
  GENERAL_ENQUIRY_MESSAGE,
  SITE,
  waLink,
} from "../../lib/site";

const EXPLORE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products Marketplace" },
  { to: "/price-list", label: "Price List" },
  { to: "/shipping", label: "Shipping & Export" },
  { to: "/about", label: "About Us" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Footer() {
  const { contact, brand, social } = SITE;
  const categories = getCategories();
  const socials = [
    { url: social.facebook, label: "Facebook", icon: SiFacebook },
    { url: social.instagram, label: "Instagram", icon: SiInstagram },
    { url: social.x, label: "X (Twitter)", icon: SiX },
  ].filter((s) => s.url);

  return (
    <footer className="no-print bg-forest-deep text-[#E9EEE9]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-white/95">
              <TreePine className="size-6 text-forest-badge" />
            </div>
            <div>
              <p className="text-base font-extrabold tracking-wide text-white">
                {brand.name.toUpperCase()}
              </p>
              <p className="text-xs font-medium text-[#9EB4A9]">
                {brand.tagline}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#9EB4A9]">
            {brand.legalName} supplies plywood, marine boards, block boards and
            decorative boards from Kampala to customers in Uganda and around the
            world.
          </p>
          {socials.length > 0 ? (
            <div className="mt-4 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-9 items-center justify-center rounded-full border border-line-dark text-[#E4B85C] transition-colors hover:bg-white/10"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <nav aria-label="Footer">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E4B85C]">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="transition-colors hover:text-[#F1D18E]"
                  data-testid={`footer-link-${link.to === "/" ? "home" : link.to.slice(1)}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E4B85C]">
            Boards We Supply
          </h3>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.name}>
                <Link
                  to="/products"
                  className="transition-colors hover:text-[#F1D18E]"
                >
                  {c.name} <span className="text-[#9EB4A9]">({c.count})</span>
                </Link>
              </li>
            ))}
            <li className="pt-1 text-[#9EB4A9]">
              Doors · Windows · Timber · MDF · Furniture
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E4B85C]">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#E4B85C]" />
              {contact.addressLine}
            </li>
            <li>
              <a
                href={`tel:${contact.phoneDigits}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#F1D18E]"
                data-testid="footer-phone-link"
              >
                <Phone className="size-4 shrink-0 text-[#E4B85C]" />
                Calls: {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={waLink(
                  contact.whatsappPrimaryDigits,
                  GENERAL_ENQUIRY_MESSAGE,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#F1D18E]"
                data-testid="footer-whatsapp-link"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-[#E4B85C]" />
                WhatsApp: {contact.whatsappPrimaryDisplay}
              </a>
            </li>
            <li>
              <a
                href={waLink(
                  contact.whatsappInternationalDigits,
                  GENERAL_ENQUIRY_MESSAGE,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#F1D18E]"
                data-testid="footer-whatsapp-international"
              >
                <WhatsAppIcon className="size-4 shrink-0 text-[#E4B85C]" />
                International: {contact.whatsappInternationalDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#F1D18E]"
                data-testid="footer-email-link"
              >
                <Mail className="size-4 shrink-0 text-[#E4B85C]" />
                {contact.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-[#9EB4A9]">
            For orders, custom doors/windows, and current stock, contact our
            team.
          </p>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#9EB4A9] sm:px-6 md:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.legalName}. All rights reserved.
          </p>
          <p>
            Built for builders &amp; craftsmen ·{" "}
            <Link
              to="/admin"
              className="underline decoration-dotted transition-colors hover:text-[#E4B85C]"
            >
              Content manager
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
