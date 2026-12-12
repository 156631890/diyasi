import Link from "next/link";
import { productByModel } from "@/lib/collections";
import { buyerComparisons } from "@/lib/buyer-comparisons";
import { companyInfo } from "@/lib/site-info";
import { costPath, labelPath, oemPath, stockLink, stockPath } from "@/lib/buyer-brief";
import { PairButton } from "./SampleList";
import s from "./BuyerTools.module.css";

export function BuyingChoices({ path, compact = false }: { path: string; compact?: boolean }) {
  const topic = buyerComparisons[path];
  if (!topic) return null;
  const items = topic.models.map(([code, feature]) => ({ ...productByModel(code), feature }));
  const content = <>
    <p>{topic.answer}</p>
    <div className={s.pair}>
      {items.map(p => <Link key={p.slug} className={s.tile} prefetch={false} href={"/products/" + p.slug}>
        <span><strong>{p.model_number} · {p.fit}</strong>{p.feature}</span>
      </Link>)}
    </div>
    <p className={s.note}>{topic.check}</p>
    <div className={s.actions}>
      <PairButton ids={items.map(p => p.slug)} className={s.button} />
      {topic.link.startsWith("/downloads/") ?
        <a href={topic.link} className={s.link} download>{topic.label}</a> :
        <Link href={topic.link} className={s.link} prefetch={false}>{topic.label}</Link>}
    </div>
  </>;
  if (compact) {
    return <details className={s.fold}>
      <summary>{topic.q} <span>Compare {items.map(p => p.model_number).join(" and ")}</span></summary>
      {content}
    </details>;
  }
  return <section className={s.panel} aria-label={topic.q}><h2>{topic.q}</h2>{content}</section>;
}

export function FirstOrder({ path }: { path: string }) {
  const startup = path === "/guides/starting-an-underwear-brand";
  const moq = path === "/guides/underwear-moq-explained";
  if (!startup && !moq && path !== "/guides/underwear-manufacturing-cost") return null;
  return <section className={s.panel}>
    <h2>{startup ? "Plan your first 120 pieces" : moq ? "Can you mix colours and sizes?" : "What should a first run cost per sellable piece?"}</h2>
    <p>{startup ? "A first stock request for DYS201 could use three colours with 40 pieces each. Edit the split, check availability and compare the landed cost before fixing your retail price."
      : moq ? "A proposed 120-piece split across three colours works only if finished stock is available. For new production, confirm the minimum per style, colour and size. Labels and packaging can have separate minimums."
      : "Spread development and freight across the units you expect to sell. For a 120-piece order with six units set aside for samples, enter 120 purchased and 114 sellable. Use your own supplier prices."}</p>
    <div className={s.actions}>
      <Link prefetch={false} className={s.button} href={stockLink(path)}>Edit a DYS201 stock request</Link>
      <Link className={s.link} href={costPath + "#cost-calculator"}>Calculate landed cost</Link>
      <Link className={s.link} href={labelPath}>Check custom label minimums</Link>
    </div>
  </section>;
}

export function SourcingChoices({ path }: { path: string }) {
  if (path === "/about") return <section className={s.panel}>
    <h2>How can I verify the supplier?</h2>
    <p>Match the company name on the quotation to {companyInfo.name} and the production address at {companyInfo.address}. Ask which production site and batch the inspection record covers.</p>
    <div className={s.actions}>
      <Link className={s.link} href="/factory">View workshop and packing photos</Link>
      <Link className={s.link} href="/manufacturers/underwear-factory">Get the factory checklist</Link>
      <Link className={s.link} href={"/products/" + productByModel("DYS201").slug}>Review the DYS201 measurement sheet</Link>
    </div>
  </section>;
  if (path !== "/oem-odm") return null;
  return <section className={s.panel}>
    <h2>Who supplies the pattern?</h2>
    <div className={s.routes}>
      <div><Link className={s.link} href={stockPath}>Finished stock</Link>Use a listed model. Confirm available sizes, colours and any limits on repacking before you buy.</div>
      <div><Link className={s.link} href={labelPath}>Factory pattern</Link>Start with a style such as LS006, add your artwork and request a sample with the proposed label and pack.</div>
      <div><Link className={s.link} href={oemPath}>Your own pattern</Link>Provide the target measurements and tolerances. Confirm pattern ownership, revision costs and fabric minimums in writing.</div>
    </div>
  </section>;
}
