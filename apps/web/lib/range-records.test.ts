import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { style, styles, rangesCsv, styleRequestsCsv, chartsFile, stylesFile } from "./range-records";
import { printedRows } from "./printed-ranges";
import { cuts, lengths } from "./fit-charts";
import { labelPlan,orderLines,roll,runPlan,swatch } from "./sample-math";
import { indexableContent } from "./indexable-content";

describe("The 45 manufacturer charts", () => {
  it("keeps every source, scale and exact model number", () => {
    expect(new Set(styles.map(x => x.model)).size).toBe(45);
    expect(new Set(styles.map(x => x.chart)).size).toBe(45);
    const rows = styles.flatMap(x => x.rows);
    expect(rows.length).toBe(217);
    expect(rows.filter(r => r.hip).length).toBe(121);
    expect(rows.filter(r => r.length).length).toBe(96);
    for(const x of styles) {
      expect(x.min).toBe(120);
      expect(x.priceDate).toBe("2026-11-18");
      expect(readFileSync("public" + x.chart).length).toBeGreaterThan(20000);
      expect(x.rows.map(r => r.size)).toEqual(["S","M","L","XL","2XL","3XL"].slice(0,x.rows.length));
      for(const row of x.rows) {
        expect(Boolean(row.length)).toBe(x.male);
        expect(Boolean(row.hip)).toBe(!x.male);
        for(const pair of [row.waist,row.hip]) if (pair) {
          expect(pair[0]).toBeLessThan(pair[1]);
          expect(pair[2]).toBeLessThan(pair[3]);
        }
      }
    }
    expect(() => printedRows("M001",style("M001 Print").chart)).toThrow();
  });
  it("retains source disagreements and catalogue-only labels", () => {
    expect(styles.filter(x => x.checkHip).length).toBe(14);
    expect(style("DYS323").rows[1].hip).toEqual([96,100,37.75,38.25]);
    expect(style("DYS224").rows[1].hip).toEqual([96,100,37.75,38.25]);
    expect(style("DYS208").rows[1].hip).toEqual([96,100,37.75,39.25]);
    expect(style("DYS201").rows[1].hip).toEqual([96,100,37.75,39.25]);
    expect(styles.filter(x => x.onlyList.length).map(x => [x.model,x.onlyList])).toEqual([["DYS219",["XXS","XS"]],["DYS228",["XXL"]]]);
    expect(styles.filter(x => x.onlyChart.length).map(x => [x.model,x.onlyChart])).toEqual([["DYS214",["2XL"]]]);
    expect(style("M004").rows.map(r => r.length?.[0])).toEqual([23,45,46,47,48,49]);
    expect(style("M004 Print").rows.map(r => r.length?.[0])).toEqual([23,24,25,26,27,28]);
    expect(styles.filter(x => x.male && !x.model.includes("Print") && style(x.model + " Print").fit!==x.fit)).toHaveLength(5);
    expect(style("M001").rows).toEqual(style("M001 Print").rows);
    expect(styles.filter(x => x.join === "Bonded").map(x => x.model)).toEqual(["DYS322","DYS323"]);
    expect(styles.filter(x => x.join === "Stitched")).toHaveLength(5);
  });
  it("matches the six charts used in the existing fit tools", () => {
    for (const x of cuts) for (const unit of ["cm","in"] as const) {
      const offset = unit === "cm" ? 0 : 2;
      expect(style(x.model).rows.map(row => [row.size,...row.waist.slice(offset,offset+2),...row.hip!.slice(offset,offset+2)])).toEqual(x.chart[unit]);
    }
    for(const x of lengths) expect(style(x.model).rows.map(row => row.length)).toEqual(x.cm.map((v,i) => [v,x.in[i]]));
  });
  it("links stable source images and keeps downloads in sync", () => {
    for (const [path,raw] of [[chartsFile,rangesCsv()],[stylesFile,styleRequestsCsv()]]) {
      expect(readFileSync("public"+path,"utf8").replaceAll("\r\n","\n")).toEqual(raw);
      expect(raw).not.toContain("undefined");
      for(const x of styles) expect(raw).toContain(x.chart);
    }
  });
  it("keeps all twelve articles and category dates aligned", () => {
    const paths = [
      "/products/seamless-underwear",
      "/manufacturers/private-label-underwear-manufacturer",
      "/resources/us-eu-underwear-size-labeling-preparation-startup-brands",
      "/products/mens-underwear",
      "/products/womens-panties",
      "/fabrics",
      "/news/mens-briefs-vs-trunks-private-label-fit",
      "/news/underwear-fabric-gsm-thickness-opacity-guide",
      "/manufacturers/low-moq-underwear-manufacturer",
      "/resources/cotton-vs-seamless-underwear-buyers-guide",
      "/products/lace-underwear",
      "/news/us-knit-underwear-imports-2025"
];
    for (const path of paths) expect(indexableContent.entries.find(x => x.path === path)?.lastModified.slice(0,10)).toBe("2026-12-30");
  });
});

describe("Buying examples", () => {
  const a=style("DYS201"), b=style("DYS323");
  it("does not transfer quantities or pool duplicate models", () => {
    expect(orderLines([{style:a,units:"120"},{style:b,units:"120"}])).toMatchObject({total:240,goods:28200,short:0});
    expect(orderLines([{style:a,units:"160"},{style:b,units:"80"}])).toMatchObject({total:240,goods:null,short:40});
    expect(orderLines([{style:a,units:"120"},{style:a,units:"120"}])).toMatchObject({total:null,goods:null,duplicate:true});
    expect(orderLines([]).goods).toBeNull();
    expect(orderLines([{style:style("LS005"),units:"120"},{style:style("LS005-142"),units:"120"}]).goods).toBe(31800);
  });
  it("separates stock and production runs", () => {
    expect(runPlan("120","3","4")).toEqual({n:120,runs:12,base:10,remainder:0,low:1200,high:1440});
    expect(runPlan("121","3","4")?.remainder).toBe(1);
    expect(runPlan("1","3","4")?.base).toBe(0);
  });
  it("preserves unknown minimums and an unfinished pack", () => {
    expect(labelPlan("120","3","","")).toMatchObject({packs:40,partial:0,missing:0,labels:null,packaging:null});
    expect(labelPlan("121","3","150","75")).toMatchObject({packs:41,partial:1,missing:2,labels:150,packaging:75});
    expect(labelPlan("120","3","50","39")).toMatchObject({labels:120,packaging:40});
    expect(labelPlan("120","3","0","")).toBeNull();
  });
  it("keeps area and length units separate", () => {
    expect(swatch("10","10","1,65")).toEqual({area:100,gsm:165});
    expect(swatch("20","20","6.4")?.gsm).toBe(160);
    expect(roll("150","170","100","")).toMatchObject({kg:25.5,cost:null,perM:null});
    expect(roll("150","170","100","8")?.cost).toBe(204);
    expect(roll("150","170","100","0")).toBeNull();
  });
  for(const raw of [""," ","0","-1","1e3","1a","12345678"]) it("rejects invalid input "+JSON.stringify(raw), () => {
    expect(runPlan(raw,"1","1")).toBeNull();
    expect(labelPlan("120",raw,"","")).toBeNull();
    expect(orderLines([{style:a,units:raw}]).goods).toBeNull();
    expect(swatch(raw,"10","1")).toBeNull();
    expect(roll(raw,"10","100","")).toBeNull();
  });
});
