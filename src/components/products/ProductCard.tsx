import { useState } from "react";
import { productEnquiryLink } from "./../../lib/site";
import type { Product } from "./../../types";
import { useCurrency } from "./../../lib/currency";
import { WhatsAppIcon } from "./../shared/WhatsAppIcon";
import { Badge } from "./../ui/badge";
import { cn } from "./../../lib/utils";

interface ProductCardProps {
  product: Product;
  onOpen: (product: Product) => void;
}

function availabilityTone(availability: string): string {
  const value = availability.toLowerCase();
  if (value.includes("stock"))
    return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (value.includes("request"))
    return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-stone-100 text-stone-700 border-stone-200";
}

/** Marketplace product card — opens the detail modal on click/Enter. */
export function ProductCard({ product, onOpen }: ProductCardProps) {
  const { format } = useCurrency();
  const [imageBroken, setImageBroken] = useState(false);
  const cover = product.images[0];

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`View details for ${product.name}`}
      data-testid={`product-card-${product.id}`}
      onClick={() => onOpen(product)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(product);
        }
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-line bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-[0_12px_28px_-6px_rgba(18,58,43,0.18)] focus-visible:outline-2 focus-visible:outline-forest"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        {cover && !imageBroken ? (
          <img
            src={cover}
            alt={`Reference photograph of ${product.name}`}
            loading="lazy"
            width={600}
            height={450}
            onError={() => setImageBroken(true)}
            className="size-full bg-white object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-cream">
            <span className="font-mono text-sm font-semibold tracking-widest text-ink-soft">
              {product.name.toUpperCase()}
            </span>
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          <Badge className="border-none bg-forest-badge text-white">
            {product.category}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold leading-snug text-ink">
            {product.name}
          </h3>
          <span
            className={cn(
              "shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold",
              availabilityTone(product.availability),
            )}
          >
            {product.availability}
          </span>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {product.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <div
              data-testid={`product-price-${product.id}`}
              className="font-mono text-base font-semibold text-forest"
            >
              {product.price == null ? (
                <span className="rounded bg-accent px-2 py-0.5 text-sm font-semibold text-gold-dark">
                  Request a Quote
                </span>
              ) : (
                <>
                  {format(product.price)}
                  <span className="ml-1 text-xs font-normal text-ink-soft">
                    {product.priceUnit}
                  </span>
                </>
              )}
            </div>
            {product.thickness ? (
              <div className="mt-1 text-xs font-medium text-ink-soft">
                Thickness {product.thickness}
              </div>
            ) : null}
          </div>
          <div className="flex items-center gap-1.5">
            {/* <a
              href={waLink(
                SITE.contact.whatsappPrimaryDigits,
                `Hello, I am interested in ${product.name}. Please share more information about its availability, specifications and shipping options.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              data-testid={`product-card-whatsapp-${product.id}`}
              className="flex size-9 items-center justify-center rounded-full border border-line bg-secondary text-forest-badge transition-colors hover:bg-wa hover:text-white"
            >
              <WhatsAppIcon className="size-4" />
            </a> */}
            <a
              href={productEnquiryLink(product)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              data-testid={`product-card-whatsapp-${product.id}`}
              className="flex size-9 items-center justify-center rounded-full border border-line bg-secondary text-forest-badge transition-colors hover:bg-wa hover:text-white"
            >
              <WhatsAppIcon className="size-4" />
            </a>
            <span className="flex size-9 items-center justify-center rounded-full bg-forest text-xs font-bold text-white transition-colors group-hover:bg-gold group-hover:text-forest">
              →
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
