import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Globe2,
  Handshake,
  LayoutGrid,
  MapPin,
  MessageCircle,
  ReceiptText,
  Truck,
} from "lucide-react";
import type { Product } from "../types";
import { getCategories, PRODUCTS, SITE, sortProducts } from "../lib/site";
import { PageMeta } from "../components/shared/PageMeta";
import { Reveal } from "../components/shared/Reveal";
import { SectionHeading } from "../components/shared/SectionHeading";
import { WhatsAppButton } from "../components/shared/WhatsAppButton";
import { FinishSwatches } from "../components/products/FinishSwatches";
import { ProductCard } from "../components/products/ProductCard";
import { ProductModal } from "../components/products/ProductModal";
import { buttonVariants } from "../components/ui/button";

const WHY_ICONS: Record<string, typeof BadgeCheck> = {
  "badge-check": BadgeCheck,
  handshake: Handshake,
  truck: Truck,
  "message-circle": MessageCircle,
};

export default function Home() {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { home, brand } = SITE;
  const featured = sortProducts(PRODUCTS.filter((p) => p.featured)).slice(0, 4);
  const categories = getCategories();

  const openProduct = (product: Product) => {
    setActiveProduct(product);
    setModalOpen(true);
  };

  return (
    <>
      <PageMeta
        title="Dupal Wood Suppliers Industries Co. Ltd. — Plywood, Marine & Decorative Boards"
        description={home.heroDescription}
        path="/"
      />

      {/* ------------------------------- Hero ------------------------------- */}
      <section className="relative overflow-hidden bg-forest">
        <img
          src={home.heroImage}
          alt="Stacks of timber and plywood boards in a large warehouse"
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 md:pt-20 lg:pb-32">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#a7f0c840] bg-forest-badge px-4 py-1.5 text-[13px] font-bold text-[#a7f0c8]">
                <MapPin className="size-3.5" /> {home.heroBadge} · Supplying
                worldwide
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {home.heroTitle}
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 text-lg font-medium text-[#dce8e1] sm:text-xl">
                {home.heroCategories}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D6E3DC] sm:text-lg">
                {home.heroDescription}
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className={buttonVariants({
                    size: "lg",
                    className: "bg-gold text-forest hover:bg-gold-soft",
                  })}
                  data-testid="hero-explore-products"
                >
                  <LayoutGrid className="size-4" /> Explore Products
                </Link>
                <WhatsAppButton
                  size="lg"
                  appearance="outline"
                  className="border-white/40 bg-white/10 text-white hover:bg-white/20"
                  testId="hero-whatsapp-cta"
                >
                  Contact Us on WhatsApp
                </WhatsAppButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------- Showroom card + stats strip -------------------- */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="-mt-16 lg:-mt-24">
            <div className="overflow-hidden rounded-3xl border-2 border-white/20 bg-[#2b1b12] shadow-[0_14px_30px_rgba(0,0,0,0.3)]">
              <img
                src={home.showroomImage}
                alt="Boards and planks stacked in the Dupal Wood Suppliers warehouse"
                loading="lazy"
                className="aspect-[21/9] w-full object-cover"
              />
              <div className="rack-strip px-6 py-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/40 bg-forest/85 px-5 py-4 backdrop-blur-sm">
                  <p className="text-sm font-medium text-[#f3efe6]">
                    <strong className="block font-heading text-base font-semibold text-gold">
                      Wholesale &amp; retail
                    </strong>
                    Prices are per piece. Confirm stock, finishes and delivery
                    with our team.
                  </p>
                  <span className="rounded border-l-4 border-forest bg-white px-3 py-1.5 font-mono text-xs font-bold text-ink shadow">
                    UGX prices listed · USD &amp; AED approx.
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 py-12 md:grid-cols-4">
            {home.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.06}>
                <div className="rounded-xl border border-line bg-card p-5 text-center shadow-sm">
                  <p className="font-heading text-2xl font-semibold text-forest md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-soft">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------- Product categories ------------------------ */}
      <section className="paper-texture">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading
            overline="What we supply"
            title="Featured product categories"
            text="The everyday boards that builders, carpenters and businesses order from us — in stock lines across four core categories."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, i) => (
              <Reveal key={cat.name} delay={i * 0.07}>
                <Link
                  to="/products"
                  data-testid={`home-category-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group relative block overflow-hidden rounded-xl border border-line bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-cream">
                    <img
                      src={
                        PRODUCTS.find((p) => p.category === cat.name)?.images[0]
                      }
                      alt={`${cat.name} boards supplied by Dupal Wood Suppliers`}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-forest">
                        {cat.name}
                      </h3>
                      <p className="text-xs font-medium text-ink-soft">
                        {cat.count} product lines
                      </p>
                    </div>
                    <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-forest transition-colors group-hover:bg-gold">
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Why choose us --------------------------- */}
      <section className="bg-forest py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            overline="Why choose us"
            title="A board supplier you can build on"
            tone="light"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.whyChooseUs.map((item, i) => {
              const Icon = WHY_ICONS[item.icon] ?? BadgeCheck;
              return (
                <Reveal key={item.title} delay={i * 0.07}>
                  <div className="h-full rounded-xl border border-line-dark bg-forest-deep/60 p-6">
                    <span className="flex size-11 items-center justify-center rounded-lg bg-gold/15 text-gold-soft">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B2C7BC]">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------ Featured products -------------------------- */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              overline="Popular right now"
              title="Featured boards"
              text="A few of the lines our customers order most. Tap any product for photographs, specifications and pricing."
            />
            <Link
              to="/products"
              className={buttonVariants({
                variant: "outline",
                size: "default",
              })}
              data-testid="home-view-all-products"
            >
              View the full catalogue <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.06}>
                <ProductCard product={product} onOpen={openProduct} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------- International supply ------------------------- */}
      <section className="bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src={home.international.image}
                alt="Shipping containers stacked at an export port"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-line object-cover shadow-md"
              />
              <div className="absolute -bottom-5 -right-3 hidden items-center gap-3 rounded-xl border border-gold/40 bg-forest px-5 py-3 text-white shadow-lg sm:flex">
                <Globe2 className="size-6 text-gold-soft" />
                <span className="text-sm font-semibold">
                  Based in Uganda
                  <span className="block text-xs font-normal text-[#B2C7BC]">
                    Supplying locally &amp; internationally
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              overline="International supply"
              title={home.international.title}
              text={home.international.text}
            />
            <ul className="mt-6 space-y-3">
              {home.international.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                >
                  <BadgeCheck className="mt-0.5 size-4.5 shrink-0 text-forest-badge" />
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shipping"
                className={buttonVariants({ size: "default" })}
                data-testid="home-shipping-link"
              >
                Shipping &amp; Export Details <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------- About teaser --------------------------- */}
      <section className="paper-texture">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <SectionHeading
              overline={`About ${brand.name}`}
              title="Wood suppliers from the heart of Kampala"
              text={`${brand.legalName} is a wood and board supply company based in Bwaise, Kampala — serving carpenters, furniture makers, construction sites and businesses across Uganda and beyond.`}
            />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
              Our range covers the boards builders reach for every day: ordinary
              plywood from 3mm to 24mm, moisture-resistant marine boards,
              solid-core block boards and decorative boards in 24 finishes —
              plus doors, windows, timber, MDF and furniture supply lines.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/about"
                className={buttonVariants({ variant: "outline" })}
                data-testid="home-about-link"
              >
                More about us
              </Link>
              <Link
                to="/price-list"
                className={buttonVariants({ variant: "ghost" })}
                data-testid="home-price-list-link"
              >
                <ReceiptText className="size-4" /> Official price list
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <img
              src={SITE.about.mainImage}
              alt="Craftsman joining precision wood boards in a workshop"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl border border-line object-cover shadow-md"
            />
          </Reveal>
        </div>
      </section>

      {/* --------------------------- Quality section -------------------------- */}
      <section className="bg-forest-deep py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              overline="Quality & reliability"
              title={home.quality.title}
              text={home.quality.text}
              tone="light"
            />
            <div className="mt-8 space-y-4">
              {home.quality.points.map((point, i) => (
                <Reveal key={point.title} delay={i * 0.06}>
                  <div className="flex gap-4 rounded-xl border border-line-dark bg-forest p-5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold font-heading text-sm font-bold text-forest">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#B2C7BC]">
                        {point.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <img
              src={home.quality.image}
              alt="Woodworker marking exact measurements on a timber plank"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl border border-line-dark object-cover shadow-lg"
            />
          </Reveal>
        </div>
      </section>

      {/* --------------------------- Finish range ----------------------------- */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading
            overline="Decorative finish colour range"
            title="Pick a finish — we'll attach it to your order"
            text="Tap any swatch to select a decorative finish. Your chosen finish is remembered and added to product enquiries as you browse."
          />
          <div className="mt-8">
            <FinishSwatches />
          </div>
        </div>
      </section>

      {/* ------------------------------- CTA ---------------------------------- */}
      <section className="bg-gold">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-forest">
              {home.cta.ctaTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-forest/80">
              {home.cta.ctaText}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton
                appearance="wa"
                size="lg"
                testId="home-cta-whatsapp"
              >
                Message us on WhatsApp
              </WhatsAppButton>
              <Link
                to="/contact"
                className={buttonVariants({ variant: "outline", size: "lg" })}
                data-testid="home-cta-contact"
              >
                Contact page
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ProductModal
        product={activeProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </>
  );
}
