import { expect, test } from "vitest";
import retiredStyles from "@/data/retired-styles.json";
import { legacyResponse } from "@/lib/legacy-catalogue";
import { resolveBrief } from "@/lib/buyer-brief";
import { isPublicPath } from "@/lib/public-routing";
import { catalogProducts } from "@/lib/catalog-source";

const url = (path: string) => new URL(path, "https://www.yiwudiyasidress.com");

test("each archived listing has a real guide and an optional alternative request", async () => {
  for (const id of Object.keys(retiredStyles)) {
    const path = "/products/" + id;
    expect(isPublicPath(path)).toBe(false);
    const response = legacyResponse(url(path), "GET")!;
    expect(response.status).toBe(410);
    expect(response.headers.get("X-Robots-Tag")).toContain("noindex");
    expect(response.headers.has("location")).toBe(false);
    const html = await response.text();
    expect(html).toContain("productId=" + id);
    const link = html.match(/<nav><a href="([^"]+)"/)?.[1];
    expect(link && isPublicPath(link)).toBe(true);
    expect(legacyResponse(url(path), "HEAD")?.body).toBeNull();
    const query = new URLSearchParams({ source: "product", productId: id });
    expect(resolveBrief(query)?.notes).toContain(id);
    expect(resolveBrief(query)?.stock).toBeUndefined();
  }
});

test("route handling does not affect active products, arbitrary references, submissions or other filters", () => {
  for (const item of catalogProducts) expect(legacyResponse(url("/products/" + item.slug), "GET")).toBeUndefined();
  for (const path of ["/products/DYS-1234567890123", "/products/__proto__", "/products?category=Other",
    "/products?category=Men+Underwear&q=test", "/products?category=Men+Underwear&category=x",
    "/products?category=Men+Underwear&page=2", "/products?category=Men+Underwear&sort=name"]) {
    expect(legacyResponse(url(path), "GET")).toBeUndefined();
  }
  expect(legacyResponse(url("/products/" + Object.keys(retiredStyles)[0]), "POST")).toBeUndefined();
  expect(resolveBrief(new URLSearchParams("source=product&productId=__proto__"))).toBeUndefined();
  expect(resolveBrief(new URLSearchParams("source=product&productId=DYS-1234567890123"))).toBeUndefined();
  for (const path of ["/products/bras", "/products/activewear", "/brand-quiz"]) {
    expect(legacyResponse(url(path), "GET")?.status).toBe(410);
  }
});

test.each([
  ["Men Underwear", "mens-underwear"], ["Women's Panties / Bikini", "bikini-panties"],
  ["Women's Panties / Thongs", "thongs"], ["Women's Panties / Boyshorts", "everyday-cotton-boyshort-dys214"],
  ["Women's Panties / Laser Cut Seamless Panties", "seamless-underwear"]
])("retired category %s resolves in one step while keeping attribution", (category, slug) => {
  const old = url("/products?utm_source=mail");
  old.searchParams.set("category", category);
  const redirect = legacyResponse(old, "GET")!;
  expect(redirect.status).toBe(308);
  const target = url("/products/" + slug + "?utm_source=mail");
  expect(redirect.headers.get("location")).toBe(target.href);
  expect(isPublicPath(target.pathname)).toBe(true);
  expect(legacyResponse(target, "GET")).toBeUndefined();
});
