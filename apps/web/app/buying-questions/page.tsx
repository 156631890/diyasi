import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import QuestionExplorer from "./question-explorer";
import { buyers, sources, topics } from "./questions";
import styles from "./questions.module.css";

const path = "/buying-questions";
const title = "Underwear Buying & Sourcing Questions";
const description = "Get 100 practical answers on underwear fit, fabrics, minimum orders, sampling, labels, quality and shipping for brands, shops and wholesale buyers.";

export const metadata = {
  ...buildMetadata({ title, description, path }),
  ...((process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development")
    ? { robots: { index: false, follow: false } }
    : {}),
};

export default function BuyingQuestionsPage() {
  return (
    <main id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Buying guides", path: "/guides" },
        { name: title, path },
      ])} />
      <header className={`d-catalog-intro ${styles.intro}`}>
        <div className={styles.wrap}>
          <nav className="d-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/guides">Buying guides</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Buying questions</span>
          </nav>
          <h1>Underwear buying &amp; sourcing questions</h1>
          <p>Compare cuts and fabrics, prepare a sample brief and check what to agree before a wholesale or private-label order.</p>
          <p className={styles.byline}>By <Link href="/about">DIYASI</Link>, an underwear manufacturer in Yiwu, China.</p>
        </div>
      </header>
      <div className={styles.wrap}>
        <QuestionExplorer topics={topics} buyers={buyers} sources={sources} />
        <section className="d-article-body">
          <h2>Turn an answer into a sample check</h2>
          <p>
            Ordering several sizes? Compare the <Link href="/news/underwear-size-range-catalogue-study">size labels across 45 styles</Link>{" "}
            and request measurements for each model. For a no-show brief,
            check the <Link href="/resources/traceless-vs-seamless-underwear-yoga-brands">leg edge and gusset join</Link>{" "}
            separately. Record the sample revision on your <Link href="/factory">inspection checklist</Link>.
          </p>
        </section>
        <section className={styles.quote}>
          <div>
            <h2>Ready to request a sample or quote?</h2>
            <p>Include the style or reference, target sizes and quantities, destination market and any label or packing requirements. Confirm order terms against your actual brief.</p>
          </div>
          <Link className="btn btn-primary" href="/contact">Request samples &amp; quote</Link>
        </section>
      </div>
    </main>
  );
}
