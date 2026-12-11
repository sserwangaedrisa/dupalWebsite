import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { Clock, Info, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { GENERAL_ENQUIRY_MESSAGE, SITE, waLink } from "./../lib/site";
import { PageMeta } from "./../components/shared/PageMeta";
import { Reveal } from "./../components/shared/Reveal";
import { WhatsAppIcon } from "../components/shared/WhatsAppIcon";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { getCategories } from "../lib/site";
import { cn } from "../lib/utils";

interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
  location: string;
  interest: string;
  message: string;
}

const EMPTY_FORM: EnquiryForm = {
  name: "",
  email: "",
  phone: "",
  location: "",
  interest: "General enquiry",
  message: "",
};

const INTEREST_OPTIONS = [
  "General enquiry",
  "Product availability & pricing",
  "Bulk / wholesale order",
  "Shipping quotation",
  "Custom doors & windows",
  ...getCategories().map((c) => c.name),
];

function validate(
  form: EnquiryForm,
): Partial<Record<keyof EnquiryForm, string>> {
  const errors: Partial<Record<keyof EnquiryForm, string>> = {};
  if (!form.name.trim()) errors.name = "Please tell us your name.";
  if (!form.email.trim()) {
    errors.email = "Please provide an email address so we can reply.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "That email address doesn't look right.";
  }
  if (!form.message.trim())
    errors.message = "Please write a short message describing your enquiry.";
  return errors;
}

