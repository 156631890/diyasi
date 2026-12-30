import Link from "next/link";
import { Matrix, Panel } from "./EvidencePanel";
import FactoryChecks from "./FactoryChecks";
import { rangesPath, style, stylesFile } from "@/lib/range-records";
import s from "./SourcingEvidence.module.css";

export function ProductionEvidence({slug}:{slug:string}) {
  if (slug === "private-label-underwear-manufacturer") return <Panel id="pack-count" heading="How many labels and retail packs should I quote?">
    <p>For one style with 120 pieces in three-packs, allow 120 individual sewn labels and 40 retail packs. Ask the supplier to quote each component separately.</p>
    <FactoryChecks kind="packs"/>
    <p>The example assumes one sewn label per garment, one shared pack design, no production waste and no order multiples. If artwork varies by size, language or colour, repeat the calculation for each version.</p>
    <p>For a white label order, start by checking which existing labels can change. For your own waistband, request the artwork repeat, placement and elastic minimum for the smallest size.</p>
    <div className={s.links}><Link href="/manufacturers/low-moq-underwear-manufacturer#run-count">Check the size and colour split separately</Link>
      <a href={stylesFile} download>Get the 45-style request sheet (CSV)</a></div>
  </Panel>;
  if (slug === "low-moq-underwear-manufacturer") return <Panel id="run-count" heading="Can 120 pieces cover three colours and four sizes?">
    <p>Ask for ten of each combination from finished stock. If the factory makes each size and colour separately with stocked materials, twelve runs at 100–120 pieces each would require 1,200–1,440 pieces.</p>
    <FactoryChecks kind="runs"/>
    <p>This compares one style with every colour available in every size. For an uneven assortment, count only combinations you plan to order. If a fabric, logo or pack is custom, get its minimum before budgeting.</p>
    <div className={s.links}><Link href="/products/womens-panties#wholesale-styles">Plan a wholesale order by model</Link>
      <Link href="/manufacturers/private-label-underwear-manufacturer#pack-count">Count labels and three-packs</Link></div>
  </Panel>;
  return null;
}

export function SwatchEvidence() {
  return <Panel id="swatch-gsm" heading="How do I calculate GSM from a swatch?">
    <p>Weigh one rectangular layer of finished body fabric without lace, elastic or lining. A 10 × 10 cm swatch weighing 1.65 g gives 165 g/m². Enter the dimensions of your own sample below.</p>
    <FactoryChecks kind="weight"/>
    <Matrix caption="Mass of a 10 × 10 cm swatch calculated from the listed weight"
      heads={["Model","Body","Listed weight","Expected mass"]}
      rows={[
        [<Link key="DYS323" href={style("DYS323").href}>DYS323</Link>,"Polyamide blend","160 g/m²","1.60 g"],
        [<Link key="DYS214" href={style("DYS214").href}>DYS214</Link>,"Cotton blend","170 g/m²","1.70 g"],
      ]}/>
    <p>A scale that reads only whole grams cannot resolve that 0.10 g difference. Use a larger measured area or a more precise scale. The two masses are examples calculated from catalogue figures.</p>
    <p>For see-through concerns, stretch equal-colour swatches over the same light and dark card. Record the relaxed and stretched widths and repeat after washing. Check the skin-facing surface separately by touch.</p>
    <div className={s.links}><Link href="/fabrics#fabric-weight">Estimate roll weight and cost</Link><Link href="/resources/cotton-vs-seamless-underwear-buyers-guide#cotton-and-seamless">Compare lining and edge choices</Link></div>
  </Panel>;
}

export function FabricEvidence() {
  return <Panel id="fabric-weight" heading="How many kilograms are in a roll of underwear fabric?">
    <p>At a usable width of 150 cm, 100 metres of 170 g/m² fabric weigh about 25.5 kg. Enter the usable width and the finished weight from the same swatch specification before comparing two suppliers.</p>
    <FactoryChecks kind="roll"/>
    <p>Multiply usable width in metres by length in metres and GSM, then divide by 1,000. This estimates a flat single layer. For a tube, check whether the quoted width is laid flat or opened out.</p>
    <p>Use the full billed width if the supplier charges by gross roll weight. Confirm selvages, cutting losses, dye minimums and freight separately. Fabric-only supply and pricing require confirmation.</p>
    <Matrix caption="What to request with the swatch"
      heads={["Reference","Body fabric","Separate request"]}
      rows={[
        [<Link key="DYS214" href={style("DYS214").href}>DYS214</Link>,"95% combed cotton, 5% spandex","Finished weight and wash change"],
        [<Link key="DYS323" href={style("DYS323").href}>DYS323</Link>,"80% polyamide, 20% spandex","Cotton lining and bonded edge sample"],
        [<Link key="LS006" href={style("LS006").href}>LS006</Link>,"95% cotton, 5% spandex","Lace width, repeat and recovery"],
      ]}/>
    <div className={s.links}><Link href="/news/underwear-fabric-gsm-thickness-opacity-guide#swatch-gsm">Calculate GSM from a swatch</Link>
      <Link href={rangesPath+"#printed-charts"}>Check the sample size</Link><a href={stylesFile} download>Compare 45 model specifications (CSV)</a></div>
  </Panel>;
}
