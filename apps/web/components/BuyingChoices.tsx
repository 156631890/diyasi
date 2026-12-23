import Link from "next/link";
import { productByModel } from "@/lib/collections";
import { buyerComparisons } from "@/lib/buyer-comparisons";
import { companyInfo } from "@/lib/site-info";
import { costPath, labelPath, oemPath, stockLink, stockPath, stockStyles, sizeLabels } from "@/lib/buyer-brief";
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

export function WholesalePlan({ path }: { path: string }) {
  const options = stockStyles(path);
  if (!options.length) return null;
  const mens = path.startsWith("/products/mens-");
  const initial = options.find(p => p.model_number === (mens ? "M007" : "DYS201"));
  return <form className={s.pack} method="get" action="/contact#quote-form">
    <input type="hidden" name="from" value={path} />
    <input type="hidden" name="plan" value="stock120" />
    <div><strong>Plan a 120-piece wholesale order</strong>
      <p>One style, three colours of 40 each. Edit the mix and request a stock check.</p>
      {mens && (path === "/products/mens-underwear"
        ? <Link className={s.link} href="/products/mens-boxer-briefs">Compare plain and printed boxer briefs</Link>
        : <Link className={s.link} href="/products/mens-underwear">See all men’s cuts</Link>)}
    </div>
    <label>Style and size range
      <select name="productId" defaultValue={initial?.slug}>
        {options.map(p => {
          const labels = sizeLabels(p.size);
          return <option key={p.slug} value={p.slug}>
            {p.model_number} · {labels[0]}–{labels.at(-1)} · {p.fit}
          </option>;
        })}
      </select>
    </label>
    <button type="submit" className={s.button}>Edit size mix</button>
  </form>;
}

export function FirstOrder({ path }: { path: string }) {
  const startup = path === "/guides/starting-an-underwear-brand";
  const moq = path === "/guides/underwear-moq-explained";
  if (!startup && !moq && path !== "/guides/underwear-manufacturing-cost") return null;
  return <section className={s.panel}>
    <h2>{startup ? "How do I start an underwear brand with one style?" : moq ? "Can you mix colours and sizes?" : "What should a first run cost per sellable piece?"}</h2>
    <p>{startup ? "Choose one cut for one customer, test the fit and price the packed garment before ordering. For example, request 120 DYS201 bikinis in three stock colours of 40. Check availability and compare the landed cost with a second quote for a branded run."
      : moq ? "A proposed 120-piece split across three colours works only if finished stock is available. For new production, confirm the minimum per style, colour and size. Labels and packaging can have separate minimums."
      : "Spread development and freight across the units you expect to sell. For a 120-piece order with six units set aside for samples, enter 120 purchased and 114 sellable. Use your own supplier prices."}</p>
    {startup && <div className={s.routes}>
      <div><strong>1. Check your margin</strong>Deduct your target profit, sales fees and fulfilment cost from the retail price. Compare what remains with the landed cost per sellable piece.</div>
      <div><strong>2. Approve the sample</strong>Record the style, size, measurements after washing and label artwork revision. Keep one approved sample for bulk inspection.</div>
      <div><strong>3. Agree on reorders</strong>Get the size mix, packaging minimums and repeat lead time in writing. Track sales by size before choosing the next split.</div>
    </div>}
    <div className={s.actions}>
      <Link prefetch={false} className={s.button} href={stockLink(path)}>Edit a DYS201 stock request</Link>
      <Link className={s.link} href={costPath + "#cost-calculator"}>Calculate landed cost</Link>
      <Link className={s.link} href={labelPath}>Check custom label minimums</Link>
      {startup && <Link className={s.link} href="/resources/underwear-manufacturer-for-startup-brands#section-4">Use the first order quote template</Link>}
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
