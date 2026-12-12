import { describe, expect, it } from "vitest";
import { costLink, stockLink, stockPath, stockId, labelPath, labelId, oemPath, modelCode, resolveBrief, stockExample, summarizeStock } from "./buyer-brief";
import { mergeSamples } from "./sample-list";
import { catalogProducts } from "./catalog-source";

describe("Procurement handoff", () => {
  it("uses real style identifiers and preserves the current shortlist", () => {
    for (const product of catalogProducts) expect(modelCode(product.slug)).toBe(product.model_number);
    expect(mergeSamples(["a","b"],["b","c"],["a","b","c"])).toEqual(["a","b","c"]);
    expect(mergeSamples(["a"],["b","c"],["a","b"])).toBeNull();
    expect(mergeSamples(Array.from({length:19},(_,i) => String(i)),["a","b"],["a","b"])).toBeNull();
  });
  it("copies only the purchased quantity from a calculation", () => {
    const link = new URL(costLink(423), "https://example.com");
    expect([...link.searchParams.keys()]).toEqual(["from","units"]);
    expect(resolveBrief(link.searchParams)?.quantity).toBe("423");
    link.searchParams.set("units","1e3");
    expect(resolveBrief(link.searchParams)?.quantity).toBe("");
    link.searchParams.set("from","/unrelated");
    expect(resolveBrief(link.searchParams)).toBeUndefined();
  });
  it("requires explicit buyer action for a stock split and rejects mixed drafts", () => {
    const params = new URL(stockLink(stockPath), "https://example.com").searchParams;
    expect(resolveBrief(params)?.stock).toBe(true);
    params.set("productId",labelId);
    expect(resolveBrief(params)?.stock).toBe(false);
    params.set("productId",stockId);
    params.set("samples","1");
    expect(resolveBrief(params)?.stock).toBeUndefined();
    expect(resolveBrief(new URLSearchParams({from:labelPath}))?.route).toBe("private-label");
    expect(resolveBrief(new URLSearchParams({from:oemPath}))?.route).toBe("full-oem");
  });
  it("keeps the totals, names and split together after edits", () => {
    const rows = stockExample();
    expect(summarizeStock(rows).total).toBe(120);
    rows[0].counts[0] = "4";
    rows[0].name = "Blue";
    expect(summarizeStock(rows).text).toContain("Blue · S 4");
    expect(summarizeStock(rows).total).toBe(116);
    rows[2].counts[1] = "";
    expect(summarizeStock(rows).total).toBe(0);
  });
});
