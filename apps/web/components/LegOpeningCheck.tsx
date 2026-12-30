"use client";

import { useState } from "react";
import { compareLegOpening, type LegWidths } from "@/lib/leg-opening";
import ProcurementWorksheet, { type Worksheet } from "./ProcurementWorksheet";
import { useHydrated } from "./useHydrated";
import styles from "./LegOpeningCheck.module.css";
import controls from "./SampleChecks.module.css";

const empty = { relaxed: "", extended: "", rested: "" };
const sign = (n: number) => n > 0 ? "+" + n : String(n);

const fields = [
  ["relaxed", "At rest", "20"],
  ["extended", "Under load", "25"],
  ["rested", "After rest", "20.4"],
] as const;

export default function LegOpeningCheck({ sheet }: { sheet: Worksheet }) {
  const hydrated = useHydrated();
  const [widths, setWidths] = useState<LegWidths>({ relaxed: "", extended: "", rested: "" });
  const [second, setSecond] = useState<LegWidths>(empty);
  const result = compareLegOpening(widths);
  const other = compareLegOpening(second);
  const hasB = Object.values(second).some(value => value.trim() !== "");
  const hasA = Object.values(widths).some(value => value.trim() !== "");
  const delta = result.afterRest !== undefined && other.afterRest !== undefined ?
    Math.round((other.afterRest - result.afterRest) * 10) / 10 : undefined;
  const ready = result.extension !== undefined;
  const rows = fields.flatMap(([key, label]) => widths[key].trim() ? [[label, "Flat width (cm)", widths[key]]] : []);
  if (ready) {
    rows.push(["Extension", "Change under load", result.extension + "%"],
      ["Change after rest", "Compared with starting width", result.afterRest + "%"]);
  }
  if (hasB) {
    rows.push(["Sample B", "Use the same load and rest time", ""]);
    for (const [key, label] of fields) {
      if (second[key].trim()) rows.push(["B · " + label, "Flat width (cm)", second[key]]);
    }
    if (other.extension !== undefined) {
      rows.push(["B · Extension", "Change under load", other.extension + "%"],
        ["B · Change after rest", "Compared with B starting width", other.afterRest + "%"]);
    }
    if (delta !== undefined) rows.push(["B minus A", "Difference after rest in percentage points", String(delta)]);
  }
  return (
    <ProcurementWorksheet sheet={sheet} extraRows={rows}>
      <fieldset id="boyshort-stretch" disabled={!hydrated} aria-busy={!hydrated} className={styles.check}>
        <legend>Leg opening stretch calculator</legend>
        <p>Two openings can extend by 25% under the same load. If one ends 2% wider after rest and the other ends 5% wider, the gap is 3 percentage points. Try this example or use your own measurements.</p>
        <div className={controls.row}>
          <button type="button" disabled={hasA || hasB} onClick={() => {
            setWidths({ relaxed: "20", extended: "25", rested: "20.4" });
            setSecond({ relaxed: "20", extended: "25", rested: "21" });
          }}>Try the two-sample example</button>
          <button type="button" onClick={() => { setWidths(empty); setSecond(empty); }}>Clear both samples</button>
        </div>
        <h3>Sample A</h3>
        <p>Enter flat widths in cm at the same two marks. Use the same pull and rest time for each sample.</p>
        <div className={styles.inputs}>
          {fields.map(([key, label, example]) => (
            <label key={key}>
              {label}
              <input type="text" inputMode="decimal" autoComplete="off"
                placeholder={"e.g. " + example} value={widths[key]} maxLength={12}
                onChange={event => setWidths({ ...widths, [key]: event.target.value })} />
            </label>
          ))}
        </div>
        <output className={styles.readings} aria-live="polite" aria-atomic="true">
          {ready ? <>
            <span>Extension <strong>{result.extension}%</strong></span>
            <span>After rest <strong>{result.afterRest > 0 ? "+" : ""}{result.afterRest}%</strong></span>
          </> : result.error ?? "Enter three widths to see both changes as a percentage of the starting width."}
        </output>
        <h3>Sample B · optional</h3>
        <div className={styles.inputs}>
          {fields.map(([key, label]) => (
            <label key={key}>
              B · {label}
              <input type="text" inputMode="decimal" autoComplete="off" value={second[key]} maxLength={12}
                onChange={event => setSecond({ ...second, [key]: event.target.value })} />
            </label>
          ))}
        </div>
        <output className={styles.readings} aria-live="polite" aria-atomic="true">
          {other.extension !== undefined ? <>
            <span>Extension <strong>{other.extension}%</strong></span>
            <span>After rest <strong>{sign(other.afterRest)}%</strong></span>
            {delta === undefined ? <span>Complete sample A to compare.</span> :
              <span>After rest, B minus A <strong>{sign(delta)} percentage points</strong></span>}
          </> : other.error ?? "Enter the three widths of a second sample to compare."}
        </output>
        <p>The difference uses the displayed changes after rest. A value closer to zero for an individual sample means it finished closer to its starting width. Check pressure, rolling and movement separately during wear.</p>
        <p>After rest, a positive figure means the opening stayed wider. A negative one means it ended narrower. The CSV below includes your readings.</p>
      </fieldset>
    </ProcurementWorksheet>
  );
}
