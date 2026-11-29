import assert from 'node:assert/strict';
import { fetchEquityQuotes, getLocaleTickerList } from '../src/lib/equities';

const scenario = process.argv[2];
assert.ok(
  ['full', 'partial', 'fallback'].includes(scenario),
  'Use: full, partial ou fallback',
);

const originalFetch = globalThis.fetch;
const requestedBrapi: string[] = [];
const nowSeconds = Math.floor(Date.now() / 1000);

globalThis.fetch = (async (input: RequestInfo | URL) => {
  const url = new URL(String(input), 'https://nv-test.local');

  if (url.pathname.startsWith('/yf-proxy/')) {
    const symbol = decodeURIComponent(url.pathname.split('/').pop()!);

    const yahooAvailable =
      scenario === 'full' ||
      (scenario === 'partial' && symbol === 'PETR4.SA');

    if (!yahooAvailable) {
      return new Response('{}', { status: 503 });
    }

    return new Response(JSON.stringify({
      chart: {
        result: [{
          meta: {
            regularMarketPrice: 100,
            previousClose: 98,
            currency: 'BRL',
            regularMarketTime: nowSeconds,
          },
        }],
      },
    }), { status: 200 });
  }

  if (url.pathname === '/api/brapi-quote') {
    const symbols = (url.searchParams.get('symbols') ?? '').split(',').filter(Boolean);
    requestedBrapi.push(...symbols);

    return new Response(JSON.stringify({
      results: symbols.map(symbol => ({
        requestedSymbol: symbol,
        data: {
          symbol,
          regularMarketPrice: 123.45,
          regularMarketChangePercent: 1.25,
          currency: 'BRL',
          regularMarketTime: new Date().toISOString(),
        },
      })),
    }), { status: 200 });
  }

  return new Response('{}', { status: 404 });
}) as typeof fetch;

try {
  const definitions = getLocaleTickerList('pt-BR').tickers;
  const brapiDefinitions = definitions.filter(item => item.source === 'brapi');
  const quotes = await fetchEquityQuotes('pt-BR');

  assert.equal(quotes.length, definitions.length, 'all registered B3 assets remain present');

  if (scenario === 'full') {
    assert.equal(requestedBrapi.length, 0, 'BRAPI must not be called when Yahoo has all prices');
    assert.ok(quotes.every(q => q.price === 100 && q.isLive), 'all quotes must come from live Yahoo data');
  }

  if (scenario === 'partial') {
    assert.equal(requestedBrapi.length, brapiDefinitions.length - 1,
      'BRAPI must receive only the B3 symbols missing from Yahoo');

    const yahooQuote = quotes.find(q => q.symbol === 'PETR4');
    assert.equal(yahooQuote?.price, 100);
    assert.equal(yahooQuote?.isLive, true);

    const fallbackQuotes = quotes.filter(q => q.symbol !== 'PETR4');
    assert.ok(fallbackQuotes.every(q => q.price === 123.45),
      'missing Yahoo quotes must be filled by BRAPI');
    assert.ok(fallbackQuotes.every(q => q.currency === 'BRL'),
      'BRAPI currency must be preserved');
  }

  if (scenario === 'fallback') {
    assert.equal(requestedBrapi.length, brapiDefinitions.length,
      'BRAPI must receive all B3 symbols when Yahoo fails');
    assert.ok(quotes.every(q => q.price === 123.45),
      'BRAPI must provide the fallback prices');
    assert.ok(quotes.every(q => q.currency === 'BRL'),
      'fallback currency must be preserved');
  }

  console.log(`Equities ${scenario} test passed.`);
} finally {
  globalThis.fetch = originalFetch;
}
