"use client";

import { useState } from "react";
import Link from "next/link";
import { useSampleList } from "./SampleList";
import type { Style } from "@/lib/range-records";
import s from "./SourcingEvidence.module.css";

type Chart = Pick<Style,"model"|"chart"|"sizes"|"rows"|"href"|"flags"|"fit"|"male">;
const display = (a:number[]) => a.slice(0,2).join("–") + " cm / " + a.slice(2).join("–") + " in";

export default function RangeCheck({list}: {list: Chart[]}) {
  const { selected, addStyles } = useSampleList();
  const [key,setKey] = useState("DYS323");
  const [filter,setFilter] = useState("All");
  const choices = list.filter(x => filter === "All" || (filter === "Men" ? x.male : filter === "Women" ? !x.male : x.flags.length));
  const item = choices.find(x => x.model === key) ?? choices[0];
  const slug = item.href.slice("/products/".length);
  return <div className={s.box}>
    <div className={s.fields}>
      <label>Show models
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option><option>Women</option><option>Men</option><option>Flagged charts</option>
        </select>
      </label>
      <label>Exact model
        <select value={item.model} onChange={e => setKey(e.target.value)}>
          {choices.map(x => <option key={x.model} value={x.model}>{x.model} · {x.fit}</option>)}
        </select>
      </label>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p><strong>{item.model} · {item.fit}</strong> · Catalogue sizes {item.sizes.join(" / ")}</p>
      {item.flags.map(f => <p key={f} className={s.warn}>{f}</p>)}
      {item.male && <p>“Length” has no defined endpoints on the chart. Request a measured inseam separately. A 32–34 in waist converts to 81.28–86.36 cm, while the M row prints 80–85 cm.</p>}
    </div>
    <table className={s.table}>
      <caption>Printed values for {item.model}</caption>
      <thead><tr><th scope="col">Size</th><th scope="col">Waist</th><th scope="col">{item.male ? "Length" : "Hip"}</th></tr></thead>
      <tbody>{item.rows.map(row => <tr key={row.size}><th scope="row">{row.size}</th>
        <td data-label="Waist">{display(row.waist)}</td>
        <td data-label={row.hip ? "Hip" : "Length"}>{row.hip ? display(row.hip) : row.length![0]+" cm / "+row.length![1]+" in"}</td>
      </tr>)}</tbody>
    </table>
    <div className={s.links}>
      <a href={item.chart} data-size-chart={slug}>Open {item.model} chart image</a>
      <Link href={item.href}>See {item.model} details</Link>
      <button type="button" className={s.action} onClick={() => addStyles([slug])}>
        {selected.includes(slug) ? `Review ${item.model} in sample list` : `Add ${item.model} to sample list`}
      </button>
    </div>
  </div>;
}
