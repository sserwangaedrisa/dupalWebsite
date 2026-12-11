import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { CurrencyDef } from "../types";
import { SITE, formatPrice } from "./site";

interface CurrencyContextValue {
  currency: CurrencyDef;
  currencies: CurrencyDef[];
  setCurrencyCode: (code: string) => void;
  /** Formats a UGX price for display ("UGX 60,000" / "≈ $16.22"). */
  format: (ugx: number | null) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

const STORAGE_KEY = "dupal_currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const currencies = SITE.currencies;
  const [code, setCode] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && currencies.some((c) => c.code === saved)) return saved;
    } catch {
      /* storage unavailable — fall back to default */
    }
    return currencies[0]?.code ?? "UGX";
  });

  const currency = currencies.find((c) => c.code === code) ?? currencies[0];

  const setCurrencyCode = useCallback((next: string) => {
    setCode(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      currencies,
      setCurrencyCode,
      format: (ugx: number | null) => formatPrice(ugx, currency),
    }),
    [currency, currencies, setCurrencyCode],
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx)
    throw new Error("useCurrency must be used inside <CurrencyProvider>");
  return ctx;
}
