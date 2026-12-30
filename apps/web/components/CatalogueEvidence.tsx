import Link from "next/link";
import { chartsFile, rangesPath, style, styles, stylesFile } from "@/lib/range-records";
import { usd } from "@/lib/sample-math";
import RangeCheck from "./RangeCheck";
import OrderCheck from "./OrderCheck";
import { Matrix, Panel } from "./EvidencePanel";
import s from "./SourcingEvidence.module.css";

function product(id:string) {
  return <Link href={style(id).href} prefetch={false}>{id}</Link>;
}

const costs = <p className={s.info}>USD reference prices checked 18 November 2026. Confirm the current price, size and colour mix, branding, packing, freight and taxes in a written quotation.</p>;
const sizeLink = <Link href={rangesPath + "#printed-charts"}>Check sizes against the original chart</Link>;
const requests = <a href={stylesFile} download>Download 45 styles for quotation (CSV)</a>;
const hipNote = <p className={s.warn}>Check the M hip before printing labels. The chart shows 96–100 cm and 37.75–38.25 in. The two upper limits differ by 2.85 cm. {sizeLink}.</p>;

export function ChartLibrary() {
  return <Panel id="printed-charts" heading="Which sizes appear on the original charts?">
    <p>Each of the 45 styles has its own chart image. The 217 rows below keep both scales as printed. Use the exact model number, including “Print”, when requesting a sample.</p>
    <RangeCheck list={styles.map(({model,chart,sizes,rows,flags,fit,href,male}) => ({model,chart,sizes,rows,flags,fit,href,male}))}/>
    <h3>Three size lists need an extra check</h3>
    <ul>
      <li>{product("DYS219")} lists XXS and XS. Its image starts at S. Ask for both smaller rows.</li>
      <li>{product("DYS228")} lists XXL. Its image stops at XL.</li>
      <li>{product("DYS214")} has a 2XL row in the image. Its catalogue size list ends at XL.</li>
    </ul>
    <p>Fourteen charts give the M hip as 96–100 cm and 37.75–38.25 in. Multiplying 38.25 by 2.54 gives 97.155 cm. For a 98 cm hip the answer changes with the scale. Ask which range the pattern uses.</p>
    <p>These are model references for sampling. Confirm the approved size set before assigning US or EU retail labels. A chart row does not guarantee stock.</p>
    <div className={s.links}><a href={chartsFile} download>Download all 217 printed rows (CSV)</a>{requests}</div>
    <p className={s.info}>DIYASI catalogue review · 30 December 2026. The CSV links each row to its source image. We treated XXL and 2XL as equivalent only when comparing size lists.</p>
  </Panel>;
}

export function MenPairs() {
  const pairs = styles.filter(x => x.male && !x.model.endsWith(" Print")).map(a => [a,style(a.model+" Print")]);
  return <Panel id="plain-and-print" heading="Does a printed style have the same fit?">
    <p>Five of the eight number pairs use different fit names. For example, M001 is a brief and M001 Print is a trunk. Order samples by the full code. For loose woven boxers, request a separate specification.</p>
    <Matrix caption="Men’s plain and printed styles · price per piece"
      heads={["Number","Plain style","Printed style","Size M length, plain / print"]}
      rows={pairs.map(([a,b]) => [a.model.slice(1),
        <><span>{product(a.model)}</span><span>{a.fit} · {usd(a.cents)}</span></>,
        <><span>{product(b.model)}</span><span>{b.fit} · {usd(b.cents)}</span></>,
        a.model === "M004" ? "45 / 24 cm · check chart" : a.rows[1].length![0]+" / "+b.rows[1].length![0]+" cm",
      ])}/>
    <p>M004 needs a second look. Its chart jumps from 23 cm in S to 45 cm in M. The printed model shows 23 and 24 cm. Ask for the measuring points and a sample photo before using either length as an inseam.</p>
    <div className={s.links}>{sizeLink}<Link href="/news/mens-briefs-vs-trunks-private-label-fit#brief-trunk-check">Compare cuts at the same waist</Link>{requests}</div>
    {costs}
  </Panel>;
}

export function MenFits() {
  return <Panel id="brief-trunk-check" heading="Can two different cuts show the same length?">
    <p>Yes. The M001 brief and M001 Print trunk both list 15.4 cm in size M. The chart uses the word “Length” without marking the measuring points. Check the inner leg separately.</p>
    <Matrix caption="Size M · all four charts print an 80–85 cm waist"
      heads={["Model","Catalogue fit","Rise","Printed length"]}
      rows={["M001","M001 Print","M006","M005"].map(id => {
        const x=style(id), length=x.rows[1].length!;
        return [product(id),x.fit,x.rise,length[0]+" cm / "+length[1]+" in"];
      })}/>
    <p>For ride-up, ask the wearer to mark the hem position before and after walking and sitting. Record the distance it moved, where the inner leg starts, and the relaxed opening. Repeat with the next cut in the same wearer size.</p>
    <p>For a brief with no leg, record side height and the leg curve. Leave the inseam blank.</p>
    <div className={s.links}><Link href="/products/mens-underwear#plain-and-print">See all eight number pairs</Link>
      <a href={chartsFile} download>Download printed measurements (CSV)</a></div>
  </Panel>;
}

