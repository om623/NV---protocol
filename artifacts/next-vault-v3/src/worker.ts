import b3IndexProxy from "../../../api/b3-index-proxy.ts";
import b3OfficialIndex from "../../../api/b3-official-index.ts";
import fedBrief from "../../../api/fed-brief.ts";
import radarNews from "../../../api/radar-news.ts";
import radarSec from "../../../api/radar-sec.ts";
import techTrends from "../api/tech-trends.ts";
import nvAgentChat from "../api/nv-agent-chat.ts";
import nvAgentUnderstand from "../api/nv-agent-understand.ts";
import nvAgentLocalize from "../api/nv-agent-localize.ts";

type QueryValue = string | string[];
type LegacyRequest = {
  method?: string;
  url?: string;
  query: Record<string, QueryValue>;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
};
type LegacyResponse = {
  statusCode: number;
  status(code: number): LegacyResponse;
  setHeader(name: string, value: string | number | readonly string[]): void;
  json(body: unknown): void;
  send(body: unknown): void;
  end(body?: unknown): void;
};
type LegacyHandler = (req: LegacyRequest, res: LegacyResponse) => void | Promise<void>;

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  SEC_USER_AGENT?: string;
  TWELVE_DATA_API_KEY?: string;
  TWELVE_DATA_DISPLAY_LICENSE_CONFIRMED?: string;
  FINNHUB_API_KEY?: string;
  FINNHUB_DISPLAY_LICENSE_CONFIRMED?: string;
  ALPHA_VANTAGE_API_KEY?: string;
  ALPHA_VANTAGE_DISPLAY_LICENSE_CONFIRMED?: string;
  BRAPI_API_KEY?: string;
}

const postHandlers: Record<string, LegacyHandler> = {
  "/api/nv-agent-chat": nvAgentChat as unknown as LegacyHandler,
  "/api/nv-agent-understand": nvAgentUnderstand as unknown as LegacyHandler,
  "/api/nv-agent-localize": nvAgentLocalize as unknown as LegacyHandler,
};

const handlers: Record<string, LegacyHandler> = {
  "/api/b3-index-proxy": b3IndexProxy as unknown as LegacyHandler,
  "/api/b3-official-index": b3OfficialIndex as unknown as LegacyHandler,
  "/api/fed-brief": fedBrief as unknown as LegacyHandler,
  "/api/radar-news": radarNews as unknown as LegacyHandler,
  "/api/radar-sec": radarSec as unknown as LegacyHandler,
  "/api/tech-trends": techTrends as unknown as LegacyHandler,
};

function toQuery(searchParams: URLSearchParams): Record<string, QueryValue> {
  const query: Record<string, QueryValue> = {};
  for (const [key, value] of searchParams) {
    const previous = query[key];
    query[key] = previous === undefined
      ? value
      : Array.isArray(previous) ? [...previous, value] : [previous, value];
  }
  return query;
}

function rewriteLegacyPaths(url: URL): URL {
  const rewritten = new URL(url);
  const officialB3 = url.pathname.match(/^\/b3-official-index\/([^/]+)\/?$/);
  const dailyB3 = url.pathname.match(/^\/b3-index-proxy\/indices\/([^/]+)\/precos\/?$/);
  if (officialB3) {
    rewritten.pathname = "/api/b3-official-index";
    rewritten.searchParams.set("symbol", decodeURIComponent(officialB3[1]));
  } else if (dailyB3) {
    rewritten.pathname = "/api/b3-index-proxy";
    rewritten.searchParams.set("symbol", decodeURIComponent(dailyB3[1]));
  }
  return rewritten;
}

