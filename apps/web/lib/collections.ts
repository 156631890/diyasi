import { catalogProducts, type CatalogProduct } from "./catalog-source";

export const collections = [
  {
    slug: "womens-panties",
    title: "Wholesale Women's Panties",
    seoTitle: "Wholesale Women's Panties by Style and Order Quantity",
    short: "For her",
    eyebrow: "Everyday, considered",
    description:
      "Build a wholesale request from 29 women’s styles. Check 120-piece minimums by style, estimate goods costs and ask about individual dispatch.",
    imageModel: "LS006",
  },
  {
    slug: "bikini-panties",
    title: "Wholesale Women's Bikini Panties",
    seoTitle: "Wholesale Bikini Panties | Low & Regular Rise Cotton",
    short: "Bikini",
    eyebrow: "Two rises, three cuts",
    description:
      "Compare three women's cotton bikini briefs for wholesale. Check low and regular rises, leg openings and waistband fit before choosing samples for your range.",
    imageModel: "DYS201",
  },
  {
    slug: "brazilian-panties",
    title: "Wholesale Brazilian Panties",
    seoTitle: "Wholesale Brazilian Panties | Lace Trim & Seamless",
    short: "Brazilian",
    eyebrow: "A closer look at coverage",
    description:
      "Compare lace-trim cotton and seamless Brazilian panties for wholesale. Choose a rise, check rear coverage and compare bonded and stitched cotton gussets.",
    imageModel: "LS006",
  },
  {
    slug: "cotton-underwear",
    title: "Wholesale Cotton Underwear",
    seoTitle: "Wholesale Cotton Underwear, Boyshorts and Briefs",
    short: "Cotton",
    eyebrow: "Soft by nature",
    description:
      "Source cotton-spandex underwear from DIYASI: bikinis, briefs, boyshorts and thongs. Compare model measurements and component fabrics for your wholesale order.",
    imageModel: "DYS201",
  },
  {
    slug: "cotton-thongs",
    title: "Wholesale Cotton Thongs",
    seoTitle: "Wholesale Cotton Thongs | Tangas & String Styles",
    short: "Cotton thongs",
    eyebrow: "Cotton, less coverage",
    description:
      "Compare DIYASI cotton-spandex thongs in regular and high-rise cuts. Check back width, rise and gusset details before requesting wholesale samples and a quote.",
    imageModel: "DYS224",
  },
  {
    slug: "lace-underwear",
    title: "Wholesale Lace Panties & Thongs",
    seoTitle: "Wholesale Lace Panties, Briefs and Thongs by Style",
    short: "Lace",
    eyebrow: "The delicate details",
    description:
      "Compare three lace-trim cotton cuts, check the blend of each component and plan separate 120-piece minimums for a brief and thong.",
    imageModel: "LS006",
  },
  {
    slug: "seamless-underwear",
    title: "Wholesale Seamless Underwear",
    seoTitle: "Wholesale Laser-Cut Seamless Underwear with Cotton Gussets",
    short: "Seamless",
    eyebrow: "Less is lovely",
    description:
      "Compare seven seamless styles with 100% cotton gussets. See which laser-cut briefs use bonding or stitching and check the cost of 120 pieces.",
    imageModel: "DYS323",
  },
  {
    slug: "thongs",
    title: "Wholesale Thongs: Cotton, Lace & Seamless",
    seoTitle: "Wholesale Thongs in Cotton, Lace and Seamless Styles",
    short: "Thongs & tangas",
    eyebrow: "Find your shape",
    description:
      "Compare wholesale thongs by back width, rise and gusset. Choose a high-waist cotton style, lace trim or a laser-cut edge and request a sample.",
    imageModel: "DYS224",
  },
  {
    slug: "high-waist",
    title: "High Waisted Underwear Supplier: Briefs and Thongs",
    seoTitle: "High Waisted Underwear Supplier: Briefs and Thongs",
    short: "High waist",
    eyebrow: "Comfort with coverage",
    description:
      "Compare a high waisted underwear supplier by front/back rise and coverage. Review DIYASI cotton and seamless briefs and high-rise thongs before sampling.",
    imageModel: "DYS219",
  },
  {
    slug: "mens-underwear",
    title: "Wholesale Men's Underwear",
    seoTitle: "Wholesale Men’s Underwear, Trunks and Boxer Briefs",
    short: "For him",
    eyebrow: "Made for the everyday",
    description:
      "Compare 16 men’s wholesale styles in eight plain and printed pairs. Check cuts, chart lengths and per-piece prices before requesting stock.",
    imageModel: "M001",
  },
  {
    slug: "mens-boxer-briefs",
    title: "Wholesale Men's Boxer Briefs",
    seoTitle: "Wholesale Men’s Boxer Briefs in Plain and Printed Styles",
    short: "Boxer briefs",
    eyebrow: "Longer leg, considered fit",
    description:
      "Compare five men’s boxer brief styles by inseam, waistband and print. Edit a 120-piece size mix for a stock check or request custom waistband details.",
    imageModel: "M005",
  },
] as const;
export type Collection = (typeof collections)[number];
export function findCollection(slug: string) {
  return collections.find((item) => item.slug === slug);
}
export function matchesCollection(product: CatalogProduct, slug: string) {
  if (slug === "womens-panties") return product.gender === "women";
  if (slug === "bikini-panties")
    return product.gender === "women" && product.fit === "Bikini";
  if (slug === "brazilian-panties")
    return product.gender === "women" && product.fit === "Brazilian";
  if (slug === "cotton-thongs")
    return product.collection === "cotton-underwear" &&
      /thong|tanga|string/i.test(product.fit);
  if (slug === "thongs")
    return (
      product.gender === "women" && /thong|tanga|string/i.test(product.fit)
    );
  if (slug === "high-waist")
    return product.gender === "women" && /high/i.test(product.rise);
  if (slug === "mens-boxer-briefs")
    return product.collection === "mens-underwear" &&
      /boxer brief/i.test(product.fit);
  return product.collection === slug;
}
export function collectionImage(collection: Collection) {
  return catalogProducts.find((p) => p.model_number === collection.imageModel)!
    .image_url;
}
export function productsForCollection(slug: string) {
  return catalogProducts.filter((p) => matchesCollection(p, slug));
}
export function productByModel(model: string) {
  return catalogProducts.find((p) => p.model_number === model)!;
}
