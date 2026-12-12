"use client";
import type { ReactNode } from "react";
import ProductComparison from "./ProductComparison";
import SampleList from "./SampleList";
import styles from "@/data/selection-styles.json";

export default function SelectionTools({ children }: { children: ReactNode }) {
  return (
    <ProductComparison products={styles}>
      <SampleList products={styles}>{children}</SampleList>
    </ProductComparison>
  );
}
