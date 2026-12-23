import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { expect, test, vi } from "vitest";
import { generateMetadata } from "@/app/products/[productId]/page";
import sitemap from "@/app/sitemap";
import CatalogPage, { selectCatalog } from "@/components/CatalogPage";
import HomeCollection from "@/components/HomeCollection";
import { collectionBuyingGuides } from "@/lib/buyer-guidance";
import { catalogProducts } from "@/lib/catalog-source";
import { findCollection, matchesCollection } from "@/lib/collections";
import { isPublicPath } from "@/lib/public-routing";

vi.mock("next/navigation", async (importOriginal) => ({
  ...await importOriginal<typeof import("next/navigation")>(),
  usePathname: () => "/products",
}));

const shapes = [
  { slug: "bikini-panties", fit: "Bikini", models: ["DYS201", "DYS202", "DYS206"] },
  { slug: "brazilian-panties", fit: "Brazilian", models: ["DYS306", "DYS311", "DYS323", "LS006"] },
];

test("homepage shape links open collections while free search still finds men's bikini briefs", () => {
  const html = renderToStaticMarkup(createElement(HomeCollection, { products: catalogProducts }));
  for (const { slug, fit } of shapes) {
    expect(html).toContain('href="/products/' + slug + '"');
    expect(html).not.toContain("/products?q=" + fit.toLowerCase());
  }
  expect(selectCatalog({ q: "bikini" }).products.some(p => p.model_number === "M008")).toBe(true);
});

test.each(shapes)("$slug shows only its exact women's fit and links to real models and guides", ({ slug, fit, models }) => {
  const collection = findCollection(slug)!;
  const { products } = selectCatalog({}, collection);
  expect(products.map(p => p.model_number).sort()).toEqual(models);
  expect(products.every(p => p.gender === "women" && p.fit === fit)).toBe(true);
  expect(matchesCollection({ ...products[0], gender: "men" }, slug)).toBe(false);
  expect(matchesCollection({ ...products[0], fit: fit + " brief" }, slug)).toBe(false);
  const html = renderToStaticMarkup(createElement(CatalogPage, { collection }));
  expect(html).toContain(collection.title);
  expect(html).toContain(collectionBuyingGuides[slug].heading);
  for (const p of products) {
    expect(html).toContain('href="/products/' + p.slug + '"');
    expect(html).toContain(p.model_number);
  }
  for (const { href } of collectionBuyingGuides[slug].links) {
    expect(isPublicPath(href)).toBe(true);
    expect(html).toContain('href="' + href + '"');
  }
});

test.each(shapes)("$slug has one English canonical URL and keeps searches and sorts out of the index", async ({ slug }) => {
  const path = "/products/" + slug;
  const canonical = "https://www.yiwudiyasidress.com" + path;
  const params = Promise.resolve({ productId: slug });
  const meta = await generateMetadata({ params });
  expect(meta.alternates?.canonical).toBe(canonical);
  expect(meta.alternates?.languages).toBeUndefined();
  expect(meta.robots).not.toMatchObject({ index: false });
  expect(isPublicPath(path)).toBe(true);
  expect(sitemap().filter(entry => entry.url === canonical)).toHaveLength(1);
  for (const query of [{ q: "cotton" }, { sort: "model" }]) {
    const filtered = await generateMetadata({ params, searchParams: Promise.resolve(query) });
    expect(filtered.robots).toMatchObject({ index: false, follow: true });
    expect(filtered.alternates?.canonical).toBe(canonical);
  }
});
