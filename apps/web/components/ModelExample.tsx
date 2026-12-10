import { Fragment } from "react";
import Link from "next/link";

export type ExamplePart = string | { href: string; label: string };

export default function ModelExample({ parts }: { parts: ExamplePart[] }) {
  return <p>{parts.map((part, index) => typeof part === "string"
    ? <Fragment key={index}>{part}</Fragment>
    : <Link key={part.href} href={part.href}>{part.label}</Link>
  )}</p>;
}