async function runLegacyHandler(
  request: Request,
  url: URL,
  handler: LegacyHandler,
  allowedMethod: "GET" | "POST" = "GET",
): Promise<Response> {
  if (request.method !== allowedMethod) {
    return Response.json({ error: "method_not_allowed" }, { status: 405, headers: { Allow: allowedMethod } });
  }

  let requestBody: unknown;
  if (allowedMethod === "POST") {
    try {
      requestBody = await request.json();
    } catch {
      return Response.json({ error: "invalid_json" }, { status: 400 });
    }
  }

  const req: LegacyRequest = {
    method: request.method,
    url: url.pathname + url.search,
    query: toQuery(url.searchParams),
    body: requestBody,
    headers: Object.fromEntries(request.headers.entries()),
  };
  const headers = new Headers();
  let statusCode = 200;
  let body: BodyInit | null = null;

  const res: LegacyResponse = {
    get statusCode() { return statusCode; },
    set statusCode(code: number) { statusCode = code; },
    status(code) { statusCode = code; return this; },
    setHeader(name, value) {
      headers.set(name, Array.isArray(value) ? value.join(", ") : String(value));
    },
    json(value) {
      if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json; charset=utf-8");
      body = JSON.stringify(value);
    },
    send(value) { body = value as BodyInit; },
    end(value) { body = value === undefined ? null : value as BodyInit; },
  };

  try {
    await handler(req, res);
    return new Response(body, { status: statusCode, headers });
  } catch (error) {
    return Response.json(
      { error: "api_handler_failed", detail: error instanceof Error ? error.message : String(error) },
      { status: 502 },
    );
  }
}

async function proxyGoldPriceMetals(): Promise<Response> {
  try {
    const upstream = await fetch("https://api.goldprice.dev/v1/prices", {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!upstream.ok) {
      return Response.json({ error: "goldprice_upstream_unavailable", upstreamStatus: upstream.status }, { status: 502 });
    }
    const payload = await upstream.json() as { symbols?: unknown[]; delayed_minutes?: number };
    return Response.json(payload, {
      headers: {
        "Cache-Control": "public, max-age=600, s-maxage=600",
        "Access-Control-Allow-Origin": "*",
        "X-NV-Quote-Source": "GoldPrice.dev",
      },
    });
  } catch {
    return Response.json({ error: "goldprice_upstream_unavailable" }, { status: 502 });
  }
}

const BRAPI_PUBLIC_SYMBOLS = new Set(["PETR4", "MGLU3", "VALE3", "ITUB4"]);

async function proxyBrapi(url: URL, env: Env): Promise<Response> {
  if (url.searchParams.has("token") || url.searchParams.has("apikey")) {
    return Response.json({ error: "credentials_must_not_be_sent_by_browser" }, { status: 400 });
  }
  const requested = (url.searchParams.get("symbols") ?? "")
    .split(",")
    .map(symbol => symbol.trim().toUpperCase().replace(/\.SA$/i, ""))
    .filter(Boolean);
  const symbols = [...new Set(requested)].slice(0, 12);
  if (!symbols.length || symbols.some(symbol => !/^[A-Z0-9]{1,12}$/.test(symbol))) {
    return Response.json({ error: "invalid_symbols" }, { status: 400 });
  }
  const eligible = env.BRAPI_API_KEY
    ? symbols
    : symbols.filter(symbol => BRAPI_PUBLIC_SYMBOLS.has(symbol));
  if (!eligible.length) {
    return Response.json({ results: [], source: "brapi", note: "token_required_for_requested_symbols" });
  }

  const results: unknown[] = [];
  for (let index = 0; index < eligible.length; index++) {
    const symbol = eligible[index];
    try {
      const endpoint = new URL("https://brapi.dev/api/quote/" + encodeURIComponent(symbol));
      endpoint.searchParams.set("range", "1d");
      endpoint.searchParams.set("interval", "1d");
      endpoint.searchParams.set("fundamental", "false");
      const headers: Record<string, string> = { Accept: "application/json" };
      if (env.BRAPI_API_KEY) headers.Authorization = "Bearer " + env.BRAPI_API_KEY;
      const response = await fetch(endpoint, { headers, signal: AbortSignal.timeout(8000) });
      if (response.ok) {
        const data = await response.json() as { results?: unknown[] };
        if (Array.isArray(data.results)) results.push(...data.results);
      }
    } catch {
      // Continue to the next allowed symbol; partial responses are useful.
    }
    if (index < eligible.length - 1) await new Promise(resolve => setTimeout(resolve, 350));
  }
  return Response.json(
    { results, source: "brapi", requestedAt: new Date().toISOString() },
    { headers: { "Cache-Control": "public, max-age=30, s-maxage=60", "Access-Control-Allow-Origin": "*" } },
  );
}

const YAHOO_HOSTS = ["https://query1.finance.yahoo.com", "https://query2.finance.yahoo.com"];
const YAHOO_PATHS = ["/v8/finance/chart/", "/v7/finance/quote", "/v10/finance/"];
const YAHOO_QUERY = new Set(["interval", "range", "period1", "period2", "events", "includePrePost", "useYfid", "corsDomain", "crumb"]);

type NormalizedQuote = {
  price: number;
  previousClose: number | null;
  currency?: string;
  timestamp?: number;
  source: string;
  delayed: boolean;
};

function quoteChartResponse(symbol: string, quote: NormalizedQuote): Response {
  const meta = {
    symbol,
    regularMarketPrice: quote.price,
    previousClose: quote.previousClose ?? undefined,
    chartPreviousClose: quote.previousClose ?? undefined,
    currency: quote.currency,
    exchangeName: quote.source,
    regularMarketTime: quote.timestamp,
  };
  return Response.json(
    { chart: { result: [{ meta, indicators: { quote: [{ close: [] }] } }], error: null } },
    { headers: {
      "Cache-Control": quote.delayed
        ? "public, max-age=300, s-maxage=300"
        : "public, max-age=30, s-maxage=60",
      "Access-Control-Allow-Origin": "*",
      "X-NV-Quote-Source": quote.source,
      "X-NV-Quote-Status": quote.delayed ? "delayed" : "provider",
    } },
  );
}

async function fetchTwelveDataQuote(symbol: string, env: Env): Promise<NormalizedQuote | null> {
  if (!env.TWELVE_DATA_API_KEY || env.TWELVE_DATA_DISPLAY_LICENSE_CONFIRMED !== "true") return null;
  try {
    const endpoint = new URL("https://api.twelvedata.com/quote");
    endpoint.searchParams.set("symbol", symbol);
    endpoint.searchParams.set("apikey", env.TWELVE_DATA_API_KEY);
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(7000) });
    if (!response.ok) return null;
    const data = await response.json() as Record<string, unknown>;
    const price = Number(data.close);
    const previous = Number(data.previous_close);
    const timestamp = Number(data.timestamp);
    if (!Number.isFinite(price) || price <= 0) return null;
    return {
      price,
      previousClose: Number.isFinite(previous) && previous > 0 ? previous : null,
      currency: typeof data.currency === "string" ? data.currency : undefined,
      timestamp: Number.isFinite(timestamp) && timestamp > 0 ? timestamp : undefined,
      source: "Twelve Data",
      delayed: true,
    };
  } catch { return null; }
}

