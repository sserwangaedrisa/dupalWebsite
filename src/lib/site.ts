import type {
  CurrencyDef,
  FaqItem,
  Finish,
  Product,
  SiteConfig,
} from "../types";

import finishesData from "../content/finishes.json";
import faqData from "../content/faq.json";
import productsData from "../content/products.json";
import siteData from "../content/site.json";

/**
 * Single source of truth. These JSON files are exactly what the Decap CMS
 * (public/admin) commits to Git — the marketplace, price list, homepage and
 * FAQ all read from them, so a price changed once is updated everywhere.
 */
export const SITE = siteData as unknown as SiteConfig;
export const PRODUCTS = (productsData.products as unknown as Product[]) ?? [];
export const FINISHES = (finishesData.finishes as unknown as Finish[]) ?? [];
export const FAQS = (faqData.faqs as unknown as FaqItem[]) ?? [];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function productSlug(product: Pick<Product, "slug" | "name">): string {
  return product.slug ? slugify(product.slug) : slugify(product.name);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => productSlug(p) === slug);
}

export function sortProducts(products: Product[]): Product[] {
  return [...products].sort(
    (a, b) => a.order - b.order || a.name.localeCompare(b.name),
  );
}

export interface CategorySummary {
  name: string;
  count: number;
}

export function getCategories(): CategorySummary[] {
  const map = new Map<string, number>();
  for (const product of PRODUCTS) {
    map.set(product.category, (map.get(product.category) ?? 0) + 1);
  }
  return [...map.entries()].map(([name, count]) => ({ name, count }));
}

export function categoryImage(category: string): string | undefined {
  return PRODUCTS.find((p) => p.category === category)?.images[0];
}

/* ------------------------------- Currency ------------------------- */

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export function formatUgx(ugx: number): string {
  return `UGX ${numberFormat.format(ugx)}`;
}

/** Formats a UGX price in the selected display currency. Non-UGX values are approximate. */
export function formatPrice(ugx: number | null, currency: CurrencyDef): string {
  if (ugx == null) return "Request a Quote";
  if (currency.code === "UGX" || currency.ugxPerUnit <= 0)
    return formatUgx(ugx);
  const converted = ugx / currency.ugxPerUnit;
  const symbol = currency.code === "USD" ? "$" : `${currency.code} `;
  return `≈ ${symbol}${numberFormat.format(converted)}`;
}

/* ------------------------------- WhatsApp ------------------------- */

export function waLink(digits: string, message: string): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Opens a WhatsApp chat in a new tab (or the WhatsApp app on mobile). */
export function openWhatsApp(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}

export const GENERAL_ENQUIRY_MESSAGE =
  "Hello Dupal Wood Suppliers, I would like to request a quote.";

/**
 * Product enquiry — pre-filled per the client's requirement:
 * "Hello, I am interested in [Product Name]. Please share more information
 * about its availability, specifications and shipping options."
 */
export function productEnquiryMessage(
  product: Product,
  finishName?: string | null,
): string {
  let message =
    `Hello, I am interested in ${product.name}` +
    (product.thickness ? ` (${product.thickness})` : "") +
    ". Please share more information about its availability, specifications and shipping options.";
  if (finishName) {
    message += ` Preferred finish: ${finishName}.`;
  }
  return message;
}

export function productEnquiryLink(
  product: Product,
  finishName?: string | null,
): string {
  return waLink(
    SITE.contact.whatsappPrimaryDigits,
    productEnquiryMessage(product, finishName),
  );
}
