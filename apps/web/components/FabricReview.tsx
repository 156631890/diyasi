import Link from "next/link";
import { PairButton } from "./SampleList";
import FabricLookup from "./FabricLookup";
import WashChange from "./WashChange";
import { fabricRecord, reviewedFabrics, liningNotes, componentPath, constructionPath, blendPath } from "@/lib/fabric-review";
import styles from "./FabricReview.module.css";

const washSheet = "/downloads/diyasi-sample-wash-check.csv";
const recordTable = componentPath + "#fabric-records";

function Model({ id }: { id: string }) {
  return <Link prefetch={false} href={"/products/" + fabricRecord(id).slug}>{id}</Link>;
}

export function FabricRecords() {
  const listed = reviewedFabrics.filter(record => record.group !== "unspecified");
  const examples = { cotton: "DYS323", blend: "DYS214", modal: "M001 Print", unspecified: "DYS201" };
  return (
    <section id="fabric-records" className={styles.panel} aria-labelledby="records-heading">
      <h2 id="records-heading">Which models list the gusset separately?</h2>
      <p>On 30 December 2026, <strong>{listed.length} of {reviewedFabrics.length} DIYASI listings</strong> named
        the gusset in the fabric field. A missing entry leaves the lining unknown. The garment may still have one.</p>
      <table className={styles.records}>
        <thead><tr><th scope="col">Gusset wording</th><th scope="col">Entries</th><th scope="col">Example</th></tr></thead>
        <tbody>{(Object.keys(examples) as Array<keyof typeof examples>).map(group => (
          <tr key={group}>
            <th scope="row">{liningNotes[group].label}</th>
            <td>{reviewedFabrics.filter(item => item.group === group).length}</td>
            <td><Model id={examples[group]} /></td>
          </tr>
        ))}</tbody>
      </table>
      <p>Each public product page counts once. The M001 to M008 entries and their Print versions each have their own pages.
        These counts describe this catalogue only. A factory material test would require a sample and a lot number.</p>
      <FabricLookup rows={reviewedFabrics} notes={liningNotes} />
      <p><a href="/downloads/diyasi-gusset-records-20261230.csv" download>Download all 45 fabric entries and source links (CSV)</a>.
        The last three columns are for your own sample notes. We checked attachment descriptions for the seven 100% cotton entries only.</p>
      <p>Looking for a seamless brief with a cotton lining? <Link href={constructionPath + "#cotton-joins"}>Compare the seven cuts and joins</Link>.
        For a cotton blend, <Link href={blendPath + "#wash-change"}>measure the same point before and after washing</Link>.</p>
    </section>
  );
}

export function CottonJoins() {
  const records = ["DYS323", "DYS311", "DYS306", "DYS314", "DYS322", "DYS302", "DYS301"].map(fabricRecord);
  return (
    <div id="cotton-joins" className={styles.panel} role="region" aria-labelledby="joins-heading">
      <h3 id="joins-heading">Which seamless styles keep a 100% cotton gusset?</h3>
      <p>All seven styles below list an 80% polyamide, 20% spandex body and a 100% cotton gusset.
        Two descriptions specify bonding and five specify stitching. Decide on the cut first, then compare the join.</p>
      <table className={styles.records}>
        <thead><tr><th scope="col">Model</th><th scope="col">Cut and rise</th><th scope="col">Gusset join</th></tr></thead>
        <tbody>{records.map(({ model, fit, rise, join }) =>
          <tr key={model}><th scope="row"><Model id={model} /></th><td>{fit}<br />{rise}</td><td>{join}</td></tr>
        )}</tbody>
      </table>
      <p><strong>For two low-rise Brazilian samples, select DYS323 and DYS311.</strong> DYS311 has a two-panel back,
        so a difference in fit could also come from the pattern. To isolate the join, request one pattern made both ways
        in the same size and fabric lot. Mark the attached edges on an inside photo before the first wash.</p>
      <PairButton ids={records.slice(0, 2).map(row => row.slug)} className={styles.pair} />
      <p><a href={washSheet} download>Download the blank wash sheet (CSV)</a> or <Link href={recordTable}>check the 45 fabric records</Link>.</p>
    </div>
  );
}

export function BlendWash() {
  return (
    <div id="wash-change" className={styles.panel} role="region" aria-labelledby="wash-title">
      <h3 id="wash-title">How much did the same measurement change?</h3>
      <p>The <Model id="DYS201" /> bikini lists 95% cotton and 5% spandex without a separate gusset entry.
        The <Model id="DYS214" /> boyshort lists 95% combed cotton and 5% spandex for the body, then 95% cotton and
        5% spandex for the gusset. Neither entry gives a shrinkage rate.</p>
      <p>Use one garment at a time. For a relaxed waist width, lay it flat without tension and mark both endpoints.
        Measure straight across before washing. After the agreed wash and dry cycle, let it rest for the same amount of time
        and measure between the marks again. Keep both readings as flat widths.</p>
      <WashChange />
      <p>Percentage change = (after − before) ÷ before × 100. A negative result means the distance decreased.
        In the example, 32 cm to 31.2 cm is a change of −0.8 cm, or −2.5%. These are illustrative values.</p>
      <p>Log the size, lot, cycle count, care settings and agreed tolerance on the <a href={washSheet} download>blank sample sheet (CSV)</a>.
        This calculation describes one point on one sample. Check <Link href={recordTable}>the fabric entry for each component</Link> separately.</p>
    </div>
  );
}
