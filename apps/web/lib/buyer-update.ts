// Only pages with a substantive change in this release.
export const buyerUpdateDate = "2026-12-12";
const december19Updates = new Set([
  "/products",
  "/products/womens-panties",
  "/products/mens-underwear",
  "/products/mens-boxer-briefs",
  "/products/seamless-underwear",
  "/contact",
  "/manufacturers/private-label-underwear-manufacturer",
  "/manufacturers/lingerie-manufacturer",
  "/manufacturers/lingerie-supplier",
  "/guides/starting-an-underwear-brand",
  "/news/womens-boyshorts-vs-long-leg-underwear",
  "/news/underwear-size-range-catalogue-study",
]);
export function buyerReviewDate(path: string, original: string) {
  const review = december19Updates.has(path) ? "2026-12-19" : buyerUpdatePaths.has(path) ? buyerUpdateDate : "";
  return review > original ? review : original;
}
export const buyerUpdatePaths = new Set<string>([
  ...december19Updates,
  "/resources/gusset-construction-womens-underwear-comfort-qc",
  "/resources/bikini-vs-brazilian-underwear",
  "/resources/unit-cost-custom-underwear-manufacturing",
  "/manufacturers/low-moq-underwear-manufacturer",
  "/manufacturers/custom-underwear-manufacturer",
  "/products/bonded-brazilian-seamless-brief-dys323",
  "/products/lace-trim-cotton-brazilian-brief-ls006",
  "/manufacturers/seamless-underwear-manufacturer",
  "/products/low-rise-cotton-bikini-brief-dys201",
  "/factory",
  "/manufacturers",
  "/manufacturers/underwear-factory",
  "/products/seamless-high-waist-full-brief-dys314",
  "/news/100-cotton-vs-cotton-spandex-underwear-labels",
  "/news/trunks-vs-boxer-briefs-sourcing-notes",
  "/news/cotton-gusset-vs-cotton-underwear-components",
  "/news/womens-boxer-vs-boyshort-underwear-names",
  "/news/underwear-fabric-gsm-thickness-opacity-guide",
  "/news/mens-briefs-vs-trunks-private-label-fit",
  "/news/thong-vs-g-string-t-string-underwear-buyers",
  "/news/tanga-vs-bikini-vs-thong-coverage-guide",
  "/resources/us-eu-underwear-size-labeling-preparation-startup-brands",
  "/resources/underwear-sampling-lead-time-guide",
  "/products/lace-underwear",
  "/products/thongs",
  "/products/cotton-underwear",
  "/products/cotton-thongs",
  "/products/high-waist",
  "/manufacturers/mens-underwear-manufacturer",
  "/fabrics",
  "/guides/underwear-manufacturing-cost",
  "/guides/underwear-moq-explained",
  "/about",
  "/oem-odm",
  "/"
]);
