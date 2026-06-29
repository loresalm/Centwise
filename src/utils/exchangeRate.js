const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

export async function getExchangeRate(fromCurrency) {
  if (fromCurrency === 'CHF') return 1;

  // Cache by currency + calendar day so the rate refreshes once per day
  const today = new Date().toISOString().split('T')[0];
  const key = `centwise_rate_${today}_${fromCurrency}`;
  const cached = localStorage.getItem(key);
  if (cached) {
    const { rate, ts } = JSON.parse(cached);
    if (Date.now() - ts < CACHE_TTL_MS) return rate;
  }

  // open.er-api.com — free tier, no API key, CORS-enabled
  const res = await fetch(`https://open.er-api.com/v6/latest/${fromCurrency}`);
  if (!res.ok) throw new Error('Exchange rate unavailable');
  const data = await res.json();
  if (data.result !== 'success') throw new Error('Exchange rate unavailable');
  const rate = data.rates.CHF;

  localStorage.setItem(key, JSON.stringify({ rate, ts: Date.now() }));
  return rate;
}

export function applyRate(amount, rate) {
  return Math.round(amount * rate * 100) / 100;
}
