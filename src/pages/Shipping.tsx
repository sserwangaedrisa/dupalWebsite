import { CircleCheck, Globe2, MapPin, Plane, Send } from "lucide-react";
import { GENERAL_ENQUIRY_MESSAGE, SITE, waLink } from "../lib/site";
import { PageMeta } from "../components/shared/PageMeta";
import { Reveal } from "../components/shared/Reveal";
import { SectionHeading } from "../components/shared/SectionHeading";
import { WhatsAppButton } from "../components/shared/WhatsAppButton";
import { WhatsAppIcon } from "../components/shared/WhatsAppIcon";

export default function Shipping() {
  const { shipping, contact } = SITE;

  return (
    <>
      <PageMeta
        title="Shipping & International Supply"
        description="Dupal Wood Suppliers is based in Bwaise, Kampala, Uganda and arranges local and international supply — including the UAE. Request a shipping quotation on WhatsApp; charges are confirmed individually before payment."
        path="/shipping"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-forest">
        <img
          src={shipping.image}
          alt="Cargo ship loading containers at an international port"
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-soft">
            Shipping &amp; export
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {shipping.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D6E3DC]">
            {shipping.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton
              appearance="gold"
              size="lg"
              testId="shipping-hero-whatsapp"
            >
              Request a shipping quotation
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* Route illustration — origin to your destination */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-forest-deep p-8 text-white shadow-sm sm:p-10">
            <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
              <div className="flex items-center gap-4 text-center md:text-left">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-gold text-forest">
                  <MapPin className="size-7" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-gold-soft">
                    Origin
                  </p>
                  <p className="font-heading text-lg font-semibold">
                    Bwaise, Kampala, Uganda
                  </p>
                </div>
              </div>
              <div className="relative flex flex-1 items-center justify-center md:px-6">
                <span
                  className="h-px w-full border-t-2 border-dashed border-gold/50"
                  aria-hidden="true"
                />
                <span className="absolute flex size-12 items-center justify-center rounded-full bg-forest-badge text-white shadow-lg">
                  <Plane className="size-5 -rotate-12" />
                </span>
              </div>
              <div className="flex items-center gap-4 text-center md:text-right">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-gold-soft">
                    Destination
                  </p>
                  <p className="font-heading text-lg font-semibold">
                    Your city, worldwide
                  </p>
                </div>
                <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-forest">
                  <Globe2 className="size-7" />
                </span>
              </div>
            </div>
            <p className="mt-8 text-center text-xs leading-relaxed text-[#9EB4A9]">
              Destinations, freight charges and delivery times are arranged and
              confirmed individually for every order — nothing is fixed or
              published in advance.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="paper-texture">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading
            overline="How it works"
            title="Arranging supply, step by step"
            text="Every order — local or international — follows the same simple, confirmed process."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shipping.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.07}>
                <div className="relative h-full rounded-xl border border-line bg-card p-6 shadow-sm">
                  <span className="font-heading text-4xl font-semibold text-gold/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist + international line */}
      <section className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-paper p-8 shadow-sm">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-forest">
                Prepare this for your quotation
              </h2>
              <ul className="mt-6 space-y-3">
                {shipping.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-ink"
                  >
                    <CircleCheck className="mt-0.5 size-4.5 shrink-0 text-forest-badge" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-lg border border-[#efdcae] bg-[#fff8e9] px-4 py-3 text-xs leading-relaxed text-[#6b5310]">
                {shipping.note}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-forest p-8 text-white shadow-sm">
              <div>
                <span className="flex size-12 items-center justify-center rounded-xl bg-gold/15 text-gold-soft">
                  <Send className="size-6" />
                </span>
                <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight">
                  International customers
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#D6E3DC]">
                  Outside Uganda? Reach our international desk directly — we
                  serve customers across borders, including the UAE, and confirm
                  every shipping arrangement with you individually.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={waLink(
                    contact.whatsappInternationalDigits,
                    GENERAL_ENQUIRY_MESSAGE,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="shipping-international-whatsapp"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-wa px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                >
                  <WhatsAppIcon className="size-4" /> International WhatsApp ·{" "}
                  {contact.whatsappInternationalDisplay}
                </a>
                <WhatsAppButton
                  appearance="gold"
                  testId="shipping-primary-whatsapp"
                  className="justify-center"
                >
                  Primary WhatsApp · {contact.whatsappPrimaryDisplay}
                </WhatsAppButton>
                <a
                  href={`mailto:${contact.email}`}
                  data-testid="shipping-email-link"
                  className="text-center text-xs font-semibold text-[#E4B85C] underline decoration-dotted"
                >
                  or email {contact.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
