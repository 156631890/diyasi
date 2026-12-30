import { codes, janOctUsd, annualFile, monthlyFile, change, integer } from "@/lib/knit-trade";
import { Matrix, Panel } from "./EvidencePanel";
import TradeExplorer from "./TradeExplorer";
import s from "./SourcingEvidence.module.css";

const ref = "https://comtradeapi.un.org/files/v1/app/reference/";
export default function TradeEvidence() {
  return <Panel id="import-check" heading="How did US knit underwear imports change in 2026?">
    <p>From January through October 2026, US imports across six knit underwear codes reached US$1.872 billion, down 11.3% from the same ten months in 2025. The four cotton and man-made fibre codes in the original study fell 11.5%.</p>
    <Matrix caption="United States imports from the world · January through October · USD"
      heads={["HS 2022 code","2025","2026","Change"]}
      rows={Object.entries(codes).map(([k,v]) => {
        const a=janOctUsd(2025,k),b=janOctUsd(2026,k);
        return [<><span>{k}</span><span>{v}</span></>,integer(a),integer(b),change(b,a)];
      })}/>
    <p>Codes 610719 and 610829 add other textile fibres. Their combined increase of US$3.23 million offset only part of the US$240.96 million decline in the original four codes.</p>
    <h3>Did quantities change at the same rate?</h3>
    <p>UN Comtrade marks July and August 2026 item counts as estimates across all six codes. Excluding those two months from both years leaves eight comparable months. Over that period, item counts fell 12.0% and the combined value per item rose 1.6%.</p>
    <TradeExplorer/>
    <p>Each unit value divides total CIF-type import value by total items for exactly the same months and codes. A shift in the mix can change this average even if a supplier keeps its prices unchanged. Use a written quote for purchasing.</p>
    <div className={s.links}>
      <a download href={monthlyFile}>Download 120 monthly records (CSV)</a>
      <a download href={annualFile}>Download 18 annual records (CSV)</a>
    </div>
    <p className={s.info}>Source · UN Comtrade, US reporter 842, world partner, imports, retrieved 30 December 2026. Each CSV row links to its source query. The monthly file preserves flagged estimates and leaves their unit values blank. See the <a href={ref+"H6.json"}>HS definitions</a> and the <a href={ref+"QuantityUnits.json"}>quantity units</a>.</p>
    <p>The original four-code study below covers the full 2024 and 2025 calendar years.</p>
  </Panel>;
}
