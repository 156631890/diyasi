import { it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { janOctUsd,paired,valueAt,change,annualFile,monthlyFile,codes } from "./knit-trade";
import annual from "@/data/knit-imports.json";
import monthly from "@/data/knit-months.json";

function csv(path:string) {
  return readFileSync("public"+path,"utf8").replaceAll("\r\n","\n").trimEnd().split("\n").slice(1);
}
it("keeps annual study values and the added fibre groups separate", () => {
  expect(annual).toHaveLength(18);
  expect(valueAt(2024,"four").usd).toBe(2657895013);
  expect(valueAt(2025,"four").usd).toBe(2415057131);
  expect(valueAt(2025,"six").usd).toBe(2435655677);
  for (const year of [2023,2024,2025]) {
    expect(valueAt(year,"six").usd).toBe(valueAt(year,"four").usd+valueAt(year,"other").usd);
    expect(annual.filter(x => x.year === year).map(x => x.code)).toEqual(Object.keys(codes));
  }
});
it("uses the same ten months for value and eight for paired quantities and unit values", () => {
  expect(monthly).toHaveLength(120);
  for (const year of [2025,2026]) for(let m=1;m<=10;m++) {
    const rows=monthly.filter(x => x.period === year*100+m);
    expect(rows.map(x => x.code)).toEqual(Object.keys(codes));
    expect(rows.every(x => x.estimated === (year===2026 && (m===7 || m===8)))).toBe(true);
  }
  expect(janOctUsd(2025,"six")).toBe(2109652731);
  expect(janOctUsd(2026,"six")).toBe(1871925257);
  expect(change(janOctUsd(2026,"six"),janOctUsd(2025,"six"))).toBe("-11.3%");
  expect(change(janOctUsd(2026,"four"),janOctUsd(2025,"four"))).toBe("-11.5%");
  const a=paired(2025,"six"), b=paired(2026,"six");
  expect(a).toEqual({usd:1672202557,items:1512834192,each:1672202557/1512834192});
  expect(b).toEqual({usd:1494644850,items:1331006196,each:1494644850/1331006196});
  expect(change(b.items,a.items)).toBe("-12.0%");
  expect(change(b.each,a.each)).toBe("+1.6%");
  expect(() => paired(2022,"six")).toThrow();
});
it("exports complete sources and no unit values for estimates", () => {
  const months=csv(monthlyFile), years=csv(annualFile);
  expect(months).toHaveLength(120);
  expect(years).toHaveLength(18);
  months.forEach((line,i) => {
    const row=monthly[i];
    expect(line.startsWith(row.period+",United States,World,Imports,HS 2022 (H6),"+row.code+",")).toBe(true);
    expect(line).toContain(row.estimated ? `,${row.usd},${row.items},,,true,true,` :
      `,${row.usd},${row.items},${row.items/12},${(row.usd/row.items).toFixed(4)},false,true,`);
    expect(line).toContain("https://comtradeapi.un.org/public/v1/preview/C/M/HS?period="+row.period+"&");
  });
  years.forEach((line,i) => {
    const row=annual[i];
    expect(line).toContain(`,${row.usd},${row.items},${row.items/12},${(row.usd/row.items).toFixed(4)},false,true,`);
    expect(line).toContain("https://comtradeapi.un.org/public/v1/preview/C/A/HS?period="+row.year+"&");
  });
});
