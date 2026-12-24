// The Ads choice is independent of the existing analytics preference.
// No partner cookies or conversion events on previews, denied or legacy consent.
export const ADS_ID = "AW-18653702279";
export const ADS_CHOICE = "diyasi-ad-measurement-v1";
const attributionKey = "diyasi-paid-source-v1";
export const actionRoutes = {
  quote_submitted: ADS_ID + "/2V9MCOOVx9MdEIfR475F",
  whatsapp_started: ADS_ID + "/DFsiCOaVx9MdEIfR475F",
  email_started: ADS_ID + "/N5tzCOmVx9MdEIfR475F",
} as const;

const seen = new Set<string>();
export function firstSavedQuote(id?: string): boolean {
  // The Google transaction ID is the opaque receipt, not a customer identifier.
  if (!id || !/^(?:[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}|[1-9][0-9]{0,15})$/i.test(id)) return false;
  if (seen.has(id)) return false;
  const key = "diyasi-quote-sent:" + id;
  try {
    if (window.sessionStorage.getItem(key)) return false;
    window.sessionStorage.setItem(key, "1");
  } catch { /* In-memory protection still works when storage is unavailable. */ }
  seen.add(id);
  return true;
}

export function productionSite() {
  return typeof window !== "undefined" && ["www.yiwudiyasidress.com", "yiwudiyasidress.com"].includes(window.location.hostname);
}

export function paidAllowed() {
  try {
    return productionSite() && window.localStorage.getItem("diyasi-analytics-consent-v1") === "granted" && window.localStorage.getItem(ADS_CHOICE) === "yes";
  } catch { return false; }
}

// Accept only fixed-format identifiers. Never copy arbitrary UTM fields, keywords,
// customer text, contact details or the entire query string into an event/lead.
export function paidLanding(page: string, search: string) {
  if (!paidAllowed()) return page;
  const input = new URLSearchParams(search);
  const approved = new URLSearchParams();
  for (const key of ["gclid", "gbraid", "wbraid"]) {
    const value = input.get(key);
    if (value && /^[a-zA-Z0-9_-]{10,220}$/.test(value)) approved.set(key,value);
  }
  const campaign = input.get("utm_campaign") || "";
  const content = input.get("utm_content") || "";
  const valid = input.get("utm_source") === "google" && input.get("utm_medium") === "cpc"
    && /^\d{1,20}$/.test(campaign) && /^\d{1,20}_\d{1,20}$/.test(content);
  if (valid) {
    approved.set("utm_source", "google");
    approved.set("utm_medium", "cpc");
    approved.set("utm_campaign", campaign);
    approved.set("utm_content", content);
    try {
      window.sessionStorage.setItem(attributionKey, campaign + "/" + content);
    } catch { /* Quote handling must not depend on browser storage. */ }
  } else if (approved.size) {
    try { window.sessionStorage.removeItem(attributionKey); } catch { /* optional */ }
  }
  return approved.size ? page + "?" + approved.toString() : page;
}

export function campaignReference() {
  if (!paidAllowed()) return "";
  try {
    const ref = window.sessionStorage.getItem(attributionKey) || "";
    return /^\d{1,20}\/\d{1,20}_\d{1,20}$/.test(ref) ? ref : "";
  } catch { return ""; }
}

export function setPaidChoice(allow: boolean) {
  try {
    window.localStorage.setItem(ADS_CHOICE, allow ? "yes" : "no");
    if (!allow) window.sessionStorage.removeItem(attributionKey);
  } catch { /* The default is off. */ }
}

export function clearPaidStorage() {
  try {
    window.sessionStorage.removeItem(attributionKey);
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (!/^_gc(?:l|ac)(?:_|$)[a-zA-Z0-9_-]*$/.test(name)) continue;
      for (const domain of ["", window.location.hostname, ".yiwudiyasidress.com"]) {
        document.cookie = name + "=; Max-Age=0; Path=/;" + (domain ? " Domain=" + domain + ";" : "");
      }
    }
  } catch { /* Browser may block cookies entirely. */ }
}

export function sendPaidEvent(
  tag: ((...args: unknown[]) => void) | undefined, name: string,
  page: string, referrer: string, receipt?: string,
) {
  if (!tag || !paidAllowed() || !Object.prototype.hasOwnProperty.call(actionRoutes, name)) return;
  if (name === "quote_submitted" && !receipt) return;
  tag("event", "conversion", {
    send_to: actionRoutes[name as keyof typeof actionRoutes],
    ...(name === "quote_submitted" ? { transaction_id: receipt } : {}),
    value: 0, currency: "CNY", page_location: page, page_referrer: referrer,
    transport_type: "beacon", allow_ad_personalization_signals: false,
  });
}
