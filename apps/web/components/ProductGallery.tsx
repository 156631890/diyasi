"use client";
import Image from "next/image";
import { useState } from "react";
export default function ProductGallery({
  productName,
  images,
  imageLabels,
  emptyLabel = "No photograph available",
  compact = false,
}: {
  productName: string;
  images: string[];
  imageLabels?: string[];
  emptyLabel?: string;
  compact?: boolean;
}) {
  const [selected, setSelected] = useState(0);
  if (!images.length) return <div>{emptyLabel}</div>;
  return (
    <div className={compact ? "d-gallery d-gallery-compact" : "d-gallery"}>
      <div className="d-gallery-main">
        <Image
          src={images[selected]}
          alt={imageLabels?.[selected] || `${productName}, photograph ${selected + 1} of ${images.length}`}
          fill
          priority={!compact}
          sizes={compact ? "(max-width: 700px) 85vw, 45vw" : "(max-width: 800px) 100vw, 52vw"}
        />
      </div>
      {(!compact || images.length > 1) && <div className="d-gallery-thumbs" role="group" aria-label="Product photographs">
        {images.map((image, index) => (
          <button
            type="button"
            key={image}
            onClick={() => setSelected(index)}
            aria-label={imageLabels?.[index] || `Show product photograph ${index + 1}`}
            aria-pressed={index === selected}
          >
            <Image src={image} alt="" width={88} height={88} sizes={compact ? "56px" : "88px"} />
          </button>
        ))}
      </div>}
      {!compact && <p className="d-fineprint">
        Original DIYASI style photographs. Confirm colors and measurements on
        your sample.
      </p>}
    </div>
  );
}
