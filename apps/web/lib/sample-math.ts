export type QuoteStyle = {
  model: string;
  fit: string;
  cents: number;
  min: number;
  href: string;
  priceDate: string;
};

export function count(value: string) {
  const raw = value.trim();
  return /^\d{1,7}$/.test(raw) && Number(raw) > 0 ? Number(raw) : null;
}
function measure(value: string) {
  const raw = value.trim().replace(",", ".");
  return /^\d{1,5}(\.\d{1,4})?$/.test(raw) && Number(raw) > 0 ? Number(raw) : null;
}
export function usd(cents: number) {
  return "US$" + (cents / 100).toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2});
}

export function orderLines(items: {style: QuoteStyle; units: string}[]) {
  const lines = items.map(({style,units}) => {
    const n = count(units);
    return { style, n, short: n ? Math.max(0,style.min - n) : null, subtotal: n ? n * style.cents : null };
  });
  const duplicate = new Set(items.map(x => x.style.model)).size !== items.length;
  const complete = lines.length > 0 && lines.every(row => row.n !== null) && !duplicate;
  const total = complete ? lines.reduce((v,row) => v + row.n!,0) : null;
  const short = complete ? lines.reduce((v,row) => v + row.short!,0) : null;
  const goods = short === 0 ? lines.reduce((v,row) => v + row.subtotal!,0) : null;
  return { lines, duplicate, total, short, goods };
}

// A stocked-material production run is scoped to one style, one colour and
// one size. A finished-stock request may mix available colours and sizes.
export function runPlan(pcs: string, colours: string, sizes: string) {
  const n = count(pcs), c = count(colours), s = count(sizes);
  if (!n || !c || !s || c > 500 || s > 50) return null;
  const runs = c * s, low = runs * 100, high = runs * 120;
  return { n, runs, low, high, base: Math.floor(n/runs), remainder: n % runs };
}

export function labelPlan(pcs: string, perPack: string, labels: string, cartons: string) {
  const n = count(pcs), per = count(perPack);
  if (!n || !per) return null;
  const labelMin = count(labels), packMin = count(cartons);
  if ((labels.trim() && !labelMin) || (cartons.trim() && !packMin)) return null;
  const packs = Math.ceil(n / per);
  return { n, per, packs, partial: n % per, missing: (per - n % per) % per,
    labels: labelMin ? Math.max(labelMin,n) : null,
    packaging: packMin ? Math.max(packMin,packs) : null };
}

export function swatch(width: string, height: string, grams: string) {
  const w = measure(width), h = measure(height), g = measure(grams);
  if (!w || !h || !g || w < 1 || h < 1 || w > 500 || h > 500 || g < .001 || g > 50000) return null;
  const gsm = 10000 * g / (w*h);
  return { area: w*h, gsm };
}

export function roll(width: string, grams: string, metres: string, price: string) {
  const w = measure(width), gsm = measure(grams), length = measure(metres), rate = measure(price);
  if (!w || w < 1 || w > 500 || !gsm || gsm < 1 || gsm > 5000 || !length || length < .01 || (price.trim() && !rate)) return null;
  const kgPerM = w / 100 * gsm / 1000, kg = kgPerM * length;
  return {kgPerM, kg, perM: rate ? rate * kgPerM : null, cost: rate ? rate * kg : null};
}

// Transfer only catalogue slugs and validated piece counts, never a price or a promise of stock.
export function enquiryPieces(plan: ReturnType<typeof orderLines>) {
  if (!plan.total) return null;
  const pieces: Record<string, string> = {};
  for (const {style, n} of plan.lines) {
    const slug = /^\/products\/([a-z0-9-]+)$/.exec(style.href)?.[1];
    if (!slug || !n || pieces[slug]) return null;
    pieces[slug] = String(n);
  }
  return pieces;
}
