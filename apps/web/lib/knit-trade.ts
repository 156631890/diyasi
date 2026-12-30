import annual from "@/data/knit-imports.json";
import monthly from "@/data/knit-months.json";

export const codes = {
  "610711": "Men’s and boys’ cotton",
  "610712": "Men’s and boys’ man-made fibres",
  "610719": "Men’s and boys’ other fibres",
  "610821": "Women’s and girls’ cotton",
  "610822": "Women’s and girls’ man-made fibres",
  "610829": "Women’s and girls’ other fibres",
};
export const scopeNames: Record<string,string> = {
  six: "All six codes",
  four: "Cotton and man-made fibres only",
  other: "Other fibres only",
  ...codes,
};

export const annualFile = "/research/us-knit-underwear-six-codes-2023-2025.csv";
export const monthlyFile = "/research/us-knit-underwear-jan-oct-2025-2026.csv";

type Flow = { code:string; usd:number; items:number };
function matches(code:string,scope:string) {
  return scope === "six" || code === scope ||
    (scope === "four" && !code.endsWith("9")) || (scope === "other" && code.endsWith("9"));
}
function total(rows:Flow[],scope:string) {
  const included = rows.filter(r => matches(r.code,scope));
  const usd = included.reduce((sum,x) => sum + x.usd,0);
  const items = included.reduce((sum,x) => sum + x.items,0);
  if (!items) throw new Error("Missing import observations for " + scope);
  return {usd,items,each:usd/items};
}

export const valueAt = (year:number,scope:string) => total(annual.filter(x => x.year === year),scope);
// Remove both sides of a month if any quantity is estimated. Include
// their dollar values only in the separate ten-month value comparison.
const flagged = new Set(monthly.filter(x => x.estimated).map(x => x.period % 100));
export const paired = (year:number,scope:string) =>
  total(monthly.filter(x => Math.floor(x.period/100) === year && !flagged.has(x.period%100)),scope);
export function janOctUsd(year:number,scope:string) {
  const rows = monthly.filter(x => Math.floor(x.period/100) === year && matches(x.code,scope));
  if (!rows.length) throw new Error("Missing monthly values");
  return rows.reduce((v,x) => v+x.usd,0);
}
export const integer = (n:number) => n.toLocaleString("en-US");
export const change = (now:number,then:number) => {
  const rate=(now/then-1)*100;
  return (rate > 0 ? "+" : "")+rate.toFixed(1)+"%";
};
