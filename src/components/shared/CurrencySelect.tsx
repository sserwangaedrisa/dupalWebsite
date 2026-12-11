import { useCurrency } from "../../lib/currency";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { cn } from "../../lib/utils";

interface CurrencySelectProps {
  /** "dark" for use on forest-green surfaces, "light" on paper. */
  tone?: "dark" | "light";
  className?: string;
}

/** UGX / USD / AED display switcher — shared by the navbar, price list and mobile drawer. */
export function CurrencySelect({
  tone = "dark",
  className,
}: CurrencySelectProps) {
  const { currency, currencies, setCurrencyCode } = useCurrency();
  return (
    <Select
      value={currency.code}
      onValueChange={(value: string) => setCurrencyCode(value)}
    >
      <SelectTrigger
        size="sm"
        data-testid="currency-select"
        aria-label="Display currency"
        className={cn(
          "gap-1.5 text-xs font-semibold",
          tone === "dark"
            ? "border-white/25 bg-white/10 text-white hover:bg-white/15"
            : "border-line bg-white text-ink",
          className,
        )}
      >
        <SelectValue>{(v) => String(v)}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {currencies.map((c) => (
          <SelectItem key={c.code} value={c.code}>
            {c.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
