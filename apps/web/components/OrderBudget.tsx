"use client";

import Link from "next/link";
import { useState } from "react";
import { downloadCsv, makeCsv } from "@/lib/buyer-export";
import { budget, money, recover, type LaunchInputs } from "@/lib/order-budget";
import { useHydrated } from "./useHydrated";
import s from "./SampleChecks.module.css";

const example: LaunchInputs = {
  purchased: "120", available: "114", sold: "96", receipt: "5.00", fixed: "60", reserve: "60",
};
const fields = [
  ["purchased", "Pieces purchased"], ["available", "Sellable pieces"], ["sold", "Expected pieces sold"],
  ["receipt", "Net receipt per sale"], ["fixed", "Other fixed launch costs"], ["reserve", "Cash to keep after costs"],
] as const;

export function LaunchBudget() {
  const [v, set] = useState<LaunchInputs>(example);
  const ready = useHydrated();
  const result = budget(v);
  const ok = result.cap !== undefined;
  function download() {
    if (result.cap === undefined) return;
    const row = (desc: string, n: number | null) => [desc, n === null ? "No budget" : money(n)];
    downloadCsv(makeCsv([
      ["First order plan", "Amount in one currency or count"],
      ...fields.map(([key,label]) => [label, v[key].trim().replace(",", ".")]),
      ["Held back", result.held], ["Sellable but unsold", result.unsold],
      row("Net receipts before landed and fixed costs", result.revenue),
      row("Cash available after fixed costs and reserve", result.cap),
      row("Landed ceiling per purchased piece, rounded down", result.perBought),
      row("Landed ceiling per sellable piece, rounded down", result.perSellable),
      ["Scope", "Planning only. No revenue assumed for unsold pieces."],
    ]), "underwear-first-order-budget.csv");
  }
  return <section id="launch-budget" className={s.block} aria-labelledby="budget-heading">
    <h2 id="budget-heading">How much can you spend on your first order?</h2>
    <p>Suppose you buy 120 pieces, hold six back for samples and sell 96. At a net receipt of 5.00 per sale you collect 480.00. Allow 60.00 for launch costs and keep another 60.00 in cash. That leaves 360.00 for the entire landed order, or 3.00 per piece purchased.</p>
    <p className={s.note}>These figures illustrate a budget. Use one currency for all entries. Deduct discounts, selling fees and fulfilment from each sale before entering the net receipt. Keep the purchase, packing, freight and import charges in landed cost.</p>
    <fieldset disabled={!ready} className={s.fields}>
      <legend>Try a different sales forecast</legend>
      <div className={s.grid}>
        {fields.map(([k,label],i) => <label key={k}>{label}
          <input inputMode={i < 3 ? "numeric" : "decimal"} value={v[k]} onChange={e => set({ ...v, [k]: e.currentTarget.value })}
            autoComplete="off" maxLength={12} type="text" />
        </label>)}
      </div>
      <div className={s.row}>
        <button type="button" disabled={!ok} onClick={download}>Download budget (CSV)</button>
        <button type="button" onClick={() => set(example)}>Reset example</button>
      </div>
    </fieldset>
    <div className={s.summary} aria-live="polite">
      {result.cap === undefined ? <p>{result.error}</p> : <>
        <p>{result.held} held back · {result.unsold} sellable pieces left unsold · net receipts {money(result.revenue)}</p>
        {result.cap < 0 ? <strong>Short by {money(-result.cap)} before paying for the order.</strong> :
          <>
            <strong>Maximum landed total {money(result.cap)}</strong>
            <p>{money(result.perBought!)} per purchased piece · {money(result.perSellable!)} per sellable piece</p>
          </>}
      </>}
    </div>
    <p>Multiply pieces sold by the net receipt. Subtract fixed launch costs and the cash you want to keep. The two unit limits divide the same total by different quantities and round down to two decimals. Compare the total with the full supplier and shipping estimate.</p>
    <p className={s.note}>No resale value is assumed for leftover stock. Timing of deposits, tax recovery and customer payments can change the cash needed up front. Inputs stay in your browser.</p>
    <Link href="/resources/unit-cost-custom-underwear-manufacturing#cost-calculator" className={s.source}>Check the quote against your budget</Link>
  </section>;
}

export function SalesCheck({ total, sellable, currency }: { total: number; sellable: number; currency: string }) {
  const [net, setNet] = useState(""), [extra, setExtra] = useState("0");
  const value = recover(total, sellable, net, extra);
  return <div className={s.block}>
    <h3>How many sales cover this order?</h3>
    <p>Enter what you keep per piece after customer discounts, selling fees, delivery and other per-sale charges. Include only fixed costs outside the landed total.</p>
    <div className={s.grid}>
      <label>Net receipt per sale ({currency})
        <input type="text" inputMode="decimal" autoComplete="off" maxLength={12} value={net} onChange={e => setNet(e.currentTarget.value)} />
      </label>
      <label>Extra fixed costs ({currency})
        <input type="text" inputMode="decimal" autoComplete="off" maxLength={12} value={extra} onChange={e => setExtra(e.currentTarget.value)} />
      </label>
    </div>
    <div className={s.summary} role="status">
      {value ? <>
        <strong>{value.needed} sales needed · {sellable} pieces available</strong>
        <p>At {sellable} sales, {value.remaining < 0 ? "shortfall" : "cash left"} {currency} {money(Math.abs(value.remaining))}.</p>
        <p>Minimum net receipt if every sellable piece sells · {currency} {money(value.minReceipt)}</p>
      </> : <p>Enter a positive receipt and nonnegative fixed costs. Each amount, including the displayed landed total, must be below 100 million. Enter up to two decimals.</p>}
    </div>
    {value && <div className={s.row}><button type="button" onClick={() => downloadCsv(makeCsv([
      ["Order recovery", "Value", "Unit"],
      ["Displayed landed total", total.toFixed(2), currency],
      ["Extra fixed costs", extra.trim().replace(",", "."), currency],
      ["Net receipt per sale", money(value.receipt), currency],
      ["Cost to recover", money(value.target), currency],
      ["Sellable", sellable, "pieces"], ["Sales needed", value.needed, "pieces"],
      ["Minimum net receipt at full sell-through", money(value.minReceipt), currency],
      [value.remaining < 0 ? "Shortfall" : "Cash left", money(Math.abs(value.remaining)), currency],
    ]), "underwear-sales-needed.csv")}>Download sales check (CSV)</button></div>}
    <p className={s.note}>Sales needed = displayed landed total plus extra fixed costs, divided by the net receipt, rounded up to a whole piece. This assumes the same net receipt for each sale.</p>
  </div>;
}

export function RoundingExample() {
  return <section className={s.block} id="unit-cost-rounding">
    <h2>Will a net 2.29 per sale recover 660.00?</h2>
    <p>No. In the example below, 660.00 divided by 288 sellable pieces is about 2.29167. At 2.29 each, selling every piece brings in 659.52, leaving a 0.48 shortfall. At 2.30 each, 287 sales cover the order if there are no extra fixed costs.</p>
    <p>Use the full landed total to set the minimum receipt. The calculator shows a second check after you enter your costs. Retail prices also need to cover discounts and selling expenses.</p>
    <Link className={s.source} href="/guides/starting-an-underwear-brand#launch-budget">Set a budget for a first order with unsold sizes</Link>
  </section>;
}
