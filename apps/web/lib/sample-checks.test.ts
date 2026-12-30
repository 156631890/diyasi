import { describe, expect, it } from "vitest";
import { chartImage, checkTrunks, compareCuts, cuts, lengths, waistBands } from "./fit-charts";
import { catalogProducts } from "./catalog-source";
import { budget, money, recover } from "./order-budget";
import { compareLegOpening } from "./leg-opening";
import { indexableContent } from "./indexable-content";

describe("Printed fit charts", () => {
  it("uses six exact image references and distinguishes a chart-only size", () => {
    for (const item of [...cuts, ...lengths]) {
      const p = catalogProducts.find(p => p.model_number === item.model)!;
      expect(p.size_chart_image).toBe(chartImage(item.image));
      if (item.model === "DYS214") expect(p.size).not.toContain("2XL");
    }
    expect(compareCuts("99", "130", "cm")!.map(v => v.chartOnly)).toEqual([true, false, false]);
  });

  it("matches all 13 rows in both units, inclusive of both endpoints", () => {
    for (const u of ["cm","in"] as const) {
      expect(cuts.flatMap(c => c.chart[u])).toHaveLength(13);
      cuts.forEach((c, i) => {
        for (const [size, a, b, x, y] of c.chart[u]) {
          for (const [waist, hip] of [[a,x],[b,y],[a,y],[b,x]]) {
            expect(compareCuts(String(waist), String(hip), u)![i].row?.[0]).toBe(size);
          }
        }
      });
    }
  });

  it("compares measurements across cuts without filling chart gaps", () => {
    expect(compareCuts("79", "105", "cm")!.map(r => r.row?.[0])).toEqual(["M","L","M"]);
    expect(compareCuts("31", "41,5", "in")!.map(r => r.row?.[0])).toEqual(["M","L","M"]);
    expect(compareCuts("79","98","cm")![0]).toMatchObject({ waist:"M", hip:"S", row:null });
    expect(compareCuts("80.01","105","cm")![0].row).toBeNull();
    expect(compareCuts("90","115","cm")![0].differs).toBe(true);
  });

  it("returns all printed lengths in the selected unit for 18 size and model pairs", () => {
    for (const u of ["cm","in"] as const) {
      for (const [index, [size, lo, hi]] of waistBands[u].entries()) {
        for (const v of [lo, hi]) {
          const z = checkTrunks(String(v), u)!;
          expect(z.row?.[0]).toBe(size);
          expect(z.values.map(s => s.value)).toEqual(lengths.map(t => t[u][index]));
        }
      }
    }
    expect(checkTrunks("82","cm")?.values.map(r => r.value)).toEqual([21,24.1,45]);
    expect(checkTrunks("34","in")).toMatchObject({ differs:true, other:null });
    expect(checkTrunks("86.36","cm")).toMatchObject({ differs:true, row:null, values:[] });
    expect(checkTrunks("88","cm")).toMatchObject({ differs:false, row:null });
  });

  it("rejects partial, ambiguous and non-positive inputs", () => {
    for (const v of ["","-1","0","1e2","90.123","32.","1,2.3","NaN","99 cm"]) {
      expect(checkTrunks(v,"cm")).toBeNull();
      expect(compareCuts("79",v,"cm")).toBeNull();
    }
  });

  it("keeps both measurements separate after rest", () => {
    const a = compareLegOpening({relaxed:"20",extended:"25",rested:"20.4"});
    const b = compareLegOpening({relaxed:"20",extended:"25",rested:"21"});
    expect(a).toEqual({extension:25,afterRest:2});
    expect(b).toEqual({extension:25,afterRest:5});
    expect(compareLegOpening({relaxed:"20",extended:"19",rested:"19"}).error).toBeTruthy();
  });
});

const example = { purchased:"120", available:"114", sold:"96", receipt:"5.00", fixed:"60", reserve:"60" };
describe("Landed budget and sales", () => {
  it("keeps purchased, sellable and sold counts distinct", () => {
    expect(budget(example)).toMatchObject({held:6, unsold:18, cap:36000, perBought:300, perSellable:315});
    expect(budget({...example, sold:"0"})).toMatchObject({cap:-12000, perBought:null});
    expect(budget({...example, sold:"24"})).toMatchObject({cap:0, perBought:0, perSellable:0});
    expect(money(-1)).toBe("-0.01");
  });
  it("rejects over-allocation and invalid prices", () => {
    for (const x of [{available:"121"},{sold:"115"},{available:"0"},{purchased:"1.5"},{receipt:"-0.1"},
      {receipt:"3.456"},{fixed:"-1"},{reserve:""},{sold:"1e2"}]) {
      expect(budget({...example,...x}).error).toBeTruthy();
    }
    expect(budget({...example, receipt:"5,00"}).cap).toBe(36000);
  });
  it("uses total cost before dividing and rounds required sale counts upward", () => {
    expect(recover(660,288,"2.29","0")).toMatchObject({needed:289, remaining:-48, minReceipt:230});
    expect(recover(660,288,"2.30","0")).toMatchObject({needed:287, remaining:240});
    expect(recover(660,288,"2.50","60")).toMatchObject({needed:288, remaining:0, minReceipt:250});
    expect(recover(0.1 + 0.2,3,"0.10","0")).toMatchObject({needed:3,remaining:0});
    expect(recover(0,1,"1","0")).toMatchObject({needed:0});
    for (const x of ["0","", "-1", "4.123", "0.00", "NaN"]) expect(recover(660,288,x,"0")).toBeNull();
    expect(recover(660,0,"5","0")).toBeNull();
    expect(recover(660,288,"3","-1")).toBeNull();
  });
  it("keeps a whole-piece boundary for small amounts and stock losses", () => {
    for (const total of [1,19,29,100,999,2000,23456,66000]) {
      for (const n of [1,2,10,93,120,288]) {
        const value = recover(total / 100, n, "2.17", "0")!;
        expect(value.needed * 217).toBeGreaterThanOrEqual(total);
        expect((value.needed - 1) * 217).toBeLessThan(total);
        expect(value.minReceipt * n).toBeGreaterThanOrEqual(total);
        expect((value.minReceipt - 1) * n).toBeLessThan(total);
      }
    }
  });
});

it("dates the five changed buying resources", () => {
  for (const path of ["/news/womens-boyshorts-vs-long-leg-underwear", "/news/womens-boxer-vs-boyshort-underwear-names",
    "/news/trunks-vs-boxer-briefs-sourcing-notes", "/guides/starting-an-underwear-brand",
    "/resources/unit-cost-custom-underwear-manufacturing"]) {
    expect(indexableContent.entries.find(e => e.path === path)?.lastModified.slice(0,10)).toBe("2026-12-30");
  }
});
