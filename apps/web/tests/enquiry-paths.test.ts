import { expect, test } from "vitest";
import { resolveBrief, stockId } from "@/lib/buyer-brief";
import { spanishBuyingGuidance } from "@/lib/spanish-buying-guidance";
import { indexableContent } from "@/lib/indexable-content";
import { productsForCollection } from "@/lib/collections";
import { buyerReviewDate } from "@/lib/buyer-update";

const resolve = (values: Record<string, string>) => resolveBrief(new URLSearchParams(values));

test.each([
  ["/factory", "Factory review"],
  ["/manufacturers/underwear-factory", "Factory review"],
  ["/manufacturers/lingerie-supplier", "Lingerie stock and reorders"],
  ["/manufacturers/private-label-lingerie", "Private label lingerie"],
  ["/news/underwear-size-range-catalogue-study", "Size range check"],
  ["/guides", "First order planning"],
  ["/guides/starting-an-underwear-brand", "First order planning"],
  ["/resources/underwear-manufacturer-for-startup-brands", "First order planning"],
  ["/resources/traceless-vs-seamless-underwear-yoga-brands", "Edge and gusset comparison"],
])("%s has an editable enquiry with no assumed order volume", (from, topic) => {
  expect(indexableContent.paths).toContain(from);
  const brief = resolve({ from });
  expect(brief?.topic).toBe(topic);
  expect(brief?.notes).toBeTruthy();
  expect(brief?.quantity).toBeUndefined();
  if (from.startsWith("/resources/")) {
    expect(resolve({ source: "resource", resource: from.slice(11) })).toEqual(brief);
  }
});

test("specific samples and previous styles take priority and untrusted text is ignored", () => {
  const from = "/manufacturers/underwear-factory";
  expect(resolve({ from, samples: "1" })?.topic).toBe("Sample shortlist");
  expect(resolve({ from, productId: stockId })).toBeUndefined();
  expect(resolve({ from, source: "product", productId: "DYS-1600239920700" })?.topic).toBe("Alternative style request");
  expect(resolve({ from: "/factory?notes=untrusted" })).toBeUndefined();
  expect(resolve({ from: "__proto__" })).toBeUndefined();
  expect(resolve({ from, notes: "untrusted" })?.notes).not.toContain("untrusted");
});

test("Spanish comparisons refer to styles in the matching collection and real destinations", () => {
  for (const [path, guide] of Object.entries(spanishBuyingGuidance)) {
    if (!path.startsWith("/es/productos/")) continue;
    expect(indexableContent.paths).toContain(path);
    const refs = guide.body.match(/\b(?:DYS|LS|M)\d{3}(?: Print)?\b/g) ?? [];
    if (!refs.length) continue;
    const available = productsForCollection(path.split("/").pop()!).map(p => p.model_number);
    for (const ref of refs) expect(available).toContain(ref);
    for (const link of guide.links) expect(indexableContent.paths).toContain(link.href.split("#")[0]);
  }
});

test("review dates reflect edited content and preserve later work", () => {
  for (const path of ["/factory", "/fr", "/es/productos/thongs", "/guides", "/contact", "/it"]) {
    const entry = indexableContent.entries.find(e => e.path === path);
    expect((entry?.lastModified ?? "") >= "2026-12-23").toBe(true);
    expect(buyerReviewDate(path, "2027-01-06")).toBe("2027-01-06");
  }
  expect(buyerReviewDate("/unrelated", "2026-06-10")).toBe("2026-06-10");
});
