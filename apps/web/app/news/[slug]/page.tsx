import { SwatchEvidence } from "@/components/ProductionEvidence";
import { MenFits } from "@/components/CatalogueEvidence";
import TradeEvidence from "@/components/TradeEvidence";
import { modelMentions } from "@/lib/buyer-comparisons";
import { articleRequests } from "@/lib/buyer-brief";
import { BuyingChoices } from "@/components/BuyingChoices";
import ModelExample from "@/components/ModelExample";
import ArticleSourcingLink from "@/components/ArticleSourcingLink";
import { ORGANIZATION_ID } from "@/lib/site-config";
import RelatedManufacturers from "@/components/RelatedManufacturers";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import NewsCard from "@/components/NewsCard";
import ContentFaq from "@/components/ContentFaq";
import ProcurementWorksheet from "@/components/ProcurementWorksheet";
import { BlendWash, FabricRecords } from "@/components/FabricReview";
import { blendPath, componentPath } from "@/lib/fabric-review";
import { WomenChart, MenChart } from "@/components/ChartChecks";
import LegOpeningCheck from "@/components/LegOpeningCheck";
import { newsWorksheets } from "@/lib/procurement-worksheets";
import { collectionKeywordGuides, keywordLink, uniqueKeywordLinks } from "@/lib/keyword-content";
import { catalogProducts } from "@/lib/catalog-source";
import { findNewsArticle, newsArticles, newsDate } from "@/lib/news-articles";
import { absoluteUrl, buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newsArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findNewsArticle((await params).slug);
  if (!article) return { title: "Article not found", robots: { index: false, follow: true } };
  const metadata = buildMetadata({ title: article.title, description: article.description, path: `/news/${article.slug}` });
  const image = { url: absoluteUrl(article.coverImage), alt: article.coverAlt };
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: article.publishedAt, modifiedTime: article.updatedAt, images: [image] },
    twitter: { ...metadata.twitter, card: "summary_large_image", images: [image] },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const article = findNewsArticle((await params).slug);
  if (!article) notFound();
  const path = `/news/${article.slug}`;
  const request = articleRequests.get(path);
  const womensNames = article.slug === "womens-boxer-vs-boyshort-underwear-names";
  const mensLengths = article.slug === "trunks-vs-boxer-briefs-sourcing-notes";
  const pairedSamples = article.slug === "womens-boyshorts-vs-long-leg-underwear";
  const related = article.models.map((model) => catalogProducts.find((product) => product.model_number === model)!);
  const sources = related.flatMap((product) => product.source_urls.map((url) => ({ label: `${product.model_number} original product specification`, url })));
  const reading = uniqueKeywordLinks([
    ...article.reading,
    ...related.flatMap((product) => collectionKeywordGuides[product.collection]?.links ?? []),
    ...related.slice(0, 2).map((product) => keywordLink(`/products/${product.slug}`)),
  ]).filter((link) => link.href !== path);
  return (
    <main id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "News & insights", path: "/news" }, { name: article.title, path },
      ])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": article.category === "Company news" ? "NewsArticle" : "Article",
        "@id": `${absoluteUrl(path)}#article`,
        headline: article.title,
        description: article.description,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        image: [absoluteUrl(article.coverImage)],
        inLanguage: "en",
        articleSection: article.category,
        author: { "@type": "Organization", name: "DIYASI", url: absoluteUrl("/about") },
        publisher: { "@id": ORGANIZATION_ID },
        ...modelMentions(path),
        mainEntityOfPage: absoluteUrl(path),
        citation: [...new Set([...sources.map(({ url }) => url), ...(article.references ?? []).map(({ href }) => href), ...article.sections.flatMap(section => (section.sources ?? []).map(({ href }) => href))])],
      }} />
      <header className="d-article-head">
        <nav className="d-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span><Link href="/news">News &amp; insights</Link>
        </nav>
        <p className="d-eyebrow">{article.category}</p>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <p className="d-fineprint">By <Link href="/about">DIYASI</Link> · Published <time dateTime={article.publishedAt}>{newsDate(article.publishedAt)}</time>
          {article.updatedAt !== article.publishedAt && <> · Updated <time dateTime={article.updatedAt}>{newsDate(article.updatedAt)}</time></>}
        </p>
      </header>
      <BuyingChoices path={path} />
      <div className="d-article-layout">
        <aside className="d-article-aside">
          <p className="d-eyebrow">In this story</p>
          <nav aria-label="Article contents">
            {womensNames && <a href="#compare-three-cuts">Compare waist and hip charts</a>}
            {mensLengths && <a href="#trunk-chart-lengths">Look up three lengths</a>}
            {pairedSamples && <a href="#boyshort-stretch">Check two leg openings</a>}
            {path === componentPath && <a href="#fabric-records">Look up 45 fabric entries</a>}
            {path === blendPath && <a href="#wash-change">Calculate wash change</a>}
            {article.sections.map((section, index) => <a key={section.title} href={`#section-${index + 1}`}>{section.title}</a>)}
            {article.downloads && <a href="#research-downloads">Download the data</a>}
          </nav>
          <Link href="/news" className="d-text-link">All news &amp; insights</Link>
        </aside>
        <article className="d-article-body">
          <p className="d-article-answer">{article.intro}</p>
          {article.slug === "mens-briefs-vs-trunks-private-label-fit" && <MenFits />}
          {article.slug === "underwear-fabric-gsm-thickness-opacity-guide" && <SwatchEvidence />}
          {article.slug === "us-knit-underwear-imports-2025" && <TradeEvidence />}
          {womensNames && <WomenChart />}
          {mensLengths && <MenChart />}
          {path === componentPath && <p><a className="d-text-link" href="#fabric-records">Check the gusset entry by model</a></p>}
          {path === blendPath && <p><a className="d-text-link" href="#wash-change">Compare two 95/5 labels and calculate a wash change</a></p>}
          {article.slug === "womens-boyshorts-vs-long-leg-underwear" && (
            <p><Link href="/buying-questions#boyshort-stretch-fit" className="d-text-link">
              Compare boyshort stretch and fit on samples
            </Link>{" · "}<a href="#boyshort-stretch" className="d-text-link">Compare two leg openings</a>{" · "}
              <Link href="/news/womens-boxer-vs-boyshort-underwear-names#compare-three-cuts" className="d-text-link">Look up waist and hip ranges</Link>{" · "}
              <a href="#boyshort-fit-record" className="d-text-link">Fill in the sample fit sheet</a></p>
          )}
          {article.slug === "underwear-size-range-catalogue-study" && (
            <section>
              <h2>Can a full brief replace a high-leg style in every size?</h2>
              <p>
                The <Link href="/products/high-leg-cotton-high-waist-brief-dys219">DYS219 cotton brief</Link>{" "}
                lists XXS through 2XL. The <Link href="/products/seamless-high-waist-full-brief-dys314">DYS314 full brief</Link>{" "}
                lists S through XL. An XS or 2XL order cannot be moved directly to DYS314. Ask for finished
                measurements at the smallest and largest sizes and confirm stock before
                allocating units. If you need the DYS314 construction, ask about pattern
                development for the extra sizes.
              </p>
            </section>
          )}
          {article.dataScope && <aside className="d-insight-scope" aria-label="Research scope"><strong>Data &amp; scope</strong><p>{article.dataScope}</p></aside>}
          <figure className="d-article-photo">
            <Image src={article.coverImage} alt={article.coverAlt} width={900} height={700} sizes="(max-width:800px) 88vw,750px" priority />
            <figcaption>{article.imageCaption}</figcaption>
          </figure>
          {path === componentPath && <FabricRecords />}
          {article.sections.map((section, index) => (
            <section key={section.title} id={`section-${index + 1}`}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{index === 0 && <ArticleSourcingLink slug={article.slug} />}
              {section.modelExample && <ModelExample parts={section.modelExample} />}
              {section.rows && <div className="d-table-scroll" tabIndex={0} role="region" aria-label={`${section.title} comparison`}>
                <table>
                  <thead><tr>{section.rows[0].map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                  <tbody>{section.rows.slice(1).map((row) => <tr key={row[0]}>{row.map((cell, cellIndex) => cellIndex === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>}
              {path === blendPath && index === 1 && <BlendWash />}
              {section.sources && <p className="d-insight-sources">Sources: {section.sources.map(({ label, href }, sourceIndex) => <span key={href}>{sourceIndex > 0 && " · "}<a href={href} data-size-chart={catalogProducts.find(p => p.size_chart_image === href)?.slug} target="_blank" rel="noopener noreferrer">{label}</a></span>)}</p>}
            </section>
          ))}
          {article.downloads && <section className="d-source-links" id="research-downloads">
            <h2>Download the data</h2>
            {article.downloads.map(({ label, href }) => <a key={href} href={href} download>{label}</a>)}
          </section>}
          {article.slug === "womens-boyshorts-vs-long-leg-underwear"
            ? <LegOpeningCheck sheet={newsWorksheets[article.slug]} />
            : newsWorksheets[article.slug] && <ProcurementWorksheet sheet={newsWorksheets[article.slug]} />}
          <section className="d-reading">
            <h2>Put your research to work</h2>
            {reading.map(({ label, href }) => <Link key={href} className="d-text-link" href={href}>{label}</Link>)}
          </section>
          <section className="d-source-links">
            <h2>Product sources</h2>
            <p>Product examples refer to the linked DIYASI source specifications. Confirm the final materials, measurements and availability for your selected sample.</p>
            {sources.map(({ label, url }) => <a href={url} key={url} target="_blank" rel="noopener noreferrer">{label}</a>)}
          </section>
          {article.references && article.references.length > 0 && <section className="d-source-links">
            <h2>Further references</h2>
            {article.references.map(({ label, href }) => <a href={href} key={href} target="_blank" rel="noopener noreferrer">{label}</a>)}
          </section>}
          {article.faq && <ContentFaq items={article.faq} />}
          <section className="d-service-cta">
            <h2>A starting point for your collection.</h2>
            <p>Share your selected model numbers, intended market and sample requirements with the DIYASI team.</p>
            {request
              ? <Link href={`/contact?from=${encodeURIComponent(path)}#quote-form`} className="d-button">{request.action}</Link>
              : article.slug === "underwear-size-range-catalogue-study"
              ? <Link href="/contact?from=%2Fnews%2Funderwear-size-range-catalogue-study#quote-form" className="d-button">Request measurements by size</Link>
              : <Link href="/contact" className="d-button">Discuss your collection</Link>}
          </section>
          <RelatedManufacturers slugs={article.relatedManufacturers} />
        </article>
      </div>
      <section className="d-section d-related">
        <div className="d-section-heading"><h2>The styles in this story</h2><Link href="/products" className="d-text-link">Explore the collection</Link></div>
        <div className="d-product-grid">{related.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      </section>
      <section className="d-section d-reading">
        <div className="d-section-heading"><h2>More from DIYASI</h2><Link href="/news" className="d-text-link">All news</Link></div>
        <div className="d-news-grid">{newsArticles.filter((other) => other.slug !== article.slug).slice(0, 3).map((other) => <NewsCard key={other.slug} article={other} />)}</div>
      </section>
    </main>
  );
}
