import {expect, test} from "vitest";
import {quotePieces} from "@/lib/sample-list";
import {spanishBuyingGuidance} from "@/lib/spanish-buying-guidance";
import {indexableContent} from "@/lib/indexable-content";

test("sample draft copies only chosen models and accepted quantities", () => {
  expect(quotePieces(["a","b","c"],{a:"0060",b:"40",c:"",removed:"50"})).toEqual({a:"60",b:"40"});
  expect(quotePieces(["a"],{a:"9999999"})).toEqual({a:"9999999"});
  for (const a of ["0","1.5","1e4","-2","10000000"]) expect(quotePieces(["a"],{a})).toBeNull();
});

test("Spanish sourcing guides each have a relevant link in the buying advice", () => {
  const links = Object.values(spanishBuyingGuidance).flatMap(g => g.links.map(l => l.href));
  const guides = [...indexableContent.paths].filter(p => p.startsWith("/es/guides/"));
  expect(guides).toHaveLength(3);
  for (const guide of guides) expect(links).toContain(guide);
});
