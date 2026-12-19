import type { CSSProperties } from "react";
import { stockExample, summarizeStock } from "@/lib/buyer-brief";
import s from "./BuyerTools.module.css";

type Rows = ReturnType<typeof stockExample>;
export default function StockGrid({ rows, labels, code, onChange, onDetach }: {
  labels: string[]; code: string;
  rows: Rows; onChange: (next: Rows) => void; onDetach: () => void;
}) {
  const { total, totals } = summarizeStock(rows, labels, code);
  function edit(index: number, value: string, size?: number) {
    onChange(rows.map((r, i) => i !== index ? r : size === undefined
      ? { ...r, name: value }
      : { ...r, counts: r.counts.map((n, j) => j === size ? value : n) }));
  }
  return <fieldset className={s.grid}>
    <legend>{code} · Edit the proposed stock split</legend>
    <p>Replace colour names and quantities as needed. Enter 0 for an unused size. Availability and minimums require confirmation.</p>
    {rows.map((row, i) => <div key={i} className={s.stockRow} style={{ "--columns": labels.length } as CSSProperties}>
      <label>Colour {i + 1}
        <input value={row.name} aria-label={"Colour " + (i + 1) + " name"} maxLength={32} onChange={e => edit(i, e.target.value)} />
      </label>
      {labels.map((size, j) => <label key={size}>{size}
        <input type="text" inputMode="numeric" required pattern="[0-9]{1,5}" maxLength={5}
          aria-label={"Colour " + (i + 1) + " size " + size}
          value={row.counts[j]} onChange={e => { if (/^\d*$/.test(e.target.value)) edit(i, e.target.value, j); }} />
      </label>)}
      <span>{totals[i]} pcs</span>
    </div>)}
    <strong role="status">{total ? total + " pieces requested" : "Complete the split with at least one piece."}</strong>
    <button type="button" className={s.link} onClick={onDetach}>Enter a quantity without this split</button>
  </fieldset>;
}
