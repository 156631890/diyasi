import type { Metadata } from "next";
import Link from "next/link";
import HomeCollection from "@/components/HomeCollection";
import JsonLd from "@/components/JsonLd";
import NewsCard from "@/components/NewsCard";
import BuyerGuidance from "@/components/BuyerGuidance";
import { newsArticles } from "@/lib/news-articles";
import { productByModel } from "@/lib/collections";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "DIYASI | Underwear Manufacturer & Private Label OEM",
  description:
    "DIYASI manufactures underwear in Yiwu, China. Browse cotton, lace and seamless styles; confirm private-label options, samples and a written quote.",
  path: "/",
});
const faqs = [
  {
    question: "What is OEM vs ODM underwear manufacturing?",
    answer:
      "An OEM brief identifies the brand-supplied pattern and specifications; an ODM starting point uses a selected manufacturer design with agreed changes. DIYASI reviews logo application, waistbands, care labels and packaging against your sample brief.",
  },
  {
    question: "Can I mix sizes and colors in a 120-piece underwear order?",
    answer:
      "Ready stock starts at 100–120 pieces and may mix available colours and sizes. Production using stocked fabric and trims starts at 100–120 pieces per style in a single colour and size. For your own design, the factory checks fabric and trim minimums before quoting.",
  },
  {
    question: "How do I choose between cotton, lace and seamless underwear?",
    answer:
      "Start with the intended fit. Cotton-rich styles are useful everyday essentials, lace adds decorative detail, and seamless polyamide styles use laser-cut edges. Compare each product's composition, gusset construction and size range before sampling.",
  },
  {
    question: "How long does sampling take?",
    answer:
      "Sample guidance is 5–7 days. The factory confirms the schedule after checking fabric availability, artwork and any pattern changes; confirm courier delivery separately.",
  },
];
export default function HomePage() {
  return (
    <main id="main-content">
      <HomeCollection products={["LS006", "DYS201", "DYS323", "DYS219", "LS005", "DYS314", "DYS224", "M001"].map(productByModel)} />
      <div className="d-section">
        <BuyerGuidance guide={{
          heading: "Source underwear from Yiwu, China, with a clear buying brief",
          intro: "DIYASI is an underwear manufacturer in Yiwu, China, serving brands, retailers and wholesale buyers. Compare cotton, lace, laser-cut seamless and men's catalogue styles, then prepare a private-label or custom manufacturing brief with model numbers, measurements and the proposed order quantity.",
          checks: [
            "Choose cotton, lace or laser-cut seamless styles, or compare men's briefs, trunks and boxer briefs.",
            "Ready stock starts at 100–120 pieces with mixed sizes and colours. For production with stocked materials, plan 100–120 pieces per style in one colour and size.",
            "Send your target market, model numbers, quantity and branding brief to request sample costs and a written quotation.",
          ],
          links: [
            { label: "Underwear catalogue", href: "/products" },
            { label: "Private label & OEM", href: "/oem-odm" },
            { label: "Low MOQ orders", href: "/manufacturers/low-moq-underwear-manufacturer" },
            { label: "First-order private-label options", href: "/manufacturers/private-label-underwear-manufacturer#first-private-label-order" },
            { label: "Factory & quality", href: "/factory" },
            { label: "About DIYASI", href: "/about" },
            { label: "Samples & quotes", href: "/contact#quote-form" },
          ],
        }} />
      </div>
      <section className="d-section d-home-news">
        <div className="d-section-heading">
          <div><p className="d-eyebrow">The latest from DIYASI</p><h2>News &amp; insights.</h2></div>
          <Link href="/news" className="d-text-link">Explore all news</Link>
        </div>
        <div className="d-news-grid">
          {newsArticles.slice(0, 3).map((article) => <NewsCard key={article.slug} article={article} />)}
        </div>
      </section>
      <section className="d-home-faq">
        <div>
          <p className="d-eyebrow">Before we begin</p>
          <h2>
            A few things
            <br />
            <em>you might wonder.</em>
          </h2>
          <Link href="/contact" className="d-text-link">
            Ask us something
          </Link>
        </div>
        <div className="d-accordions">
          {faqs.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </main>
  );
}
