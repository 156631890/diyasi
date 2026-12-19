import { ModelDecision } from "@/components/BuyerTools";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import CatalogPage, {
  catalogMetadata,
  type CatalogSearch,
} from "@/components/CatalogPage";
import ProductCard from "@/components/ProductCard";
import ProductPricing from "@/components/ProductPricing";
import { imageDescription, productSearchImages } from "@/lib/catalog-images";
import ProductGallery from "@/components/ProductGallery";
import ProductInquiryForm from "@/components/ProductInquiryForm";
import { SampleButton } from "@/components/SampleList";
import JsonLd from "@/components/JsonLd";
import BuyerGuidance from "@/components/BuyerGuidance";
import ContentFaq from "@/components/ContentFaq";
import buyerNotes from "@/data/product-buyer-notes.json";

import { productBuyingGuide } from "@/lib/buyer-guidance";
import { finishedGarmentSpecs, productSourceEvidence } from "@/lib/product-source-evidence";
import {
  catalogProducts,
  getCatalogProductById,
  legacyProductRedirects,
} from "@/lib/catalog-source";
import { findCollection } from "@/lib/collections";
import { absoluteUrl, buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
type Props = {
  params: Promise<{ productId: string }>;
  searchParams?: Promise<CatalogSearch>;
};
export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { productId } = await params;
  const collection = findCollection(productId);
  if (collection)
    return catalogMetadata((await searchParams) ?? {}, collection);
  const p = await getCatalogProductById(productId);
  if (!p)
    return { title: "Style not found", robots: { index: false, follow: true } };
  const meta = buildMetadata({
    title: p.seo_title,
    description: p.meta_description,
    path: "/products/" + p.slug,
  });
  return {
    ...meta,
    title: { absolute: p.seo_title },
    openGraph: {
      ...meta.openGraph,
      images: [{ url: absoluteUrl(p.image_url), alt: imageDescription(p.image_url) ?? p.product_name }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.seo_title,
      description: p.meta_description,
      images: [absoluteUrl(p.image_url)],
    },
  };
}
export default async function ProductPage({ params, searchParams }: Props) {
  const { productId } = await params;
  if (legacyProductRedirects[productId])
    permanentRedirect("/products/" + legacyProductRedirects[productId]);
  const collection = findCollection(productId);
  if (collection)
    return <CatalogPage collection={collection} search={await searchParams} />;
  const p = await getCatalogProductById(productId);
  if (!p) notFound();
  const sourceEvidence = productSourceEvidence[p.model_number];
  const garmentSpec = finishedGarmentSpecs[p.model_number];
  const notes = buyerNotes[p.model_number as keyof typeof buyerNotes];
  const comparison = catalogProducts.find((product) => product.model_number === notes.compareModel)!;
  const guide = productBuyingGuide(p);
  const parent = findCollection(p.collection)!;
  const closest = catalogProducts
    .filter((x) => x.collection === p.collection && x.slug !== p.slug && x.slug !== comparison.slug)
    .sort((a, b) => Number(b.fit === p.fit) - Number(a.fit === p.fit) || Number(b.rise === p.rise) - Number(a.rise === p.rise))
    .slice(0, 3);
  const related = [comparison, ...closest];
  const searchImages = productSearchImages(p).map(absoluteUrl);
  const facts = [
    ["Style number", p.model_number],
    ["Composition", p.fabric],
    ...(garmentSpec?.bodyWeightGsm ? [["Body fabric weight (factory reference)", `${garmentSpec.bodyWeightGsm} g/m²`]] : []),
    ["Silhouette", p.fit + " · " + p.rise],
    ["Size range", p.size],
    ["Colors", p.color],
    ["Catalogue quantity reference", p.moq],
    ["Sampling", p.sample_time],
    ["Bulk production", p.production_time],
  ];
  return (
    <main id="main-content" className="d-detail">
      {/* Catalogue facts only: no invented transaction or review properties. */}
      <JsonLd data={{"@context":"https://schema.org","@type":"Product","@id":absoluteUrl("/products/"+p.slug)+"#product",name:p.product_name,description:p.description,sku:p.model_number,material:p.fabric,color:p.color,size:p.size,image:searchImages,brand:{"@type":"Brand",name:"DIYASI"},manufacturer:{"@id":ORGANIZATION_ID},url:absoluteUrl("/products/"+p.slug)}}/>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemPage",
          "@id": absoluteUrl("/products/" + p.slug) + "#webpage",
          name: p.product_name,
          description: p.description,
          identifier: p.model_number,
          mainEntity: { "@id": absoluteUrl("/products/" + p.slug) + "#product" },
          isBasedOn: sourceEvidence
            ? [p.source_urls[0], sourceEvidence.secondaryUrl]
            : p.source_urls[0],
          inLanguage: "en",
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORGANIZATION_ID },
          image: searchImages,
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: absoluteUrl(p.image_url),
          },
          url: absoluteUrl("/products/" + p.slug),
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Collections", path: "/products" },
          { name: parent.short, path: "/products/" + parent.slug },
          { name: p.product_name, path: "/products/" + p.slug },
        ])}
      />
      <nav className="d-breadcrumb" aria-label="Breadcrumb">
        <Link href="/products">Collections</Link>
        <span>/</span>
        <Link href={"/products/" + parent.slug}>{parent.short}</Link>
        <span>/</span>
        <span>{p.model_number}</span>
      </nav>
      <section className="d-detail-grid">
        <ProductGallery
          productName={p.product_name}
          images={p.gallery_images}
          imageLabels={p.gallery_images.map(path => imageDescription(path) ?? (path === p.size_chart_image ? `${p.model_number} manufacturer size chart` : ""))}
        />
        <div className="d-detail-copy">
          <p className="d-eyebrow">
            DIYASI {p.model_number} · Private label &amp; wholesale
          </p>
          <h1>{p.seo_heading}</h1>
          <p className="d-detail-description">{p.description}</p>
          <ProductPricing product={p} detailed />
          <dl className="d-key-facts">
            <div>
              <dt>The fit</dt>
              <dd>
                {p.fit} · {p.rise}
              </dd>
            </div>
            <div>
              <dt>The feel</dt>
              <dd>{p.material_label}</dd>
            </div>
            <div>
              <dt>Catalogue quantity reference</dt>
              <dd>{p.moq}</dd>
            </div>
          </dl>
          <a className="d-button d-button-wide" href="#product-inquiry">
            Request a sample & quotation
          </a>
          <div className="d-detail-sample"><SampleButton productId={p.slug} /></div>
          <Link
            className="d-text-link"
            href={
              "/contact?source=product&productId=" + encodeURIComponent(p.slug)
            }
          >
            Talk about this style
          </Link>
          <div className="d-accordions">
            <details open>
              <summary>Fabric, fit & details</summary>
              <dl className="d-specs">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
            {garmentSpec && (
              <details open id="garment-measurements">
                <summary>Finished garment measurements for {p.model_number}</summary>
                <p>Measure across the garment laid flat. Waist and hip are widths in centimetres. Compare them with a sample in the same size.</p>
                <div className="d-source-size-scroll">
                  <table>
                    <caption>{p.model_number} factory size sheet · cm</caption>
                    <thead><tr>
                      <th scope="col">Size</th><th scope="col">Flat waist</th>
                      <th scope="col">Flat hip</th><th scope="col">Side seam</th>
                      <th scope="col">Rise</th>
                    </tr></thead>
                    <tbody>{garmentSpec.rows.map(([size, waist, hip, side, rise]) => (
                      <tr key={size}><th scope="row">{size}</th><td>{waist}</td><td>{hip}</td><td>{side}</td><td>{rise}</td></tr>
                    ))}</tbody>
                  </table>
                </div>
                <p>{garmentSpec.note}</p>
              </details>
            )}
            <details>
              <summary>Size guide for {p.model_number}</summary>
              <p>
                Listed sizes: {p.size}. The manufacturer&apos;s chart below is a
                starting reference for this style. Confirm body measurements,
                finished garment measurements and tolerances on the sample; size
                labels do not establish a universal US or EU fit.
              </p>
              {sourceEvidence && (
                <div className="d-source-size-reference">
                  <p>{sourceEvidence.sizeChartNote}</p>
                  <div className="d-source-size-scroll">
                    <table>
                      <caption>{p.model_number} manufacturer size-chart transcription</caption>
                      <thead>
                        <tr>
                          <th scope="col">Size</th>
                          <th scope="col">Waist (cm)</th>
                          <th scope="col">{sourceEvidence.secondaryHeader}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sourceEvidence.sizeRows.map((row) => (
                          <tr key={row.size}>
                            <th scope="row">{row.size}</th>
                            <td>{row.waistCm}</td>
                            <td>{row.secondaryCm}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              {p.size_chart_image && (
                <a
                  data-size-chart={p.slug}
                  href={p.size_chart_image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={p.size_chart_image}
                    alt={`${p.model_number} manufacturer size reference chart`}
                    width={1000}
                    height={1000}
                    sizes="(max-width:700px) 100vw, 45vw"
                    style={{
                      width: "100%",
                      height: "auto",
                      objectFit: "contain",
                    }}
                  />
                  <span className="d-text-link">Open full-size chart</span>
                </a>
              )}
              <Link href="/resources/us-eu-underwear-size-labeling-preparation-startup-brands">
                How to confirm sizes for your market
              </Link>
            </details>
            <details><summary>Branding, samples and delivery</summary>
              <p>Confirm logo, labels and packing for {p.model_number} on the physical sample. Ask for component minimums, sample and development charges, courier costs and a dated order schedule. Follow the care instructions approved for the finished garment.</p>
              <p><Link href="/packaging">Labels &amp; packaging</Link> · <Link href="/resources/underwear-sampling-costs-lead-times-packaging">Sample and quotation checklist</Link> · <Link href="/return-policy">Sample &amp; order policy</Link></p>
            </details>
          </div>
        </div>
      </section>
      {p.detail_images.length > 0 && (
        <details className="d-source-details">
          <summary className="d-disclosure">
            More style photographs & construction details{" "}
            <span>{p.detail_images.length} images</span>
          </summary>
          <div>
            {p.detail_images.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={imageDescription(src) ?? `${p.product_name}, detail photograph ${i + 1}`}
                width={800}
                height={800}
                sizes="(max-width:700px) 100vw, 50vw"
                style={{ height: "auto" }}
              />
            ))}
          </div>
        </details>
      )}
      <aside className="d-catalog-provenance" aria-label="Catalogue provenance">
        <h2>Catalogue source and scope</h2>
        <p>
          DIYASI checked this model&apos;s listed specifications and photographs
          against its <a href={p.source_urls[0]} target="_blank" rel="noopener noreferrer">original manufacturer listing</a> on {p.reviewed_at}.
          This is a catalogue reference. Current availability, sample fees,
          customization and final order specifications are confirmed in writing.
        </p>
        {sourceEvidence && (
          <div className="d-catalog-source-comparison">
            <h3>What the manufacturer listings establish</h3>
            <p>{sourceEvidence.catalogueNote}</p>
            <p>
              Compare the <a href={p.source_urls[0]} target="_blank" rel="noopener noreferrer">underwear listing</a> and the <a href={sourceEvidence.secondaryUrl} target="_blank" rel="noopener noreferrer">related apparel listing</a>. These are two DIYASI-owned sources, not independent test reports or a current order quotation.
            </p>
          </div>
        )}
      </aside>
      <ModelDecision model={p.model_number} />
      <BuyerGuidance guide={{
        ...guide,
        heading: `How to evaluate ${p.model_number} before ordering`,
        intro: notes.selection,
        checks: [notes.approval, ...guide.checks],
      }} />
      {related.length>0 && <section className="d-section"><h2>Compare {p.model_number} with related catalogue models</h2><p>These are published model specifications, not interchangeable fit approvals. Compare coverage and components together, then use the linked photographs and source charts to select samples.</p>
        <div className="d-table-scroll" tabIndex={0} role="region" aria-label={p.model_number+" model comparison"}><table><thead><tr><th scope="col">Model</th><th scope="col">Fit / rise</th><th scope="col">Composition</th><th scope="col">Listed sizes</th></tr></thead><tbody>
          {[p,...related.slice(0,2)].map(model=><tr key={model.slug}><th scope="row">{model.slug===p.slug?model.model_number:<Link href={"/products/"+model.slug}>{model.model_number}</Link>}</th><td>{model.fit} · {model.rise}</td><td>{model.fabric}</td><td>{model.size.replace(/^Standard American \/ European [Ss]ize\s*-\s*/, "")}</td></tr>)}
        </tbody></table></div>
      </section>}
      <section className="d-product-enquiry" id="product-inquiry">
        <div>
          <p className="d-eyebrow">Let’s begin with a sample</p>
          <h2>
            Request a sample of <em>{p.model_number}</em>
          </h2>
          <p>
            Include the sample size, colour and destination. For a bulk quote, add the planned quantity by size and any changes to the waistband, label or pack.
          </p>
          <p className="d-fineprint">
            Catalogue information reviewed {p.reviewed_at}. Final
            specifications, pricing and availability are confirmed in writing.
          </p>
        </div>
        <ProductInquiryForm
          productName={p.product_name + " · " + p.model_number}
          category={
            p.gender === "women" ? "Women's underwear" : "Men's underwear"
          }
        />
      </section>
      {related.length > 0 && (
        <section className="d-related">
          <div className="d-section-heading">
            <div>
              <p className="d-eyebrow">In good company</p>
              <h2>Related underwear samples</h2>
            </div>
            <Link href={"/products/" + parent.slug} className="d-text-link">
              Explore the collection
            </Link>
          </div>
          <div className="d-product-grid">
            {related.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      )}
      <ContentFaq title={`${p.model_number} sample questions`} items={[
        [`What should I confirm for ${p.seo_heading}?`, `Review the listed ${p.fit.toLowerCase()} fit, ${p.rise.toLowerCase()} rise and ${p.size} size range on the physical sample. Confirm the body and other component compositions separately; the final order specification and measurements require approval.`],

      ]} />
    </main>
  );
}
