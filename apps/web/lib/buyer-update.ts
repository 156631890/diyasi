// Only pages with a substantive change in this release.
export const buyerUpdateDate = "2026-12-12";
const fitUpdates = new Set([
  "/news/womens-boyshorts-vs-long-leg-underwear",
  "/news/underwear-size-range-catalogue-study",
]);
export function newsReviewDate(path: string, original: string) {
  const review = fitUpdates.has(path) ? "2026-12-19" : buyerUpdatePaths.has(path) ? buyerUpdateDate : "";
  return review > original ? review : original;
}
export const buyerUpdatePaths = new Set<string>([
  ...fitUpdates,
  "/resources/gusset-construction-womens-underwear-comfort-qc",
  "/resources/bikini-vs-brazilian-underwear",
  "/resources/unit-cost-custom-underwear-manufacturing",
  "/products/seamless-underwear",
  "/manufacturers/private-label-underwear-manufacturer",
  "/manufacturers/low-moq-underwear-manufacturer",
  "/manufacturers/custom-underwear-manufacturer",
  "/products/bonded-brazilian-seamless-brief-dys323",
  "/products/lace-trim-cotton-brazilian-brief-ls006",
  "/manufacturers/seamless-underwear-manufacturer",
  "/products/low-rise-cotton-bikini-brief-dys201",
  "/contact",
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
  "/products/womens-panties",
  "/products/lace-underwear",
  "/products/thongs",
  "/products/cotton-underwear",
  "/products/cotton-thongs",
  "/products/high-waist",
  "/products/mens-underwear",
  "/products/mens-boxer-briefs",
  "/manufacturers/mens-underwear-manufacturer",
  "/fabrics",
  "/guides/starting-an-underwear-brand",
  "/guides/underwear-manufacturing-cost",
  "/guides/underwear-moq-explained",
  "/about",
  "/oem-odm",
  "/"
]);
