import { Check, X } from "lucide-react";
import { FINISHES, SITE, waLink } from "../../lib/site";
import { useFinish } from "../../lib/finish";
import { WhatsAppIcon } from "../shared/WhatsAppIcon";
import { cn } from "../../lib/utils";

/**
 * The decorative finish colour range — a preserved interaction from the
 * client's original pages: tap a swatch to attach that finish to your
 * WhatsApp enquiries.
 */
export function FinishSwatches() {
  const { finish, toggleFinish } = useFinish();

  const families = [...new Set(FINISHES.map((f) => f.family))];

  return (
    <div data-testid="finish-swatches">
      <div className="flex flex-col gap-4">
        {families.map((family) => (
          <div key={family}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-ink-soft">
              {family}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {FINISHES.filter((f) => f.family === family).map((f) => {
                const active = finish?.name === f.name;
                return (
                  <button
                    key={f.name}
                    type="button"
                    title={f.name}
                    aria-label={`Select ${f.name} finish`}
                    aria-pressed={active}
                    data-testid={`finish-swatch-${f.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    onClick={() => toggleFinish(f)}
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg border border-line shadow-sm transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-forest",
                      active &&
                        "scale-110 ring-2 ring-forest ring-offset-2 ring-offset-paper",
                    )}
                    style={{ backgroundColor: f.hex }}
                  >
                    {active ? (
                      <Check
                        className={cn(
                          "size-4",
                          [
                            "#f5f0dc",
                            "#ffffff",
                            "#e0be8b",
                            "#d8c3a5",
                            "#cbd5e1",
                          ].includes(f.hex.toLowerCase())
                            ? "text-forest"
                            : "text-white",
                        )}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-card px-4 py-3">
        <span
          className="text-sm font-medium text-ink"
          data-testid="selected-finish-label"
        >
          Selected finish:{" "}
          {finish ? (
            <strong className="font-semibold text-forest">{finish.name}</strong>
          ) : (
            <span className="text-ink-soft">None (tap a swatch above)</span>
          )}
        </span>
        {finish ? (
          <>
            <a
              href={waLink(
                SITE.contact.whatsappPrimaryDigits,
                `Hello Dupal Wood Suppliers, I would like to enquire about boards in the ${finish.name} decorative finish. Please confirm availability and matching products.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="finish-enquiry-button"
              className="inline-flex items-center gap-2 rounded-md bg-wa px-3 py-1.5 text-xs font-bold text-white transition hover:opacity-90"
            >
              <WhatsAppIcon className="size-3.5" /> Enquire about this finish
            </a>
            <button
              type="button"
              onClick={() => toggleFinish(finish)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink-soft hover:text-forest"
            >
              <X className="size-3.5" /> Clear
            </button>
          </>
        ) : null}
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        Actual finish and stock should be confirmed with our team before
        ordering.
      </p>
    </div>
  );
}