function buildEnquiryText(form: EnquiryForm): string {
  return [
    `Hello Dupal Wood Suppliers,`,
    ``,
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.phone.trim() ? `Phone: ${form.phone}` : null,
    form.location.trim() ? `Location: ${form.location}` : null,
    `Enquiry type: ${form.interest}`,
    ``,
    `Message:`,
    form.message.trim(),
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export default function Contact() {
  const { contact } = SITE;
  const [form, setForm] = useState<EnquiryForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof EnquiryForm, string>>
  >({});

  const set = (key: keyof EnquiryForm) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = (channel: "whatsapp" | "email") => {
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please check the highlighted fields before sending.");
      return;
    }
    const text = buildEnquiryText(form);
    if (channel === "whatsapp") {
      window.open(
        waLink(contact.whatsappPrimaryDigits, text),
        "_blank",
        "noopener,noreferrer",
      );
      toast.success("WhatsApp is opening with your enquiry — just press send.");
    } else {
      const subject = encodeURIComponent(`Website enquiry — ${form.interest}`);
      const body = encodeURIComponent(text);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      toast.success(
        "Your email app is opening with the enquiry ready to send.",
      );
    }
    setForm(EMPTY_FORM);
  };

  const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapsEmbedQuery)}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapsEmbedQuery)}`;

  return (
    <>
      <PageMeta
        title="Contact Us"
        description={`Contact Dupal Wood Suppliers Industries Co. Ltd. — call ${contact.phoneDisplay}, WhatsApp ${contact.whatsappPrimaryDisplay}, email ${contact.email}, or visit us in ${contact.addressLine}. International customers welcome.`}
        path="/contact"
      />

      <section className="bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-soft">
            Contact us
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Let's talk about your order
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#dce8e1]">
            Uganda-based, internationally reachable. Call, WhatsApp, email or
            visit — and for customers abroad, our international WhatsApp line is
            below.
          </p>
        </div>
      </section>

      <section className="paper-texture">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Contact channels */}
          <div className="space-y-4">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={`tel:${contact.phoneDigits}`}
                  data-testid="contact-call-card"
                  className="group rounded-xl border border-line bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold"
                >
                  <Phone className="size-5 text-forest-badge" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
                    Call us
                  </p>
                  <p className="mt-1 font-semibold text-ink">
                    {contact.phoneDisplay}
                  </p>
                  <p className="text-xs text-ink-soft">
                    Calls and voice enquiries
                  </p>
                </a>
                <a
                  href={waLink(
                    contact.whatsappPrimaryDigits,
                    GENERAL_ENQUIRY_MESSAGE,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-primary-card"
                  className="rounded-xl border border-line bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-wa"
                >
                  <WhatsAppIcon className="size-5 text-wa" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
                    WhatsApp — primary
                  </p>
                  <p className="mt-1 font-semibold text-ink">
                    {contact.whatsappPrimaryDisplay}
                  </p>
                  <p className="text-xs text-ink-soft">
                    Fastest reply — orders &amp; quotes
                  </p>
                </a>
                <a
                  href={waLink(
                    contact.whatsappSecondaryDigits,
                    GENERAL_ENQUIRY_MESSAGE,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-secondary-card"
                  className="rounded-xl border border-line bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-wa"
                >
                  <MessageCircle className="size-5 text-wa" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
                    WhatsApp — secondary
                  </p>
                  <p className="mt-1 font-semibold text-ink">
                    {contact.whatsappSecondaryDisplay}
                  </p>
                  <p className="text-xs text-ink-soft">
                    Orders &amp; current stock
                  </p>
                </a>
                <a
                  href={waLink(
                    contact.whatsappInternationalDigits,
                    GENERAL_ENQUIRY_MESSAGE,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-international-card"
                  className="rounded-xl border border-line bg-forest p-5 text-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold"
                >
                  <WhatsAppIcon className="size-5 text-gold-soft" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[#B2C7BC]">
                    International customers
                  </p>
                  <p className="mt-1 font-semibold">
                    {contact.whatsappInternationalDisplay}
                  </p>
                  <p className="text-xs text-[#B2C7BC]">
                    For customers outside Uganda
                  </p>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  data-testid="contact-email-card"
                  className="rounded-xl border border-line bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold"
                >
                  <Mail className="size-5 text-forest-badge" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
                    Email
                  </p>
                  <p className="mt-1 break-all font-semibold text-ink">
                    {contact.email}
                  </p>
                  <p className="text-xs text-ink-soft">
                    Quotes &amp; document enquiries
                  </p>
                </a>
                <div className="rounded-xl border border-line bg-card p-5 shadow-sm">
                  <MapPin className="size-5 text-forest-badge" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
                    Visit us
                  </p>
                  <p className="mt-1 font-semibold text-ink">
                    {contact.addressLine}
                  </p>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-forest-badge underline decoration-dotted"
                    data-testid="contact-maps-directions-link"
                  >
                    Get directions in Google Maps
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex items-start gap-3 rounded-xl border-2 border-dashed border-line bg-cream p-5">
                <Clock className="mt-0.5 size-5 shrink-0 text-gold-dark" />
                <div>
                  <p className="text-sm font-bold text-ink">
                    Business operating hours
                  </p>
                  <p className="mt-1 text-sm italic leading-relaxed text-ink-soft">
                    {contact.businessHours}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="overflow-hidden rounded-xl border border-line bg-card shadow-sm">
                <iframe
                  title={`Google Map showing ${contact.mapsEmbedQuery}`}
                  src={mapsSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full border-0"
                  data-testid="contact-google-map-embed"
                />
                <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-3 text-xs text-ink-soft">
                  <span className="flex items-center gap-1.5">
                    <Info className="size-3.5" /> Map location is configurable
                    in the CMS.
                  </span>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-forest-badge underline"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Enquiry form */}
          <Reveal delay={0.1}>
            <form
              noValidate
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                handleSubmit("whatsapp");
              }}
              className="rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8"
              data-testid="rfq-contact-form"
            >
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-forest">
                Send an enquiry
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Fill in the form and choose how to send it — your enquiry opens
                pre-filled in WhatsApp or your email app. Nothing is stored on
                this website.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">Your name *</Label>
                  <Input
                    id="contact-name"
                    value={form.name}
                    onChange={(e) => set("name")(e.target.value)}
                    placeholder="Full name"
                    data-testid="contact-form-name"
                    aria-invalid={!!errors.name}
                    className={cn(errors.name && "border-destructive")}
                  />
                  {errors.name ? (
                    <p className="text-xs font-medium text-destructive">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">Email *</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email")(e.target.value)}
                    placeholder="you@example.com"
                    data-testid="contact-form-email"
                    aria-invalid={!!errors.email}
                    className={cn(errors.email && "border-destructive")}
                  />
                  {errors.email ? (
                    <p className="text-xs font-medium text-destructive">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-phone">
                    Phone / WhatsApp (optional)
                  </Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone")(e.target.value)}
                    placeholder="+256 …"
                    data-testid="contact-form-phone"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-location">
                    Your location (optional)
                  </Label>
                  <Input
                    id="contact-location"
                    value={form.location}
                    onChange={(e) => set("location")(e.target.value)}
                    placeholder="City, country"
                    data-testid="contact-form-location"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="contact-interest">What do you need?</Label>
                  <Select
                    value={form.interest}
                    onValueChange={(value: string) => set("interest")(value)}
                  >
                    <SelectTrigger
                      id="contact-interest"
                      data-testid="contact-form-interest"
                      className="w-full"
                    >
                      <SelectValue>{(v) => String(v)}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {INTEREST_OPTIONS.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="contact-message">Your enquiry *</Label>
                  <Textarea
                    id="contact-message"
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    placeholder="Tell us the products, quantities and destination you have in mind…"
                    rows={5}
                    data-testid="contact-form-message"
                    aria-invalid={!!errors.message}
                    className={cn(errors.message && "border-destructive")}
                  />
                  {errors.message ? (
                    <p className="text-xs font-medium text-destructive">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  type="submit"
                  className="flex-1 justify-center bg-wa text-white hover:bg-wa/90"
                  data-testid="contact-submit-whatsapp"
                >
                  <WhatsAppIcon className="size-4" /> Send via WhatsApp
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 justify-center"
                  onClick={() => handleSubmit("email")}
                  data-testid="contact-submit-email"
                >
                  <Mail className="size-4" /> Send via Email
                </Button>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                By sending, you open your own WhatsApp or email app with the
                message prepared — you stay in control before anything is sent.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
