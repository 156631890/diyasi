import { catalogProducts } from "./catalog-source";
import { sizeLabels } from "./buyer-brief";
import { printedRows } from "./printed-ranges";
import { fabricRecord, liningNotes } from "./fabric-review";
import { canonicalUrl } from "./site-config";

export const rangesPath = "/resources/us-eu-underwear-size-labeling-preparation-startup-brands";
export const chartsFile = "/downloads/diyasi-printed-size-rows-20261230.csv";
export const stylesFile = "/downloads/diyasi-style-requests-20261230.csv";
export const reviewed = "2026-12-30";

export const styles = catalogProducts.map(p => {
  const model = p.model_number;
  const rows = printedRows(model, p.size_chart_image);
  const sizes = sizeLabels(p.size);
  const catalogue = sizes.map(s => s === "XXL" ? "2XL" : s);
  const onlyList = sizes.filter((s,i) => !rows.some(row => row.size === catalogue[i]));
  const onlyChart = rows.filter(row => !catalogue.includes(row.size)).map(row => row.size);
  const checkHip = rows.some(row => row.hip?.[1] === 100 && row.hip[3] === 38.25);
  const fabric = fabricRecord(model);
  const flags = [
    ...(checkHip ? ["M hip ends at 100 cm and 38.25 in. Confirm the upper limit."] : []),
    ...(onlyList.length ? ["Missing from chart: " + onlyList.join(", ") + ". Request a graded row."] : []),
    ...(onlyChart.length ? ["Chart only: " + onlyChart.join(", ") + ". Check availability."] : []),
    ...(model === "M004" ? ["Length jumps from S 23 cm to M 45 cm. Verify the chart and measuring points."] : []),
  ];
  if (p.price_currency !== "USD" || !/^\d+\.\d{2}$/.test(p.price_from)) throw new Error("Review catalogue price for " + model);
  return {
    model, rows, sizes, onlyList, onlyChart, flags, checkHip,
    male: p.gender === "men", fit: p.fit, rise: p.rise, group: p.collection,
    chart: p.size_chart_image, href: "/products/" + p.slug, fabric: p.fabric,
    lining: liningNotes[fabric.group].label, join: fabric.join,
    cents: Math.round(Number(p.price_from) * 100), min: p.moq_pieces,
    priceDate: p.price_checked_at,
  };
}).sort((a,b) => a.model.localeCompare(b.model,"en"));

export type Style = (typeof styles)[number];
export function style(model: string) {
  const found = styles.find(x => x.model === model);
  if (!found) throw new Error("Unknown model " + model);
  return found;
}

function csv(rows: (string | number)[][]) {
  return rows.map(row => row.map(value => {
    const s = String(value);
    if (/^\s*[=+@-]/.test(s)) throw new Error("Check CSV source");
    return '"' + s.replaceAll('"','""') + '"';
  }).join(",")).join("\n") + "\n";
}

export function rangesCsv() {
  return csv([
    ["Chart review", "Exact model", "Fit", "Size", "Waist low cm", "Waist high cm", "Waist low in", "Waist high in",
      "Hip low cm", "Hip high cm", "Hip low in", "Hip high in", "Chart length cm (inseam unverified)", "Chart length in",
      "Catalogue sizes", "Row in catalogue", "Model checks", "Chart image", "Product"],
    ...styles.flatMap(x => x.rows.map(row => [
      reviewed,x.model,x.fit,row.size,...row.waist,...(row.hip ?? ["","","",""]),...(row.length ?? ["",""]),
      x.sizes.join(" / "),x.onlyChart.includes(row.size) ? "No" : "Yes", x.flags.join(" "),canonicalUrl(x.chart),canonicalUrl(x.href),
    ])),
  ]);
}

export function styleRequestsCsv() {
  return csv([
    ["Model","Fit","Rise","Body and components as listed","Gusset entry","Gusset join if reviewed",
      "Catalogue sizes","Sizes in image","Checks before labelling","Catalogue minimum per style (pcs)",
      "Reference USD per piece","Price checked","At catalogue minimum USD (goods only)","Product","Chart image",
      "Requested quantity","Size and colour split","Sample reference","Confirmed unit quote","Quote expiry","Confirmed minimum by component"],
    ...styles.map(x => [x.model,x.fit,x.rise,x.fabric,x.lining,x.join,x.sizes.join(" / "),
      x.rows.map(r => r.size).join(" / "),x.flags.join(" "),x.min,(x.cents/100).toFixed(2),x.priceDate,
      (x.min*x.cents/100).toFixed(2),canonicalUrl(x.href),canonicalUrl(x.chart),"","","","","",""]),
  ]);
}
