import type { Metadata } from "next";

import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "DIYASI Return Policy for Underwear Samples and Bulk Orders",
  description:
    "Read the DIYASI return policy for underwear samples and approved production orders. Find out which photos, measurements and order details to send for review.",
  path: "/return-policy"
});

export default function ReturnPolicyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Return Policy", path: "/return-policy" }
  ]);

  return (
    <main id="main-content" className="container-shell py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="hero-panel p-7 md:p-10 lg:p-12">
        <p className="kicker page-reference-subtitle">Return Policy</p>
        <h1 className="section-title mt-2 text-[#1d2521]">DIYASI Return Policy for Samples and Bulk Orders</h1>
        <p className="page-reference-body mt-4 max-w-3xl text-[#5f6b66]">
          The DIYASI return policy explains how sample orders, approved production orders, and quality-related issues are handled by YiWu DiYaSi Dress CO., LTD.
        </p>
      </section>

      <section className="mt-10 grid gap-8">
        <article className="editorial-column">
          <h2 className="page-reference-subtitle text-[#1d2521]">Sample Orders</h2>
          <p className="page-reference-body mt-4 text-[#5f6b66]">
            Paid sample fees are generally non-refundable once development work has started, unless a different written agreement has been confirmed in advance.
          </p>
        </article>

        <article className="editorial-column">
          <h2 className="page-reference-subtitle text-[#1d2521]">Bulk Production Orders</h2>
          <p className="page-reference-body mt-4 text-[#5f6b66]">
            Bulk production orders are handled according to the approved sample, confirmed specifications, and agreed production terms. Returns are not accepted for approved custom production without verified quality issues.
          </p>
        </article>

        <article className="editorial-column">
          <h2 className="page-reference-subtitle text-[#1d2521]">Quality Issues</h2>
          <p className="page-reference-body mt-4 text-[#5f6b66]">
            If there is a verified quality issue, please contact the team promptly with order details, photos, and supporting information so the case can be reviewed and resolved.
          </p>
        </article>

        <article className="editorial-column">
          <h2 className="page-reference-subtitle text-[#1d2521]">How to document a sample or production issue</h2>
          <p>Identify the purchase order, model, colour, size and affected quantity. Add the approved sample reference or the dated specification you used for the comparison. Describe what you observed in plain language. For example, if a leg opening differs from the approved sample, record the two measurements in the same unit and explain whether each garment was laid flat or stretched.</p>
          <p>Photograph the complete garment so the team can identify the model. Then take a close view of the seam, label or packaging in question. For a packing discrepancy, show the carton identifier and the contents counted for that carton. Keep findings from different sizes or lots in separate rows. This helps the team trace a problem even if only part of the shipment is affected.</p>
          <p>If the sample is intended for development, identify which details you would like revised and which already match the brief. For a production issue, distinguish a difference from the approved specification from a new design preference. Attach the most recent written approval or artwork version. Contact the team to agree the next step before sending any goods back.</p>
        </article>
        <article className="editorial-column"><h2 className="page-reference-subtitle text-[#1d2521]">Contact</h2>
          <p className="page-reference-body mt-4 text-[#5f6b66]">
            For return or quality discussions, contact YiWu DiYaSi Dress CO., LTD through the <a href="/contact#quote-form">DIYASI contact form</a> and include the product, order stage, and issue details.
          </p>
        </article>
      </section>
    </main>
  );
}
