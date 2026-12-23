import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import QuestionExplorer from "@/app/buying-questions/question-explorer";
import { buyers, sources, topics } from "@/app/buying-questions/questions";
import LegOpeningCheck from "@/components/LegOpeningCheck";
import QuoteFlow from "@/components/QuoteFlow";
import { resolveBrief } from "@/lib/buyer-brief";
import { newsWorksheets } from "@/lib/procurement-worksheets";

describe("Buyer controls while the client bundle is loading", () => {
  test("stock totals cannot be changed or submitted until edits can be tracked", () => {
    const productId = "mens-4-inch-stretch-boxer-brief-m007";
    const brief = resolveBrief(new URLSearchParams({
      from: "/products/mens-boxer-briefs", productId, plan: "stock120",
    }));
    const html = renderToStaticMarkup(createElement(QuoteFlow, {
      page: "contact", editableProductId: productId, category: "Men's underwear",
      initialRoute: brief?.route, brief,
    }));
    expect(html).toContain("120 pieces requested");
    expect(html).toMatch(/<fieldset[^>]*disabled=""[^>]*>[\s\S]*?Colour 1 size/);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*disabled=""/);
    expect(html).toContain('href="https://wa.me/');
  });

  test("the fit instructions are readable while measurements and CSV export are pending", () => {
    const sheet = newsWorksheets["womens-boyshorts-vs-long-leg-underwear"];
    const html = renderToStaticMarkup(createElement(LegOpeningCheck, { sheet }));
    expect(html).toMatch(/<fieldset[^>]*id="boyshort-stretch"[^>]*disabled=""/);
    expect(html).toContain("After rest");
    const fields = html.match(/<td><input[^>]*>/g) ?? [];
    expect(fields).toHaveLength(sheet.fields.length);
    expect(fields.every(tag => tag.includes('disabled=""'))).toBe(true);
    expect(html).toMatch(/<button[^>]*disabled=""/);
  });

  test("all answers and reference links remain available while filters are pending", () => {
    const html = renderToStaticMarkup(createElement(QuestionExplorer, { topics, buyers, sources }));
    const controls = html.match(/<(?:input|select)[^>]*>/g) ?? [];
    expect(controls).toHaveLength(3);
    expect(controls.every(tag => tag.includes('disabled=""'))).toBe(true);
    expect(html.match(/<details\b/g)).toHaveLength(100);
    expect(html).toContain('href="/news/womens-boyshorts-vs-long-leg-underwear#boyshort-stretch"');
  });
});
