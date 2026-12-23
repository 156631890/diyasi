"use client";

import { useState } from "react";
import { compareLegOpening, type LegWidths } from "@/lib/leg-opening";
import ProcurementWorksheet, { type Worksheet } from "./ProcurementWorksheet";
import { useHydrated } from "./useHydrated";
import styles from "./LegOpeningCheck.module.css";

const fields = [
  ["relaxed", "At rest", "20"],
  ["extended", "Under load", "25"],
  ["rested", "After rest", "20.4"],
] as const;

export default function LegOpeningCheck({ sheet }: { sheet: Worksheet }) {
  const hydrated = useHydrated();
  const [widths, setWidths] = useState<LegWidths>({ relaxed: "", extended: "", rested: "" });
  const result = compareLegOpening(widths);
  const ready = result.extension !== undefined;
  const rows = fields.flatMap(([key, label]) => widths[key].trim() ? [[label, "Flat width (cm)", widths[key]]] : []);
  if (ready) {
    rows.push(["Extension", "Change under load", result.extension + "%"],
      ["Change after rest", "Compared with starting width", result.afterRest + "%"]);
  }
  return (
    <ProcurementWorksheet sheet={sheet} extraRows={rows}>
      <fieldset id="boyshort-stretch" disabled={!hydrated} aria-busy={!hydrated} className={styles.check}>
        <legend>Leg opening stretch calculator</legend>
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
        <p>After rest, a positive figure means the opening stayed wider. A negative one means it ended narrower. The CSV below includes your readings.</p>
      </fieldset>
    </ProcurementWorksheet>
  );
}
