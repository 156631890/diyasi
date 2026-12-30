import { ProductionEvidence } from "./ProductionEvidence";
import TradeQuote from "./TradeQuote";
import { modelMentions } from "@/lib/buyer-comparisons";
import { BuyingChoices } from "@/components/BuyingChoices";
import { stockLink } from "@/lib/buyer-brief";
import { ServiceDecision } from "@/components/BuyerTools";
import { buyerUpdatePaths, buyerReviewDate } from "@/lib/buyer-update";
import { formatCataloguePrice } from "@/lib/catalog-pricing";
import ProductCard from "./ProductCard";
import ResourceQuoteLink from "./ResourceQuoteLink";
import { catalogProducts } from "@/lib/catalog-source";
import { resourceRelatedLinks } from "@/lib/buyer-guidance";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";
import { ORGANIZATION_ID } from "@/lib/site-config";
import { companyInfo } from "@/lib/site-info";
import Image from "next/image";
import Link from "next/link";
import { manufacturerFaq, manufacturerModels, manufacturerPages, manufacturerPath, manufacturerSpecifications, manufacturerDecisions, migratedArticle, sourcingUpdatedAt, type ManufacturerPage } from "@/lib/manufacturer-pages";

export function SourcingTable({rows, label}:{rows:string[][]; label:string}) {
  return <div className="d-table-scroll" tabIndex={0} role="region" aria-label={label}><table><thead><tr>{rows[0].map((cell,i)=><th key={i} scope="col">{cell}</th>)}</tr></thead><tbody>{rows.slice(1).map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

const briefFiles: Record<string, string> = {
  "low-moq-underwear-manufacturer": "/downloads/low-moq-underwear-brief.csv",
  "private-label-underwear-manufacturer": "/downloads/private-label-underwear-brief.csv",
  "custom-underwear-manufacturer": "/downloads/custom-underwear-brief.csv",
  "mens-underwear-manufacturer": "/downloads/mens-underwear-brief.csv"
};

export default function ManufacturerPageTemplate({page}:{page:ManufacturerPage}) {
  const path = manufacturerPath(page.slug);
  const models=manufacturerModels(page);
  const { mentions } = modelMentions(path);
  const brief = briefFiles[page.slug];
  const examples = models.filter(model => formatCataloguePrice(model)).sort((a, b) => Number(a.price_from) - Number(b.price_from));
  const migrated=migratedArticle(page);
  const decision=manufacturerDecisions[page.slug];
  const updatedAt = buyerReviewDate(path, page.updatedAt ?? sourcingUpdatedAt);
  const updatedDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(updatedAt));
  return <main id="main-content">
    <JsonLd data={buildBreadcrumbJsonLd([{name:"Home",path:"/"},{name:"Manufacturers",path:"/manufacturers"},{name:page.h1,path:manufacturerPath(page.slug)}])}/>
    <JsonLd data={{"@context":"https://schema.org","@type":page.assessmentOnly?"WebPage":"Service","@id":absoluteUrl(manufacturerPath(page.slug))+"#service",name:page.h1,...(!page.assessmentOnly?{serviceType:page.h1,provider:{"@id":ORGANIZATION_ID},areaServed:companyInfo.exportMarkets}:{}),description:page.intro,url:absoluteUrl(manufacturerPath(page.slug))}}/>
    {mentions && <JsonLd data={{"@context":"https://schema.org","@type":"WebPage",url:absoluteUrl(path),name:page.h1,mainEntity:{"@id":absoluteUrl(path)+"#service"},mentions}}/>}
    <JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:manufacturerFaq(page).map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}}/>
    <header className="d-article-head"><nav className="d-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/manufacturers">Manufacturers</Link></nav><p className="d-eyebrow">{page.assessmentOnly ? "Category feasibility enquiry" : "Manufacturing & sourcing"}</p><h1>{page.h1}</h1><p>{page.description}</p><TradeQuote path={path} /><p className="d-fineprint">By <Link href="/about">DIYASI</Link> · Published <time dateTime="2026-10-31">31 October 2026</time> · Updated <time dateTime={updatedAt}>{updatedDate}</time></p></header>
    <ServiceDecision path={path} />
    <BuyingChoices path={path} />
    <div className="d-article-layout"><aside className="d-article-aside"><p className="d-eyebrow">Plan your order</p><nav aria-label="Page contents"><a href="#specifications">Specifications</a><a href="#decision-record">Approval checklist</a><a href="#production">Order workflow</a>{migrated && <a href="#sourcing-notes">Buying guide</a>}<a href="#questions">Questions</a></nav><Link className="d-text-link" href={`/contact?from=${encodeURIComponent(path)}#quote-form`}>Discuss your brief</Link></aside>
    <article className="d-article-body"><p className="d-article-answer">{page.intro}</p>
      <ProductionEvidence slug={page.slug} />
      {page.slug === "lingerie-supplier" && (
        <p>
          For an LS006 reorder, ask for the available quantity by size and color today.
          Then ask whether the next lot can match the approved lace pattern and shade.
          If the trim changes, request a swatch before combining the two lots.
          Compare <Link href="/products/lace-underwear">lace cuts by model</Link> before accepting a substitute.
        </p>
      )}
      {page.slug === "private-label-lingerie" && (
        <p>
          LS005 is a thong and LS006 is a Brazilian brief. Even if both use the same label,
          ask for a photo of its placement inside each sample. Check whether the label sits
          against lace or the cotton body and whether stitching shows outside. Keep one
          approval photo per style with the <Link href="/packaging">label and pack specifications</Link>.
        </p>
      )}
      {page.slug === "underwear-factory" && (
        <p>
          Choose one lot for the walkthrough. Start with a carton mark and trace the model,
          color and quantity back to a packing list, an inspection record and the signed sample.
          Note which records are missing and who will provide them.
          Use the <Link href="/factory">workshop photos and inspection steps</Link> to plan which stations to visit.
        </p>
      )}
      {page.assessmentOnly && <p><strong>Capability requires confirmation.</strong> This page is a procurement assessment, not an offer of a verified production range for this category.</p>}
      {brief && <section id="quote-reference">
        <h2>Order quantities, unit prices and sample costs</h2>
        {page.slug !== "low-moq-underwear-manufacturer" && <SourcingTable label="Minimum order by production method" rows={[
          ["Order method", "Starting quantity", "How to allocate units"],
          ["Finished stock", "100–120 pieces", "Mix available colours and sizes. Request the current stock grid."],
          ["Production with stocked materials", "100–120 pieces per style", "One colour and one size per run."],
          ["Original design", "Quoted after material review", "Send the size split, fabric and trim requirements."],
        ]}/>}
        {examples.length > 0 && <><p>Starting prices for the {examples.length} catalogue examples below range from <strong>{formatCataloguePrice(examples[0])} to {formatCataloguePrice(examples[examples.length - 1])} per piece</strong>. Select a model to check its materials and price source. New patterns, artwork, labels, packing and freight are quoted separately.</p>
        <ul>{examples.map(model => <li key={model.slug}><Link href={"/products/" + model.slug}>{model.model_number} · {model.product_name}</Link>: from {formatCataloguePrice(model)} per piece, checked {model.price_checked_at}.</li>)}</ul></>}
        <p>Allow 5–7 days for a catalogue sample after the brief and materials are confirmed. Ask for the sample fee, pattern or artwork setup, revisions and courier costs as separate lines. Confirm any credit against a bulk order in writing. The bulk production reference is 20–35 days, depending on quantity and customization. Transit is quoted separately.</p>
        <a className="d-text-link" href={brief} download>Download the editable order brief (CSV)</a>
      </section>}
      {models[0] && <figure className="d-article-photo"><Image src={models[0].image_url} alt={`${models[0].model_number}: original DIYASI catalogue style photograph`} width={800} height={800} sizes="(max-width:800px) 90vw,750px" loading="eager"/><figcaption>Actual catalogue style {models[0].model_number}; confirm the final specification on the approved sample.</figcaption></figure>}
      {page.focus.map((section) => (
        <section key={section.title} id={section.id}>
          <h2>{section.title}</h2>
          <p>{section.text}</p>
          {section.rows && <SourcingTable rows={section.rows} label={section.title}/>}
          {page.slug === "low-moq-underwear-manufacturer" && section.rows?.[0]?.[0] === "Proposed split per style" &&
            <p><Link className="d-text-link" href={stockLink(path)}>Edit these sizes and colours for DYS201</Link></p>}
          {section.references?.map(([label, href]) => (
            <p key={href}><Link href={href} className="d-text-link">{label}</Link></p>
          ))}
        </section>
      ))}
      <section id="specifications"><h2>Specifications to verify before sampling</h2><SourcingTable rows={manufacturerSpecifications(page)} label="Manufacturing specification references"/>{models.map(p=><p key={p.slug}><Link href={`/products/${p.slug}`}>View {p.model_number} measurements, source details and photographs</Link></p>)}</section>
      <section id="decision-record"><h2>{decision.heading}</h2><p>{decision.text}</p><SourcingTable rows={decision.rows} label={decision.heading}/></section>
      <section id="production"><h2>From the approved brief to an order</h2><p>Keep the sample, specification, artwork and quotation on the same revision. Confirm charges, schedule, inspection scope and delivery terms for the actual order before production.</p><p><Link href="/oem-odm">Full OEM / ODM workflow</Link> · <Link href="/packaging">Labels and packaging</Link> · <Link href="/factory">Factory and quality checks</Link> · <Link href="/news/underwear-aql-inspection-defect-checklist">Inspection and defect checklist</Link></p></section>
      {migrated && <section id="sourcing-notes">{migrated.coverImage!==models[0]?.image_url && <Image src={migrated.coverImage} alt="Original DIYASI sourcing guide illustration" width={800} height={800} loading="lazy"/>}<h2>{migrated.title}</h2><p>{migrated.answer}</p>{migrated.sections.map(s=><section key={s.title}><h3>{s.title}</h3><p>{s.text}</p>{"rows" in s && s.rows && <SourcingTable rows={s.rows} label={s.title}/>}</section>)}</section>}
      {migrated && <section><h2>Additional questions from the original guide</h2>{migrated.faq.map(([q,a])=><section key={q}><h3>{q}</h3><p>{a}</p></section>)}<h2>Sources and further reading</h2><p>External standards explain their own scope; these references do not establish certification of a garment or factory.</p>{migrated.references.map(([label,href])=><p key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></p>)}<ResourceQuoteLink resourceSlug={migrated.slug}/></section>}
      <section id="questions" className="d-service-faq"><h2>Purchasing questions</h2><div className="d-accordions">{manufacturerFaq(page).map(([q,a])=><details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section className="d-source-links"><h2>Related manufacturing services</h2>{page.relatedManufacturers.map(slug=><p key={slug}><Link href={manufacturerPath(slug)}>{manufacturerPages.find(p=>p.slug===slug)?.h1}</Link></p>)}<h2>Go deeper before requesting a quote</h2>{page.resources.map(slug=><p key={slug}><Link href={`/resources/${slug}`}>{slug.replaceAll("-"," ")}</Link></p>)}<p><Link href="/oem-odm">OEM / ODM process</Link> · <Link href="/fabrics">Material information</Link> · <Link href="/about">Company identity and evidence</Link></p><p>Specifications above come from the published DIYASI catalogue and company pages. They are supplier information, not an independent audit or a substitute for order-specific confirmation.</p></section>
      <p><Link className="d-button" href={`/contact?from=${encodeURIComponent(path)}#quote-form`}>Send your manufacturing brief</Link></p>
    </article></div>
    {migrated && <><JsonLd data={{"@context":"https://schema.org","@type":"Article","@id":absoluteUrl(manufacturerPath(page.slug))+"#sourcing-notes",headline:migrated.title,datePublished:migrated.publishedAt,dateModified:buyerUpdatePaths.has(path) ? updatedAt : "2026-10-31",author:{"@id":ORGANIZATION_ID},publisher:{"@id":ORGANIZATION_ID},citation:migrated.references.map(r=>r[1]),image:absoluteUrl(migrated.coverImage)}}/><section className="d-section d-related"><h2>Styles from the original sourcing guide</h2><div className="d-product-grid">{catalogProducts.filter(p=>migrated.models.includes(p.model_number)).map(p=><ProductCard key={p.slug} product={p}/>)}</div></section><section className="d-section d-reading"><h2>Keep exploring</h2>{(resourceRelatedLinks[migrated.slug]??[]).map(r=><Link className="d-text-link" key={r.href} href={r.href}>{r.label}</Link>)}</section></>}
  </main>;
}
