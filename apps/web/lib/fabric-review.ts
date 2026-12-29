import { catalogProducts } from "./catalog-source";
import { canonicalUrl } from "./site-config";

export const componentPath = "/news/cotton-gusset-vs-cotton-underwear-components";
export const constructionPath = "/resources/gusset-construction-womens-underwear-comfort-qc";
export const blendPath = "/news/100-cotton-vs-cotton-spandex-underwear-labels";

export const liningNotes = {
  cotton: { label: "100% cotton", check: "Check which edges are bonded or sewn and record their positions." },
  blend: { label: "95% cotton, 5% spandex", check: "Keep the stretch fibre on the lining line. Ask how the lining is attached." },
  modal: { label: "Modal, percentage unstated", check: "Request the fibre breakdown for the gusset before quoting a percentage." },
  unspecified: { label: "No separate gusset entry", check: "Ask for the lining specification and an inside photo before describing the gusset." },
};

function lining(fabric: string): keyof typeof liningNotes {
  const entry = fabric.split(/\bgusset\b/i)[1];
  if (!entry) return "unspecified";
  if (/100%\s*cotton/i.test(entry)) return "cotton";
  if (/95%\s*cotton.*5%\s*spandex/i.test(entry)) return "blend";
  if (/\bmodal\b/i.test(entry)) return "modal";
  throw new Error("Review the new gusset description before updating the fabric comparison.");
}

// Only these seven attachment methods were checked against the model descriptions.
const joins: Partial<Record<string, string>> = {
  DYS323: "Bonded", DYS322: "Bonded", DYS314: "Stitched", DYS311: "Stitched",
  DYS306: "Stitched", DYS302: "Stitched", DYS301: "Stitched",
};

export const reviewedFabrics = catalogProducts.map(({ model_number: model, slug, fabric, fit, rise }) => {
  const group = lining(fabric);
  return { model, slug, fabric, fit, rise, group, join: joins[model] ?? "" };
}).sort((a, b) => a.model.localeCompare(b.model, "en"));

export function fabricRecord(id: string) {
  const record = reviewedFabrics.find(item => item.model === id);
  if (!record) throw new Error("Missing referenced model " + id);
  return record;
}

export function reviewCsv() {
  const rows = [
    ["Reviewed", "Model", "Fit", "Rise", "Catalogue fabric (verbatim)", "Gusset entry", "Join (blank if not reviewed)", "Product", "Sample or lot", "Observation", "Evidence date"],
    ...reviewedFabrics.map(row => [
      "2026-12-30", row.model, row.fit, row.rise, row.fabric, liningNotes[row.group].label,
      row.join, canonicalUrl("/products/" + row.slug), "", "", "",
    ]),
  ];
  return rows.map(row => row.map(cell => '"' + cell.replaceAll('"', '""') + '"').join(",")).join("\n") + "\n";
}
