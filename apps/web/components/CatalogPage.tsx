import { CatalogueEvidence } from "./CatalogueEvidence";
import TradeQuote from "./TradeQuote";
import { BuyingChoices, WholesalePlan } from "@/components/BuyingChoices";
import SeamlessGrid from "@/components/SeamlessGrid";
import { StylePair } from "@/components/BuyerTools";
import { collectionManufacturers } from "@/lib/sourcing-topics";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductCard from "./ProductCard";
import { PricingNote } from "./ProductPricing";
import CategoryModelComparison from "./CategoryModelComparison";
import JsonLd from "./JsonLd";
import BuyerGuidance from "./BuyerGuidance";
import ContentFaq from "./ContentFaq";
import SourcingSelection from "./SourcingSelection";
import { sourcingSelections } from "@/lib/sourcing-selections";
import { catalogueFaq, keywordLink } from "@/lib/keyword-content";
import { collectionBuyingGuides, moqGuide, sampleGuide } from "@/lib/buyer-guidance";
import { catalogProducts } from "@/lib/catalog-source";
import {
  collections,
  collectionImage,
  matchesCollection,
  type Collection,
} from "@/lib/collections";
import { absoluteUrl, buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export type CatalogSearch = {
  q?: string | string[];
  page?: string | string[];
  sort?: string | string[];
};
const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
const PAGE_SIZE = 12;
const modelGroups = [
  { slug: "cotton-underwear", label: "Cotton styles" },
  { slug: "lace-underwear", label: "Lace styles" },
  { slug: "seamless-underwear", label: "Seamless styles" },
  { slug: "mens-underwear", label: "Men's styles" },
] as const;
export function selectCatalog(search: CatalogSearch, collection?: Collection) {
  const q = first(search.q).trim().slice(0, 100);
  const sort = first(search.sort);
  let products = [...catalogProducts].sort(
    (a, b) => a.gender.localeCompare(b.gender) * -1,
  );
  if (collection)
    products = products.filter((p) => matchesCollection(p, collection.slug));
  if (q)
    products = products.filter((p) =>
      [p.product_name, p.model_number, p.fabric, p.fit, p.rise]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
    );
  if (sort === "name")
    products.sort((a, b) => a.product_name.localeCompare(b.product_name));
  if (sort === "model")
    products.sort((a, b) => a.model_number.localeCompare(b.model_number));
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const page = /^\d+$/.test(first(search.page))
    ? Number(first(search.page))
    : 1;
  return {
    products,
    q,
    page,
    totalPages,
    visible: products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  };
}
export function catalogMetadata(
  search: CatalogSearch,
  collection?: Collection,
): Metadata {
  const path = collection ? `/products/${collection.slug}` : "/products";
  const page = /^\d+$/.test(first(search.page))
    ? Number(first(search.page))
    : 1;
  const meta = buildMetadata({
    title: `${collection ? collection.seoTitle : "Wholesale Underwear | Cotton, Lace & Men's Styles"}${page > 1 ? ` · Page ${page}` : ""}`,
    description:
      collection?.description ??
      "Compare 45 wholesale underwear styles from DIYASI in Yiwu, China. Plan a 120-piece size mix for one style, check stock and request samples or a quote.",
    path: path + (page > 1 ? `?page=${page}` : ""),
    ...(collection ? { image: { url: collectionImage(collection), alt: collection.title } } : {}),
  });
  return {
    ...meta,
    ...(search.q || search.sort
      ? { robots: { index: false, follow: true } }
      : {}),
  };
}
export default function CatalogPage({
  search = {},
  collection,
}: {
  search?: CatalogSearch;
  collection?: Collection;
}) {
  const { products, q, page, totalPages, visible } = selectCatalog(
    search,
    collection,
  );
  if (page < 1 || page > totalPages) notFound();
  const path = collection ? `/products/${collection.slug}` : "/products";
  const hrefForPage = (n: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (search.sort) params.set("sort", first(search.sort));
    if (n > 1) params.set("page", String(n));
    return path + (params.size ? "?" + params.toString() : "");
  };
  const title = collection?.title ?? "Wholesale Underwear Catalogue";
  const selection = sourcingSelections[collection?.slug ?? "all"];
  return (
    <main id="main-content" className="d-catalog">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Collections", path: "/products" },
          ...(collection ? [{ name: collection.title, path }] : []),
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          url: absoluteUrl(hrefForPage(page)),
          description: collection?.description,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: visible.length,
            itemListElement: visible.map((p, i) => ({
              "@type": "ListItem",
              position: (page - 1) * PAGE_SIZE + i + 1,
              url: absoluteUrl("/products/" + p.slug),
              name: p.product_name,
            })),
          },
        }}
      />
      <section className={`d-catalog-intro ${collection ? "with-image" : ""}`}>
        <div>
          <nav className="d-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/products">Collections</Link>
            {collection && (
              <>
                <span>/</span>
                <span>{collection.short}</span>
              </>
            )}
          </nav>
          <p className="d-eyebrow">
            {collection?.eyebrow ?? "The DIYASI wardrobe"}
          </p>
          <h1>{title}</h1>
          {collection && page === 1 && !q && !search.sort && <CatalogueEvidence slug={collection.slug} jump />}
          {page === 1 && !q && <TradeQuote path={path} />}
          {collection && (
            <p>
              <Link className="d-text-link" href={`/manufacturers/${collectionManufacturers[collection.slug] ?? "custom-underwear-manufacturer"}`}>
                {collection.slug === "seamless-underwear"
                  ? "Develop a seamless underwear sample with DIYASI"
                  : "Planning a brand order? Review the manufacturing brief"}
              </Link>
              {collection.slug === "seamless-underwear" && (
                <> · <Link className="d-text-link" href="/resources/gusset-construction-womens-underwear-comfort-qc">Compare bonded and stitched cotton gussets</Link></>
              )}
            </p>
          )}
          <p>
            {collection?.description ??
              "Compare 45 women's and men's underwear styles from DIYASI in Yiwu, China. Choose cotton, lace or laser-cut seamless construction, check each model's measurements and materials, then request samples and a written wholesale quotation. Listed styles start at 120 pieces per style; confirm your size/color mix and customization requirements."}
          </p>
        </div>
        {collection && (
          <div className="d-collection-preview">
            <Image
              src={collectionImage(collection)}
              alt={collection.title}
              fill
              sizes="(max-width: 700px) 32vw, 260px"
              priority
            />
          </div>
        )}
      </section>
      <PricingNote />
      <div className="d-collection-nav" aria-label="Underwear collections">
        <Link href="/products" aria-current={!collection ? "page" : undefined}>
          All styles
        </Link>
        {collections.map((c) => (
          <Link
            key={c.slug}
            href={`/products/${c.slug}`}
            aria-current={collection?.slug === c.slug ? "page" : undefined}
          >
            {c.short}
          </Link>
        ))}
      </div>
      {collection?.slug === "seamless-underwear" && page === 1 && !q && !search.sort && <StylePair kind="catalogue" />}
      {page === 1 && !q && !search.sort && <WholesalePlan path={path} />}
      {collection && page === 1 && !q && !search.sort && <BuyingChoices path={path} compact />}
      <section className="d-catalog-body">
        <form action={path} method="get" className="d-catalog-toolbar">
          <p aria-live="polite">
            {products.length} styles {q && <>matching “{q}”</>}
          </p>
          <div className="d-search">
            <label htmlFor="catalog-search" className="sr-only">
              Search styles, fabrics or model numbers
            </label>
            <input
              id="catalog-search"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Find your perfect starting point…"
            />
            <button type="submit" aria-label="Search the collection">
              Search
            </button>
          </div>
          <label className="d-sort">
            Sort by{" "}
            <select name="sort" defaultValue={first(search.sort)}>
              <option value="">Our edit</option>
              <option value="name">Name, A–Z</option>
              <option value="model">Style number</option>
            </select>
          </label>
          <button className="d-sort-apply" type="submit">
            Apply
          </button>
        </form>
        {collection?.slug === "seamless-underwear" && totalPages === 1 && !q ? (
          <SeamlessGrid key={first(search.sort)} title={title} items={visible.map((p, i) => ({
            fit: p.fit,
            finish: ["DYS322", "DYS323"].includes(p.model_number) ? "Bonded" :
              ["DYS301", "DYS302", "DYS306", "DYS311", "DYS314"].includes(p.model_number) ? "Stitched" : "Check with factory",
            card: <ProductCard key={p.slug} product={p} priority={i < 4} />,
          }))} />
        ) : visible.length ? (
          <div className="d-product-grid">
            <h2 className="sr-only">{title} models available for comparison</h2>
            {visible.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 4} />
            ))}
          </div>
        ) : (
          <div className="d-empty">
            <h2>Let’s try another detail.</h2>
            <p>
              No styles match this search. Try “cotton”, “lace” or a model
              number.
            </p>
            <Link className="d-button" href={path}>
              See the full collection
            </Link>
          </div>
        )}
        {totalPages > 1 && (
          <nav className="d-pagination" aria-label="Product catalogue pages">
            {page > 1 && (
              <Link href={hrefForPage(page - 1)} rel="prev">
                Previous
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => (
              <Link
                key={i}
                href={hrefForPage(i + 1)}
                aria-current={page === i + 1 ? "page" : undefined}
                aria-label={`Page ${i + 1}`}
              >
                {i + 1}
              </Link>
            ))}
            {page < totalPages && (
              <Link href={hrefForPage(page + 1)} rel="next">
                Next
              </Link>
            )}
          </nav>
        )}
        {!collection && page === 1 && !q && !search.sort && (
          <nav className="d-model-index" aria-label="All underwear models">
            <div className="d-model-index-heading">
              <p className="d-eyebrow">Every current style</p>
              <h2>Find a model directly.</h2>
              <p>Browse all {catalogProducts.length} catalogue models by material group. Each page has its own images, fit and specification details for your sample shortlist.</p>
            </div>
            <div className="d-model-index-grid">
              {modelGroups.map((group) => (
                <div key={group.slug}>
                  <h3>{group.label}</h3>
                  <ul>
                    {catalogProducts.filter((p) => p.collection === group.slug).map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`}>
                          <strong>{p.model_number}</strong><span>{p.product_name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        )}
        {collection && page === 1 && !q && !search.sort && <CatalogueEvidence slug={collection.slug} />}
        {page === 1 && !q && !search.sort && selection && <SourcingSelection selection={selection} />}
        {page === 1 && !q && !search.sort && collection &&
          ["lace-underwear", "bikini-panties", "brazilian-panties"].includes(collection.slug) &&
          <CategoryModelComparison slug={collection.slug} />}
        {page === 1 && !q && <BuyerGuidance guide={collection ? collectionBuyingGuides[collection.slug] : {
          heading: "Plan a small-batch underwear order from the catalogue",
          intro: "Use the catalogue to compare actual styles before committing to a production run. Most listed specifications start at 120 pieces per style, with mixed sizes and colors subject to confirmation; custom fabrics and branding can have separate minimums.",
          checks: ["Shortlist model numbers, sizes and colors against your target customer.", "Request sample fees, artwork charges, packaging costs and freight as separate quotation items.", "Approve measurements, fabric, labels and a delivery schedule in writing before bulk production."],
          links: [moqGuide, sampleGuide, keywordLink("/factory"), keywordLink("/manufacturers/low-moq-underwear-manufacturer"), keywordLink("/resources/yiwu-underwear-manufacturer")],
        }} />}
        {page === 1 && !q && !search.sort && collection?.slug === "seamless-underwear" && (
          <p className="d-article-body">
            Sourcing for activewear? <Link href="/resources/traceless-vs-seamless-underwear-yoga-brands">Compare bonded and stitched samples under leggings</Link> before approving a finish.
          </p>
        )}
        {page === 1 && !q && !search.sort && collection?.slug === "lace-underwear" && (
          <p className="d-article-body">
            Buying an existing design? <Link href="/manufacturers/lingerie-supplier">Check stock and reorders</Link>.
            For your own collection, <Link href="/manufacturers/private-label-lingerie">plan lace, label and packaging approvals</Link>.
          </p>
        )}
        <section className="d-catalog-note">
          <h2>Request a catalogue sample and quote</h2>
          <p>
            Choose the fit and fabric that feel right for your collection. We’ll
            help you confirm samples, branding, quantity and packaging before
            production.
          </p>
          <Link href="/oem-odm" className="d-text-link">
            Private-label underwear manufacturing & customization
          </Link>
        </section>
        {page === 1 && !q && <ContentFaq items={collection ? collectionBuyingGuides[collection.slug].faq ?? catalogueFaq : catalogueFaq} />}
      </section>
    </main>
  );
}
