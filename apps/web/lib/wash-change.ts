// Work in hundredths of a centimetre so equal dimensions compare exactly.
function hundredths(input: string) {
  const value = input.trim().replace(",", ".");
  if (!/^(?:\d{1,3}(?:\.\d{1,2})?|\.\d{1,2})$/.test(value)) return null;
  const n = Math.round(Number(value) * 100);
  return n > 0 ? n : null;
}

export function changeAfterCare(before: string, after: string) {
  const start = hundredths(before);
  const end = hundredths(after);
  if ((before.trim() && !start) || (after.trim() && !end)) return "invalid";
  if (!start || !end) return "empty";
  const delta = end - start;
  const percent = (delta * 100) / start;
  const sign = delta > 0 ? "+" : "";
  const places = delta !== 0 && Math.abs(percent) < 0.005 ? 3 : 2;
  const rate = sign + percent.toFixed(places) + "%";
  return { cm: sign + (delta / 100).toFixed(2), rate, direction: delta > 0 ? "Increased" : delta < 0 ? "Decreased" : "Unchanged" };
}
