import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

export type CurrencyCode = "USD" | "INR" | "EUR" | "GBP" | "AUD" | "CAD" | "SGD" | "AED" | "JPY";

interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  locale: string;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: "USD", symbol: "$",   rate: 1,     locale: "en-US", label: "US Dollar" },
  INR: { code: "INR", symbol: "₹",   rate: 83.5,  locale: "en-IN", label: "Indian Rupee" },
  EUR: { code: "EUR", symbol: "€",   rate: 0.92,  locale: "de-DE", label: "Euro" },
  GBP: { code: "GBP", symbol: "£",   rate: 0.79,  locale: "en-GB", label: "British Pound" },
  AUD: { code: "AUD", symbol: "A$",  rate: 1.54,  locale: "en-AU", label: "Australian Dollar" },
  CAD: { code: "CAD", symbol: "C$",  rate: 1.36,  locale: "en-CA", label: "Canadian Dollar" },
  SGD: { code: "SGD", symbol: "S$",  rate: 1.34,  locale: "en-SG", label: "Singapore Dollar" },
  AED: { code: "AED", symbol: "AED", rate: 3.67,  locale: "ar-AE", label: "UAE Dirham" },
  JPY: { code: "JPY", symbol: "¥",   rate: 149.5, locale: "ja-JP", label: "Japanese Yen" },
};

const LOCALE_CURRENCY: Record<string, CurrencyCode> = {
  "en-IN":"INR","hi":"INR","bn":"INR","en-GB":"GBP","en-AU":"AUD",
  "en-CA":"CAD","en-SG":"SGD","de":"EUR","fr":"EUR","es":"EUR","it":"EUR","nl":"EUR","ar":"AED","ja":"JPY",
};

function detectCurrency(): CurrencyCode {
  if (typeof navigator === "undefined") return "USD";
  const lang = navigator.language || "en-US";
  return LOCALE_CURRENCY[lang] || LOCALE_CURRENCY[lang.split("-")[0]] || (lang.includes("IN") ? "INR" : "USD");
}

interface CurrencyCtx {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  format: (usdPrice: number) => string;
  symbol: string;
  allCurrencies: CurrencyInfo[];
}

const CurrencyContext = createContext<CurrencyCtx>({
  currency: "USD",
  setCurrency: () => {},
  format: (p) => `$${p.toFixed(2)}`,
  symbol: "$",
  allCurrencies: Object.values(CURRENCIES),
});

const STORAGE_KEY = "ph_currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    if (typeof window === "undefined") return "USD";
    const saved = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
    if (saved && CURRENCIES[saved]) return saved;
    return detectCurrency();
  });

  useEffect(() => { localStorage.setItem(STORAGE_KEY, currency); }, [currency]);

  const setCurrency = useCallback((code: CurrencyCode) => setCurrencyState(code), []);
  const info = CURRENCIES[currency];

  const format = useCallback((usdPrice: number): string => {
    const converted = usdPrice * info.rate;
    if (currency === "JPY") return `${info.symbol}${Math.round(converted).toLocaleString()}`;
    if (currency === "AED") return `${info.symbol} ${converted.toFixed(2)}`;
    return `${info.symbol}${converted.toFixed(2)}`;
  }, [currency, info]);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format, symbol: info.symbol, allCurrencies: Object.values(CURRENCIES) }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() { return useContext(CurrencyContext); }
