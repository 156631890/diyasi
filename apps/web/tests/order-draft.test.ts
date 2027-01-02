import {expect, test} from "vitest";
import {orderLines, enquiryPieces} from "@/lib/sample-math";
import {styles} from "@/lib/range-records";
import {mergeSamples} from "@/lib/sample-list";
import {getPublicProduct} from "@/lib/public-routing";

test("all 45 chart links identify an exact product, including print variants", () => {
  expect(styles).toHaveLength(45);
  for (const {href} of styles) expect(getPublicProduct(href.slice(10))).toBeDefined();
});
test("order draft preserves per-style counts and other samples without carrying prices", () => {
  const [a,b,c] = styles.filter(s => !s.male);
  const ids = [a,b,c].map(s => s.href.slice(10));
  const pieces = enquiryPieces(orderLines([{style:a,units:"0140"},{style:b,units:"90"}]));
  expect(pieces).toEqual({[ids[0]]:"140",[ids[1]]:"90"});
  expect(mergeSamples([ids[2]],Object.keys(pieces!),ids)).toEqual([ids[2],ids[0],ids[1]]);
});
test("invalid quantities, repeated models or non-product destinations cannot create a draft", () => {
  const style=styles[0],row={style,units:"120"};
  for (const units of ["","0","-1","1e4","1.4","10000000"]) expect(enquiryPieces(orderLines([{style,units}]))).toBeNull();
  expect(enquiryPieces(orderLines([row,row]))).toBeNull();
  expect(enquiryPieces(orderLines([{...row,style:{...style,href:"/contact"}}]))).toBeNull();
});
