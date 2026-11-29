// ─── Commodities — real data via Cloudflare Worker /yf-proxy ────────────────
// Vite's dev proxy handles the same path locally; production routes through
// the Cloudflare Worker, which tries Yahoo query1/query2 with bounded paths.
// GoldPrice.dev supplies an independent, clearly attributed spot fallback for metals.

export interface CommodityQuote {
  /** NV-internal symbol (e.g. "XAU", "WTI") */
  symbol: string;
  price: number;
  /** USD unless stated otherwise */
  currency: string;
  /** Human-readable unit e.g. "USD/troy oz", "USD/bbl", "USX/bu" */
  unit: string;
  /** % change vs previous close; null if unavailable */
  changePercent: number | null;
  prevClose: number | null;
  volume?: number;
  /** Exchange name from Yahoo */
  exchange?: string;
  /** ms timestamp of data */
  dataTimestamp: number;
  /** true = quote returned by a provider; delayed/stale status is separate */
  isLive: boolean;
  /** Provider's published delay, in minutes, when known */
  delayedMinutes?: number;
  /** 5-day daily close prices for mini-chart — empty if unavailable */
  spark: number[];
}

// ─── Yahoo Finance symbol mapping ─────────────────────────────────────────────
// NV symbol → { yahooSymbol, unit }
const YF_MAP: Record<string, { yfSym: string; unit: string; currency: string }> = {
  // Metals via Yahoo futures, with GoldPrice.dev spot fallback.
  XAU:   { yfSym: 'GC=F',      unit: 'USD/troy oz',   currency: 'USD' },
  XAG:   { yfSym: 'SI=F',      unit: 'USD/troy oz',   currency: 'USD' },
  XPT:   { yfSym: 'PL=F',      unit: 'USD/troy oz',   currency: 'USD' },
  XPD:   { yfSym: 'PA=F',      unit: 'USD/troy oz',   currency: 'USD' },
  // Energy
  WTI:   { yfSym: 'CL=F',      unit: 'USD/bbl',       currency: 'USD' },
  BRENT: { yfSym: 'BZ=F',      unit: 'USD/bbl',       currency: 'USD' },
  NG:    { yfSym: 'NG=F',      unit: 'USD/MMBtu',     currency: 'USD' },
  // Base metals — internal symbol is 'HG' (matches marketData.ts BASE_ASSETS)
  HG:    { yfSym: 'HG=F',      unit: 'USD/lb',        currency: 'USD' },
  // Agricultural — note YF returns these in USX (US cents); we convert to USD
  ZC:    { yfSym: 'ZC=F',      unit: 'USD/bu',        currency: 'USD' },
  ZW:    { yfSym: 'ZW=F',      unit: 'USD/bu',        currency: 'USD' },
  ZS:    { yfSym: 'ZS=F',      unit: 'USD/bu',        currency: 'USD' },
};

// Symbols whose YF price is in USX (US cents) and must be divided by 100
const USX_SYMBOLS = new Set(['ZC', 'ZW', 'ZS']);

// GoldPrice.dev provides a licensed, 15-minute-delayed public fallback for XAU,
// XAG, HG, XPT and XPD. Its free commercial tier requires visible attribution.
const GOLDPRICE_SYMBOLS: Record<string, string> = {
  XAU: "XAU-USD-SPOT",
  XAG: "XAG-USD-SPOT",
  HG: "HG-USD-SPOT",
  XPT: "XPT-USD-SPOT",
  XPD: "XPD-USD-SPOT",
};

interface GoldPriceSpotRow {
  symbol: string;
  price?: string;
  quote_currency: string;
  unit: string;
  contract_type: string;
  is_stale: boolean;
  computed_at?: string;
}
interface GoldPriceResponse {
  symbols?: GoldPriceSpotRow[];
  delayed_minutes?: number;
}

let goldPriceCache: { quotes: Map<string, CommodityQuote>; fetchedAt: number } | null = null;
const GOLDPRICE_CACHE_MS = 10 * 60 * 1000;

function getStaleGoldPriceCache(): Map<string, CommodityQuote> {
  const stale = new Map<string, CommodityQuote>();
  for (const [symbol, quote] of goldPriceCache?.quotes ?? []) {
    stale.set(symbol, { ...quote, isLive: false });
  }
  return stale;
}

