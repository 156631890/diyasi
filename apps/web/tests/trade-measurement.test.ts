import { afterEach, expect, test, vi } from "vitest";
import { resolveBrief } from "@/lib/buyer-brief";
import { ADS_CHOICE, campaignReference, firstSavedQuote, paidLanding, sendPaidEvent, setPaidChoice } from "@/lib/paid-measurement";

afterEach(() => vi.unstubAllGlobals());
function setup(hostname = "www.yiwudiyasidress.com") {
  const data = new Map<string, string>([["diyasi-analytics-consent-v1", "granted"]]);
  const storage = { getItem: (k:string) => data.get(k), setItem: (k:string,v:string) => data.set(k,v), removeItem: (k:string) => data.delete(k) };
  vi.stubGlobal("window", { location: { hostname }, localStorage: storage, sessionStorage: storage });
  return data;
}
test("No inherited Ads opt-in or conversion from attempts, failures, starts or missing receipts", () => {
  const data = setup();
  const tag = vi.fn();
  sendPaidEvent(tag, "email_started", "/", "");
  setPaidChoice(true);
  for (const event of ["quote_started","quote_submit_attempt","quote_submit_failed","quote_submitted","form_submit","page_view"]) sendPaidEvent(tag, event, "/", "");
  expect(tag).not.toHaveBeenCalled();
  for (const event of ["email_started","whatsapp_started"]) sendPaidEvent(tag,event,"/contact","");
  expect(new Set(tag.mock.calls.map(c => c[2].send_to)).size).toBe(2);
  data.set("diyasi-analytics-consent-v1","denied");
  sendPaidEvent(tag, "email_started","/", "");
  expect(tag).toHaveBeenCalledTimes(2);
});
test("Only the first receipt counts and no free-text parameter is copied", () => {
  setup(); setPaidChoice(true);
  const tag = vi.fn();
  const clean = paidLanding("/contact", "?email=pii@example.com&utm_source=google&utm_medium=cpc&utm_campaign=12&utm_content=34_56&gclid=Testing12345&utm_term=private");
  expect(clean).not.toMatch(/email|private|example/);
  expect(campaignReference()).toBe("12/34_56");
  const id = "ba561290-6727-431b-821a-938447627002";
  for (const value of [undefined, "pii@example.com", id, id]) {
    if (firstSavedQuote(value)) sendPaidEvent(tag, "quote_submitted","/contact","",value);
  }
  expect(tag).toHaveBeenCalledTimes(1);
  expect(tag.mock.calls[0][2].transaction_id).toBe(id);
  setPaidChoice(false);
  expect(campaignReference()).toBe("");
});
test("Preview cannot emit Ads events", () => {
  setup("preview.vercel.app").set(ADS_CHOICE,"yes");
  const tag = vi.fn();
  sendPaidEvent(tag,"whatsapp_started","/contact","");
  expect(tag).not.toHaveBeenCalled();
});
test("Only approved landing paths can prefill a trade request", () => {
  for (const [from, route] of [
    ["/products/womens-panties","ready-stock"],["/products/seamless-underwear","ready-stock"],
    ["/manufacturers/private-label-underwear-manufacturer","private-label"],
    ["/manufacturers/custom-underwear-manufacturer","full-oem"],
  ]) {
    expect(resolveBrief(new URLSearchParams({from, plan:"trade",units:"500"}))).toMatchObject({route, quantity:"500",womens:true});
    expect(resolveBrief(new URLSearchParams({from, plan:"trade",units:"bad"}))?.quantity).toBe("");
  }
  expect(resolveBrief(new URLSearchParams({from:"/admin",plan:"trade",units:"500"}))).toBeUndefined();
});
