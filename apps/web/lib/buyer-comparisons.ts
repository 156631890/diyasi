import source from "@/data/buyer-comparisons.json";
import { productByModel } from "./collections";
import { absoluteUrl } from "./seo";

type Comparison = {
  q: string;
  answer: string;
  models: string[][];
  check: string;
  label: string;
  link: string;
};

export const buyerComparisons: Partial<Record<string, Comparison>> = source;

export function modelMentions(path: string) {
  const models = buyerComparisons[path]?.models;
  if (!models) return {};
  return {
    mentions: models.map(([code]) => {
      const p = productByModel(code);
      return { "@id": absoluteUrl("/products/" + p.slug) + "#product", name: code + " " + p.product_name };
    }),
  };
}
