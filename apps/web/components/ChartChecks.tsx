"use client";

import Link from "next/link";
import { useState } from "react";
import { chartImage, checkTrunks, compareCuts, cuts, lengths, otherUnit, waistBands, type Unit } from "@/lib/fit-charts";
import { useHydrated } from "./useHydrated";
import s from "./SampleChecks.module.css";

const cmHints = { cm: ["79", "105"], in: ["31", "41.5"] };
const waistHints = { cm: "82", in: "33" };
const unitNames = { cm: "Centimetres", in: "Inches" };

function UnitField({ unit, onUnit }: { unit: Unit; onUnit: (u: Unit) => void }) {
  return <label>Chart column
    <select value={unit} onChange={e => onUnit(e.currentTarget.value as Unit)}>
      <option value="cm">Centimetres</option><option value="in">Inches</option>
    </select>
  </label>;
}

function Input({ title, value, set }: { title: string; value: string; set: (v: string) => void }) {
  return <label>{title}
    <input type="text" autoComplete="off" value={value} inputMode="decimal" maxLength={7}
      onChange={event => set(event.currentTarget.value)} />
  </label>;
}

function Source({ model, image }: { model: string; image: string }) {
  return <a className={s.source} href={chartImage(image)} target="_blank" rel="noopener noreferrer">View {model} chart</a>;
}

export function WomenChart() {
  const [unit, setUnit] = useState<Unit>("cm");
  const [waist, setWaist] = useState("79");
  const [hip, setHip] = useState("105");
  const ready = useHydrated();
  const results = compareCuts(waist, hip, unit);
  function reset(u: Unit) {
    setUnit(u);
    setWaist(cmHints[u][0]);
    setHip(cmHints[u][1]);
  }
  return <section id="compare-three-cuts" className={s.block} aria-labelledby="cuts-heading">
    <h2 id="cuts-heading">Can the same measurements mean M and L?</h2>
    <p>Yes. A 79 cm waist and a 105 cm hip fall in M on the DYS214 boyshort and DYS210 long-leg brief charts. Both measurements fall in L on the DYS215 boxer chart. Start with body measurements, then check the leg opening on a sample.</p>
    <fieldset disabled={!ready} className={s.fields}>
      <legend>Compare the three printed charts</legend>
      <div className={s.grid}>
        <UnitField unit={unit} onUnit={u => { setUnit(u); setWaist(""); setHip(""); }} />
        <Input title={`Waist (${unit})`} value={waist} set={setWaist} />
        <Input title={`Fullest hip (${unit})`} value={hip} set={setHip} />
      </div>
      <p className={s.note}>Enter both measurements in the same unit. Changing columns clears your entries. The tool checks the printed ranges without rounding you into the next size.</p>
      <div className={s.row}>
        <button type="button" onClick={() => reset("in")}>Try 31 and 41.5 in</button>
        <button type="button" onClick={() => reset("cm")}>Reset to 79 and 105 cm</button>
      </div>
    </fieldset>
    <div aria-live="polite" className={s.results}>
      {results ? cuts.map(({ name, model, image }, i) => {
        const r = results[i], row = r.row;
        return <div className={s.result} key={model}>
          <h3>{model} · {name}</h3>
          <strong>{row ? `${row[0]}${r.chartOnly ? " · chart only" : " · both measurements"}` : "No single row matches"}</strong>
          {row ? <p>Waist {row[1]}–{row[2]} {unit} · hip {row[3]}–{row[4]} {unit}</p> :
            <p>Waist {r.waist || "outside a printed range"} · hip {r.hip || "outside a printed range"}. Check both measurements with the maker.</p>}
          {r.chartOnly && <p>The image includes 2XL. The catalogue lists S to XL. Confirm that 2XL can be supplied before sampling.</p>}
          {r.differs && <p>The {otherUnit(unit)} column gives {r.other.row?.[0] || "no joint match"} after conversion. Confirm the intended chart column.</p>}
          <Source model={model} image={image} />
        </div>;
      }) : <p>Enter two positive measurements with up to two decimal places.</p>}
    </div>
    <details className={s.details}>
      <summary>Read all 13 rows in {unitNames[unit].toLowerCase()}</summary>
      {cuts.map(c => <table key={c.model}>
        <caption>{c.model} · {c.name}</caption>
        <thead><tr><th scope="col">Size</th><th scope="col">Waist ({unit})</th><th scope="col">Hip ({unit})</th></tr></thead>
        <tbody>{c.chart[unit].map(r => <tr key={r[0]}>
          <th scope="row">{r[0]}{r[0] === "2XL" ? "*" : ""}</th>
          <td>{r[1]}–{r[2]}</td><td>{r[3]}–{r[4]}</td>
        </tr>)}</tbody>
      </table>)}
      <p>* The DYS214 chart shows 2XL beyond the S–XL catalogue range. Check availability separately.</p>
    </details>
    <p className={s.note}>Checked against the three linked images on December 30, 2026. Values are body ranges. Actual garment widths, stock and fit need separate checks. The comparison runs in your browser.</p>
    <Link className={s.source} href="/news/womens-boyshorts-vs-long-leg-underwear#boyshort-stretch">Compare two samples under the same pull</Link>
  </section>;
}

