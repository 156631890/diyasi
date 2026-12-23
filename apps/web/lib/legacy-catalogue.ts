import retiredStyles from "@/data/retired-styles.json";

// Only confirmed catalogue removals belong here. Never infer a replacement from a similar name.
const formerStyles = new Map(Object.entries(retiredStyles));
const sections = new Map([
  ["thongs", ["/products/thongs", "Explore current thongs"]],
  ["bikini", ["/products/bikini-panties", "Compare bikini cuts"]],
  ["brazilian", ["/products/brazilian-panties", "Compare Brazilian cuts"]],
  ["cotton", ["/products/cotton-underwear", "Browse cotton underwear"]],
  ["seamless", ["/products/seamless-underwear", "Browse seamless underwear"]],
  ["lace", ["/products/lace-underwear", "Browse lace underwear"]],
  ["women", ["/products/womens-panties", "Browse women's underwear"]],
  ["catalogue", ["/products", "See the current catalogue"]],
  ["bras", ["/resources/sports-bra-support-levels-small-yoga-brands", "Read the sports bra support guide"]],
  ["activewear", ["/resources/accurate-underwear-yoga-wear-manufacturing-quote", "Prepare a yoga wear brief"]],
  ["quiz", ["/guides/starting-an-underwear-brand", "Plan your first collection"]]
]);
const discontinued = new Map([
  ["/products/bras", ["bras", "The bra collection has been retired."]],
  ["/products/activewear", ["activewear", "The activewear collection has been retired."]],
  ["/brand-quiz", ["quiz", "The brand quiz has closed."]]
]);
const oldCategories = new Map([
  ["Men Underwear", "/products/mens-underwear"],
  ["Women's Panties / Bikini", "/products/bikini-panties"],
  ["Women's Panties / Thongs", "/products/thongs"],
  ["Women's Panties / Laser Cut Seamless Panties", "/products/seamless-underwear"],
  // Only one boyshort is currently listed.
  ["Women's Panties / Boyshorts", "/products/everyday-cotton-boyshort-dys214"]
]);

export function legacyResponse(url: Pick<URL, "pathname" | "searchParams" | "href">, method: string) {
  if (method !== "GET" && method !== "HEAD") return;
  const { pathname, searchParams } = url;
  if (pathname === "/products") {
    const categories = searchParams.getAll("category");
    if (categories.length !== 1 || ["q", "page", "sort"].some(k => searchParams.has(k))) return;
    const destination = oldCategories.get(categories[0]);
    if (!destination) return;
    const next = new URL(url.href);
    next.pathname = destination;
    next.searchParams.delete("category");
    return Response.redirect(next, 308);
  }

  const id = /^\/products\/(DYS-\d{13})$/.exec(pathname)?.[1];
  const former = discontinued.get(pathname);
  const section = id ? formerStyles.get(id) : former?.[0];
  const guide = section && sections.get(section);
  if (!guide) return;
  const title = id ? "This style has left our catalogue." : former![1];
  const detail = id
    ? `Keep <strong>${id}</strong> as your reference. Send us your preferred cut, fabric and order quantity so we can check current alternatives.`
    : "Use the guide below to plan your order, or ask our team about your fabric, sizing and sample requirements.";
  const contact = id ? `/contact?source=product&amp;productId=${id}#quote-form` : "/contact#quote-form";
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${id || "Archived page"} | DIYASI</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#faf8f3;color:#233f39;font:1.1rem/1.6 system-ui}
main{width:min(92%,44rem);margin:9vh auto;padding:clamp(1.1rem,5vw,3rem);background:white;border:1px solid #dedfd8}
a{color:inherit;text-underline-offset:.22em}header a{font-weight:700;letter-spacing:.22em;text-decoration:none}
h1{font:normal clamp(2rem,6vw,3.45rem)/1.1 Georgia,serif;letter-spacing:-.03em}
nav{display:flex;gap:1.2rem;align-items:center;flex-wrap:wrap;margin:2rem 0 1rem}
nav a:first-child{background:#21473e;color:white;padding:.85rem 1.25rem;text-decoration:none}
</style></head><body><main><header><a href="/">DIYASI</a></header><h1>${title}</h1>
<p>${detail}</p><nav><a href="${guide[0]}">${guide[1]}</a><a href="${contact}">${id ? "Ask for an alternative" : "Contact our team"}</a></nav>
</main></body></html>`;
  return new Response(method === "HEAD" ? null : html, {
    status: 410,
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, follow", "Cache-Control": "public, max-age=300" }
  });
}
