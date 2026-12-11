import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  CircleHelp,
  Home,
  Info,
  LayoutGrid,
  MapPin,
  Menu,
  Phone,
  ReceiptText,
  Ship,
  TreePine,
} from "lucide-react";
import { CurrencySelect } from "../shared/CurrencySelect";
import { WhatsAppButton } from "../shared/WhatsAppButton";
import { WhatsAppIcon } from "../shared/WhatsAppIcon";
import { GENERAL_ENQUIRY_MESSAGE, SITE, waLink } from "../../lib/site";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { cn } from "../../lib/utils";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/products", label: "Products", icon: LayoutGrid },
  { to: "/price-list", label: "Price List", icon: ReceiptText },
  { to: "/shipping", label: "Shipping & Export", icon: Ship },
  { to: "/about", label: "About Us", icon: Info },
  { to: "/faq", label: "FAQ", icon: CircleHelp },
  { to: "/contact", label: "Contact", icon: Phone },
] as const;

function navTestId(to: string): string {
  return `nav-link-${to === "/" ? "home" : to.slice(1).replace(/\//g, "-")}`;
}

function LogoEmblem({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#d5ded8] bg-white shadow-sm",
        className,
      )}
      aria-hidden="true"
    >
      <TreePine className="size-7 text-forest-badge" strokeWidth={2.1} />
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const { contact } = SITE;

  return (
    <div className="no-print">
      {/* Announcement bar */}
      <div className="bg-forest-deep text-[#B2C7BC]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-[12.5px] sm:px-6">
          <p className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-gold-soft" />
            <span className="hidden sm:inline">{contact.addressLine} · </span>
            Wholesale &amp; retail
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${contact.phoneDigits}`}
              data-testid="announcement-phone-link"
              className="font-semibold text-[#E4B85C] transition-colors hover:text-white"
            >
              {contact.phoneDisplay}
            </a>
            <a
              href={waLink(
                contact.whatsappInternationalDigits,
                GENERAL_ENQUIRY_MESSAGE,
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="announcement-international-whatsapp"
              className="hidden items-center gap-1.5 transition-colors hover:text-white md:flex"
            >
              <WhatsAppIcon className="size-3.5" /> International:{" "}
              {contact.whatsappInternationalDisplay}
            </a>
            <CurrencySelect tone="dark" className="hidden md:inline-flex" />
          </div>
        </div>
      </div>

      {/* Signboard header */}
      <header
        className={cn(
          "bg-forest text-white transition-all duration-200",
          scrolled ? "shadow-[0_8px_24px_rgba(12,41,30,0.35)]" : "",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            to="/"
            className={cn(
              "flex items-center gap-3 transition-all",
              scrolled ? "py-2.5" : "py-4",
            )}
            data-testid="brand-home-link"
          >
            <LogoEmblem
              className={cn(scrolled ? "size-10 rounded-xl" : "size-12")}
            />
            <span>
              <span className="block text-lg font-extrabold leading-tight tracking-wide sm:text-xl">
                DUPAL WOOD SUPPLIERS
              </span>
              <span className="block text-[13px] font-medium text-[#dce8e1]">
                {SITE.brand.tagline}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                data-testid={navTestId(item.to)}
                className={({ isActive }) =>
                  cn(
                    "gold-underline py-1 text-sm font-bold",
                    isActive
                      ? "text-gold-soft underline decoration-gold-soft decoration-2 underline-offset-4"
                      : "text-white",
                  )
                }
                data-active={item.to === location.pathname || undefined}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <WhatsAppButton
              size="sm"
              className="hidden md:inline-flex"
              testId="navbar-whatsapp-cta"
            >
              WhatsApp Enquiry
            </WhatsAppButton>
            <Sheet
              open={drawerOpen}
              onOpenChange={(open: boolean) => setDrawerOpen(open)}
            >
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open navigation menu"
                    data-testid="mobile-nav-toggle"
                    className="text-white hover:bg-white/10 hover:text-white lg:hidden"
                  />
                }
              >
                <Menu className="size-6" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[320px] border-l border-line-dark bg-forest text-white"
              >
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-3 text-left text-white">
                    <LogoEmblem className="size-10 rounded-xl" />
                    <span>
                      <span className="block text-sm font-extrabold tracking-wide">
                        DUPAL WOOD SUPPLIERS
                      </span>
                      <span className="block text-xs font-normal text-[#dce8e1]">
                        {SITE.brand.tagline}
                      </span>
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-1 overflow-y-auto px-4 pb-8">
                  {NAV_ITEMS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === "/"}
                      data-testid={`mobile-${navTestId(item.to)}`}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors",
                          isActive
                            ? "bg-white/10 text-gold-soft"
                            : "text-white hover:bg-white/10",
                        )
                      }
                    >
                      <item.icon className="size-4.5" />
                      {item.label}
                    </NavLink>
                  ))}

                  <div className="mt-4 border-t border-line-dark pt-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#B2C7BC]">
                      Talk to us
                    </p>
                    <div className="flex flex-col gap-2">
                      <WhatsAppButton
                        appearance="wa"
                        size="sm"
                        testId="mobile-drawer-whatsapp-primary"
                        className="justify-center"
                      >
                        WhatsApp {contact.whatsappPrimaryDisplay}
                      </WhatsAppButton>
                      <a
                        href={waLink(
                          contact.whatsappInternationalDigits,
                          GENERAL_ENQUIRY_MESSAGE,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="mobile-drawer-whatsapp-international"
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-white/10"
                      >
                        <WhatsAppIcon className="size-3.5" /> International{" "}
                        {contact.whatsappInternationalDisplay}
                      </a>
                      <a
                        href={`tel:${contact.phoneDigits}`}
                        data-testid="mobile-drawer-call-button"
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-white/10"
                      >
                        <Phone className="size-3.5" /> Call{" "}
                        {contact.phoneDisplay}
                      </a>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#B2C7BC]">
                        Prices shown in
                      </span>
                      <CurrencySelect tone="dark" />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  );
}
