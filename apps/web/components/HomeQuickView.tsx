"use client";

import ProductGallery from "./ProductGallery";
import ProductPricing from "./ProductPricing";
import type { HomeFeaturedProduct } from "@/lib/home-featured-product";
import { useSampleList } from "./SampleList";
import s from "./HomeCollection.module.css";

export default function HomeQuickView({ product: quick }: { product: HomeFeaturedProduct }) {
  const { selected, toggle } = useSampleList();

  return <div className={s.quickContent}>
    <ProductGallery productName={quick.product_name} images={quick.gallery_images} compact />
    <div className={s.quickInfo}><p className={s.eyebrow}>{quick.model_number} · {quick.material_label}</p><h2 id="quick-title">{quick.product_name}</h2><p>{quick.description}</p><ProductPricing product={quick} detailed /><dl><dt>Composition</dt><dd>{quick.fabric}</dd><dt>Fit</dt><dd>{quick.fit} · {quick.rise}</dd><dt>Sizes</dt><dd>{quick.size}</dd><dt>Starting quantity</dt><dd>{quick.moq}</dd></dl><button className={s.button} onClick={() => toggle(quick.slug)}>{selected.includes(quick.slug) ? "✓ Added — remove from list" : "Add to sample list +"}</button><a href={`/products/${quick.slug}`} className={s.textLink}>Full details & size guide ↗</a></div>
  </div>;
}
