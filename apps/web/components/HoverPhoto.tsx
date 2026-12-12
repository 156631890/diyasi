"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const hoverQuery = "(hover: hover) and (pointer: fine) and (min-width: 761px)";
export default function HoverPhoto({ src, className }: { src: string; className: string }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(hoverQuery);
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  if (!enabled) return null;
  return <Image className={className} src={src} alt="" fill loading="lazy"
    fetchPriority="low" sizes="(max-width: 1000px) 33vw, 25vw" />;
}
