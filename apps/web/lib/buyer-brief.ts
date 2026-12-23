import retiredStyles from "@/data/retired-styles.json";
import styles from "@/data/selection-styles.json";

export function stockStyles(from: string) {
  switch (from) {
    case "/products": return styles;
    case "/products/womens-panties": return styles.filter(p => p.gender === "women");
    case "/products/mens-underwear": return styles.filter(p => p.gender === "men");
    case "/products/mens-boxer-briefs": return styles.filter(p => p.gender === "men" && /boxer brief/i.test(p.fit));
    default: return [];
  }
}

export function sizeLabels(size: string) {
  return size.split(/size\s*-\s*/i)[1]?.split(/\s*\/\s*/) ?? [];
}

export const stockId = "low-rise-cotton-bikini-brief-dys201";
export const labelId = "lace-trim-cotton-brazilian-brief-ls006";
export const stockPath = "/manufacturers/low-moq-underwear-manufacturer";
export const labelPath = "/manufacturers/private-label-underwear-manufacturer";
export const costPath = "/resources/unit-cost-custom-underwear-manufacturing";
export const oemPath = "/manufacturers/custom-underwear-manufacturer";
export const seamlessPath = "/manufacturers/seamless-underwear-manufacturer";

export function stockLink(from: string) {
  return "/contact?from=" + encodeURIComponent(from) + "&productId=" + stockId + "&plan=stock120#quote-form";
}

export function costLink(units: number) {
  if (!Number.isSafeInteger(units) || units < 1) throw new Error("Invalid quantity");
  return "/contact?from=" + encodeURIComponent(costPath) + "&units=" + units + "#quote-form";
}

export type BuyerBrief = {
  topic: string;
  route?: "ready-stock" | "private-label" | "full-oem";
  quantity?: string;
  notes?: string;
  stock?: boolean;
  womens?: boolean;
  split?: { code: string; labels: string[] };
};

// These are editable questions, never accepted commercial terms or selected models.
const enquiryTemplates = new Map<string, BuyerBrief>();
const factoryReview = {
  topic: "Factory review",
  notes: "Please confirm the production address, which steps are completed there for my style and which are outsourced. What dated inspection records or line photos can you share for review?"
};
enquiryTemplates.set("/factory", factoryReview);
enquiryTemplates.set("/manufacturers/underwear-factory", factoryReview);
enquiryTemplates.set("/manufacturers/lingerie-supplier", {
  topic: "Lingerie stock and reorders",
  notes: "Please give the available sizes and colours for each style. Separate current stock from repeat production, including minimums and lead times for each."
});
enquiryTemplates.set("/manufacturers/private-label-lingerie", {
  topic: "Private label lingerie", route: "private-label",
  notes: "Please quote the garment, lace trim, branded label and retail pack separately. Which changes require a new sample or a separate minimum?"
});
enquiryTemplates.set("/news/underwear-size-range-catalogue-study", {
  topic: "Size range check",
  notes: "Please confirm the available sizes for each style and send finished garment measurements, grading and tolerances for the sizes I need."
});
enquiryTemplates.set("/resources/traceless-vs-seamless-underwear-yoga-brands", {
  topic: "Edge and gusset comparison",
  notes: "Please confirm the leg edge and gusset attachment for each style. Can I compare samples in the same size and review wash checks for the joins?"
});
const firstOrder = {
  topic: "First order planning",
  notes: "Please compare available stock with a branded first run. List size and colour restrictions, sample costs, minimums for each component and the steps needed before a repeat order."
};
enquiryTemplates.set("/resources/underwear-manufacturer-for-startup-brands", firstOrder);
enquiryTemplates.set("/guides/starting-an-underwear-brand", firstOrder);
enquiryTemplates.set("/guides", firstOrder);