export function MenChart() {
  const [unit, setUnit] = useState<Unit>("cm");
  const [waist, setWaist] = useState("82");
  const ready = useHydrated();
  const result = checkTrunks(waist, unit);
  return <section id="trunk-chart-lengths" className={s.block} aria-labelledby="lengths-heading">
    <h2 id="lengths-heading">How long are trunks and boxer briefs in the same size?</h2>
    <p>At an 82 cm waist, all three charts show M. The printed length is 21 cm for the M006 trunk, 24.1 cm for the M007 boxer brief and 45 cm for the M002 long-leg boxer. The images do not mark the endpoints. Use the figures to ask for a sample measurement.</p>
    <fieldset disabled={!ready} className={s.fields}>
      <legend>Look up one waist across three styles</legend>
      <div className={s.grid}>
        <UnitField unit={unit} onUnit={u => { setUnit(u); setWaist(""); }} />
        <Input title={`Waist (${unit})`} value={waist} set={setWaist} />
      </div>
      <p className={s.note}>Changing columns clears the waist. Gaps between sizes stay open.</p>
      <div className={s.row}>
        <button type="button" onClick={() => setWaist(waistHints[unit])}>Try {waistHints[unit]} {unit}</button>
        <button type="button" onClick={() => { setUnit("in"); setWaist("34"); }}>Check the 34 in boundary</button>
      </div>
    </fieldset>
    <div className={s.summary} aria-live="polite">
      {!result ? <p>Enter a positive waist with up to two decimal places.</p> :
        <>
          {result.row ? <>
            <strong>{result.row[0]} · printed waist {result.row[1]}–{result.row[2]} {unit}</strong>
            <ul>{result.values.map(v => <li key={v.model}>{v.model} {v.name} · {v.value} {unit} length</li>)}</ul>
          </> : <strong>No printed waist range contains this value.</strong>}
          {result.differs && <p>The {otherUnit(unit)} column gives {result.other?.[0] || "no match"} after conversion. Ask which scale governs the sample.</p>}
        </>}
    </div>
    <p><strong>Why check both columns?</strong> The M row includes 34 in, which is 86.36 cm. Its centimetre range ends at 85 cm and L starts at 90 cm. These printed bands leave a gap. An exact conversion uses 2.54 cm per inch.</p>
    <details className={s.details}>
      <summary>See all six waist bands and chart lengths ({unit})</summary>
      <table><caption>Printed waist and length in {unitNames[unit].toLowerCase()}</caption>
        <thead><tr><th scope="col">Size</th><th scope="col">Waist</th>{lengths.map(c => <th scope="col" key={c.model}>{c.model}</th>)}</tr></thead>
        <tbody>{waistBands[unit].map(([size, min, max], i) => <tr key={size}>
          <th scope="row">{size}</th><td>{min}–{max}</td>{lengths.map(c => <td key={c.model}>{c[unit][i]}</td>)}
        </tr>)}</tbody>
      </table>
    </details>
    <div className={s.row}>{lengths.map(c => <Source key={c.model} model={c.model} image={c.image} />)}</div>
    <p className={s.note}>Checked December 30, 2026. The product descriptions refer to a five-inch leg on M006 and a four-inch inseam on M007. To compare inseams, measure each sample from the crotch seam to the inside hem. Mark the resting hem, walk and sit, then check whether it rolls or moves up.</p>
  </section>;
}
