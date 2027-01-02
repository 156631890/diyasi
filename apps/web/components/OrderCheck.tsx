"use client";

import { useState } from "react";
import Link from "next/link";
import { downloadCsv, makeCsv } from "@/lib/buyer-export";
import { useSampleList } from "./SampleList";
import { usd, orderLines, enquiryPieces, type QuoteStyle } from "@/lib/sample-math";
import { canonicalUrl } from "@/lib/site-config";
import s from "./SourcingEvidence.module.css";

type Line = { model:string; units:string };
export default function OrderCheck({list}:{list:QuoteStyle[]}) {
  const [lines,setLines] = useState<Line[]>([{model:"DYS201",units:"120"},{model:"DYS323",units:"120"}]);
  const { addStyles } = useSampleList();
  const next = list.find(x => !lines.some(row => row.model === x.model));
  const plan = orderLines(lines.map(row => ({ style: list.find(x => x.model === row.model)!, units:row.units })));
  const pieces = enquiryPieces(plan);
  const edit = (i:number,patch:Partial<Line>) => setLines(lines.map((row,j) => i === j ? {...row,...patch} : row));
  const exportRows = () => {
    if (!plan.total) return;
    downloadCsv(makeCsv([
      ["Exact model","Fit","Requested pcs","Catalogue MOQ per style","Short of MOQ","Reference price USD","Price checked","Goods reference USD if MOQ met","Product","Size and colour split","Confirmed quantity","Written quote USD"],
      ...plan.lines.map(({ style:x,n,short,subtotal }) => [x.model,x.fit,n,x.min,short,(x.cents/100).toFixed(2),x.priceDate,
        short === 0 ? (subtotal!/100).toFixed(2) : "",canonicalUrl(x.href),"","",""]),
    ]),"diyasi-wholesale-request.csv");
  };
  return <div className={s.box}>
    {plan.lines.map(({style:x,n,short,subtotal},i) => <div key={i} className={s.line}>
      <div className={s.fields}>
        <label>Style {i+1}<select value={x.model} onChange={e => edit(i,{model:e.target.value})}>
          {list.map(p => <option key={p.model} value={p.model}>{p.model} · {p.fit}</option>)}
        </select></label>
        <label>Pieces for style {i+1}<input inputMode="numeric" value={lines[i].units} maxLength={12} onChange={e => edit(i,{units:e.target.value})}/></label>
      </div>
      <p><Link href={x.href}>{x.model}</Link> · {usd(x.cents)} each · {x.min} pcs per style · {" "}
        {n === null ? "Enter a positive whole number." : short ? `${short} more to reach this minimum.` : usd(subtotal!)}</p>
      {lines.length > 1 && <button type="button" className={s.text} onClick={() => setLines(lines.filter((_,j) => i !== j))}>Remove style {i+1}</button>}
    </div>)}
    <div className={s.result} role="status">
      {plan.duplicate ? "Combine duplicate models in one line before comparing totals." :
        !plan.total ? "Use whole quantities from 1 to 9,999,999." :
        <><strong>{plan.total.toLocaleString("en-US")} pieces</strong> · {plan.goods !== null ? usd(plan.goods) + " for goods only" :
          `Check ${plan.short} more pieces across the short lines before using a total.`}</>}
    </div>
    <div className={s.links}>
      {next && lines.length < 6 && <button type="button" className={s.text} onClick={() => setLines([...lines,{model:next.model,units:String(next.min)}])}>Add a style</button>}
      <button type="button" disabled={!plan.total} className={s.action} onClick={exportRows}>Download my request (CSV)</button>
      <button type="button" disabled={!pieces} className={s.action} onClick={() => {
        if (pieces) addStyles(Object.keys(pieces), pieces);
      }}>Review quantities in enquiry</button>
    </div>
    <p className={s.info}>This adds these styles to your sample list and updates their quantities in the draft. Other selections stay in your list. Review before sending.</p>
  </div>;
}
