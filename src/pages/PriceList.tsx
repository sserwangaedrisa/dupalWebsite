import { useMemo, useState } from "react";
import { CalendarDays, Eye, Printer, Search } from "lucide-react";
import type { Product } from "../types";
import {
  formatUgx,
  getCategories,
  PRODUCTS,
  SITE,
  sortProducts,
  waLink,
  GENERAL_ENQUIRY_MESSAGE,
} from "../lib/site";
import { useCurrency } from "../lib/currency";
import { PageMeta } from "../components/shared/PageMeta";
import { ProductModal } from "../components/products/ProductModal";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { WhatsAppButton } from "../components/shared/WhatsAppButton";
import { cn } from "../lib/utils";

/**
 * Official price list — generated from the SAME product records as the
 * marketplace, grouped by category, printable / save-as-PDF.
 */
export default function PriceList() {
  const { currency, format } = useCurrency();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { contact, priceList } = SITE;

  const categories = getCategories();

  const grouped = useMemo(() => {
    const term = query.trim().toLowerCase();
    return categories
      .filter((cat) => category === "all" || cat.name === category)
      .map((cat) => ({
        name: cat.name,
        products: sortProducts(
          PRODUCTS.filter(
            (p) =>
              p.category === cat.name &&
              (!term ||
                p.name.toLowerCase().includes(term) ||
                p.description.toLowerCase().includes(term) ||
                (p.thickness ?? "").toLowerCase().includes(term)),
          ),
        ),
      }))
      .filter((group) => group.products.length > 0);
  }, [categories, category, query]);

  const openProduct = (product: Product) => {
    setActiveProduct(product);
    setModalOpen(true);
  };

  const updatedLabel = priceList.lastUpdated
    ? new Date(`${priceList.lastUpdated}T00:00:00Z`).toLocaleDateString(
        "en-GB",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        },
      )
    : null;

  return (
    <>
      <PageMeta
        title="Official Price List"
        description={`Official ${SITE.brand.legalName} price list — plywood, marine boards, block boards and decorative boards with UGX prices, updated ${priceList.lastUpdated}. Print or save as PDF.`}
        path="/price-list"
      />

      {/* Print-only letterhead */}
      <div className="print-only p-6 text-ink">
        <h1 className="font-heading text-2xl font-bold">
          {SITE.brand.legalName}
        </h1>
        <p className="text-sm">
          {contact.addressLine} · Calls: {contact.phoneDisplay} · WhatsApp:{" "}
          {contact.whatsappPrimaryDisplay} · {contact.email}
        </p>
        <h2 className="mt-3 text-lg font-semibold">{priceList.title}</h2>
        {updatedLabel ? (
          <p className="text-xs">Last updated: {updatedLabel}</p>
        ) : null}
      </div>

      <section className="bg-forest text-white no-print">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-soft">
                {SITE.brand.name}
              </p>
              <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                {priceList.title}
              </h1>
              {updatedLabel ? (
                <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold">
                  <CalendarDays className="size-3.5" /> Last updated:{" "}
                  {updatedLabel}
                </p>
              ) : null}
            </div>
            <div
              className="flex flex-wrap items-center gap-2"
              data-testid="price-list-actions"
            >
              <Button
                variant="outline"
                className="border-white/40 bg-white/10 text-white hover:bg-white/20"
                onClick={() => window.print()}
                data-testid="price-list-print-button"
              >
                <Printer className="size-4" /> Print / Save PDF
              </Button>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#dce8e1]">
            {priceList.intro}
          </p>
        </div>
      </section>

      <section className="paper-texture">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          {/* Notice */}
          <div className="rounded-lg border border-[#efdcae] bg-[#fff8e9] px-4 py-3 text-sm leading-relaxed text-[#6b5310] no-print">
            {priceList.orderNote}
          </div>

          {/* Tools */}
          <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between no-print">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the price list…"
                aria-label="Search price list"
                data-testid="price-list-search-input"
                className="border-line bg-white pl-9"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                aria-pressed={category === "all"}
                data-testid="price-list-filter-all"
                onClick={() => setCategory("all")}
                className={cn(
                  "rounded-full bg-white",
                  category === "all" &&
                    "border-forest bg-forest text-white hover:bg-forest hover:text-white",
                )}
              >
                All categories
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat.name}
                  variant="outline"
                  size="sm"
                  aria-pressed={category === cat.name}
                  data-testid={`price-list-filter-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setCategory(cat.name)}
                  className={cn(
                    "rounded-full bg-white",
                    category === cat.name &&
                      "border-forest bg-forest text-white hover:bg-forest hover:text-white",
                  )}
                >
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Desktop tables per category */}
          <div className="mt-8 space-y-10">
            {grouped.map((group) => (
              <div key={group.name} className="print-area">
                <h2 className="font-heading text-xl font-semibold text-forest">
                  {group.name}
                </h2>
                <div className="mt-3 hidden overflow-hidden rounded-xl border border-line bg-card shadow-sm md:block">
                  <Table data-testid="price-list-table">
                    <TableHeader>
                      <TableRow className="bg-secondary hover:bg-secondary">
                        <TableHead className="text-secondary-foreground">
                          Product
                        </TableHead>
                        <TableHead className="text-secondary-foreground">
                          Thickness
                        </TableHead>
                        <TableHead className="text-secondary-foreground">
                          Dimensions
                        </TableHead>
                        <TableHead className="text-secondary-foreground">
                          Specification
                        </TableHead>
                        <TableHead className="text-right text-secondary-foreground">
                          Price ({currency.code})
                        </TableHead>
                        <TableHead
                          className="w-20 text-secondary-foreground"
                          aria-label="Details"
                        />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {group.products.map((product) => (
                        <TableRow
                          key={product.id}
                          data-testid={`price-row-${product.id}`}
                        >
                          <TableCell className="font-medium text-ink">
                            {product.name}
                            <span className="block text-xs font-normal text-ink-soft">
                              {product.availability}
                            </span>
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {product.thickness || "—"}
                          </TableCell>
                          <TableCell className="text-sm">
                            {product.dimensions?.[0] ?? "—"}
                          </TableCell>
                          <TableCell className="max-w-52 text-sm text-ink-soft">
                            {Object.values(product.specifications ?? {})[0] ??
                              product.category}
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm font-semibold text-forest">
                            {product.price == null ? (
                              <span className="rounded bg-accent px-2 py-0.5 text-xs font-semibold text-gold-dark">
                                Request a Quote
                              </span>
                            ) : (
                              <>
                                {format(product.price)}
                                {currency.code !== "UGX" ? (
                                  <span className="block text-[10px] font-normal text-ink-soft">
                                    {formatUgx(product.price)}
                                  </span>
                                ) : null}
                              </>
                            )}
                            <span className="block text-[10px] font-normal text-ink-soft">
                              {product.priceUnit}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              aria-label={`View ${product.name} details`}
                              data-testid={`price-row-details-${product.id}`}
                              onClick={() => openProduct(product)}
                            >
                              <Eye className="size-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Mobile product rows */}
                <div className="mt-3 space-y-3 md:hidden">
                  {group.products.map((product) => (
                    <div
                      key={product.id}
                      className="rounded-xl border border-line bg-card p-4 shadow-sm"
                      data-testid={`price-row-mobile-${product.id}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-heading text-base font-semibold text-ink">
                            {product.name}
                          </p>
                          <p className="text-xs font-medium text-ink-soft">
                            {product.availability} · {product.thickness}
                          </p>
                        </div>
                        <div className="text-right font-mono text-sm font-semibold text-forest">
                          {product.price == null ? (
                            <span className="rounded bg-accent px-2 py-0.5 text-xs font-semibold text-gold-dark">
                              Request a Quote
                            </span>
                          ) : (
                            format(product.price)
                          )}
                        </div>
                      </div>
                      <dl className="mt-3 space-y-1 text-xs text-ink-soft">
                        <div className="flex justify-between gap-3">
                          <dt>Dimensions</dt>
                          <dd className="text-right">
                            {product.dimensions?.[0] ?? "—"}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt>Specification</dt>
                          <dd className="text-right">
                            {Object.values(product.specifications ?? {})[0] ??
                              product.category}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt>Unit</dt>
                          <dd className="text-right">{product.priceUnit}</dd>
                        </div>
                      </dl>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-3 w-full"
                        onClick={() => openProduct(product)}
                        data-testid={`price-row-details-mobile-${product.id}`}
                      >
                        <Eye className="size-4" /> View product details
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Closing note */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-line bg-card p-6 shadow-sm no-print md:flex-row md:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-ink-soft">
              Prices in{" "}
              {currency.code === "UGX"
                ? "Ugandan Shillings (UGX)"
                : `${currency.code} are approximate conversions at an indicative rate`}
              . The final quotation is always confirmed by our team. Ask us for
              the latest price list any time.
            </p>
            <WhatsAppButton appearance="wa" testId="price-list-whatsapp-cta">
              Request the latest price list
            </WhatsAppButton>
          </div>

          <p className="mt-6 text-xs text-ink-soft no-print">
            Prefer to talk? Call {contact.phoneDisplay} or{" "}
            <a
              className="font-semibold text-forest-badge underline"
              href={waLink(
                contact.whatsappPrimaryDigits,
                GENERAL_ENQUIRY_MESSAGE,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              message us on WhatsApp
            </a>
            .
          </p>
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