async function fetchGoldPriceMetals(): Promise<Map<string, CommodityQuote>> {
  if (goldPriceCache && Date.now() - goldPriceCache.fetchedAt < GOLDPRICE_CACHE_MS) {
    return goldPriceCache.quotes;
  }
  const map = new Map<string, CommodityQuote>();
  try {
    const response = await fetch("/api/goldprice-metals", {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) return getStaleGoldPriceCache();
    const payload = await response.json() as GoldPriceResponse;
    for (const row of payload.symbols ?? []) {
      const nvSymbol = Object.keys(GOLDPRICE_SYMBOLS).find(key => GOLDPRICE_SYMBOLS[key] === row.symbol);
      const price = Number(row.price);
      if (!nvSymbol || !Number.isFinite(price) || price <= 0) continue;
      const timestamp = row.computed_at ? Date.parse(row.computed_at) : NaN;
      map.set(nvSymbol, {
        symbol: nvSymbol,
        price,
        currency: row.quote_currency || "USD",
        unit: nvSymbol === "HG" ? "USD/lb · spot" : "USD/troy oz · spot",
        changePercent: null,
        prevClose: null,
        exchange: `GoldPrice.dev · spot · ${payload.delayed_minutes ?? 15}m delay`,
        dataTimestamp: Number.isFinite(timestamp) ? timestamp : Date.now(),
        isLive: !row.is_stale,
        delayedMinutes: payload.delayed_minutes ?? 15,
        spark: [],
      });
    }
    if (map.size === 0) return getStaleGoldPriceCache();
    for (const [symbol, quote] of goldPriceCache?.quotes ?? []) {
      if (!map.has(symbol)) map.set(symbol, { ...quote, isLive: false });
    }
    goldPriceCache = { quotes: map, fetchedAt: Date.now() };
  } catch {
    // Preserve last-known prices, but never keep them marked as live after an outage.
    return getStaleGoldPriceCache();
  }
  return map;
}

// ─── Yahoo Finance fetch ───────────────────────────────────────────────────────

interface YFChartResult {
  chart: {
    result: Array<{
      meta: {
        symbol: string;
        regularMarketPrice: number;
        chartPreviousClose: number;
        currency: string;
        exchangeName: string;
        regularMarketVolume?: number;
        regularMarketTime?: number;
      };
      indicators: {
        quote: Array<{ close: (number | null)[] }>;
      };
    }> | null;
    error?: { code: string; description: string } | null;
  };
}

async function fetchYFQuote(
  nvSym: string,
  yfSym: string,
  unit: string,
): Promise<CommodityQuote | null> {
  const encoded = encodeURIComponent(yfSym);
  const url = `/yf-proxy/v8/finance/chart/${encoded}?interval=1d&range=5d`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) return null;
    const json = (await res.json()) as YFChartResult;
    const result = json?.chart?.result?.[0];
    if (!result) return null;
    const meta = result.meta;
    const rawPrice = meta.regularMarketPrice;
    const prevClose = meta.chartPreviousClose;
    // Convert USX → USD for agricultural contracts
    const divisor = USX_SYMBOLS.has(nvSym) ? 100 : 1;
    const price = rawPrice / divisor;
    const prev = prevClose / divisor;
    const changePercent = prev > 0 ? ((price - prev) / prev) * 100 : null;
    // Extract 5-day daily close prices for mini-chart
    const rawCloses = result.indicators?.quote?.[0]?.close ?? [];
    const spark = rawCloses
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
      .map(v => v / divisor)
      .slice(-24);
    return {
      symbol: nvSym,
      price,
      currency: divisor === 100 ? 'USD' : (meta.currency ?? 'USD'),
      unit,
      changePercent,
      prevClose: prev,
      volume: meta.regularMarketVolume,
      exchange: meta.exchangeName,
      dataTimestamp: (meta.regularMarketTime ?? 0) * 1000 || Date.now(),
      isLive: typeof meta.regularMarketTime === 'number' && Date.now() - meta.regularMarketTime * 1000 < 72 * 60 * 60 * 1000,
      spark,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Fetch real commodity prices for the given NV-internal symbols.
 * Returns a Map of symbol → CommodityQuote.
 * Symbols not in YF_MAP or whose fetch fails are absent from the map.
 */
export async function fetchCommodityPrices(
  symbols: string[],
): Promise<Map<string, CommodityQuote>> {
  const map = new Map<string, CommodityQuote>();
  if (symbols.length === 0) return map;

  // Yahoo futures remain primary. GoldPrice.dev is a separate, clearly labelled
  // spot fallback for the five supported metals when the Yahoo route is unavailable.
  const tasks = symbols
    .filter(symbol => symbol in YF_MAP)
    .map(async symbol => {
      const { yfSym, unit } = YF_MAP[symbol];
      const quote = await fetchYFQuote(symbol, yfSym, unit);
      if (quote) map.set(symbol, quote);
    });

  await Promise.allSettled(tasks);
  const missingMetals = symbols.filter(symbol => symbol in GOLDPRICE_SYMBOLS && !map.get(symbol)?.isLive);
  if (missingMetals.length > 0) {
    const fallback = await fetchGoldPriceMetals();
    for (const symbol of missingMetals) {
      const quote = fallback.get(symbol);
      const current = map.get(symbol);
      if (quote && (!current || !current.isLive || (quote.isLive && quote.dataTimestamp > current.dataTimestamp))) {
        map.set(symbol, quote);
      }
    }
  }
  return map;
}
