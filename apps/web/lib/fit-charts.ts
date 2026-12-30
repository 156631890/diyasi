// Transcribed from the six printed chart images. Keep each unit's original
// endpoints. The charts round their bands differently and can leave gaps.
export type Unit = "cm" | "in";
export type SizeRow = readonly [label: string, waistLow: number, waistHigh: number, hipLow: number, hipHigh: number];

const classic: Record<Unit, readonly SizeRow[]> = {
  cm: [
    ["S", 68.6, 73.6, 94, 100.3],
    ["M", 74.9, 80, 101.6, 106.7],
    ["L", 81.3, 88.9, 108, 113],
    ["XL", 90, 96.5, 114.3, 123.2],
    ["2XL", 97.8, 104.1, 124.5, 133.4],
  ],
  in: [
    ["S", 27, 29, 37, 39.5],
    ["M", 29.5, 31.5, 40, 42],
    ["L", 32, 35, 42.5, 44.5],
    ["XL", 35.5, 38, 45, 48.5],
    ["2XL", 38.5, 41, 49, 52.5],
  ],
};
const wide: Record<Unit, readonly SizeRow[]> = {
  cm: [
    ["S", 66, 71.1, 91.4, 96.5],
    ["M", 72.3, 77.4, 97.7, 102.8],
    ["L", 78.7, 83.8, 104.1, 109.2],
    ["XL", 85.1, 90.1, 110.4, 115.5],
  ],
  in: [
    ["S", 26, 28, 36, 38],
    ["M", 28.5, 30.5, 38.5, 40.5],
    ["L", 31, 33, 41, 43],
    ["XL", 33.5, 35.5, 43.5, 45.5],
  ],
};
export const cuts = [
  { model: "DYS214", name: "Boyshort", chart: classic, image: "4e1ccc90187800e36ac9" },
  { model: "DYS215", name: "Wide-waistband boxer", chart: wide, image: "8b38d9242dc779208b55" },
  { model: "DYS210", name: "Long-leg brief", chart: { cm: classic.cm.slice(0, 4), in: classic.in.slice(0, 4) }, image: "7f92f7cf73d9d454f445" },
] as const;
export const waistBands: Record<Unit, readonly (readonly [string, number, number])[]> = {
  cm: [["S",70,75],["M",80,85],["L",90,95],["XL",100,105],["2XL",110,115],["3XL",120,125]],
  in: [["S",28,30],["M",32,34],["L",36,38],["XL",40,42],["2XL",44,46],["3XL",48,50]],
};
export const lengths = [
  { model: "M006", name: "Trunk", image: "26ba65a0a8da195f1e1e",
    cm: [20,21,22,23,24,25], in: [7.87,8.27,8.66,9.05,9.45,9.84] },
  { model: "M007", name: "Boxer brief", image: "27977d5d69715b9237d7",
    cm: [23.5,24.1,24.8,25.5,26.2,27], in: [9.25,9.48,9.76,10.04,10.31,10.63] },
  { model: "M002", name: "Long-leg boxer", image: "4231b5f40206c9d0cdd9",
    cm: [44,45,46,47,48,49], in: [17.3,17.7,18.1,18.5,18.9,19.3] },
] as const;

export function chartImage(id: string) {
  return `/media/catalog/${id}.jpg`;
}

// Compare all measurements as integer ten-thousandths of a centimetre.
// The exact conversion is used only for cross-checking the other scale.
function ticks(n: number, unit: Unit) {
  return Math.round(n * 100) * (unit === "cm" ? 100 : 254);
}
function read(raw: string, unit: Unit) {
  const value = raw.trim().replace(",", ".");
  if (!/^\d{1,3}(?:\.\d{1,2})?$/.test(value) || Number(value) <= 0) return null;
  return ticks(Number(value), unit);
}
function within(n: number, lo: number, hi: number, unit: Unit) {
  return ticks(lo, unit) <= n && n <= ticks(hi, unit);
}
export function otherUnit(unit: Unit) { return unit === "cm" ? "in" : "cm"; }

export function compareCuts(waistText: string, hipText: string, unit: Unit) {
  const waist = read(waistText, unit), hip = read(hipText, unit);
  if (waist === null || hip === null) return null;
  return cuts.map(cut => {
    function find(u: Unit) {
      const byWaist = cut.chart[u].find(r => within(waist!, r[1], r[2], u));
      const byHip = cut.chart[u].find(r => within(hip!, r[3], r[4], u));
      const row = byWaist && byWaist === byHip ? byWaist : null;
      return { waist: byWaist?.[0], hip: byHip?.[0], row };
    }
    const current = find(unit), other = find(otherUnit(unit));
    const chartOnly = cut.model === "DYS214" && current.row?.[0] === "2XL";
    return { ...current, model: cut.model, other, differs: current.row?.[0] !== other.row?.[0], chartOnly };
  });
}

export function checkTrunks(text: string, unit: Unit) {
  const n = read(text, unit);
  if (n === null) return null;
  const find = (u: Unit) => waistBands[u].findIndex(([,lo,hi]) => within(n,lo,hi,u));
  const index = find(unit), alt = otherUnit(unit), other = find(alt);
  return {
    row: waistBands[unit][index] ?? null,
    values: index < 0 ? [] : lengths.map(item => ({ name: item.name, model: item.model, value: item[unit][index] })),
    other: waistBands[alt][other] ?? null, differs: index !== other,
  };
}
