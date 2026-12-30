"use client";

import { useState } from "react";
import { scopeNames,janOctUsd,paired,valueAt,integer,change } from "@/lib/knit-trade";
import { Matrix } from "./EvidencePanel";
import s from "./SourcingEvidence.module.css";

export default function TradeExplorer() {
  const [scope,setScope] = useState("six");
  const before=paired(2025,scope), current=paired(2026,scope);
  const prevUsd=janOctUsd(2025,scope), nowUsd=janOctUsd(2026,scope);
  const annual=[2023,2024,2025].map(y => [String(y),valueAt(y,scope)] as const);
  const rows=[...annual,["Jan–Jun + Sep–Oct 2025",before] as const,["Jan–Jun + Sep–Oct 2026",current] as const];
  return <div className={s.box}>
    <div className={s.fields}>
      <label>Import codes
        <select value={scope} onChange={e => setScope(e.target.value)}>
          {["six","four","other",...Object.keys(scopeNames).filter(k => k.startsWith("61"))].map(k =>
            <option key={k} value={k}>{k.startsWith("61") ? k+" · " : ""}{scopeNames[k]}</option>)}
        </select>
      </label>
    </div>
    <div role="status" className={s.result}>
      <strong>January–October 2026 vs 2025</strong>
      <p>USD {integer(prevUsd)} to USD {integer(nowUsd)} · {change(nowUsd,prevUsd)}</p>
      <strong>January–June and September–October only</strong>
      <p>Value {change(current.usd,before.usd)} · Items {change(current.items,before.items)} · USD per item {change(current.each,before.each)}</p>
    </div>
    <Matrix caption={(scope.startsWith("61") ? scope + " · " : "") + scopeNames[scope]} heads={["Period","Import value (USD)","Items","USD per item"]}
      rows={rows.map(([label,x]) => [label,integer(x.usd),integer(x.items),x.each.toFixed(4)])}/>
  </div>;
}
