"use client";
import { resolveBrief } from "@/lib/buyer-brief";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import QuoteFlow from "@/components/QuoteFlow";
import WhatsAppLink from "@/components/WhatsAppLink";
import { resolveReviewedProductTitle } from "@/lib/conversion-events";
import { companyInfo } from "@/lib/site-info";
import ContentFaq from "@/components/ContentFaq";

function ContactFlow() {
  const search = useSearchParams();
  const samples = search.get("samples") === "1";
  const id = samples ? null : search.get("productId");
  const product = resolveReviewedProductTitle(id);
  const brief = resolveBrief(search);
  return (
    <QuoteFlow
      key={JSON.stringify([product, brief, samples])}
      page={brief?.topic ?? "contact page"}
      brief={brief}
      editableProductId={samples ? undefined : (product && id) || ""}
      category={brief?.womens ? "Women's underwear" : brief?.split ? "Men's underwear" : ""}
      initialRoute={brief?.route}
      source={product ? "product" : "contact"}
      product={product}
      includeSamples={samples}
    />
  );
}
export default function ContactPage() {
  return (
    <main id="main-content">
      <section className="d-catalog-intro">
        <div>
          <nav className="d-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </nav>
          <p className="d-eyebrow">DIYASI · Yiwu, China</p>
          <h1>Request underwear samples and a quote</h1>
          <p>
            Send the model number, sample size, destination and quantity by
            color. For a catalogue sample, allow 5–7 days after we confirm the
            brief and materials. Ask for courier time and cost separately.
          </p>
          <p>
            <a className="d-text-link" href="#quote-form">Go to the enquiry form</a>
          </p>
        </div>
      </section>
      <section className="d-contact-layout">
        <aside>
          <p className="d-eyebrow">Order minimums</p>
          <h2>Can I mix sizes and colors?</h2>
          <p>
            <strong>Ready stock.</strong> Orders start at 100–120 pieces and can
            mix available sizes and colors. Ask us to confirm the split for each model.
          </p>
          <p>
            <strong>New production with stocked materials.</strong> Allow 100–120
            pieces per style in one size and one color. We check custom designs,
            labels and packaging separately.
          </p>
          <dl className="d-contact-facts">
            <div>
              <dt>Email our team</dt>
              <dd>
                <a href={"mailto:" + companyInfo.emailPrimary}>
                  {companyInfo.emailPrimary}
                </a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <WhatsAppLink page="contact page">
                  {companyInfo.phone}
                </WhatsAppLink>
              </dd>
            </div>
            <div>
              <dt>Find us in Yiwu</dt>
              <dd>
                {companyInfo.name}
                <br />
                {companyInfo.address}
              </dd>
            </div>
          </dl>
          <a
            className="d-text-link"
            href="https://www.google.com/maps/search/?api=1&query=No.%2016%20Dashi%20Road%2C%20Fotang%20Town%2C%20Yiwu%2C%20Zhejiang%2C%20China"
            target="_blank"
            rel="noopener noreferrer"
          >
            View location
          </a>
          <div className="d-source-links">
            <h3>Example stock request</h3>
            <p>
              “Can you supply 120 pieces of DYS201 in one color, with 24 S, 36 M,
              36 L and 24 XL? Please quote one size M sample and delivery separately.”
              Replace the example with your own split. Availability needs confirmation.
            </p>
            <Link href="/news/underwear-size-range-catalogue-study">Check size ranges by model</Link>
            <Link href="/resources/accurate-underwear-yoga-wear-manufacturing-quote">Prepare an itemized quote request</Link>
            <Link href="/resources/private-label-underwear-moq-guide">
              Underwear MOQ explained
            </Link>
            <Link href="/resources/underwear-sampling-lead-time-guide">Underwear sampling lead time guide</Link>
          </div>
        </aside>
        <Suspense fallback={<p>Loading your project form…</p>}>
          <ContactFlow />
        </Suspense>
      </section>
      <ContentFaq items={[["How do I request underwear samples from a factory?", "Send model numbers, sample size and colors, materials, artwork, packaging and any fit changes. Ask for the sample cost and the confirmed sample plan; the guidance is 5–7 days, with courier delivery confirmed separately."], ["What should I include in an underwear quotation brief?", "Include the style list, per-style size/color quantities, component specifications, branding, packing, destination and delivery needs. Ask for sample fees, development, packaging and freight to be identified in the quotation."]]} />
    </main>
  );
}
