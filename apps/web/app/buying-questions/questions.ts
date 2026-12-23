import womensCuts from "@/data/buying-questions/womens-cuts.json";
import mensCuts from "@/data/buying-questions/mens-cuts.json";
import seamlessActive from "@/data/buying-questions/seamless-active.json";
import fabricsCare from "@/data/buying-questions/fabrics-care.json";
import sizeReturns from "@/data/buying-questions/size-returns.json";
import sampling from "@/data/buying-questions/sampling.json";
import moqCost from "@/data/buying-questions/moq-cost.json";
import brandingPacking from "@/data/buying-questions/branding-packing.json";
import inspectionReorders from "@/data/buying-questions/inspection-reorders.json";
import complianceShipping from "@/data/buying-questions/compliance-shipping.json";

export const buyers: Record<string, string> = {
  brand: "Brand founders & product teams",
  retail: "Retailers & wholesale buyers",
  shopper: "Shoppers",
  online: "Online sellers",
  quality: "Quality & inspection teams",
  importer: "Importers & operations teams",
};

type Question = {
  id: string;
  buyer: string;
  scene: string;
  question: string;
  answer: string[];
  sources: string[];
  aliases?: string[];
};

export type Topic = { id: string; title: string; questions: Question[] };
export type Source = { label: string; href: string };

export const topics: Topic[] = [
  { id: "womens-cuts", title: "Women’s cuts & coverage", questions: womensCuts },
  { id: "mens-cuts", title: "Men’s cuts & fit", questions: mensCuts },
  { id: "seamless-active", title: "Seamless, swim & activewear", questions: seamlessActive },
  { id: "fabrics-care", title: "Fabrics, gussets & care", questions: fabricsCare },
  { id: "size-returns", title: "Sizing & returns", questions: sizeReturns },
  { id: "sampling", title: "Product development & samples", questions: sampling },
  { id: "moq-cost", title: "Minimums, quotes & costs", questions: moqCost },
  { id: "branding-packing", title: "Branding, labels & packing", questions: brandingPacking },
  { id: "inspection-reorders", title: "Inspection & reorders", questions: inspectionReorders },
  { id: "compliance-shipping", title: "Compliance & shipping", questions: complianceShipping },
];

