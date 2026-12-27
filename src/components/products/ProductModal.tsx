import { useCallback, useEffect, useState } from "react";
import { SITE, productEnquiryMessage } from "./../../lib/site";
import { ChevronLeft, ChevronRight, Phone, TreePine } from "lucide-react";
import type { Product } from "./../../types";
import { useCurrency } from "./../../lib/currency";
import { WhatsAppButton } from "./../../components/shared/WhatsAppButton";
import { Badge } from "./../../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./../../components/ui/dialog";
import { cn } from "./../../lib/utils";

interface ProductModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * The elegant product-details modal: interactive multi-image gallery
 * (main image, thumbnails, prev/next, arrow keys), full specifications,
 * live currency display and a per-product WhatsApp enquiry.
 */
export function ProductModal({
  product,
  open,
  onOpenChange,
}: ProductModalProps) {
  const { currency, format } = useCurrency();
  const [index, setIndex] = useState(0);
  const [imageOpen, setImageOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Set<string>>(
    () => new Set(),
  );

  const images = product?.images ?? [];
  const count = images.length;
  const activeImage = images[index];

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count],
  );
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  useEffect(() => {
    if (!open || count < 2) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, count, prev, next]);

  if (!product) return null;

  const specEntries = Object.entries(product.specifications ?? {});

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setImageOpen(false);
        onOpenChange(next);
      }}
    >
      <DialogContent
        data-testid={`product-modal-${product.id}`}
        className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-4xl"
      >
        <div className="grid md:grid-cols-[1.05fr_1fr]">
          {/* ------------------------------ Gallery ------------------------------ */}
          <div className="flex flex-col bg-cream p-4 md:p-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white shadow-sm">
              {activeImage && !failedImages.has(activeImage) ? (
                <button
                  type="button"
                  onClick={() => setImageOpen(true)}
                  aria-label={`View photograph ${index + 1} of ${product.name} full screen`}
                  className="block size-full cursor-zoom-in border-0 bg-transparent p-0"
                >
                  <img
                    key={activeImage}
                    src={activeImage}
                    alt={`${product.name} — photograph ${index + 1} of ${count}`}
                    onError={() =>
                      setFailedImages((current) =>
                        new Set(current).add(activeImage),
                      )
                    }
                    className="size-full bg-white object-contain p-2"
                  />
                </button>
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-2 text-ink-soft">
                  <TreePine className="size-10" />
                  <span className="font-mono text-xs font-semibold tracking-widest">
                    {product.name.toUpperCase()}
                  </span>
                </div>
              )}

              {count > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous photograph"
                    data-testid="gallery-prev-button"
                    className="absolute left-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest/85 text-white shadow transition hover:bg-forest"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next photograph"
                    data-testid="gallery-next-button"
                    className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest/85 text-white shadow transition hover:bg-forest"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                  <div className="absolute bottom-2 right-2 rounded-full bg-forest/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                    {index + 1} / {count}
                  </div>
                </>
              ) : null}
            </div>

            {count > 1 ? (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => {
                  if (failedImages.has(img)) return null;
                  return (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show photograph ${i + 1}`}
                      aria-current={i === index}
                      data-testid={`gallery-thumbnail-${i}`}
                      className={cn(
                        "size-16 shrink-0 overflow-hidden rounded-md border-2 transition",
                        i === index
                          ? "border-gold ring-2 ring-gold/40"
                          : "border-transparent opacity-70 hover:opacity-100",
                      )}
                    >
                      <img
                        src={img}
                        alt=""
                        loading="lazy"
                        onError={() =>
                          setFailedImages((current) =>
                            new Set(current).add(img),
                          )
                        }
                        className="size-full bg-white object-contain p-1"
                      />
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* ------------------------------ Details ------------------------------ */}
          <div className="flex flex-col gap-4 p-5 md:p-6">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge className="border-none bg-forest-badge text-white">
                  {product.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={cn(
                    "bg-transparent",
                    product.availability.toLowerCase().includes("stock")
                      ? "border-emerald-300 text-emerald-700"
                      : "border-amber-300 text-amber-700",
                  )}
                >
                  {product.availability}
                </Badge>
              </div>
              <DialogTitle className="font-heading text-2xl font-semibold tracking-tight text-forest">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-2 text-sm leading-relaxed text-ink-soft">
                {product.description}
              </DialogDescription>
            </div>

            <div className="rounded-lg border border-line bg-paper p-4">
              {product.price == null ? (
                <div className="font-heading text-xl font-semibold text-gold-dark">
                  Request a Quote
                </div>
              ) : (
                <>
                  <div
                    data-testid="modal-price"
                    className="font-mono text-2xl font-semibold text-forest"
                  >
                    {format(product.price)}
                  </div>
                  <div className="mt-1 text-xs font-medium text-ink-soft">
                    {product.currency} {product.priceUnit}
                    {currency.code !== "UGX"
                      ? " · converted value is approximate"
                      : ""}
                  </div>
                </>
              )}
            </div>

            <dl className="grid gap-2 text-sm">
              {product.thickness ? (
                <div className="flex justify-between gap-4 border-b border-line pb-2">
                  <dt className="font-medium text-ink-soft">Thickness</dt>
                  <dd className="text-right font-medium text-ink">
                    {product.thickness}
                  </dd>
                </div>
              ) : null}
              {(product.dimensions ?? []).map((dim) => (
                <div
                  key={dim}
                  className="flex justify-between gap-4 border-b border-line pb-2"
                >
                  <dt className="font-medium text-ink-soft">Dimensions</dt>
                  <dd className="text-right font-medium text-ink">{dim}</dd>
                </div>
              ))}
              {specEntries.map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between gap-4 border-b border-line pb-2"
                >
                  <dt className="font-medium text-ink-soft">{key}</dt>
                  <dd className="text-right font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-col gap-2 pt-2">
              <WhatsAppButton
                appearance="wa"
                size="lg"
                message={productEnquiryMessage(product)}
                testId="modal-whatsapp-enquiry"
                className="w-full justify-center"
              >
                Enquire on WhatsApp
              </WhatsAppButton>{" "}
              <a
                href={`tel:${SITE.contact.phoneDigits}`}
                data-testid="modal-call-button"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-line bg-white px-4 text-sm font-semibold text-forest transition-colors hover:bg-secondary"
              >
                <Phone className="size-4" /> Call {SITE.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
      <Dialog open={imageOpen} onOpenChange={setImageOpen}>
        <DialogContent
          showCloseButton
          onClick={(event) => {
            if (event.target === event.currentTarget) setImageOpen(false);
          }}
          className="!top-0 !left-0 !translate-x-0 !translate-y-0 z-[60] flex h-dvh w-screen max-h-none max-w-none items-center justify-center rounded-none border-0 bg-black/95 p-4 sm:max-w-none"
        >
          <DialogTitle className="sr-only">
            Full-screen photograph of {product.name}
          </DialogTitle>
          {activeImage && !failedImages.has(activeImage) ? (
            <img
              src={activeImage}
              alt={`${product.name} — photograph ${index + 1} of ${count}`}
              className="max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] object-contain"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </Dialog>
  );
}
