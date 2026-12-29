import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { catalogProducts } from "@/lib/catalog-source";
import { blendPath, componentPath, constructionPath, fabricRecord, reviewedFabrics, reviewCsv } from "@/lib/fabric-review";
import { buyerReviewDate } from "@/lib/buyer-update";
import { changeAfterCare } from "@/lib/wash-change";

describe("December catalogue snapshot", () => {
  test("each public product contributes one verbatim fabric entry and one distinct URL", () => {
    expect(new Set(reviewedFabrics.map(r => r.model)).size).toBe(45);
    expect(new Set(reviewedFabrics.map(r => r.slug)).size).toBe(45);
    const expected = readFileSync("public/downloads/diyasi-gusset-records-20261230.csv", "utf8").replaceAll("\r\n", "\n");
    expect(reviewCsv()).toBe(expected);
    expect(reviewedFabrics).toHaveLength(catalogProducts.length);
    expect(reviewedFabrics.filter(r => r.group === "unspecified")).toHaveLength(21);
    expect(reviewedFabrics.filter(r => r.group === "modal")).toHaveLength(16);
    expect(reviewedFabrics.filter(r => r.group === "blend").map(r => r.model)).toEqual(["DYS214"]);
    expect(fabricRecord("DYS201").group).toBe("unspecified");
    for (const r of reviewedFabrics) {
      expect(/\bgusset\b/i.test(r.fabric)).toBe(r.group !== "unspecified");
      if (r.group === "modal") expect(r.fabric.split("Gusset")[1]).not.toMatch(/%/);
    }
  });
  test("each join has a source description and a matching body composition", () => {
    const records = reviewedFabrics.filter(r => r.group === "cotton");
    expect(records).toHaveLength(7);
    expect(records.filter(r => r.join === "Bonded").map(r => r.model)).toEqual(["DYS322", "DYS323"]);
    expect(records.filter(r => r.join === "Stitched")).toHaveLength(5);
    for (const r of records) {
      expect(r.fabric.replace(/[\s/]/g, "")).toContain("80%Polyamide20%Spandex");
      const source = catalogProducts.find(p => p.slug === r.slug)!;
      expect(source.description.toLowerCase()).toContain(r.join.toLowerCase());
      expect(source.description.toLowerCase()).toContain("seamless");
    }
    for (const model of ["DYS323", "DYS311"]) expect(fabricRecord(model)).toMatchObject({ fit: "Brazilian", rise: "Low rise" });
  });
  test("dates preserve newer reviews and unrelated releases", () => {
    for (const path of [componentPath, constructionPath, blendPath]) {
      expect(buyerReviewDate(path, "2026-12-23")).toBe("2026-12-30");
      expect(buyerReviewDate(path, "2027-01-01")).toBe("2027-01-01");
    }
    expect(buyerReviewDate("/contact", "2026-11-01")).toBe("2026-12-23");
  });
});

describe("wash change", () => {
  test("uses the first reading as denominator and accepts decimal commas", () => {
    expect(changeAfterCare("32", "31,2")).toEqual({ cm: "-0.80", rate: "-2.50%", direction: "Decreased" });
    expect(changeAfterCare("12,50", "13")).toEqual({ cm: "+0.50", rate: "+4.00%", direction: "Increased" });
    expect(changeAfterCare(".70", " 0,7 ")).toEqual({ cm: "0.00", rate: "0.00%", direction: "Unchanged" });
    expect(changeAfterCare("999.99", "999.98")).toMatchObject({ direction: "Decreased", cm: "-0.01", rate: "-0.001%" });
  });
  test.each([" ", ""])("waits on a blank field [%s]", value => {
    expect(changeAfterCare(value, "10")).toBe("empty");
    expect(changeAfterCare("10", value)).toBe("empty");
  });
  test.each(["0", "-5", "1e2", "10cm", "1.1.2", "0.007", "1,000", "1000", "NaN", "Infinity"])("rejects %s", value => {
    expect(changeAfterCare(value, "10")).toBe("invalid");
    expect(changeAfterCare("10", value)).toBe("invalid");
  });
});
