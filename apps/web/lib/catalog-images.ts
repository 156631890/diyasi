import descriptions from "@/data/catalog-image-descriptions.json";
import type { CatalogProduct } from "./catalog-source";

const imageDescriptions: Readonly<Record<string, string>> = descriptions;
const orderingDiagrams = new Set([
  "/media/catalog/75dbf3c1f6e3d9729beb.jpg",
  "/media/catalog/fbbf7ee89379963dec69.jpg",
]);

export function imageDescription(path: string) {
  return imageDescriptions[path];
}

export function productSearchImages(product: CatalogProduct) {
  const reviewedDetails = product.detail_images.filter(path => imageDescriptions[path]);
  return [...new Set([product.image_url, ...product.gallery_images, ...reviewedDetails])]
    .filter(path => path !== product.size_chart_image && !orderingDiagrams.has(path));
}