function SeamlessSelection() {
  return <Panel id="laser-cut-models" heading="Which seamless panties have a bonded cotton gusset?">
    <p>DYS323 and DYS322 use a bonded gusset. The other five styles use stitching. All seven list a 100% cotton gusset and an 80% polyamide, 20% spandex body.</p>
    <Matrix caption="Seven seamless references · catalogue minimum of 120 pieces per style"
      heads={["Model","Cut and rise","Gusset join","120 pieces, goods only"]}
      rows={styles.filter(x => x.group === "seamless-underwear").sort((a,b) => a.join.localeCompare(b.join)).map(x =>
        [product(x.model),x.fit+" · "+x.rise.toLowerCase(),x.join,usd(x.cents*x.min)])}/>
    <p>For laser-cut Brazilian briefs, start with {product("DYS323")} and {product("DYS311")}. Both are low rise. Check the body edge and the lining attachment separately under the same outer garment. Check the back panels for other differences before attributing a change in feel to the join.</p>
    {hipNote}
    <div className={s.links}><Link href="/resources/cotton-vs-seamless-underwear-buyers-guide#cotton-and-seamless">Compare cotton and seamless samples</Link>{requests}</div>
    {costs}
  </Panel>;
}

function LaceSelection() {
  return <Panel id="lace-order" heading="How many lace styles can one order cover?">
    <p>LS005 and LS005-142 share a V-shaped waist. They have separate catalogue minimums. At 120 pieces each, the thong and brief total 240 pieces and US$318.00 in goods.</p>
    <Matrix caption="Three cotton styles with lace trim"
      heads={["Model","Cut","Trim to check","120 pieces, goods only"]}
      rows={["LS005","LS005-142","LS006"].map((id,i) => [product(id),style(id).fit,
        ["V waist and narrow back","V waist and seat coverage","Waist and both leg edges"][i],usd(style(id).cents*style(id).min)])}/>
    <p>All three list 95% cotton and 5% spandex for the body and 80% polyamide and 20% spandex for the lace. A common blend does not establish a common pattern or dye lot. Ask for the trim code, width, shade and repeat length before pooling a lace order.</p>
    {hipNote}
    <div className={s.links}><Link href="/manufacturers/private-label-underwear-manufacturer#pack-count">Plan matching labels and retail packs</Link>{requests}</div>
    {costs}
  </Panel>;
}

function WomenOrder() {
  return <Panel id="wholesale-styles" heading="How much will a mixed wholesale order cost?">
    <p>Choose up to six of the 29 women’s styles. Each lists 120 pieces per style. At that quantity, the DYS201 bikini and DYS323 Brazilian total 240 pieces and US$282.00 before extras.</p>
    <OrderCheck list={styles.filter(x => !x.male).map(({model,fit,cents,min,href,priceDate}) => ({model,fit,cents,min,href,priceDate}))}/>
    <h3>Can I dropship individual panties?</h3>
    <p>The catalogue covers wholesale orders. It does not establish one-piece dropshipping. Before listing an item, request written terms for individual dispatch, neutral packaging, tracking and returns for your destination.</p>
    <div className={s.links}>{sizeLink}<Link href="/manufacturers/low-moq-underwear-manufacturer#run-count">Check a size and colour split</Link>{requests}</div>
    {costs}
  </Panel>;
}

const panels: Partial<Record<string,[string,string,() => React.ReactNode]>> = {
  "mens-underwear": ["plain-and-print","Compare 8 plain and printed pairs",MenPairs],
  "womens-panties": ["wholesale-styles","Price a mixed wholesale request",WomenOrder],
  "seamless-underwear": ["laser-cut-models","Compare 7 gusset joins and prices",SeamlessSelection],
  "lace-underwear": ["lace-order","Check lace minimums and costs",LaceSelection],
};
export function CatalogueEvidence({slug,jump=false}:{slug:string;jump?:boolean}) {
  const data = panels[slug];
  if (!data) return null;
  const [id,label,Body] = data;
  return jump ? <p><a className="d-text-link" href={"#"+id}>{label}</a></p> : <Body/>;
}

export function CottonChoice() {
  return <Panel id="cotton-and-seamless" heading="Can I keep a cotton gusset with a seamless finish?">
    <p>Yes. All seven DIYASI seamless styles list a 100% cotton gusset. Choose the outer fabric for feel and stretch, then check how the lining attaches.</p>
    <Matrix caption="What the material lines establish"
      heads={["Sample","Body","Gusset","Check first"]}
      rows={[
        [product("DYS201"),"95% cotton, 5% spandex","No separate entry","Request the inside specification"],
        [product("DYS214"),"95% combed cotton, 5% spandex","95% cotton, 5% spandex","Confirm stretch and recovery"],
        [product("DYS323"),"80% polyamide, 20% spandex","100% cotton, bonded","Check edge lift after washing"],
        [product("DYS311"),"80% polyamide, 20% spandex","100% cotton, stitched","Feel for a raised seam under stretch"],
      ]}/>
    <p>If a cotton body matters most, check the first two samples. If a smooth leg edge matters most, check the last two under the same leggings. Rate fabric feel and the visible edge separately after washing.</p>
    <div className={s.links}><Link href="/products/seamless-underwear#laser-cut-models">See all seven joins</Link>
      <Link href="/news/underwear-fabric-gsm-thickness-opacity-guide#swatch-gsm">Measure a fabric swatch</Link>{requests}</div>
  </Panel>;
}
