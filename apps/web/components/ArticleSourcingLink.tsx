import Link from "next/link";
import links from "@/data/article-sourcing-links.json";

export default function ArticleSourcingLink({ slug }: { slug: string }) {
  const link = (links as Record<string, string[]>)[slug];
  if (!link) return null;
  const [service, before, label, after] = link;
  return <p>{before} <Link href={"/manufacturers/" + service}>{label}</Link>{after}</p>;
}
