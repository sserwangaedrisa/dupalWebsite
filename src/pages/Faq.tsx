import { useMemo, useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { FAQS, GENERAL_ENQUIRY_MESSAGE, SITE, waLink } from "../lib/site";
import { PageMeta } from "../components/shared/PageMeta";
import { cn } from "../lib/utils";

/** FAQ — accordion with category filter, answers editable in the CMS. */
export default function Faq() {
  const categories = useMemo(
    () => [...new Set(FAQS.map((f) => f.category))],
    [],
  );
  const [category, setCategory] = useState("all");
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const visible = FAQS.filter(
    (f) => category === "all" || f.category === category,
  );

  return (
    <>
      <PageMeta
        title="Frequently Asked Questions"
        description="Common questions about Dupal Wood Suppliers — board types, dimensions, bulk orders, international supply, the price list, shipping quotations and how to contact us."
        path="/faq"
      />

      <section className="bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-soft">
            FAQ
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#dce8e1]">
            Short answers to the questions our customers ask most. Anything else
            — just message us.
          </p>
        </div>
      </section>

      <section className="paper-texture">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter questions by category"
          >
            {["all", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                data-testid={`faq-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border border-line bg-white px-4 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-gold",
                  category === cat &&
                    "border-forest bg-forest text-white hover:bg-forest hover:text-white",
                )}
              >
                {cat === "all" ? "All questions" : cat}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            {visible.map((faq) => {
              const open = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-xl border border-line bg-card shadow-sm"
                  data-testid={`faq-accordion-item-${faq.id}`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    data-testid={`faq-toggle-${faq.id}`}
                    onClick={() => setOpenId(open ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-heading text-base font-semibold text-ink sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-forest-badge transition-transform duration-200",
                        open && "rotate-180",
                      )}
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      open
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-ink-soft">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-forest p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-xl font-semibold">
                Still have a question?
              </h2>
              <p className="mt-1 text-sm text-[#dce8e1]">
                Our team answers every enquiry personally — stock, finishes,
                pricing and delivery.
              </p>
            </div>
            <a
              href={waLink(
                SITE.contact.whatsappPrimaryDigits,
                GENERAL_ENQUIRY_MESSAGE,
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="faq-whatsapp-cta"
              className="inline-flex items-center gap-2 rounded-md bg-wa px-4 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="size-4" /> Ask us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
