"use client";

import Link from "next/link";

import { buildResourceQuoteHref, trackConversionEvent } from "@/lib/conversion-events";

type ResourceQuoteLinkProps = {
  resourceSlug: string;
  label?: string;
};

export default function ResourceQuoteLink({ resourceSlug, label = "Start a Project" }: ResourceQuoteLinkProps) {
  return (
    <Link
      href={buildResourceQuoteHref(resourceSlug) + "#quote-form"}
      className="btn btn-primary"
      onClick={() => trackConversionEvent("resource_to_quote")}
    >
      {label}
    </Link>
  );
}
