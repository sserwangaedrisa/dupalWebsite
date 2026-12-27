import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { SITE } from "../lib/site";
import { PageMeta } from "../components/shared/PageMeta";
import { Reveal } from "../components/shared/Reveal";
import { SectionHeading } from "../components/shared/SectionHeading";
import { WhatsAppButton } from "../components/shared/WhatsAppButton";
import { buttonVariants } from "../components/ui/button";

const VALUE_ICONS: Record<string, typeof Award> = {
  quality: Award,
  trust: ShieldCheck,
  service: HeartHandshake,
  reliability: CalendarCheck,
};

const VALUE_ICON_KEYS = ["quality", "trust", "service", "reliability"];

export default function About() {
  const { about, brand } = SITE;

  return (
    <>
      <PageMeta
        title="About Us"
        description={`${brand.legalName} — a wood and board supply company based in Bwaise, Kampala, Uganda. Plywood, marine boards, block boards and decorative boards for wholesale and retail customers, locally and internationally.`}
        path="/about"
      />

      {/* Header band */}
      <section className="bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-soft">
            About us
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {about.title}
          </h1>
          <p className="mt-3 text-sm font-medium text-[#dce8e1]">
            {brand.legalName} · {brand.tagline}
          </p>
        </div>
      </section>

      {/* Intro split */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <img
              src={about.mainImage}
              alt="Craftsman joining wood boards with carpenter tools in a workshop"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl border border-line object-cover shadow-md"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              overline="Who we are"
              title={`A wood supplier in ${SITE.contact.addressLine.split(",")[0]}, Kampala`}
            />
            <div className="mt-6 space-y-4">
              {about.intro.map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className={buttonVariants({ size: "default" })}
              >
                Browse the catalogue <ArrowRight className="size-4" />
              </Link>
              <WhatsAppButton appearance="outline" testId="about-whatsapp-cta">
                Talk to our team
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Specializations */}
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading
            overline="What we specialize in"
            title="The boards we supply"
            text="Our core lines cover construction, joinery and interior finishing — with supply lines extending to doors, windows, timber, MDF and furniture."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.specializations.map((spec, i) => (
              <Reveal key={spec.title} delay={i * 0.07}>
                <div className="h-full rounded-xl border border-line bg-paper p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                  <span
                    className="block h-1.5 w-10 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-heading text-lg font-semibold text-forest">
                    {spec.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {spec.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values + secondary image */}
      <section className="paper-texture">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <SectionHeading overline="Our values" title="How we work" />
            <div className="mt-8 space-y-4">
              {about.values.map((value, i) => {
                const Icon = VALUE_ICONS[VALUE_ICON_KEYS[i]] ?? Award;
                return (
                  <Reveal key={value.title} delay={i * 0.06}>
                    <div className="flex gap-4 rounded-xl border border-line bg-card p-5 shadow-sm">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-forest-soft text-forest-badge">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-heading text-base font-semibold text-forest">
                          {value.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                          {value.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:sticky lg:top-32">
            <img
              src={about.secondaryImage}
              alt="Master carpenter precision sawing hardwood timber"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl border border-line object-cover shadow-md"
            />
          </Reveal>
        </div>
      </section>

      {/* Editable placeholders — clearly marked */}
      {/* <section className="bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading
            overline="Company details"
            title="Completing the story"
            text="These sections are clearly marked placeholders. The company's history, capacities and team profiles are added only once provided — nothing here is invented."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {about.placeholders.map((placeholder, i) => (
              <Reveal key={placeholder.label} delay={i * 0.07}>
                <div className="h-full rounded-xl border-2 border-dashed border-line bg-paper p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-gold-dark">
                    {placeholder.label}
                  </p>
                  <p className="mt-3 text-sm italic leading-relaxed text-ink-soft">
                    {placeholder.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA */}
      <section className="bg-forest text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Visit us or send a message
            </h2>
            <p className="mt-2 text-sm text-[#dce8e1]">
              {SITE.contact.addressLine} · We answer every enquiry personally.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className={buttonVariants({
                variant: "outline",
                className:
                  "border-white/40 bg-white/10 text-white hover:bg-white/20",
              })}
            >
              Contact details
            </Link>
            <WhatsAppButton appearance="gold" testId="about-cta-whatsapp">
              WhatsApp us
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </>
  );
}
