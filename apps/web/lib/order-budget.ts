// These two steps use whole pieces and a single currency with two decimal places.
// Amounts are integer hundredths until the final display.
export function money(n: number) {
  const abs = Math.abs(n);
  return (n < 0 ? "-" : "") + String(Math.floor(abs / 100)) + "." + String(abs % 100).padStart(2, "0");
}

function amount(raw: string) {
  const text = raw.trim().replace(",", ".");
  if (!/^\d{1,8}(?:\.\d{1,2})?$/.test(text)) return null;
  const [main, cents = ""] = text.split(".");
  return Number(main) * 100 + Number(cents.padEnd(2, "0"));
}

function pieces(raw: string) {
  const s = raw.trim();
  return /^\d{1,7}$/.test(s) && Number(s) <= 1000000 ? Number(s) : null;
}

export type LaunchInputs = {
  purchased: string; available: string; sold: string;
  receipt: string; fixed: string; reserve: string;
};

export function budget(v: LaunchInputs) {
  const purchased = pieces(v.purchased), available = pieces(v.available), sold = pieces(v.sold);
  const receipt = amount(v.receipt), fixed = amount(v.fixed), reserve = amount(v.reserve);
  if (purchased === null || available === null || sold === null || !purchased || !available ||
      available > purchased || sold > available) {
    return { error: "Use whole pieces. Purchase and sellable counts must be 1 to 1,000,000. Sold cannot exceed sellable, and sellable cannot exceed purchased." };
  }
  if (receipt === null || !receipt || fixed === null || reserve === null) {
    return { error: "Enter a positive net receipt and nonnegative costs and reserve. Use up to eight digits before the decimal and two after it." };
  }
  const revenue = sold * receipt;
  if (!Number.isSafeInteger(revenue)) return { error: "Reduce the quantity or receipt to keep the calculation precise." };
  const cap = revenue - fixed - reserve;
  return {
    purchased, available, sold, revenue, cap,
    perBought: cap < 0 ? null : Math.floor(cap / purchased),
    perSellable: cap < 0 ? null : Math.floor(cap / available),
    held: purchased - available, unsold: available - sold,
  };
}

export function recover(total: number, sellable: number, net: string, extra: string) {
  if (!Number.isSafeInteger(sellable) || sellable < 1 || !Number.isFinite(total) || total < 0) return null;
  const receipt = amount(net), fixed = amount(extra);
  const cost = amount(total.toFixed(2));
  if (receipt === null || !receipt || fixed === null || cost === null) return null;
  const target = cost + fixed;
  const remaining = sellable * receipt - target;
  if (!Number.isSafeInteger(sellable * receipt) || !Number.isSafeInteger(remaining)) return null;
  return {
    target, remaining, receipt,
    needed: Math.ceil(target / receipt),
    minReceipt: Math.ceil(target / sellable),
  };
}
