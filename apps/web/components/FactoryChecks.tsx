"use client";

import { useState, type ReactNode } from "react";
import { labelPlan, roll, runPlan, swatch } from "@/lib/sample-math";
import s from "./SourcingEvidence.module.css";

const print = (n:number, digits = 0) => n.toLocaleString("en-US", {maximumFractionDigits:digits});
const kits = {
  runs: {
    labels:["Total pieces","Colours","Sizes in each colour"], defaults:["120","3","4"],
    empty:"Use whole numbers for pieces, colours (up to 500) and sizes (up to 50).",
  },
  packs: {
    labels:["Garments","Garments per pack","Label minimum, if quoted","Pack minimum, if quoted"], defaults:["120","3","",""],
    empty:"Use positive whole numbers. Leave each unquoted minimum blank.",
  },
  weight: {
    labels:["Width (cm)","Height (cm)","Mass (g)"], defaults:["10","10","1.65"],
    empty:"Use dimensions from 1 to 500 cm and a mass of 0.001 to 50,000 g. Use up to four decimal places.",
  },
  roll: {
    labels:["Usable width (cm)","Finished fabric (g/m²)","Length (m)","USD per kg, if quoted"],defaults:["150","170","100",""],
    empty:"Check width (1–500 cm), weight (1–5,000 g/m²) and length (at least 0.01 m). Enter a positive rate or leave it blank.",
  },
};

type Kind = keyof typeof kits;
function answer(kind: Kind, [a,b,c,d]:string[]): ReactNode {
  if (kind === "runs") {
    const r = runPlan(a,b,c);
    if (!r) return null;
    return <>
      <strong>{print(r.runs)} size and colour {r.runs === 1 ? "combination" : "combinations"}</strong>
      <p>An even split gives {print(r.base)} pieces per combination{r.remainder ? " with " + print(r.remainder) + " left to assign" : ""}.</p>
      <p>Finished stock · {r.n < 100 ? "Below the 100–120 piece starting range." : "Request the stock grid for this mix."}
        {r.base === 0 && " Some combinations would have no pieces."}</p>
      <p>Made with stocked materials · {print(r.low)}–{print(r.high)} pieces for all runs.
        {r.n < r.low ? ` Add ${print(r.low-r.n)} to reach the lower end or reduce the number of runs.` :
          r.n < r.high ? " Check which minimum applies to each run." : " Confirm the allocation and trim minimums."}</p>
    </>;
  }
  if (kind === "packs") {
    const v = labelPlan(a,b,c,d);
    if (!v) return null;
    return <>
      <strong>{print(v.n)} sewn labels · {print(v.packs)} retail packs</strong>
      <p>{v.partial ? `The last pack holds ${v.partial} of ${v.per}. Add ${v.missing} garments for full packs, then update the label count.` :
        "The quantity fills every pack."}</p>
      <p>Label order · {v.labels == null ? "Minimum unconfirmed" : `${print(v.labels)} labels (${print(v.labels-v.n)} spare)`}</p>
      <p>Packaging order · {v.packaging == null ? "Minimum unconfirmed" : `${print(v.packaging)} packs (${print(v.packaging-v.packs)} spare)`}</p>
    </>;
  }
  if (kind === "weight") {
    const v = swatch(a,b,c);
    if (!v) return null;
    return <><strong>{v.gsm < .01 ? "Under 0.01" : print(v.gsm,2)} g/m²</strong> · {print(v.area,4)} cm² swatch
      <p>Mass in grams × 10,000 ÷ area in cm². Check the sample by touch and under stretch before judging softness or coverage.</p></>;
  }
  const v = roll(a,b,c,d);
  if (!v) return null;
  const value = (n:number) => n < .0001 ? "under 0.0001" : print(n,4);
  return <>
    <strong>{value(v.kg)} kg of fabric</strong> · {value(v.kgPerM)} kg per metre
    <p>{v.cost === null || v.perM === null ? "No price entered. Ask for the rate per kg." :
      `Fabric only · USD ${value(v.perM)} per metre, USD ${value(v.cost)} for this length.`}</p>
  </>;
}
export default function FactoryChecks({kind}:{kind:Kind}) {
  const kit = kits[kind];
  const [values,setValues] = useState(kit.defaults);
  const result = answer(kind,values);
  return <div className={s.box}>
    <div className={s.fields}>
      {kit.labels.map((label,i) => <label key={label}>{label}
        <input inputMode={kind === "weight" || kind === "roll" ? "decimal" : "numeric"}
          autoComplete="off" maxLength={14} value={values[i]}
          onChange={e => setValues(values.map((v,j) => i === j ? e.target.value : v))}/>
      </label>)}
    </div>
    <div className={s.result} role="status">{result ?? kit.empty}</div>
    <button type="button" className={s.text} onClick={() => setValues(kit.defaults)}>Restore example</button>
  </div>;
}
