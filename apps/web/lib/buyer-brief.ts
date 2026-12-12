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
};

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
  if (from === costPath) {
    const units = search.get("units") || "";
    return {
      topic: "Itemized cost request",
      quantity: /^[1-9][0-9]{0,15}$/.test(units) && Number.isSafeInteger(Number(units)) ? units : "",
      notes: "Please itemize garments, labels, packaging, development and freight separately. Include the currency, delivery terms and quote validity."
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
  return;
}

export const sizes = ["S", "M", "L", "XL"];
export function stockExample() {
  return ["A", "B", "C"].map(name => ({ name: "Colour " + name, counts: ["8","12","12","8"] }));
}
export function summarizeStock(rows: ReturnType<typeof stockExample>) {
  const valid = rows.length === 3 && rows.every(row => row.counts.length === sizes.length && row.counts.every(n => /^\d{1,5}$/.test(n)));
  const totals = rows.map(row => row.counts.reduce((sum, n) => sum + Number(n), 0));
  const total = valid ? totals.reduce((sum, n) => sum + n, 0) : 0;
  const lines = rows.map((row, i) => (row.name.trim() || "Colour " + (i + 1)) + " · " +
    row.counts.map((n, j) => sizes[j] + " " + n).join(", ") + " (" + totals[i] + ")");
  return { totals, total, text: total ? ["DYS201 proposed split, subject to stock confirmation", ...lines].join("\n") : "" };
}

export function modelCode(slug: string) {
  return (slug.match(/-([a-z]+\d+(?:-(?:\d+|print))?)$/i)?.[1] ?? "").toUpperCase().replace(/-PRINT$/, " Print");
}
