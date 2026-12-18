import { buyerUpdateDate, buyerUpdatePaths } from "@/lib/buyer-update";
import type { ExamplePart } from "@/components/ModelExample";
import articles from "@/data/resource-articles.json";
import { catalogProducts } from "./catalog-source";

type ResourceSection = {
  title: string;
  text: string;
  bodyHtml?: string;
  modelExample?: ExamplePart[];
  rows?: string[][];
  references?: string[][];
};

export type ResourceArticle = Omit<(typeof articles)[number], "sections"> & {
  coverImage: string;
  coverAlt?: string;
  sections: ResourceSection[];
};
export const resourceArticles: ResourceArticle[] = articles.map((article) => ({
  ...article,
  coverImage:
    catalogProducts.find((p) => p.model_number === article.models[0])
      ?.image_url ?? "/media/editorial/cotton-lace-story.png",
  updatedAt: buyerUpdatePaths.has("/resources/" + article.slug) ? (article.updatedAt > buyerUpdateDate ? article.updatedAt : buyerUpdateDate) : article.updatedAt,
}));

// Preserve migrated source data for the receiving service page.
export const activeResourceArticles = resourceArticles.filter(a => !["private-label-underwear-manufacturer", "mens-underwear-manufacturer-private-label", "120-pcs-moq-underwear-manufacturer"].includes(a.slug));
