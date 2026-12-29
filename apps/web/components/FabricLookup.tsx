"use client";

import { useState } from "react";
import type { reviewedFabrics, liningNotes } from "@/lib/fabric-review";
import styles from "./FabricReview.module.css";

type Props = { rows: typeof reviewedFabrics; notes: typeof liningNotes };

export default function FabricLookup({ rows, notes }: Props) {
  const [model, setModel] = useState("DYS323");
  const row = rows.find(r => r.model === model)!;
  return (
    <div className={styles.lookup}>
      <label>Look up a model
        <select value={model} onChange={event => setModel(event.currentTarget.value)}>
          {rows.map(item => <option key={item.slug} value={item.model}>{item.model} · {item.fit}</option>)}
        </select>
      </label>
      <div aria-live="polite" aria-atomic="true">
        <p><a href={"/products/" + row.slug}>{row.model} specification</a> · {row.rise}, {row.fit.toLowerCase()}</p>
        <p><strong>Catalogue wording</strong><br />{row.fabric}</p>
        <p><strong>{notes[row.group].label}{row.join && " · " + row.join}</strong><br />{notes[row.group].check}</p>
      </div>
    </div>
  );
}
