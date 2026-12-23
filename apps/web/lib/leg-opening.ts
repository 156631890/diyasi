export type LegWidths = { relaxed: string; extended: string; rested: string };

export function compareLegOpening(values: LegWidths) {
  const widths = [values.relaxed, values.extended, values.rested].map(value => value.trim().replace(",", "."));
  if (widths.some(value => value !== "" && (!/^\d{1,4}(?:\.\d{1,3})?$/.test(value) || Number(value) <= 0))) {
    return { error: "Enter positive widths in centimetres, with up to three decimal places." };
  }
  if (widths.includes("")) return {};
  const [start, pulled, rested] = widths.map(Number);
  if (pulled < start || pulled < rested) {
    return { error: "Check the measurements. The width under load should be the largest." };
  }
  const change = (width: number) => Math.round((width - start) / start * 1000) / 10;
  return { extension: change(pulled), afterRest: change(rested) };
}
