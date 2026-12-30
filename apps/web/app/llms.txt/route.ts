import { moqRoutes } from "@/lib/moq-routes";
import { buyerAnswers } from "@/lib/buyer-answers";
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "@/lib/seo";
import { companyInfo } from "@/lib/site-info";
import { catalogProducts, catalogUpdatedAt } from "@/lib/catalog-source";
import { collections } from "@/lib/collections";
import { activeResourceArticles as resourceArticles } from "@/lib/resource-articles";
import { manufacturerPages } from "@/lib/manufacturer-pages";
import { sourcingGuides } from "@/lib/sourcing-guides";
import { newsArticles } from "@/lib/news-articles";

export async function GET() {
  const body = [
    "# " + SITE_NAME,
    "",
    "> " + SITE_DESCRIPTION,
    "",
    "Company: " + companyInfo.name + ". Established in " + companyInfo.establishedYear + "; based in Fotang, Yiwu, Zhejiang, China.",
    "Company-stated capability: " + companyInfo.facilityAreaSquareMeters.toLocaleString("en-US") + " square meters of facility space and over " + companyInfo.monthlyCapacityPieces.toLocaleString("en-US") + " pieces of monthly production capacity. DIYASI serves clients in more than " + companyInfo.countriesServed + " countries.",
    "Small-batch customization can be evaluated from " + companyInfo.smallBatchMoqPerStyle + " pieces per style. Most current catalogue styles list 120 pieces; the applicable MOQ, sample timing, price and delivery are confirmed for the actual order.",
    "This site presents 45 distinct underwear styles from 46 original manufacturer listings. One duplicate LS005 listing is consolidated.",
    "Current range: women's cotton, lace and laser-cut stretch-polyamide underwear, plus men's briefs, trunks and boxer briefs.",
    "Catalogue reviewed: " +
      catalogUpdatedAt +
      ". Photographs are original manufacturer product images. Editorial fabric still lifes are illustrative.",
    "Final composition, size/color availability, customization, quantities, pricing and delivery are confirmed in writing for each order.",
    "",
    "## Fit and sourcing questions",
    ...buyerAnswers.map(item => `- [${item.label}](${absoluteUrl(item.href)}) ${item.answer}`),
    "",
    "## Worked examples and source tables",
    "- [Seven lining joins](" + absoluteUrl("/products/seamless-underwear#laser-cut-models") + ") Two bonded linings and five stitched.",
    "- [Sewn labels and retail packs](" + absoluteUrl("/manufacturers/private-label-underwear-manufacturer#pack-count") + ") One label per garment in this example.",
    "- [45 original size charts](" + absoluteUrl("/resources/us-eu-underwear-size-labeling-preparation-startup-brands#printed-charts") + ") The printed scales can disagree. Confirm the intended ranges before labelling.",
    "- [Eight plain and printed pairs](" + absoluteUrl("/products/mens-underwear#plain-and-print") + ") Keep Print in the exact model code.",
    "- [Mixed wholesale request](" + absoluteUrl("/products/womens-panties#wholesale-styles") + ") Catalogue references only, checked 18 November 2026.",
    "- [Roll weight](" + absoluteUrl("/fabrics#fabric-weight") + ") Uses usable width for a single layer.",
    "- [Men’s size M length](" + absoluteUrl("/news/mens-briefs-vs-trunks-private-label-fit#brief-trunk-check") + ") Chart length has no marked endpoints.",
    "- [GSM and opacity](" + absoluteUrl("/news/underwear-fabric-gsm-thickness-opacity-guide#swatch-gsm") + ") Weight alone does not measure coverage.",
    "- [Size and colour minimums](" + absoluteUrl("/manufacturers/low-moq-underwear-manufacturer#run-count") + ") Compare finished stock and separate production runs.",
    "- [Cotton and seamless samples](" + absoluteUrl("/resources/cotton-vs-seamless-underwear-buyers-guide#cotton-and-seamless") + ") Check body and lining separately.",
    "- [Lace order minimums](" + absoluteUrl("/products/lace-underwear#lace-order") + ") LS005 and LS005-142 are separate styles.",
    "- [US knit imports by code](" + absoluteUrl("/news/us-knit-underwear-imports-2025#import-check") + ") The 2026 comparison covers January through October only.",
    "- [Two-sample leg comparison](" + absoluteUrl("/news/womens-boyshorts-vs-long-leg-underwear#boyshort-stretch") + ") Compare change under load and after a fixed rest. The measurements in the example are illustrative.",
    "- [Three printed women's size charts](" + absoluteUrl("/news/womens-boxer-vs-boyshort-underwear-names#compare-three-cuts") + ") Use the waist and hip on one row. DYS214 includes a chart-only 2XL beyond the catalogue range.",
    "- [Men's length and waist columns](" + absoluteUrl("/news/trunks-vs-boxer-briefs-sourcing-notes#trunk-chart-lengths") + ") Preserve gaps between printed bands. The length column has no marked endpoints.",
    "- [First-order budget](" + absoluteUrl("/guides/starting-an-underwear-brand#launch-budget") + ") Separate purchased, sellable and sold units.",
    "- [Landed costs and sales](" + absoluteUrl("/resources/unit-cost-custom-underwear-manufacturing#unit-cost-rounding") + ") Divide the displayed order total plus extra fixed costs by the net receipt and round sales up. Examples are not supplier quotations.",
    "",
    "## Main pages",
    ...[
      ["Collections", "/products"],
      ["Manufacturing services", "/manufacturers"],
      ["Buying guides", "/guides"],
      ["Underwear buying and sourcing questions", "/buying-questions"],
      ["Private label & OEM", "/oem-odm"],
      ["Factory & quality", "/factory"],
      ["Materials", "/fabrics"],
      ["Labels & packaging", "/packaging"],
      ["Responsible sourcing", "/sustainability"],
      ["Company", "/about"],
      ["News & insights", "/news"],
      ["Contact", "/contact"],
    ].map(([name, path]) => "- [" + name + "](" + absoluteUrl(path) + ")"),
    "",
    "## Manufacturing services",
    ...manufacturerPages.map(p => `- [${p.title}](${absoluteUrl('/manufacturers/' + p.slug)})`),
    "",
    "## Buying guides",
    ...sourcingGuides.map(g => `- [${g.title}](${absoluteUrl('/guides/' + g.slug)})`),
    "",
    "## Collections",
    ...collections.map(
      (c) => "- [" + c.title + "](" + absoluteUrl("/products/" + c.slug) + ")",
    ),
    "",
    "## Quantities",
    ...moqRoutes.map((r) => "- " + r.title + ": " + r.value + ". " + r.summary),
    "Catalogue sample guidance is 5–7 days; confirm timing against materials and the sample brief. Courier delivery is confirmed separately.",
    "",
    "## Styles",
    ...catalogProducts.map(
      (p) =>
        "- [" +
        p.model_number +
        ": " +
        p.product_name +
        "](" +
        absoluteUrl("/products/" + p.slug) +
        "): " +
        p.fabric +
        ". " +
        p.moq +
        ".",
    ),
    "",
    "## Buyer guides",
    ...resourceArticles.map(
      (a) =>
        "- [" +
        a.title +
        "](" +
        absoluteUrl("/resources/" + a.slug) +
        "): " +
        a.desc,
    ),
    "",
    "## News & insights",
    ...newsArticles.map((article) => `- [${article.title}](${absoluteUrl(`/news/${article.slug}`)}): ${article.description}`),
    "",
    "## Evidence and scope",
    "The original catalogue is https://www.diyasiunderwear.com/products . This website's canonical origin is " +
      absoluteUrl("/") +
      ".",
    "DIYASI's related apparel company site is https://diyasiapparel.com/ . These company-controlled domains are not independent reviews or third-party endorsements.",
    "Standards links are educational references. They do not establish certification of any specific factory or garment.",
    "No product prices, reviews, health claims or certification claims should be inferred where they are not stated and supported.",
    "For a product fact, cite the individual style page. For development advice, cite the relevant guide and its review date.",
    "",
    "## Contact",
    "- Email: " + companyInfo.emailPrimary,
    "- Phone / WhatsApp: " + companyInfo.phone,
    "- Address: " + companyInfo.address,
  ].join("\n");
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
