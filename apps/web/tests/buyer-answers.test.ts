import { describe, expect, test } from "vitest";
import { sources, topics } from "@/app/buying-questions/questions";
import { questionIndex } from "@/app/buying-questions/search";
import { buyerAnswers } from "@/lib/buyer-answers";
import { articleRequests, resolveBrief, stockId } from "@/lib/buyer-brief";
import { compareLegOpening } from "@/lib/leg-opening";
import { indexableContent } from "@/lib/indexable-content";
import { activeResourceArticles } from "@/lib/resource-articles";
import { GET } from "@/app/llms.txt/route";

describe("Buyer question search", () => {
  const find = questionIndex(topics);
  test("all questions and their aliases still resolve to the intended answer", () => {
    const questions = topics.flatMap(group => group.questions);
    expect(find("").size).toBe(100);
    for (const q of questions) {
      for (const phrase of [q.question, ...q.aliases ?? []]) {
        expect([...find(phrase)], phrase).toEqual([q.id]);
      }
      for (const id of q.sources) expect(sources[id].href).toBeTruthy();
    }
  });
  test.each([
    ["How to compare BOY SHORTS underwear for stretch and fit?", "boyshort-stretch-fit"],
    ["Is a seamless finish worth losing the cotton gusset for?", "seamless-with-cotton-gusset"],
    ["trunks and boxers size guide", "trunks-vs-boxer-briefs"],
    ["G-String vs T-string", "g-string-vs-t-string"],
    ["gusset lining meaning", "gusset-lined-vs-open"],
    ["cotton spandex vs cotton", "cotton-blend-vs-pure"],
    ["underwear size chart", "body-vs-garment-chart"],
    ["MOQ by size and color", "moq-mixed-sizes"],
    ["DYS311", "seamless-with-cotton-gusset"],
  ])("%s selects %s", (phrase, id) => {
    expect([...find(phrase)]).toEqual([id]);
  });
  test("topic and buyer filters remain in force for exact and partial queries", () => {
    expect(find("brazilian vs bikini underwear", "mens-cuts").size).toBe(0);
    expect(find("boy shorts", "womens-cuts", "brand").has("boyshort-stretch-fit")).toBe(true);
    expect(find("boy shorts", "womens-cuts", "quality").has("boyshort-stretch-fit")).toBe(false);
    expect(find("unlisted mock phrase").size).toBe(0);
  });
  test("the visible summaries and directory point to the same real evidence", async () => {
    const directory = await (await GET()).text();
    expect(new Set(buyerAnswers.map(item => item.id)).size).toBe(6);
    for (const item of buyerAnswers) {
      expect([...find(item.label)]).toEqual([item.id]);
      expect(directory).toContain(item.href + ") " + item.answer);
      const [path, anchor] = item.href.split("#");
      expect(indexableContent.paths).toContain(path);
      if (path.startsWith("/resources/")) {
        const article = activeResourceArticles.find(entry => path.endsWith("/" + entry.slug));
        expect(article?.sections[Number(anchor.slice(8)) - 1]?.title).toBeTruthy();
      }
    }
  });
});

describe("Editable enquiry from a guide", () => {
  const resolve = (q: Record<string, string>) => resolveBrief(new URLSearchParams(q));
  test.each([...articleRequests])("%s sets only the relevant topic and sample questions", (from, request) => {
    expect(indexableContent.paths).toContain(from);
    expect(request.action).toBeTruthy();
    expect(request.notes).toBeTruthy();
    const draft = { topic: request.topic, notes: request.notes };
    expect(resolve({ from, notes: "arbitrary", units: "12345" })).toEqual(draft);
    expect(resolve({ from, productId: stockId })).toBeUndefined();
    expect(resolve({ from, plan: "other" })).toBeUndefined();
    expect(resolve({ from, samples: "1" })?.topic).toMatch(/^Sample (comparison|shortlist)$/);
    if (from.startsWith("/resources/")) {
      expect(resolve({ source: "resource", resource: from.slice(11) })).toEqual(draft);
    }
  });
});

describe("Leg opening measurements", () => {
  const calculate = (relaxed: string, extended: string, rested: string) =>
    compareLegOpening({ relaxed, extended, rested });
  test("both changes are relative to the initial width, with local decimal separators", () => {
    expect(calculate("20", "25", "20,4")).toEqual({ extension: 25, afterRest: 2 });
    expect(calculate("18", "20", "17.5")).toEqual({ extension: 11.1, afterRest: -2.8 });
    expect(calculate("10", "10", "10")).toEqual({ extension: 0, afterRest: 0 });
  });
  test("incomplete and impossible inputs never show a computed result", () => {
    expect(calculate("20", "", "19")).toEqual({});
    for (const value of ["-1", "0", "1e10", "NaN", "2,0.0", "19", "20.1234"]) {
      const result = calculate("20", value, "20");
      expect(result.error).toBeTruthy();
      expect(result.extension).toBeUndefined();
    }
    expect(calculate("20", "25", "26").error).toBeTruthy();
  });
});