export const sources: Record<string, Source> = {
  bikini: { label: "Bikini vs Brazilian underwear", href: "/resources/bikini-vs-brazilian-underwear" },
  boyshorts: { label: "Boyshort and long-leg fit guide", href: "/news/womens-boyshorts-vs-long-leg-underwear" },
  thongs: { label: "Thong, G-string and T-string guide", href: "/news/thong-vs-g-string-t-string-underwear-buyers" },
  women: { label: "Women’s underwear collection", href: "/products/womens-panties" },
  lace: { label: "Lace underwear collection", href: "/products/lace-underwear" },
  cotton: { label: "Cotton underwear collection", href: "/products/cotton-underwear" },
  blends: { label: "Pure cotton and cotton-spandex wash comparison", href: "/news/100-cotton-vs-cotton-spandex-underwear-labels" },
  men: { label: "Men’s underwear collection", href: "/products/mens-underwear" },
  trunks: { label: "Trunks vs boxer briefs sourcing guide", href: "/news/trunks-vs-boxer-briefs-sourcing-notes" },
  gusset: { label: "Gusset construction and quality checks", href: "/resources/gusset-construction-womens-underwear-comfort-qc" },
  dys302: { label: "DIYASI DYS302 thong and gusset specification", href: "/products/invisible-edge-cotton-gusset-thong-dys302" },
  noshow: { label: "Seamless vs no-show underwear guide", href: "/resources/seamless-vs-no-show-underwear" },
  seamless: { label: "Seamless underwear wholesale guide", href: "/guides/seamless-underwear-wholesale" },
  sportsbra: { label: "Sports bra support guide", href: "/resources/sports-bra-support-levels-small-yoga-brands" },
  swim: { label: "Ask about swimwear feasibility", href: "/contact#quote-form" },
  shape: { label: "Ask about shapewear feasibility", href: "/contact#quote-form" },
  yoga: { label: "Underwear and yoga wear quote checklist", href: "/resources/accurate-underwear-yoga-wear-manufacturing-quote" },
  fabrics: { label: "DIYASI fabric guide", href: "/fabrics" },
  sizes: { label: "Underwear sizing and labeling preparation", href: "/resources/us-eu-underwear-size-labeling-preparation-startup-brands" },
  sampling: { label: "Underwear sampling and timing guide", href: "/resources/underwear-sampling-lead-time-guide" },
  manufacturing: { label: "Underwear manufacturing process", href: "/guides/underwear-manufacturing-process" },
  moq: { label: "Underwear minimum order quantities", href: "/guides/underwear-moq-explained" },
  cost: { label: "Underwear manufacturing cost guide", href: "/guides/underwear-manufacturing-cost" },
  landed: { label: "Landed cost guide and calculator", href: "/resources/unit-cost-custom-underwear-manufacturing#cost-calculator" },
  oem: { label: "DIYASI OEM and private-label routes", href: "/oem-odm" },
  packaging: { label: "DIYASI labels and packaging", href: "/packaging" },
  packing: { label: "SKU, carton and packing-list guide", href: "/news/underwear-sku-carton-packing-list-guide" },
  factory: { label: "DIYASI factory and quality overview", href: "/factory" },
  reorder: { label: "Reorder planning after a small first run", href: "/resources/reorder-planning-after-low-moq-first-run" },
  "us-label": { label: "US underwear labeling evidence guide", href: "/news/us-underwear-label-evidence" },
  "eu-guide": { label: "EU textile rules for underwear buyers", href: "/news/eu-textile-rules-2026-underwear-buyers" },
  "ftc-fiber": { label: "US textile fiber rules · 16 CFR part 303", href: "https://www.govinfo.gov/content/pkg/CFR-2026-title16-vol1/xhtml/CFR-2026-title16-vol1-part303.html" },
  "ftc-care": { label: "FTC Care Labeling Rule · 16 CFR part 423", href: "https://www.govinfo.gov/content/pkg/CFR-2026-title16-vol1/pdf/CFR-2026-title16-vol1-part423.pdf" },
  "eu-textile": { label: "European Commission textile labeling guidance", href: "https://europa.eu/youreurope/business/product-rules-compliance/textiles-and-footwear/textile-label/index_en.htm" },
  "eu-reach": { label: "European Commission guide to REACH restrictions", href: "https://single-market-economy.ec.europa.eu/sectors/chemicals/reach/restrictions_en" },
  cpsc: { label: "CPSC clothing guidance", href: "https://www.cpsc.gov/FAQ/Clothing" },
  "cfr-flam": { label: "US clothing textile flammability · 16 CFR part 1610", href: "https://www.govinfo.gov/content/pkg/CFR-2025-title16-vol2/xhtml/CFR-2025-title16-vol2-part1610.html" },
  gs1: { label: "GS1 guidance on variant GTINs", href: "https://support.gs1.org/support/solutions/articles/43000734083-how-many-gs1-gtins-do-i-need-when-i-have-a-product-with-many-sizes-and-colours-" },
  oeko: { label: "OEKO-TEX Label Check", href: "https://www.oeko-tex.com/en/label-check" },
  incoterms: { label: "US International Trade Administration guide to Incoterms", href: "https://www.trade.gov/know-your-incoterms" },
  hts: { label: "US Harmonized Tariff Schedule", href: "https://hts.usitc.gov/" },
  taric: { label: "European Commission import tariff database", href: "https://taxation-customs.ec.europa.eu/customs/calculation-customs-duties/customs-tariff/eu-customs-tariff-taric_en" },
};
