import { useMemo, useState } from "react";
import { ArrowUpDown, PackageSearch, Search } from "lucide-react";
import type { Product } from "../types";
import { getCategories, PRODUCTS, SITE, sortProducts } from "../lib/site";
import { PageMeta } from "../components/shared/PageMeta";
import { FinishSwatches } from "../components/products/FinishSwatches";
import { ProductCard } from "../components/products/ProductCard";
import { ProductModal } from "../components/products/ProductModal";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { cn } from "../lib/utils";

type SortKey = "catalogue" | "price-asc" | "price-desc";

const SORT_LABELS: Record<SortKey, string> = {
  catalogue: "Catalogue order",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
};

/**
 * Products marketplace — the customer opens the page and immediately sees
 * products. Search + category filter + sort, instant detail modal.
 */
export default function Products() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortKey>("catalogue");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const categories = getCategories();

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const matchesTerm =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        (p.thickness ?? "").toLowerCase().includes(term);
      return matchesCategory && matchesTerm;
    });
    if (sort === "price-asc") {
      return [...list].sort(
        (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
      );
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return sortProducts(list);
  }, [query, category, sort]);

  const openProduct = (product: Product) => {
    setActiveProduct(product);
    setModalOpen(true);
  };

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setSort("catalogue");
  };

  return (
    <>
      <PageMeta
        title="Products Marketplace — Plywood, Marine, Block & Decorative Boards"
        description="Browse the full Dupal Wood Suppliers catalogue: plywood 3mm–24mm, marine boards, block boards and decorative boards with photos, specifications and UGX prices. Enquire on WhatsApp."
        path="/products"
      />

      {/* Compact heading — straight into products */}
      <section className="bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-soft">
            Products marketplace
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Our Product Catalogue
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#dce8e1]">
            Prices are per piece. Click any product for photographs,
            specifications and pricing — or enquire directly on WhatsApp.{" "}
            {SITE.priceList.orderNote}
          </p>
        </div>
      </section>

      <section className="paper-texture">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          {/* Tools */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search plywood, marine board, block board, mahogany…"
                aria-label="Search products"
                data-testid="product-search-input"
                className="border-line bg-white pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <ArrowUpDown
                className="size-4 text-ink-soft"
                aria-hidden="true"
              />
              <Select
                value={sort}
                onValueChange={(value: string) => setSort(value as SortKey)}
              >
                <SelectTrigger
                  size="sm"
                  aria-label="Sort products"
                  data-testid="product-sort-select"
                  className="border-line bg-white text-ink"
                >
                  <SelectValue>{(v) => SORT_LABELS[v as SortKey]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
                    <SelectItem key={key} value={key}>
                      {SORT_LABELS[key]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Category filter chips */}
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >
            <Button
              variant="outline"
              size="sm"
              data-testid="category-filter-all"
              aria-pressed={category === "all"}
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
                data-testid={`category-filter-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                aria-pressed={category === cat.name}
                onClick={() => setCategory(cat.name)}
                className={cn(
                  "rounded-full bg-white",
                  category === cat.name &&
                    "border-forest bg-forest text-white hover:bg-forest hover:text-white",
                )}
              >
                {cat.name}{" "}
                <span className="ml-1 text-xs opacity-70">{cat.count}</span>
              </Button>
            ))}
          </div>

          {/* Result count */}
          <p
            className="mt-6 text-sm font-medium text-ink-soft"
            data-testid="products-result-count"
          >
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
            {category !== "all" ? ` in ${category}` : ""}
            {query ? ` matching “${query}”` : ""}
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div
              className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              data-testid="products-grid"
            >
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={openProduct}
                />
              ))}
            </div>
          ) : (
            <div
              className="mt-4 flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-card px-6 py-16 text-center"
              data-testid="products-empty-state"
            >
              <PackageSearch className="size-12 text-ink-soft" />
              <p className="font-heading text-xl font-semibold text-forest">
                No matching products found
              </p>
              <p className="max-w-sm text-sm text-ink-soft">
                Try a different search term or category — or ask us directly on
                WhatsApp; our stock changes and we may have what you need.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                data-testid="products-clear-filters"
              >
                Clear search &amp; filters
              </Button>
            </div>
          )}

          {/* Decorative finish range (preserved interaction) */}
          <div className="mt-16 rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-forest">
              Decorative Finish Colour Range
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
              Tap any colour swatch to select it — the finish is added to your
              WhatsApp enquiries. Sample names transcribed from our colour
              chart; actual finish and stock should be confirmed before
              ordering.
            </p>
            <div className="mt-6">
              <FinishSwatches />
            </div>
          </div>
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
