import { CottonChoice, ChartLibrary } from "@/components/CatalogueEvidence";
import { modelMentions } from "@/lib/buyer-comparisons";
import { articleRequests } from "@/lib/buyer-brief";
import { BuyingChoices } from "@/components/BuyingChoices";
import { StylePair, CoverageCheck } from "@/components/BuyerTools";
import { CottonJoins } from "@/components/FabricReview";
import ModelExample from "@/components/ModelExample";
import ArticleSourcingLink from "@/components/ArticleSourcingLink";
import { RoundingExample } from "@/components/OrderBudget";
import LandedCostCalculator from "@/components/LandedCostCalculator";
import ModelSizeReference from "@/components/ModelSizeReference";
import ProcurementWorksheet from "@/components/ProcurementWorksheet";
import { resourceWorksheets } from "@/lib/procurement-worksheets";
import { ORGANIZATION_ID } from "@/lib/site-config";
import RelatedManufacturers from "@/components/RelatedManufacturers";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import ResourceQuoteLink from "@/components/ResourceQuoteLink";
import { resourceArticles } from "@/lib/resource-articles";
import { catalogProducts } from "@/lib/catalog-source";
import { resourceRelatedLinks } from "@/lib/buyer-guidance";
import { absoluteUrl, buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const relatedBuyingQuestions: Record<string, { id: string; label: string }> = {
  "bikini-vs-brazilian-underwear": { id: "bikini-vs-brazilian", label: "Compare back coverage across suppliers" },
  "seamless-vs-no-show-underwear": { id: "seamless-with-cotton-gusset", label: "Check whether seamless underwear can have a cotton gusset" },
  "gusset-construction-womens-underwear-comfort-qc": { id: "cotton-gusset-meaning", label: "Check what a 100% cotton gusset claim covers" },
  "underwear-sampling-lead-time-guide": { id: "sample-lead-time-deadline", label: "Plan sample approvals around a fixed launch date" },
  "us-eu-underwear-size-labeling-preparation-startup-brands": { id: "body-vs-garment-chart", label: "Check whether your chart describes the wearer or the garment" },
  "private-label-underwear-moq-guide": { id: "style-color-fabric-moq", label: "Check which order minimum applies" },
  "underwear-manufacturer-for-startup-brands": { id: "catalogue-vs-original-development", label: "Compare an existing pattern with original development" },
};
export function generateStaticParams() {
  return resourceArticles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = resourceArticles.find((a) => a.slug === slug);
  if (!a)
    return { title: "Guide not found", robots: { index: false, follow: true } };
  const meta = buildMetadata({
    title: a.title,
    description: a.desc,
    path: "/resources/" + a.slug,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt,
      images: [absoluteUrl(a.coverImage)],
    },
    twitter: { ...meta.twitter, card: "summary_large_image", images: [absoluteUrl(a.coverImage)] },
  };
}
export default async function ResourceDetailPage({ params }: Props) {
  const { slug } = await params;
  const a = resourceArticles.find((a) => a.slug === slug);
  if (!a) notFound();
  const related = catalogProducts.filter((p) =>
    a.models.includes(p.model_number),
  );
  const sectionReferences = a.sections.flatMap((section) => section.references ?? []);
  return (
    <main id="main-content">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "The journal", path: "/resources" },
          { name: a.title, path: "/resources/" + a.slug },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.desc,
          inLanguage: "en",
          datePublished: a.publishedAt,
          dateModified: a.updatedAt,
          image: [absoluteUrl(a.coverImage)],
          author: {
            "@type": "Organization",
            name: "DIYASI",
            url: absoluteUrl("/about"),
          },
          publisher: { "@id": ORGANIZATION_ID },
        ...modelMentions("/resources/" + a.slug),
          mainEntityOfPage: absoluteUrl("/resources/" + a.slug),
          citation: [...new Set([...a.references, ...sectionReferences].map(([, href]) => href))],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: a.faq.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }}
      />
      <header className="d-article-head">
        <nav className="d-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/resources">The journal</Link>
        </nav>
        <p className="d-eyebrow">{a.category}</p>
        <h1>{a.title}</h1>
        <p>{a.desc}</p>
        <p className="d-fineprint">
          By <Link href="/about">DIYASI</Link> · Published{" "}
          <time dateTime={a.publishedAt}>{a.publishedAt}</time> · Updated{" "}
          <time dateTime={a.updatedAt}>{a.updatedAt}</time>
        </p>
      </header>
      <BuyingChoices path={"/resources/" + a.slug} />
      {a.slug === "gusset-construction-womens-underwear-comfort-qc" && <StylePair kind="gusset" />}
      {a.slug === "bikini-vs-brazilian-underwear" && <StylePair kind="cut" />}
      <div className="d-article-layout">
        <aside className="d-article-aside">
          <p className="d-eyebrow">In this guide</p>
          <nav aria-label="Article contents">
            {a.slug==="unit-cost-custom-underwear-manufacturing" && <><a href="#cost-calculator">Landed cost calculator</a><a href="#unit-cost-rounding">Check sales and rounding</a></>}
            {a.slug==="us-eu-underwear-size-labeling-preparation-startup-brands" && <a href="#model-size-reference">Actual model size references</a>}
            {resourceWorksheets[a.slug] && <a href={"#"+resourceWorksheets[a.slug].id}>{resourceWorksheets[a.slug].title}</a>}
            {a.slug === "bikini-vs-brazilian-underwear" && <a href="#back-panel-check">Measure the two backs</a>}
            {slug === "gusset-construction-womens-underwear-comfort-qc" && <a href="#cotton-joins">Seven cotton gusset styles</a>}
            {a.sections.map((s, i) => (
              <a key={s.title} href={"#section-" + (i + 1)}>
                {s.title}
              </a>
            ))}
          </nav>
          <Link className="d-text-link" href="/products">
            Explore the collection
          </Link>
        </aside>
        <article className="d-article-body">
          <p className="d-article-answer">{a.answer}</p>
          {slug === "cotton-vs-seamless-underwear-buyers-guide" && <CottonChoice />}
          {slug === "bikini-vs-brazilian-underwear" && (
            <p>See the <Link href="/products/bikini-panties">three cotton bikini cuts</Link> or compare
              the <Link href="/products/brazilian-panties">lace-trim and laser-cut Brazilian briefs</Link>.</p>
          )}
          {slug === "gusset-construction-womens-underwear-comfort-qc" && (
            <p><a href="#cotton-joins">Compare seven cotton gussets</a>, <Link href="/products/seamless-underwear">select a laser-cut brief</Link> or
              check <Link href="/manufacturers/seamless-underwear-manufacturer">how to specify the gusset for a private label sample</Link>.</p>
          )}
          {slug === "us-eu-underwear-size-labeling-preparation-startup-brands" && (
            <>
              <p><a href="#model-size-reference" className="d-text-link">Find your waist and hip row</a> for DYS201 and DYS323 or choose any model below.</p>
              <ChartLibrary />
            </>
          )}
          {slug === "unit-cost-custom-underwear-manufacturing" && (
            <p><a href="#cost-calculator">Calculate the landed cost and sales needed</a> or <a href="#section-4">check the 300-piece example</a>.</p>
          )}
          {relatedBuyingQuestions[slug] && (
            <p><Link className="d-text-link" href={`/buying-questions#${relatedBuyingQuestions[slug].id}`}>
              {relatedBuyingQuestions[slug].label}
            </Link></p>
          )}
          {a.slug === "underwear-manufacturer-for-startup-brands" && (
            <section>
              <h2>Compare two quotes for the same first order</h2>
              <p>
                Suppose you want 120 DYS201 bikinis in four sizes. Ask for a stock
                quote with the size split attached, then a second quote for a new run
                with your label. With stocked materials, the production minimum
                applies to a single size and color per style. Ask which sizes can
                share the same label order and who keeps any unused labels.
                Check the <Link href="/guides/underwear-moq-explained">minimums by component</Link>{" "}
                before comparing unit prices.
              </p>
            </section>
          )}
          {a.slug === "traceless-vs-seamless-underwear-yoga-brands" && (
            <section>
              <h2>What shows through leggings after washing?</h2>
              <p>
                Compare the same size under one pair of leggings in the same light.
                Photograph the leg opening and gusset separately before and after
                the agreed wash. If a ridge appears, mark its location on the photo.
                A rolled edge, a lifted bond and a visible stitch need different corrections.
                Keep the unworn reference with the <Link href="/factory">inspection record</Link>.
              </p>
            </section>
          )}
          {a.slug === "yiwu-underwear-manufacturer" && <p><Link href="/manufacturers">Compare manufacturing and sourcing routes</Link></p>}
          {a.slug === "private-label-underwear-manufacturer" && (
            <p>
              Ready to develop your collection?{" "}
              <Link href="/oem-odm" className="d-text-link">
                Explore private-label underwear manufacturing
              </Link>
            </p>
          )}
          <figure className="d-article-photo">
            <Image
              src={a.coverImage}
              alt={
                a.coverAlt ?? related[0]?.product_name ??
                "Editorial still life of cotton, lace and fabric"
              }
              width={800}
              height={800}
              sizes="(max-width:800px) 90vw,750px"
              priority
            />
            <figcaption>
              {related[0]
                ? "Original DIYASI style photograph. Confirm the final specification on your approved sample."
                : "Illustrative fabric still life."}
            </figcaption>
          </figure>
          {a.slug==="unit-cost-custom-underwear-manufacturing" && <><LandedCostCalculator/><RoundingExample /></>}
          {a.slug==="us-eu-underwear-size-labeling-preparation-startup-brands" && <ModelSizeReference/>}
          {resourceWorksheets[a.slug] && <ProcurementWorksheet sheet={resourceWorksheets[a.slug]}/>}
          {a.slug==="bikini-vs-brazilian-underwear" && <figure className="d-article-photo"><Image src={catalogProducts.find(p=>p.model_number==="LS006")!.image_url} alt="DIYASI LS006 cotton Brazilian brief with lace waistband and leg openings" width={800} height={800} loading="lazy"/><figcaption>LS006: cotton-and-lace Brazilian reference retained from the buying notes. Its construction does not describe every Brazilian brief.</figcaption></figure>}
          {a.sections.map((s, i) => (
            <section key={s.title} id={"section-" + (i + 1)}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>{s.bodyHtml && <div dangerouslySetInnerHTML={{__html:s.bodyHtml}} />}{i === 0 && <ArticleSourcingLink slug={a.slug} />}
              {s.modelExample && <ModelExample parts={s.modelExample} />}
              {s.references?.map(([label, href]) => (
                <p key={href}><a href={href} className="d-text-link">{label}</a></p>
              ))}
              {"rows" in s && s.rows && (
                <div
                  className="d-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label={s.title + " comparison"}
                >
                  <table>
                    <thead>
                      <tr>
                        {s.rows[0].map((c, j) => (
                          <th key={j} scope="col">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.rows.slice(1).map((row, j) => (
                        <tr key={j}>
                          {row.map((cell, k) => (
                            <td key={k}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {slug === "gusset-construction-womens-underwear-comfort-qc" && i === 2 && <CottonJoins />}
              {a.slug === "bikini-vs-brazilian-underwear" && i === 5 && <CoverageCheck />}
            </section>
          ))}
          <section className="d-service-faq">
            <h2>One more thing</h2>
            <div className="d-accordions">
              {a.faq.map(([q, answer]) => (
                <details key={q} open>
                  <summary>{q}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="d-source-links">
            <h2>Sources & further reading</h2>
            <p>
              Product examples refer to the DIYASI catalogue. External standards
              explain their own scope; a reference is not a claim that a
              specific garment or factory is certified.
            </p>
            {a.references.map(([label, href]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            ))}
          </section>
          {a.slug==="unit-cost-custom-underwear-manufacturing" && <p><Link href="/guides/underwear-manufacturing-cost">Need to plan the budget before requesting prices? Read the cost planning guide</Link></p>}
          {a.slug==="private-label-underwear-moq-guide" && <p><Link href="/guides/underwear-moq-explained">How garment and component minimums work</Link></p>}
          {a.slug==="waistband-customization-mens-boxer-briefs-private-label" && <p><Link href="/resources/custom-waistband-underwear-manufacturer">Choose a waistband branding method before approval</Link></p>}
          {a.slug==="underwear-manufacturer-for-startup-brands" && <p><Link href="/guides/starting-an-underwear-brand">Still choosing your brand direction? Start with the launch planning guide</Link></p>}
          {a.slug==="traceless-vs-seamless-underwear-yoga-brands" && <p><Link href="/resources/seamless-vs-no-show-underwear">Seamless and no-show: terms and clothing visibility</Link> · <Link href="/resources/gusset-construction-womens-underwear-comfort-qc">Gusset materials and attachment checklist</Link></p>}
          {a.slug === "bikini-vs-brazilian-underwear" && (
            <>
              <p>
                Comparing a short leg with more thigh coverage?{" "}
                <Link href="/news/womens-boyshorts-vs-long-leg-underwear">See the boyshort fit and stretch checks</Link>.
              </p>
              <p><Link href="/products/womens-panties">Browse women’s underwear</Link> · <Link href="/resources/traceless-vs-seamless-underwear-yoga-brands">Compare bonded and stitched joins</Link> · <Link href="/resources/gusset-construction-womens-underwear-comfort-qc">Review gusset construction</Link></p>
            </>
          )}
          <section className="d-service-cta">
            <h2>Put the details into practice.</h2>
            <p>
              Share your selected styles, target market, planned quantity and
              branding needs.
            </p>
            <ResourceQuoteLink resourceSlug={a.slug} label={articleRequests.get("/resources/" + slug)?.action} />
          </section>
          <RelatedManufacturers slugs={a.relatedManufacturers} />
        </article>
      </div>
      {related.length > 0 && (
        <section className="d-section d-related">
          <div className="d-section-heading">
            <h2>Styles to start with</h2>
            <Link href="/products" className="d-text-link">
              Explore all styles
            </Link>
          </div>
          <div className="d-product-grid">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
      <section className="d-section d-reading">
        <h2>Keep exploring</h2>
        {(resourceRelatedLinks[a.slug] ?? []).map((r) => (
            <Link
              className="d-text-link"
              key={r.href}
              href={r.href}
            >
              {r.label}
            </Link>
          ))}
      </section>
    </main>
  );
}
