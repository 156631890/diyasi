"use client";
import { useState, type ReactNode } from "react";
import s from "./BuyerTools.module.css";

type Entry = { fit: string; finish: string; card: ReactNode };
export default function SeamlessGrid({ items, title }: { items: Entry[]; title: string }) {
  const [join, setJoin] = useState("");
  const [cut, setCut] = useState("");
  const filtered = items.filter(p => (!join || join === p.finish) && (!cut || cut === p.fit));
  return <>
    <div className={s.filters}>
      <label>Gusset finish
        <select value={join} onChange={e => setJoin(e.target.value)}>
          <option value="">All finishes</option>
          {[...new Set(items.map(i => i.finish))].map(n => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label>Cut
        <select value={cut} onChange={e => setCut(e.target.value)}>
          <option value="">All cuts</option>
          {[...new Set(items.map(i => i.fit))].map(n => <option key={n}>{n}</option>)}
        </select>
      </label>
      <span role="status">{filtered.length ? filtered.length + " of " + items.length + " styles" : "No match. Try another cut or finish."}</span>
      <button type="button" className={s.link} onClick={() => { setJoin(""); setCut(""); }}>Show all styles</button>
    </div>
    <div className="d-product-grid">
      <h2 className="sr-only">{title} models available for comparison</h2>
      {filtered.map(p => p.card)}
    </div>
  </>;
}
