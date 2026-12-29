"use client";

import { useState } from "react";
import { changeAfterCare } from "@/lib/wash-change";
import styles from "./FabricReview.module.css";

export default function WashChange() {
  const [before, setBefore] = useState("");
  const [after, setAfter] = useState("");
  const result = changeAfterCare(before, after);
  return (
    <div className={styles.calculator}>
      <div className={styles.fields}>
        <label>Before washing (cm)
          <input inputMode="decimal" value={before} onChange={e => setBefore(e.currentTarget.value)} aria-describedby="wash-result" />
        </label>
        <label>After drying (cm)
          <input inputMode="decimal" value={after} onChange={e => setAfter(e.currentTarget.value)} aria-describedby="wash-result" />
        </label>
      </div>
      <output id="wash-result" aria-live="polite" aria-atomic="true">
        {result === "invalid" ? "Use 0.01 to 999.99 cm, with up to two decimal places. Enter numbers only."
          : result === "empty" ? "Enter both lengths to calculate the change."
          : result.direction + " · " + result.cm + " cm (" + result.rate + ")"}
      </output>
      <div className={styles.buttons}>
        <button type="button" onClick={() => { setBefore("32"); setAfter("31.2"); }}>Try 32 to 31.2 cm</button>
        <button type="button" onClick={() => { setBefore(""); setAfter(""); }}>Clear</button>
      </div>
    </div>
  );
}