// Only known entry points can seed the form. Never copy arbitrary URL text into an inquiry.
export function resolveBrief(search: Pick<URLSearchParams, "get">): BuyerBrief | undefined {
  const from = search.get("from") || "/resources/" + (search.get("resource") || "");
  const productId = search.get("productId");
  if (search.get("samples") === "1") {
    if (from === "/resources/gusset-construction-womens-underwear-comfort-qc" || from === "/resources/bikini-vs-brazilian-underwear" || from === "/products/seamless-underwear" || from === seamlessPath)
      return { topic: "Sample comparison", womens: true, notes: "Please confirm which matching sample sizes are available and quote each selected style separately." };
    if (/^\/(news|resources|products|manufacturers)\/[a-z0-9-]+$/.test(from) || from === "/fabrics")
      return { topic: "Sample shortlist", notes: "Please confirm sample availability, cost and lead time for each selected model." };
    return;
  }
  if (productId && search.get("source") === "product" && Object.prototype.hasOwnProperty.call(retiredStyles, productId)) {
    return {
      topic: "Alternative style request",
      notes: `My previous reference is ${productId}. Please suggest a current alternative and confirm the fit, fabric, minimum order and sample availability.`
    };
  }
  if (from === costPath) {
    const units = search.get("units") || "";
    return {
      topic: "Itemized cost request",
      quantity: /^[1-9][0-9]{0,15}$/.test(units) && Number.isSafeInteger(Number(units)) ? units : "",
      notes: "Please itemize garments, labels, packaging, development and freight separately. Include the currency, delivery terms and quote validity."
    };
  }
  if (productId && search.get("plan") === "stock120") {
    const item = stockStyles(from).find(p => p.slug === productId);
    if (item) return {
      topic: "Stock availability", route: "ready-stock", stock: true, womens: item.gender === "women",
      split: { code: item.model_number, labels: sizeLabels(item.size) },
      notes: "Please confirm availability by size and colour, the pack breakdown and the minimum for a repeat order. Flag any substitutions before quoting."
    };
  }
  const orderGuide = ["/guides/starting-an-underwear-brand", "/guides/underwear-moq-explained", "/guides/underwear-manufacturing-cost"].includes(from);
  if ((orderGuide && productId === stockId && search.get("plan") === "stock120") || from === stockPath || from === "/products/" + stockId || from === "/resources/120-pcs-moq-underwear-manufacturer") {
    const stock = productId === stockId && search.get("plan") === "stock120";
    return { topic: "Stock availability", route: "ready-stock", stock, womens: stock,
      notes: stock ? "Please check each requested size and colour and flag any substitutions before quoting." : "" };
  }
  if (from === labelPath || from === "/resources/private-label-underwear-manufacturer") {
    const sample = productId === labelId && search.get("plan") === "label";
    return { topic: "Private label", route: "private-label", womens: sample,
      notes: sample ? "Please quote a branded sample. Confirm separate minimums and setup costs for the garment, care label, waistband and retail pack." : "" };
  }
  if (from === oemPath) return { topic: "Original design development", route: "full-oem",
    notes: "Please confirm the first pattern fee, revision process and minimums for the proposed fabric and trims." };
  if (from === seamlessPath) return { topic: "Seamless development", womens: true,
    notes: "Please quote the requested gusset attachment and label changes separately and confirm the wash check for the sample." };
  if (!productId && !search.get("plan")) return enquiryTemplates.get(from);
  return;
}

export const sizes = ["S", "M", "L", "XL"];
const perColour: Record<number, number[]> = {
  4: [8, 12, 12, 8],
  5: [6, 9, 10, 9, 6],
  6: [4, 8, 10, 8, 6, 4],
  7: [2, 4, 6, 8, 8, 7, 5]
};
export function stockExample(labels: string[] = sizes) {
  const mix = perColour[labels.length] ?? labels.map((_, i) => Math.floor(40 / labels.length) + Number(i < 40 % labels.length));
  return ["A", "B", "C"].map(name => ({ name: "Colour " + name, counts: mix.map(String) }));
}
export function summarizeStock(rows: ReturnType<typeof stockExample>, labels = sizes, code = "DYS201") {
  const valid = rows.length === 3 && rows.every(row => row.counts.length === labels.length && row.counts.every(n => /^\d{1,5}$/.test(n)));
  const totals = rows.map(row => row.counts.reduce((sum, n) => sum + Number(n), 0));
  const total = valid ? totals.reduce((sum, n) => sum + n, 0) : 0;
  const lines = rows.map((row, i) => (row.name.trim() || "Colour " + (i + 1)) + " · " +
    row.counts.map((n, j) => labels[j] + " " + n).join(", ") + " (" + totals[i] + ")");
  return { totals, total, text: total ? [code + " proposed split, subject to stock confirmation", ...lines].join("\n") : "" };
}

export function modelCode(slug: string) {
  return (slug.match(/-([a-z]+\d+(?:-(?:\d+|print))?)$/i)?.[1] ?? "").toUpperCase().replace(/-PRINT$/, " Print");
}
