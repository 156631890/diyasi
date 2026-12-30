import { FabricEvidence } from "./ProductionEvidence";
import { BuyingChoices, SourcingChoices } from "@/components/BuyingChoices";
import { ServiceDecision } from "@/components/BuyerTools";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "./JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import type { ServicePageContent } from "@/lib/service-pages";
import { serviceRelatedLinks } from "@/lib/buyer-guidance";
import { serviceKeywordSections } from "@/lib/keyword-content";
export default function ServicePage({
  page,
  path,
}: {
  page: ServicePageContent;
  path: string;
}) {
  const keywordContent = serviceKeywordSections[path];
  const faqs = [...(page.faqs ?? []), ...(keywordContent?.faq ?? [])];
  return (
    <main id="main-content" className="d-service">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.eyebrow, path },
        ])}
      />
      <section className="d-service-hero">
        <div className="d-service-hero-copy">
          <p className="d-eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          {page.ctaLabel && (
            <Link href="/contact#quote-form" className="d-button">
              {page.ctaLabel}
            </Link>
          )}
        </div>
        <div className="d-service-hero-photo">
          <Image
            src={page.image}
            alt={page.imageAlt}
            fill
            priority
            sizes="(max-width:600px) 100vw, 50vw"
          />
        </div>
      </section>
      <div className="d-service-body">
        <section className="d-service-intro">
          <h2>{page.introTitle}</h2>
          <p>{page.intro}</p>
          {path === "/factory" && (
            <p>
              Match the <Link className="underline" href="/about">company name and Yiwu address</Link>{" "}
              on your quotation to the site handling your order. For a sample inspection,
              record the model, size, lot and approved revision next to each photo.
            </p>
          )}
        </section>
        {path === "/factory" && <ServiceDecision path={path} />}
        <BuyingChoices path={path} />
        <SourcingChoices path={path} />
        {path === "/fabrics" && <FabricEvidence />}
        <div className="d-service-sections">
          {page.sections.map((s, i) => (
            <section key={s.title} className="d-service-section">
              <span>0{i + 1}</span>
              <h2>{keywordContent?.headings[i] ?? s.title}</h2>
              <p>{s.body}</p>
              {s.rows && (
                <div className="d-table-scroll" tabIndex={0} role="region" aria-label={`${s.title} comparison`}>
                  <table>
                    <thead><tr>{s.rows[0].map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                    <tbody>{s.rows.slice(1).map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {s.items && (
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {s.link && (
                <Link className="d-text-link" href={s.link[1]}>
                  {s.link[0]}
                </Link>
              )}
            </section>
          ))}
        </div>
        {page.gallery && (
          <section className="d-factory-gallery">
            <h2>A closer look at the factory.</h2>
            <p>
              Photographs supplied by DIYASI, showing production, storage and
              dispatch. For your order, request current inspection records and
              dated photographs against the agreed specification.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {page.gallery.map((photo) => (
                <figure key={photo.src}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={500}
                    height={300}
                    sizes="(max-width:700px) 100vw, 33vw"
                    style={{ width: "100%", height: "auto" }}
                  />
                  <figcaption className="d-fineprint">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        {page.sources && (
          <aside className="d-source-links">
            <h2>Read the original guidance.</h2>
            <p>
              {page.sourceNote ??
                "Use the current official guidance and the documents for your actual order when making sourcing and labeling decisions."}
            </p>
            {page.sources.map(([label, url]) => (
              <a href={url} key={url} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </aside>
        )}
        {faqs.length > 0 && (
          <section className="d-service-faq">
            <h2>A few useful answers.</h2>
            <div className="d-accordions">
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faqs.map(([q, a]) => ({
                  "@type": "Question",
                  name: q,
                  acceptedAnswer: { "@type": "Answer", text: a },
                })),
              }}
            />
          </section>
        )}
      </div>
      <section className="d-section d-reading">
        <h2>Plan your next sourcing step</h2>
        {path==="/oem-odm" && <Link href="/manufacturers" className="d-text-link">Choose a manufacturing brief by product and order type</Link>}
        {serviceRelatedLinks[path]?.map(({ label, href }) => <Link key={href} href={href} className="d-text-link">{label}</Link>)}
      </section>
      <section className="d-service-cta">
        <p className="d-eyebrow">Let’s create together</p>
        <h2>Tell us what you have in mind.</h2>
        <p>
          A style, a fabric, a first collection. Share your starting point and
          we’ll help you work through the details.
        </p>
        <Link href={path === "/factory" ? "/contact?from=%2Ffactory#quote-form" : "/contact#quote-form"} className="d-button">
          {path === "/factory" ? "Request a factory review" : page.ctaLabel ?? "Start a conversation"}
        </Link>
      </section>
    </main>
  );
}
