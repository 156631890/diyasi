import { describe, it, expect } from "vitest";
import { buyerComparisons, modelMentions } from "./buyer-comparisons";
import { catalogProducts } from "./catalog-source";
import { matchesCollection } from "./collections";
import { isPublicPath } from "./public-routing";
import { resolveBrief, stockLink, stockId } from "./buyer-brief";
import { buyerUpdatePaths } from "./buyer-update";
import selection from "@/data/selection-styles.json";
import news from "@/data/news-articles.json";

describe("Buyer comparison and catalogue integrity", () => {
  it("only links actual models and public destinations", () => {
    for (const [path, item] of Object.entries(buyerComparisons)) {
      if (!item) throw new Error(path);
      expect(isPublicPath(path)).toBe(true);
      expect(buyerUpdatePaths.has(path)).toBe(true);
      expect(isPublicPath(item.link) || item.link === "/downloads/diyasi-size-comparison.csv").toBe(true);
      expect(new Set(item.models.map(([id]) => id)).size).toBe(2);
      const mentions = modelMentions(path).mentions;
      for (const [id] of item.models) {
        const p = catalogProducts.find(model => model.model_number === id);
        if (!p) throw new Error(id);
        expect(isPublicPath("/products/" + p.slug)).toBe(true);
        expect(mentions?.some(m => m["@id"].endsWith("/products/" + p.slug + "#product"))).toBe(true);
        if (path.startsWith("/products/")) expect(matchesCollection(p, path.slice(10))).toBe(true);
      }
    }
  });
  it("shares one up-to-date style list and omits internal data", () => {
    expect(selection.length).toBe(catalogProducts.length);
    for (const item of selection) {
      const original = catalogProducts.find(p => p.slug === item.slug);
      expect(original).toMatchObject(item);
      expect("source_urls" in item).toBe(false);
      expect("gallery_images" in item).toBe(false);
    }
  });
  it("keeps the stock draft opt-in and model-specific", () => {
    for (const slug of ["underwear-moq-explained", "underwear-manufacturing-cost", "starting-an-underwear-brand"]) {
      const from = "/guides/" + slug;
      const search = new URL(stockLink(from), "https://example.com").searchParams;
      expect(search.get("productId")).toBe(stockId);
      expect(resolveBrief(search)?.stock).toBe(true);
      expect(resolveBrief(new URLSearchParams({ from }))?.stock).toBeUndefined();
    }
  });
  it("keeps article snippets distinct", () => {
    expect(new Set(news.map(a => a.description)).size).toBe(news.length);
    expect(news.some(a => a.intro.includes("begin with the sample and component details"))).toBe(false);
  });
});