async function fetchFinnhubQuote(symbol: string, env: Env): Promise<NormalizedQuote | null> {
  if (!env.FINNHUB_API_KEY || env.FINNHUB_DISPLAY_LICENSE_CONFIRMED !== "true") return null;
  try {
    const endpoint = new URL("https://finnhub.io/api/v1/quote");
    endpoint.searchParams.set("symbol", symbol);
    endpoint.searchParams.set("token", env.FINNHUB_API_KEY);
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(7000) });
    if (!response.ok) return null;
    const data = await response.json() as Record<string, unknown>;
    const price = Number(data.c);
    const previous = Number(data.pc);
    const timestamp = Number(data.t);
    if (!Number.isFinite(price) || price <= 0) return null;
    return {
      price,
      previousClose: Number.isFinite(previous) && previous > 0 ? previous : null,
      timestamp: Number.isFinite(timestamp) && timestamp > 0 ? timestamp : undefined,
      source: "Finnhub",
      delayed: false,
    };
  } catch { return null; }
}

async function fetchAlphaVantageQuote(symbol: string, env: Env): Promise<NormalizedQuote | null> {
  if (!env.ALPHA_VANTAGE_API_KEY || env.ALPHA_VANTAGE_DISPLAY_LICENSE_CONFIRMED !== "true") return null;
  try {
    const endpoint = new URL("https://www.alphavantage.co/query");
    endpoint.searchParams.set("function", "GLOBAL_QUOTE");
    endpoint.searchParams.set("symbol", symbol);
    endpoint.searchParams.set("apikey", env.ALPHA_VANTAGE_API_KEY);
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(7000) });
    if (!response.ok) return null;
    const data = await response.json() as { "Global Quote"?: Record<string, string>; Note?: string; Information?: string };
    const quote = data["Global Quote"];
    const price = Number(quote?.["05. price"]);
    const previous = Number(quote?.["08. previous close"]);
    const date = quote?.["07. latest trading day"];
    if (!Number.isFinite(price) || price <= 0) return null;
    return {
      price,
      previousClose: Number.isFinite(previous) && previous > 0 ? previous : null,
      timestamp: date ? Date.parse(date + "T21:00:00Z") / 1000 : undefined,
      source: "Alpha Vantage · daily quote",
      delayed: true,
    };
  } catch { return null; }
}

