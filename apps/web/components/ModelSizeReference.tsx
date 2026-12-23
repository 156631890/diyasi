import Link from "next/link";
import { catalogProducts } from "@/lib/catalog-source";
import { dys323ChartNote, productSourceEvidence } from "@/lib/product-source-evidence";
export default function ModelSizeReference(){
  return <section id="model-size-reference"><h2>Women’s underwear size chart for DYS201 and DYS323</h2>
    <p>Both manufacturer charts list the wearer’s waist and hip ranges in centimetres. Use them to choose a sample for each model. A US or EU label alone cannot tell you how a particular fabric and cut will fit.</p>
    <div className="d-table-scroll" tabIndex={0} role="region" aria-label="DYS201 and DYS323 body measurement references"><table>
      <thead><tr><th scope="col">Source size</th><th scope="col">Wearer waist (cm)</th><th scope="col">Wearer hip (cm)</th></tr></thead>
      <tbody>{productSourceEvidence.DYS201.sizeRows.map(r=><tr key={r.size}><th scope="row">{r.size}</th><td>{r.waistCm}</td><td>{r.secondaryCm}</td></tr>)}</tbody>
    </table></div>
    <p>{dys323ChartNote}</p>
    <p>With a 75 cm waist and a 98 cm hip, try M in both styles. A flat waist width of 34 cm on DYS201 and 32 cm on DYS323 can correspond to the same wearer range. Compare the <Link href="/resources/bikini-vs-brazilian-underwear#section-6">size M garment measurements</Link> and agree on tolerances before printing retail labels.</p>
    <p>Need XS or 2XL? Check <Link href="/news/underwear-size-range-catalogue-study">the size ranges of all 45 styles</Link> before building a sample list. For men’s sizing, use the <Link href="/news/trunks-vs-boxer-briefs-sourcing-notes#section-4">trunks and boxer briefs waist chart</Link> and confirm how the leg length was measured.</p>
    {["DYS201","DYS323"].map(model=>{const p=catalogProducts.find(p=>p.model_number===model)!;return <p key={model}><Link href={"/products/"+p.slug}>{model}: original chart, garment photographs and source limitations</Link></p>;})}
  </section>;
}