async function fetchLicensedProviderFallback(symbol: string, env: Env): Promise<Response | null> {
  // These providers are disabled unless a server-side key AND explicit public-display
  // licensing confirmation are configured. A free personal-use key is not sufficient.
  const providers = [
    () => fetchTwelveDataQuote(symbol, env),
    () => fetchFinnhubQuote(symbol, env),
    () => fetchAlphaVantageQuote(symbol, env),
  ];
  for (const provider of providers) {
    const quote = await provider();
    if (quote) return quoteChartResponse(symbol, quote);
  }
  return null;
}

async function proxyYahoo(url: URL, env: Env): Promise<Response> {
  const legacyPath = url.pathname.match(/^\/yf-proxy(\/.*)$/)?.[1];
  const rawPath = legacyPath ?? url.searchParams.get("path") ?? "";
  const safePath = rawPath.startsWith("/") ? rawPath : "/" + rawPath;
  if (!YAHOO_PATHS.some(prefix => safePath.startsWith(prefix))) {
    return Response.json({ error: rawPath ? "path_not_allowed" : "missing_path" }, { status: rawPath ? 403 : 400 });
  }

  const query = new URLSearchParams();
  for (const [key, value] of url.searchParams) {
    if (key !== "path" && YAHOO_QUERY.has(key)) query.set(key, value);
  }
  const suffix = query.toString();
  let lastStatus = 502;
  for (const host of YAHOO_HOSTS) {
    try {
      const upstream = await fetch(host + safePath + (suffix ? "?" + suffix : ""), {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36",
          Accept: "application/json, text/plain, */*",
          "Accept-Language": "en-US,en;q=0.9",
        },
        signal: AbortSignal.timeout(9000),
      });
      if (upstream.ok) {
        const headers = new Headers({
          "Content-Type": upstream.headers.get("content-type") ?? "application/json",
          "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
          "Access-Control-Allow-Origin": "*",
        });
        return new Response(upstream.body, { status: upstream.status, headers });
      }
      lastStatus = upstream.status;
      if (upstream.status < 500 && ![401, 403, 429].includes(upstream.status)) break;
    } catch {
      lastStatus = 502;
    }
  }
  const chartSymbol = safePath.match(/^\/v8\/finance\/chart\/([^/]+)$/)?.[1];
  if (chartSymbol) {
    const fallback = await fetchLicensedProviderFallback(decodeURIComponent(chartSymbol), env);
    if (fallback) return fallback;
  }
  return Response.json({ error: "market_data_upstream_unavailable", upstreamStatus: lastStatus }, { status: 502 });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const originalUrl = new URL(request.url);
    if (originalUrl.pathname === "/api/goldprice-metals") {
      if (request.method !== "GET") return Response.json({ error: "method_not_allowed" }, { status: 405, headers: { Allow: "GET" } });
      return proxyGoldPriceMetals();
    }
    if (originalUrl.pathname === "/api/brapi-quote") {
      if (request.method !== "GET") return Response.json({ error: "method_not_allowed" }, { status: 405, headers: { Allow: "GET" } });
      return proxyBrapi(originalUrl, env);
    }
    if (originalUrl.pathname.startsWith("/yf-proxy/") || originalUrl.pathname === "/api/yf-proxy") {
      return proxyYahoo(originalUrl, env);
    }

    const apiUrl = rewriteLegacyPaths(originalUrl);
    const postHandler = postHandlers[apiUrl.pathname];
    if (postHandler) return runLegacyHandler(request, apiUrl, postHandler, "POST");

    const handler = handlers[apiUrl.pathname];
    if (handler) return runLegacyHandler(request, apiUrl, handler);

    if (apiUrl.pathname.startsWith("/api/")) {
      return Response.json({ error: "not_found" }, { status: 404 });
    }
    return env.ASSETS.fetch(request);
  },
};
